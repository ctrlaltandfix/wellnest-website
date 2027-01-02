// Signing in the Ember Mac app's live view with a sign-in finished in the owner's own browser.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { DatabaseSync } from 'node:sqlite';
import { createHash, randomBytes } from 'node:crypto';
import { handleEmberSignin, handleEmberSession } from '../cloudflare/ember-signin.js';
import { ensureSchema } from '../cloudflare/lib.js';

const db = new DatabaseSync(':memory:');
const stmt = (sql, args = []) => ({ bind: (...a) => stmt(sql, a), first: async () => db.prepare(sql).get(...args) ?? null, run: async () => { db.prepare(sql).run(...args); return {}; }, all: async () => ({ results: db.prepare(sql).all(...args) }), _exec: () => (db.prepare(sql).run(...args), { results: [] }) });
const env = { DB: { prepare: s => stmt(s), batch: async l => l.map(s => s._exec()) }, ADMIN_EMAILS: 'owner@example.com' };
await ensureSchema(env);
const now = new Date().toISOString(), add = (id, email) => db.prepare('INSERT INTO users (id, email, confirmed_at, created_date, updated_date) VALUES (?, ?, ?, ?, ?)').run(id, email, now, now, now);
add('o', 'owner@example.com'); add('m', 'member@example.com');
const owner = { id: 'o', email: 'owner@example.com', role: 'user' }, member = { id: 'm', email: 'member@example.com', role: 'user' }, SITE = 'https://wellnest.services';
const deps = { issueSession: async (e, u) => ({ access_token: 'a-' + u.id, refresh_token: 'r-' + u.id, expires_in: 3600 }), gotrueUser: u => ({ id: u.id, email: u.email }), logSignIn: async () => {} };
const pair = () => { const secret = randomBytes(32).toString('base64url'); return { secret, challenge: createHash('sha256').update(secret).digest('hex') }; };
const approve = (challenge, user = owner, origin = SITE) => handleEmberSignin(new Request(SITE + '/api/analytics/ember/signin', { method: 'POST', body: JSON.stringify({ challenge }), headers: origin ? { Origin: origin } : {} }), env, user);
const swap = body => { db.exec('DELETE FROM rate_limits'); return handleEmberSession(new Request(SITE + '/api/analytics/ember/session', { method: 'POST', body: JSON.stringify(body) }), env, deps); };
const code = async c => (await (await approve(c)).json()).code;

test('a code works once, only with the secret, and gives the owner’s own session', async () => {
  const { secret, challenge } = pair(), c = await code(challenge);
  assert.ok(!JSON.stringify(db.prepare('SELECT * FROM ember_signins').all()).includes(c), 'the code itself is not stored');
  const r = await swap({ code: c, secret }); assert.equal(r.status, 200); assert.match(r.headers.get('Cache-Control'), /no-store/);
  assert.deepEqual(await r.json(), { session: { access_token: 'a-o', refresh_token: 'r-o', expires_in: 3600 }, user: { id: 'o', email: 'owner@example.com' } });
  assert.equal((await swap({ code: c, secret })).status, 401, 'not twice');
  const c2 = await code(challenge); assert.equal((await swap({ code: c2, secret: pair().secret })).status, 401); assert.equal((await swap({ code: c2, secret })).status, 401, 'a wrong try uses it up');
  const c3 = await code(challenge); db.prepare('UPDATE ember_signins SET expires = ?').run(Date.now() - 1); assert.equal((await swap({ code: c3, secret })).status, 401, 'too late');
  const old = await code(challenge), fresh = await code(challenge); assert.equal((await swap({ code: old, secret })).status, 401, 'asking again replaces the last one'); assert.equal((await swap({ code: fresh, secret })).status, 200);
});
test('only the owner, on our own page, can approve, and nonsense is refused', async () => {
  const { secret, challenge } = pair();
  assert.equal((await approve(challenge, member)).status, 403); assert.equal((await approve(challenge, null)).status, 403);
  assert.equal((await approve(challenge, owner, 'https://evil.example')).status, 403); assert.equal((await approve(challenge, owner, null)).status, 403); assert.equal((await approve('nope')).status, 400);
  for (const b of [{}, { code: 1, secret: 2 }, { code: secret }, { code: secret, secret: ['x'] }]) assert.equal((await swap(b)).status, 400);
  assert.equal((await swap({ code: secret, secret })).status, 401);
  const c = await code(challenge); env.ADMIN_EMAILS = 'someone@example.com'; assert.equal((await swap({ code: c, secret })).status, 403, 'no longer an admin'); env.ADMIN_EMAILS = 'owner@example.com';
});
