// End-to-end check against a running worker (npx wrangler dev --port 8787 --local):
//   node tests/session-sync.integration.mjs [baseUrl]
// 1. Signing out on the website must not sign the iPhone app out.
// 2. Medication doses ticked on the web reach the iPhone app, and the reverse.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { hashPassword, uuid } from '../cloudflare/lib.js';

const target = new URL(process.argv[2] || 'http://localhost:8787');
assert.ok(['http:', 'https:'].includes(target.protocol) &&
  ['localhost', '127.0.0.1', '[::1]'].includes(target.hostname),
  'Session sync tests require a local Worker on localhost or loopback');
const BASE = target.origin;
const WEB_UA = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 Safari/605.1.15';
const IOS_UA = 'WellNest/2 CFNetwork/3896.200.61 Darwin/27.2.0';
const id = uuid(), email = `sync-${id}@example.test`, password = 'SyncTest123!';
const today = new Date().toISOString().slice(0, 10);

async function call(path, { method = 'GET', ua = WEB_UA, token, body, form } = {}) {
  const headers = { 'User-Agent': ua, Origin: BASE };
  if (token) headers.Authorization = `Bearer ${token}`;
  let payload;
  if (form) { headers['Content-Type'] = 'application/x-www-form-urlencoded'; payload = new URLSearchParams(form).toString(); }
  else if (body !== undefined) { headers['Content-Type'] = 'application/json'; payload = JSON.stringify(body); }
  const res = await fetch(BASE + path, { method, headers, body: payload, redirect: 'error' });
  const text = await res.text();
  let json; try { json = JSON.parse(text); } catch { json = text; }
  return { status: res.status, json };
}
const signIn = (ua) => call('/api/_identity/token', { method: 'POST', ua, form: { grant_type: 'password', username: email, password } });
const refresh = (ua, rt) => call('/api/_identity/token', { method: 'POST', ua, form: { grant_type: 'refresh_token', refresh_token: rt } });

// Initialize a fresh local schema, then seed a verified test user without sending email.
let r = await call('/api/_identity/settings');
assert.equal(r.status, 200, 'initialize local Worker');
const timestamp = new Date().toISOString();
const seed = `INSERT INTO users (id, email, password_hash, full_name, confirmed_at, created_date, updated_date)
  VALUES ('${id}', '${email}', '${await hashPassword(password)}', 'Sync Test', '${timestamp}', '${timestamp}', '${timestamp}')`;
execFileSync('npx', ['--no-install', 'wrangler', 'd1', 'execute', 'wellnest-db', '--local', '--command', seed],
  { cwd: new URL('../', import.meta.url), stdio: 'ignore' });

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

// 2. Doses. The web and the phone use different ids for the same medication, as the
//    real apps do: the web a record id, the phone an id built from the name, with four
//    labels per dose. The phone saves its whole log without the sync revision.
const webMed = { id: 'k2x9f0a1b3c4', name: 'Panadol', dose: '1000 mg', routine: ['morning', 'night'] };
// The phone keeps the web's medication record (same id) but labels doses by name.
const phoneMed = { ...webMed };
const W = (slot) => `${webMed.id}__${slot}`;
// Every label format seen in real phone data: double and single underscore, the web id
// with a single underscore, and untimed labels.
const P = (slot) => [`panadol__${slot}`, `med-panadol__${slot}`, `panadol_${slot}`, `med-panadol_${slot}`, `${webMed.id}_${slot}`, 'panadol', 'med-panadol'];
r = await call('/api/entities/CloudDataBackup', { method: 'POST', token: web2.access_token,
  body: { backup_key: 'wellnest-local-data', _sync_protocol: 2, _tracker_ops: [], _dose_ops: [], data: { local_data: { meds: [webMed], medlog: {} } } } });
assert.ok(r.status === 200 || r.status === 201, `create backup ${r.status} ${JSON.stringify(r.json).slice(0, 200)}`);
const backupId = r.json.id;

