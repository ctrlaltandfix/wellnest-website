// The Ember Mac app's read-only visitor feed: keys, permissions and daily counts.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { DatabaseSync } from 'node:sqlite';
import { createHash, randomBytes } from 'node:crypto';
import { handleEmber, handleEmberAdmin, handleEmberPeople, handleEmberLive, dailyVisitors } from '../cloudflare/ember.js';
import { ensureSchema } from '../cloudflare/lib.js';

function d1() {
  const db = new DatabaseSync(':memory:');
  const stmt = (sql, args = []) => ({
    bind: (...a) => stmt(sql, a),
    first: async () => db.prepare(sql).get(...args) ?? null,
    run: async () => { db.prepare(sql).run(...args); return { success: true }; },
    all: async () => ({ results: db.prepare(sql).all(...args) }),
    _exec: () => (db.prepare(sql).run(...args), { results: [] }),
  });
  return { raw: db, prepare: sql => stmt(sql), batch: async list => list.map(s => s._exec()) };
}
const URL_ = 'https://wellnest.services/api/analytics/ember';
const admin = { email: 'owner@example.com', role: 'user' };
const newKey = () => { const key = randomBytes(32).toString('base64url'); return { key, hash: createHash('sha256').update(key).digest('hex') }; };
const app = (key, method = 'GET', q = '?days=30&tz=660') => new Request(URL_ + q, { method, headers: key ? { Authorization: 'Ember ' + key } : {} });
const post = (body, origin = 'https://wellnest.services') => new Request(URL_, { method: 'POST', body: JSON.stringify(body), headers: { 'Content-Type': 'application/json', ...(origin ? { Origin: origin } : {}) } });
async function setup() { const env = { DB: d1(), ADMIN_EMAILS: 'owner@example.com' }; await ensureSchema(env); for (const s of ['page_views', 'rate_limits']) if (!env.DB.raw.prepare("SELECT name FROM sqlite_master WHERE name=?").get(s)) throw new Error('schema'); return env; }
let shared; const fresh = async () => { shared ??= await setup(); for (const t of ['page_views', 'rate_limits', 'ember_keys']) try { shared.DB.raw.exec('DELETE FROM ' + t); } catch { /* not made yet */ } return shared; };
const view = (env, ts, visitor, i = randomBytes(6).toString('hex')) => env.DB.raw.prepare("INSERT INTO page_views (id, ts, day, path, visitor, session) VALUES (?, ?, '', '/', ?, ?)").run(i, ts, visitor, i);

test('only an allowed key can read the counts, and only the counts', async () => {
  const env = await fresh(), { key, hash } = newKey();
  assert.equal((await handleEmber(app(null), env)).status, 401);
  assert.equal((await handleEmber(app(key), env)).status, 401, 'unknown key');
  assert.equal((await handleEmberAdmin(post({ allow: hash }), env, admin)).status, 200);
  view(env, Date.now(), 'v1'); view(env, Date.now(), 'v1'); view(env, Date.now(), 'v2');
  const res = await handleEmber(app(key), env);
  assert.equal(res.status, 200); assert.match(res.headers.get('Cache-Control'), /no-store/);
  const b = await res.json();
  assert.deepEqual(Object.keys(b).sort(), ['days', 'generated', 'live']);
  assert.equal(b.days.length, 30); assert.deepEqual(Object.keys(b.days[0]).sort(), ['day', 'views', 'visitors']);
  assert.equal(b.days.at(-1).visitors, 2); assert.equal(b.days.at(-1).views, 3);
  assert.ok(!JSON.stringify(env.DB.raw.prepare('SELECT * FROM ember_keys').all()).includes(key), 'the key itself is never stored');
  assert.equal((await handleEmber(app(hash.slice(0, 43)), env)).status, 401, 'the hash is not a key');
});

