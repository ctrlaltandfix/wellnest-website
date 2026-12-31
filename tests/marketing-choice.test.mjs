// The yes or no to marketing emails at sign-up, through the real Worker with a real SQLite database and no network.
import { test, after } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { DatabaseSync } from 'node:sqlite';
import worker from '../cloudflare/worker.js';
import { WORDING, MARKETING_SQL, ensureMarketing } from '../cloudflare/marketing-choice.js';

const db = new DatabaseSync(':memory:');
const prepare = (sql, args = []) => ({
  bind: (...a) => prepare(sql, a),
  first: async () => db.prepare(sql).get(...args) ?? null,
  all: async () => ({ results: db.prepare(sql).all(...args) }),
  run: async () => ({ meta: { changes: Number(db.prepare(sql).run(...args).changes) } }),
});
const DB = { prepare, batch: async list => { const out = []; for (const s of list) out.push(await s.run()); return out; } };
const env = { DB, GOOGLE_CLIENT_ID: 'gid', GOOGLE_CLIENT_SECRET: 'gs', RESEND_API_KEY: 'k' };
const realFetch = globalThis.fetch;
after(() => { globalThis.fetch = realFetch; });
let googleEmail = '';
globalThis.fetch = async url => String(url).includes('oauth2.googleapis.com')
  ? Response.json({ id_token: 'h.' + Buffer.from(JSON.stringify({ aud: 'gid', email: googleEmail, email_verified: true, name: 'G' })).toString('base64url') + '.s' })
  : new Response('{}', { status: 200 });
const call = (path, init = {}) => worker.fetch(new Request('https://wellnest.services' + path, init), env, { waitUntil() {} });
const signup = async (email, choice) => {
  const r = await call('/api/_identity/signup', { method: 'POST', headers: { 'Content-Type': 'application/json', 'CF-Connecting-IP': email }, body: JSON.stringify({ email, password: 'password1', ...(choice === undefined ? {} : { marketing_emails: choice }) }) });
  assert.equal(r.status, 200);
};
async function google(email, cookie) {
  googleEmail = email;
  const go = await call('/api/_identity/authorize?provider=google', { headers: cookie ? { Cookie: cookie } : {} });
  const state = new URL(go.headers.get('Location')).searchParams.get('state');
  const back = await call('/api/auth/google/callback?code=x&state=' + encodeURIComponent(state));
  assert.match(back.headers.get('Location'), /access_token=/);
}
const saved = email => db.prepare('SELECT m.* FROM marketing_choices m JOIN users u ON u.id = m.user_id WHERE u.email = ?').get(email);
const status = async email => { await ensureMarketing(env); return db.prepare(`SELECT ${MARKETING_SQL} AS s FROM users u WHERE u.email = ?`).get(email).s; };

test('email sign-up saves a yes or a no with its wording, and nothing when skipped', async () => {
  await signup('yes@example.com', 'yes'); await signup('no@example.com', 'no'); await signup('skip@example.com'); await signup('odd@example.com', true);
  assert.equal(await status('yes@example.com'), 'yes'); assert.equal(await status('no@example.com'), 'no');
  assert.equal(await status('skip@example.com'), 'not asked'); assert.equal(await status('odd@example.com'), 'not asked');
  const row = saved('yes@example.com');
  assert.equal(row.wording, WORDING.yes); assert.equal(row.source, 'signup-email'); assert.ok(Date.parse(row.created));
  await signup('yes@example.com'); // tried again without answering
  assert.equal(await status('yes@example.com'), 'not asked');
});
test('Google sign-up saves the answer, and only from the person who owns the address', async () => {
  await google('g1@example.com'); assert.equal(await status('g1@example.com'), 'not asked');
  await google('g2@example.com', 'other=2; wn_marketing=yes'); assert.equal(saved('g2@example.com').source, 'signup-google');
  await google('g2@example.com'); assert.equal(await status('g2@example.com'), 'yes', 'signing in again keeps the choice');
  await google('g2@example.com', 'wn_marketing=no'); assert.equal(await status('g2@example.com'), 'no');
  await signup('g3@example.com', 'yes'); await google('g3@example.com');
  assert.equal(await status('g3@example.com'), 'not asked', 'a stranger’s earlier yes does not count');
});
test('unsubscribing beats an earlier yes', async () => {
  await signup('left@example.com', 'yes');
  db.prepare("INSERT INTO email_suppressions VALUES ('Left@example.com', '', 'unsubscribe-link')").run();
  assert.equal(await status('left@example.com'), 'unsubscribed');
});
test('the page shows the same wording that is saved, with neither answer picked', () => {
  const page = readFileSync(new URL('../assets/wn-login-20261202a.js', import.meta.url), 'utf8');
  for (const words of Object.values(WORDING)) assert.ok(page.includes(words), words);
  assert.match(page, /let marketing = '';/);
});
