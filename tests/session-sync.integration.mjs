// End-to-end check against a running worker (npx wrangler dev --port 8787 --local):
//   node tests/session-sync.integration.mjs [baseUrl]
// 1. Signing out on the website must not sign the iPhone app out.
// 2. Medication doses ticked on the web reach the iPhone app, and the reverse.
import assert from 'node:assert/strict';

const BASE = process.argv[2] || 'http://localhost:8787';
const WEB_UA = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 Safari/605.1.15';
const IOS_UA = 'WellNest/2 CFNetwork/3896.200.61 Darwin/27.2.0';
const email = `sync-${Date.now()}@example.com`, password = 'SyncTest123!';
const today = new Date().toISOString().slice(0, 10);

async function call(path, { method = 'GET', ua = WEB_UA, token, body, form } = {}) {
  const headers = { 'User-Agent': ua, Origin: BASE };
  if (token) headers.Authorization = `Bearer ${token}`;
  let payload;
  if (form) { headers['Content-Type'] = 'application/x-www-form-urlencoded'; payload = new URLSearchParams(form).toString(); }
  else if (body !== undefined) { headers['Content-Type'] = 'application/json'; payload = JSON.stringify(body); }
  const res = await fetch(BASE + path, { method, headers, body: payload });
  const text = await res.text();
  let json; try { json = JSON.parse(text); } catch { json = text; }
  return { status: res.status, json };
}
const signIn = (ua) => call('/api/_identity/token', { method: 'POST', ua, form: { grant_type: 'password', username: email, password } });
const refresh = (ua, rt) => call('/api/_identity/token', { method: 'POST', ua, form: { grant_type: 'refresh_token', refresh_token: rt } });

// Account
let r = await call('/api/_identity/signup', { method: 'POST', body: { email, password, data: { full_name: 'Sync Test' } } });
assert.ok(r.status < 300, `signup ${r.status}`);
const { execSync } = await import('node:child_process');
execSync(`npx wrangler d1 execute wellnest-db --local --command "UPDATE users SET confirmed_at=datetime('now') WHERE email='${email}'"`, { stdio: 'ignore' });

// Web and iPhone each sign in.
const web = (await signIn(WEB_UA)).json, phone = (await signIn(IOS_UA)).json;
assert.ok(web.access_token && phone.access_token, 'both devices signed in');

// 1. Web signs out; the phone keeps working.
r = await call('/api/_identity/logout', { method: 'POST', token: web.access_token });
assert.equal(r.status, 204, 'web sign-out');
r = await refresh(IOS_UA, phone.refresh_token);
assert.equal(r.status, 200, `iPhone session survives web sign-out (got ${r.status} ${JSON.stringify(r.json)})`);
const phoneToken = r.json.access_token;
r = await refresh(WEB_UA, web.refresh_token);
assert.equal(r.status, 400, 'the signed-out web session cannot be renewed');
console.log('ok  web sign-out leaves the iPhone signed in, and ends the web session');

// Web signs back in.
const web2 = (await signIn(WEB_UA)).json;

// 2. Seed an account backup with one medication from the web.
const med = { id: 'med-test-1', name: 'Test med', dose: '10 mg', routine: ['morning', 'night'] };
const local = (medlog = {}) => ({ meds: [med], medlog, 'wn-medlog': medlog });
r = await call('/api/entities/CloudDataBackup', { method: 'POST', token: web2.access_token,
  body: { backup_key: 'wellnest-local-data', _sync_protocol: 2, _tracker_ops: [], _dose_ops: [], data: { local_data: local() } } });
assert.ok(r.status === 200 || r.status === 201, `create backup ${r.status} ${JSON.stringify(r.json).slice(0, 200)}`);
const backupId = r.json.id;