test('only an admin, on our own page, can allow a Mac', async () => {
  const env = await fresh(), { hash } = newKey();
  assert.equal((await handleEmberAdmin(post({ allow: hash }), env, { email: 'x@y.z', role: 'user' })).status, 403);
  assert.equal((await handleEmberAdmin(post({ allow: hash }), env, null)).status, 403);
  assert.equal((await handleEmberAdmin(post({ allow: hash }, 'https://evil.example'), env, admin)).status, 403);
  assert.equal((await handleEmberAdmin(post({ allow: hash }, null), env, admin)).status, 403);
  assert.equal((await handleEmberAdmin(post({ allow: 'nope' }), env, admin)).status, 400);
  assert.equal(env.DB.raw.prepare('SELECT COUNT(*) AS n FROM ember_keys').get().n, 0);
});

test('disconnecting, removing, unused keys and the five Mac limit', async () => {
  const env = await fresh(), macs = Array.from({ length: 6 }, newKey);
  for (const m of macs) await handleEmberAdmin(post({ allow: m.hash }), env, admin);
  assert.equal((await (await handleEmberAdmin(new Request(URL_ + '/macs'), env, admin)).json()).macs.length, 5);
  assert.equal((await handleEmber(app(macs[0].key), env)).status, 401, 'the oldest made room');
  assert.equal((await handleEmber(app(macs[5].key, 'DELETE'), env)).status, 200);
  assert.equal((await handleEmber(app(macs[5].key), env)).status, 401);
  await handleEmberAdmin(post({ remove: macs[4].hash }), env, admin);
  assert.equal((await handleEmber(app(macs[4].key), env)).status, 401);
  env.DB.raw.prepare('UPDATE ember_keys SET last_used = ? WHERE hash = ?').run(Date.now() - 181 * 86400000, macs[3].hash);
  assert.equal((await handleEmber(app(macs[3].key), env)).status, 401);
  assert.equal((await handleEmber(app(macs[2].key), env)).status, 200);
});

test('days follow the viewer’s clock and quiet days are zero', async () => {
  const env = await fresh(), now = Date.UTC(2026, 11, 29, 6, 0); // 5 pm on 29 Dec in Sydney
  view(env, Date.UTC(2026, 11, 28, 12, 59), 'a'); // 11:59 pm on the 28th in Sydney
  view(env, Date.UTC(2026, 11, 28, 13, 1), 'b');  // 12:01 am on the 29th
  view(env, Date.UTC(2026, 11, 25, 12, 0), 'c');
  const d = await dailyVisitors(env, 5, 660, now);
  assert.deepEqual(d.map(x => x.day), ['2026-12-25', '2026-12-26', '2026-12-27', '2026-12-28', '2026-12-29']);
  assert.deepEqual(d.map(x => x.visitors), [1, 0, 0, 1, 1]);
});