const read = async (token, ua) => {
  const res = await call(`/api/entities/CloudDataBackup?filter=${encodeURIComponent(JSON.stringify({ backup_key: 'wellnest-local-data' }))}&sort=-updated_date&limit=5`, { token, ua });
  assert.equal(res.status, 200, `read backup ${res.status}`);
  const row = (res.json.items || res.json)[0];
  return { revision: row.data.sync_revision, labels: new Set(row.data.local_data.medlog?.[today] || []) };
};
const webSave = async (op) => {
  const s = await read(web2.access_token, WEB_UA);
  const labels = new Set(s.labels); op.taken ? labels.add(op.token) : labels.delete(op.token);
  return call(`/api/entities/CloudDataBackup/${backupId}`, { method: 'PATCH', token: web2.access_token,
    body: { backup_key: 'wellnest-local-data', _sync_protocol: 2, _tracker_ops: [], _dose_ops: [{ date: today, ...op }],
      data: { sync_revision: s.revision, local_data: { meds: [webMed], medlog: { [today]: [...labels] } } } } });
};
// The phone's copy: its own labels only, no revision, an empty change list (or the given ops).
const phoneSave = (labels, ops = []) => call(`/api/entities/CloudDataBackup/${backupId}`, { method: 'PATCH', token: phoneToken, ua: IOS_UA,
  body: { backup_key: 'wellnest-local-data', _sync_protocol: 2, _tracker_ops: [], _dose_ops: ops,
    data: { local_data: { meds: [phoneMed], medlog: { [today]: labels }, 'wn-medlog': { [today]: labels } } } } });
const phoneSees = (state, slot) => state.labels.has(`panadol__${slot}`) || state.labels.has(`panadol_${slot}`);
const phoneClear = (state, slot) => ![...state.labels].some((l) => l.endsWith(`_${slot}`));
const webSees = (state, slot) => state.labels.has(W(slot));

// The phone's first save (with an older tick in its history) links its "panadol"
// labels to the web's medication.
r = await call(`/api/entities/CloudDataBackup/${backupId}`, { method: 'PATCH', token: phoneToken, ua: IOS_UA,
  body: { backup_key: 'wellnest-local-data', _sync_protocol: 2, _tracker_ops: [], _dose_ops: [],
    data: { local_data: { meds: [phoneMed], medlog: { '2026-11-20': P('morning') }, 'wn-medlog': { '2026-11-20': P('morning') } } } } }); assert.equal(r.status, 200, `phone first save ${r.status} ${JSON.stringify(r.json).slice(0, 200)}`);

r = await webSave({ token: W('morning'), taken: true, baseTaken: false }); assert.equal(r.status, 200, 'web tick');
assert.ok(phoneSees(await read(phoneToken, IOS_UA), 'morning'), 'phone sees the web tick');
console.log('ok  web tick shows on the iPhone');

r = await phoneSave([...P('morning'), ...P('night')]); assert.equal(r.status, 200, 'phone tick');
assert.ok(webSees(await read(web2.access_token, WEB_UA), 'night'), 'web sees the phone tick');
console.log('ok  iPhone tick shows on the web');

r = await phoneSave(P('night')); assert.equal(r.status, 200, 'phone untick');
let st = await read(web2.access_token, WEB_UA);
assert.ok(!webSees(st, 'morning') && webSees(st, 'night'), 'web sees the phone untick of morning only');
console.log('ok  iPhone untick clears on the web');

r = await webSave({ token: W('night'), taken: false, baseTaken: true }); assert.equal(r.status, 200, 'web untick');
st = await read(phoneToken, IOS_UA);
assert.ok(phoneClear(st, 'night') && !st.labels.has('panadol'), 'phone sees the web untick: no label of any format left');
console.log('ok  web untick clears on the iPhone');

r = await phoneSave(P('night')); assert.equal(r.status, 200, 'stale phone copy');
assert.ok(!webSees(await read(web2.access_token, WEB_UA), 'night'), 'an older phone copy does not tick it again');
console.log('ok  an older iPhone copy does not undo the web untick');

r = await phoneSave([...P('morning')], [{ date: today, token: 'panadol__morning', taken: true }]); assert.equal(r.status, 200, 'phone re-tick');
r = await phoneSave([], [{ date: today, token: 'panadol__morning', taken: false }]);
assert.equal(r.status, 200, `phone untick without baseTaken is accepted (${r.status} ${JSON.stringify(r.json).slice(0, 160)})`);
assert.ok(!webSees(await read(web2.access_token, WEB_UA), 'morning'), 'web sees it');
console.log('ok  iPhone untick sent as a change without its starting state is applied');

r = await phoneSave(P('morning')); assert.equal(r.status, 200, 'phone re-tick by copy');
assert.ok(webSees(await read(web2.access_token, WEB_UA), 'morning'), 'web sees the re-tick');
console.log('ok  ticking again after an untick shows on the web');

// Changing the password still signs every device out.
r = await call('/api/_identity/user', { method: 'PUT', token: web2.access_token, body: { password: 'Another123!' } });
assert.equal(r.status, 200, 'password change');
r = await refresh(IOS_UA, phone.refresh_token);
assert.equal(r.status, 400, 'password change still ends every session');
console.log('ok  changing the password still signs out every device');
console.log('all passed');