const read = async (token, ua) => {
  const res = await call(`/api/entities/CloudDataBackup?filter=${encodeURIComponent(JSON.stringify({ backup_key: 'wellnest-local-data' }))}&sort=-updated_date&limit=5`, { token, ua });
  assert.equal(res.status, 200, `read backup ${res.status}`);
  const row = (res.json.items || res.json)[0];
  return { revision: row.data.sync_revision, medlog: row.data.local_data.medlog || {} };
};
const taken = (state, token) => (state.medlog[today] || []).includes(token);

// Web ticks the morning dose (the dashboard sends a dose operation).
let s = await read(web2.access_token, WEB_UA);
r = await call(`/api/entities/CloudDataBackup/${backupId}`, { method: 'PATCH', token: web2.access_token,
  body: { backup_key: 'wellnest-local-data', _sync_protocol: 2, _tracker_ops: [],
    _dose_ops: [{ date: today, token: `${med.id}__morning`, taken: true, baseTaken: false }],
    data: { sync_revision: s.revision, local_data: local({ [today]: [`${med.id}__morning`] }) } } });
assert.equal(r.status, 200, `web tick ${r.status} ${JSON.stringify(r.json).slice(0, 200)}`);

// The phone (still signed in after the web sign-out) sees it.
s = await read(phoneToken, IOS_UA);
assert.ok(taken(s, `${med.id}__morning`), 'iPhone sees the dose ticked on the web');
console.log('ok  dose ticked on the web shows on the iPhone');

// The phone ticks the night dose as a full snapshot made from the current revision.
r = await call(`/api/entities/CloudDataBackup/${backupId}`, { method: 'PATCH', token: phoneToken, ua: IOS_UA,
  body: { backup_key: 'wellnest-local-data', _sync_protocol: 2,
    data: { sync_revision: s.revision, local_data: local({ [today]: [`${med.id}__morning`, `${med.id}__night`] }) } } });
assert.equal(r.status, 200, `iPhone tick ${r.status} ${JSON.stringify(r.json).slice(0, 200)}`);

s = await read(web2.access_token, WEB_UA);
assert.ok(taken(s, `${med.id}__night`) && taken(s, `${med.id}__morning`), 'web sees the dose ticked on the iPhone');
console.log('ok  dose ticked on the iPhone shows on the web');

// The phone unticks the morning dose; the web sees that too.
r = await call(`/api/entities/CloudDataBackup/${backupId}`, { method: 'PATCH', token: phoneToken, ua: IOS_UA,
  body: { backup_key: 'wellnest-local-data', _sync_protocol: 2,
    data: { sync_revision: s.revision, local_data: local({ [today]: [`${med.id}__night`] }) } } });
assert.equal(r.status, 200, `iPhone untick ${r.status} ${JSON.stringify(r.json).slice(0, 200)}`);
s = await read(web2.access_token, WEB_UA);
assert.ok(!taken(s, `${med.id}__morning`) && taken(s, `${med.id}__night`), 'web sees the iPhone untick');
console.log('ok  dose unticked on the iPhone clears on the web');

// Web unticks night; phone sees it.
r = await call(`/api/entities/CloudDataBackup/${backupId}`, { method: 'PATCH', token: web2.access_token,
  body: { backup_key: 'wellnest-local-data', _sync_protocol: 2, _tracker_ops: [],
    _dose_ops: [{ date: today, token: `${med.id}__night`, taken: false, baseTaken: true }],
    data: { sync_revision: s.revision, local_data: local({}) } } });
assert.equal(r.status, 200, `web untick ${r.status}`);
s = await read(phoneToken, IOS_UA);
assert.ok(!taken(s, `${med.id}__night`), 'iPhone sees the web untick');
console.log('ok  dose unticked on the web clears on the iPhone');

// Changing the password still signs every device out.
r = await call('/api/_identity/user', { method: 'PUT', token: web2.access_token, body: { password: 'Another123!' } });
assert.equal(r.status, 200, 'password change');
r = await refresh(IOS_UA, phone.refresh_token);
assert.equal(r.status, 400, 'password change still ends every session');
console.log('ok  changing the password still signs out every device');
console.log('all passed');