test('who signed up needs its own permission, and never shows more than it says', async () => {
  const env = await fresh(), P = 'https://wellnest.services/api/analytics/ember/people', visitor = newKey(), { key, hash } = newKey(), db = env.DB.raw;
  db.exec('CREATE TABLE IF NOT EXISTS subscriptions (user_id TEXT PRIMARY KEY, customer_id TEXT, subscription_id TEXT, status TEXT, plan TEXT, current_period_end TEXT, cancel_at_period_end INTEGER)');
  const ask = (k, method = 'GET') => handleEmberPeople(new Request(P, { method, headers: k ? { Authorization: 'Ember ' + k } : {} }), env);
  const allow = (body, who = admin, origin = 'https://wellnest.services') => handleEmberAdmin(new Request(URL_ + '?for=people', { method: 'POST', body: JSON.stringify(body), headers: { 'Content-Type': 'application/json', Origin: origin } }), env, who);
  const cols = db.prepare('PRAGMA table_info(users)').all(), ago = d => new Date(Date.now() - d * 86400000).toISOString();
  const add = (id, o) => { const row = { id, email: id + '@example.com', full_name: 'Name ' + id, provider: 'email', role: 'user', created_date: ago(1), confirmed_at: ago(1), data: '{}', ...o }; for (const c of cols) if (c.notnull && c.dflt_value === null && row[c.name] === undefined) row[c.name] = ''; const k = Object.keys(row).filter(x => cols.some(c => c.name === x)); db.prepare(`INSERT INTO users (${k.join()}) VALUES (${k.map(() => '?').join()})`).run(...k.map(x => row[x])); };
  add('old', { created_date: ago(90), confirmed_at: ago(90), data: JSON.stringify({ diagnosis: 'SECRET-HEALTH', subscription_tier: 'free' }) }); add('new', { created_date: ago(0.1) }); add('waiting', { created_date: ago(3), confirmed_at: null }); add('gift', { created_date: ago(60), data: JSON.stringify({ complimentary_full_access: 1 }) }); add('payer', { created_date: ago(50) });
  db.prepare("INSERT INTO subscriptions (user_id, status) VALUES ('payer', 'active')").run();
  assert.equal((await ask(null)).status, 401); assert.equal((await ask(key)).status, 401);
  await handleEmberAdmin(post({ allow: visitor.hash }), env, admin);
  assert.equal((await handleEmber(app(visitor.key), env)).status, 200); assert.equal((await ask(visitor.key)).status, 401, 'a visitor key can never read names');
  assert.equal((await allow({ allow: hash }, { email: 'x@y.z', role: 'user' })).status, 403); assert.equal((await allow({ allow: hash }, admin, 'https://evil.example')).status, 403);
  assert.equal((await allow({ allow: hash })).status, 200);
  const res = await ask(key); assert.equal(res.status, 200); assert.match(res.headers.get('Cache-Control'), /no-store/);
  const text = await res.text(), b = JSON.parse(text); assert.ok(!text.includes('SECRET-HEALTH'));
  assert.deepEqual(b.people.map(p => [p.email.split('@')[0], p.plan]), [['new', 'trial'], ['waiting', 'unconfirmed'], ['payer', 'paying'], ['gift', 'comp'], ['old', 'free']]);
  assert.deepEqual(Object.keys(b.people[0]).sort(), ['confirmed', 'email', 'joined', 'marketing', 'marketing_ok', 'name', 'plan']); assert.equal(b.total, 5);
  assert.equal((await handleEmber(app(key), env)).status, 401, 'and a people key can’t read the visitor feed');
  assert.equal((await ask(key, 'POST')).status, 405); assert.equal((await handleEmberAdmin(new Request(URL_ + '/macs'), env, admin).then(r => r.json())).macs.length, 1);
  db.prepare('UPDATE ember_people_keys SET last_used = ?').run(Date.now() - 61 * 86400000); assert.equal((await ask(key)).status, 401, 'unused keys stop');
  await allow({ allow: hash }); assert.equal((await ask(key, 'DELETE')).status, 200); assert.equal((await ask(key)).status, 401);
});

test('who is on the site now: one number, for any allowed Mac, counting people still reading', async () => {
  const env = await fresh(), a = newKey(), b = newKey(), min = 60000, now = Date.now();
  const live = key => handleEmberLive(app(key, 'GET', '/live'), env);
  assert.equal((await live(null)).status, 401); assert.equal((await live(a.key)).status, 401, 'unknown key');
  assert.equal((await handleEmberAdmin(post({ allow: a.hash }), env, admin)).status, 200);
  const people = new Request(URL_ + '?for=people', { method: 'POST', body: JSON.stringify({ allow: b.hash }), headers: { 'Content-Type': 'application/json', Origin: 'https://wellnest.services' } });
  assert.equal((await handleEmberAdmin(people, env, admin)).status, 200);
  const empty = await live(a.key); assert.deepEqual(Object.keys(await empty.json()).sort(), ['generated', 'live']);
  view(env, now - min, 'new'); view(env, now - 2 * min, 'new'); // two tabs, one person
  view(env, now - 20 * min, 'reader', 'reading'); view(env, now - 20 * min, 'left', 'gone');
  env.DB.raw.exec("UPDATE page_views SET seconds = 1140 WHERE id = 'reading'"); env.DB.raw.exec("UPDATE page_views SET seconds = 60 WHERE id = 'gone'");
  for (const key of [a.key, b.key]) { const r = await live(key); assert.equal(r.status, 200); assert.match(r.headers.get('Cache-Control'), /no-store/); assert.equal((await r.json()).live, 2); }
  assert.equal((await handleEmberLive(app(a.key, 'DELETE', '/live'), env)).status, 405);
  env.DB.raw.exec('UPDATE ember_people_keys SET last_used = 1'); assert.equal((await live(b.key)).status, 401, 'an unused key stops working');
});
