// What the Ember Mac app may read: daily unique visitors and, with its own separate permission, who has signed up.
//
//   GET    /api/analytics/ember?days=30&tz=660   daily counts, with "Authorization: Ember <key>"
//   DELETE /api/analytics/ember                  Ember disconnects itself (same header)
//   POST   /api/analytics/ember                  a signed-in admin allows or removes a Mac (/admin/ember)
//   GET    /api/analytics/ember/live             how many people are on the site now (either kind of key)
//   GET    /api/analytics/ember/day              visitors in each of the last 24 hours (either kind of key)
//   GET    /api/analytics/ember/macs             connected Macs, for that page (admin)
//   GET    /api/analytics/ember/people           each account's name, email, sign-up date, plan and marketing choice (a people key)
//   DELETE /api/analytics/ember/people           Ember disconnects itself (same header)
//   POST and /macs with ?for=people              allow, remove and list people keys (admin)
//
// None of these numbers include the owner's own visits (see own_visitors in analytics.js).
//
// Ember makes its own random key and only ever shows the site a hash of it, so the
// key is never in a link, a page or this database. A visitor key can read the daily counts
// and nothing else, and stops working after 180 days without use. People keys are kept in
// their own table, so no visitor key can ever read a name. They can't change anything, never
// reach health records, and stop working after 60 days without use.
import { TRIAL_DAYS, trialStartJulian } from "./trial-window.js";
import { json, fail, sha256, rateLimited } from './lib.js';
import { isAnalyticsAdmin, othersNow, othersByHour, noteOwnPlace, ensureOwn } from './analytics.js';
import { ensureMarketing, MARKETING_SQL } from './marketing-choice.js';

const DAY = 86400000;
const MAX_MACS = 5;
const UNUSED = 180 * DAY;

const PEOPLE_UNUSED = 60 * DAY;
const PEOPLE_MAX = 1000;
const KEYS = { visitors: 'ember_keys', people: 'ember_people_keys' };

const ready = (env, table = KEYS.visitors) => env.DB.prepare(`CREATE TABLE IF NOT EXISTS ${table} (
  hash TEXT PRIMARY KEY, created INTEGER NOT NULL, last_used INTEGER NOT NULL)`).run();

function keyFrom(request) {
  const m = (request.headers.get('Authorization') || '').match(/^Ember ([A-Za-z0-9_-]{43})$/);
  return m ? m[1] : null;
}

// Daily unique visitors in the viewer's own time zone, oldest first, with quiet days as zero.
export async function dailyVisitors(env, days, tz, now = Date.now()) {
  await ensureOwn(env);
  const off = tz * 60000;
  const today = Math.floor((now + off) / DAY) * DAY;
  const first = today - (days - 1) * DAY;
  const { results } = await env.DB.prepare(
    `SELECT CAST((ts + ?1) / ?2 AS INTEGER) * ?2 AS d, COUNT(DISTINCT visitor) AS visitors, COUNT(*) AS views
     FROM page_views WHERE ts >= ?3 AND visitor NOT IN (SELECT visitor FROM own_visitors) GROUP BY 1`,
  ).bind(off, DAY, first - off).all();
  const found = new Map(results.map(r => [Number(r.d), r]));
  return Array.from({ length: days }, (_, i) => {
    const row = found.get(first + i * DAY);
    return { day: new Date(first + i * DAY).toISOString().slice(0, 10), visitors: row?.visitors || 0, views: row?.views || 0 };
  });
}

// Requests from the app itself. No sign-in: the key is the permission.
export async function handleEmber(request, env) {
  if (await rateLimited(env, request, 'ember', 200, 600)) return fail(429, 'Too many requests');
  const key = keyFrom(request);
  if (!key) return fail(401, 'Not connected');
  await ready(env);
  const hash = await sha256(key);
  const now = Date.now();
  const row = await env.DB.prepare('SELECT hash, last_used FROM ember_keys WHERE hash = ?').bind(hash).first();
  if (!row || row.last_used < now - UNUSED) return fail(401, 'Not connected');
  if (request.method === 'DELETE') {
    await env.DB.prepare('DELETE FROM ember_keys WHERE hash = ?').bind(hash).run();
    return json({ ok: true });
  }
  if (request.method !== 'GET') return fail(405, 'Method not allowed');
  if (row.last_used < now - DAY / 24) await env.DB.prepare('UPDATE ember_keys SET last_used = ? WHERE hash = ?').bind(now, hash).run();
  const url = new URL(request.url);
  const days = Math.max(1, Math.min(90, Math.round(Number(url.searchParams.get('days')) || 30)));
  const tz = Math.max(-840, Math.min(840, Math.round(Number(url.searchParams.get('tz')) || 0)));
  await noteOwnPlace(env, request, now);
  const live = await othersNow(env.DB, now).first();
  return json({ days: await dailyVisitors(env, days, tz, now), live: live?.n || 0, generated: new Date(now).toISOString() });
}

// How many people are on the site now, or the last 24 hours by hour. Only numbers. Any Mac already allowed to see visitors or sign-ups may ask.
export async function handleEmberLive(request, env) {
  if (request.method !== 'GET') return fail(405, 'Method not allowed');
  if (await rateLimited(env, request, 'ember-live', 200, 600)) return fail(429, 'Too many requests');
  const key = keyFrom(request);
  if (!key) return fail(401, 'Not connected');
  const hash = await sha256(key), now = Date.now();
  for (const [table, unused] of [[KEYS.visitors, UNUSED], [KEYS.people, PEOPLE_UNUSED]]) {
    await ready(env, table);
    const row = await env.DB.prepare(`SELECT last_used FROM ${table} WHERE hash = ?`).bind(hash).first();
    if (!row || row.last_used < now - unused) continue;
    if (row.last_used < now - DAY / 24) await env.DB.prepare(`UPDATE ${table} SET last_used = ? WHERE hash = ?`).bind(now, hash).run();
    await noteOwnPlace(env, request, now);
    if (new URL(request.url).pathname.endsWith('/day')) return json(await othersByHour(env, now));
    const live = await othersNow(env.DB, now).first();
    return json({ live: live?.n || 0, generated: new Date(now).toISOString() });
  }
  return fail(401, 'Not connected');
}

// The same plan rules as Ember's sign-up totals (growthAccess in billing.js). The account's data is only
// used to work out the plan and is never returned.
const PEOPLE_SQL = `WITH a AS (
  SELECT u.full_name AS name, u.email, u.created_date AS joined, u.id, julianday('now') - (${trialStartJulian()}) AS age,
    u.confirmed_at IS NOT NULL AS confirmed, u.role = 'admin' AS admin, COALESCE(s.status, 'none') AS status,
    ${MARKETING_SQL} AS marketing,
    COALESCE(json_extract(CASE WHEN json_valid(u.data) THEN u.data ELSE '{}' END, '$.subscription_tier'), 'free') IN ('fullaccess', 'yearly') AS tier,
    COALESCE(json_extract(CASE WHEN json_valid(u.data) THEN u.data ELSE '{}' END, '$.complimentary_full_access'), 0) = 1 AS comp
  FROM users u LEFT JOIN subscriptions s ON s.user_id = u.id)
  SELECT name, email, joined, confirmed, marketing, CASE
    WHEN status IN ('active', 'past_due') THEN 'paying'
    WHEN status = 'trialing' THEN 'trial'
    WHEN tier THEN 'paying'
    WHEN comp THEN 'comp'
    WHEN admin THEN 'admin'
    WHEN NOT confirmed THEN 'unconfirmed'
    WHEN age < ${TRIAL_DAYS} THEN 'trial'
    ELSE 'free' END AS plan
  FROM a ORDER BY julianday(joined) DESC, id DESC LIMIT ?`;

// Who has signed up, newest first. No sign-in: a people key is the permission.
export async function handleEmberPeople(request, env, { ensureBilling } = {}) {
  if (await rateLimited(env, request, 'ember-people', 60, 600)) return fail(429, 'Too many requests');
  const key = keyFrom(request);
  if (!key) return fail(401, 'Not connected');
  await ready(env, KEYS.people);
  const hash = await sha256(key), now = Date.now();
  const row = await env.DB.prepare('SELECT hash, last_used FROM ember_people_keys WHERE hash = ?').bind(hash).first();
  if (!row || row.last_used < now - PEOPLE_UNUSED) return fail(401, 'Not connected');
  if (request.method === 'DELETE') {
    await env.DB.prepare('DELETE FROM ember_people_keys WHERE hash = ?').bind(hash).run();
    return json({ ok: true });
  }
  if (request.method !== 'GET') return fail(405, 'Method not allowed');
  if (row.last_used < now - DAY / 24) await env.DB.prepare('UPDATE ember_people_keys SET last_used = ? WHERE hash = ?').bind(now, hash).run();
  if (ensureBilling) await ensureBilling(env);
  await ensureMarketing(env);
  const [{ results }, count] = [await env.DB.prepare(PEOPLE_SQL).bind(PEOPLE_MAX).all(), await env.DB.prepare('SELECT COUNT(*) AS n FROM users').first()];
  return json({ people: results.map(p => ({ name: p.name || '', email: p.email || '', joined: p.joined, plan: p.plan, confirmed: Boolean(p.confirmed), marketing: p.marketing, marketing_ok: p.marketing === 'yes' })), total: count?.n || 0, generated: new Date(now).toISOString() });
}

// Requests from /admin/ember, signed in.
export async function handleEmberAdmin(request, env, user) {
  if (!(await isAnalyticsAdmin(env, user))) return fail(403, 'Only site admins can do this.', { signed_in_as: user?.email || null });
  const table = new URL(request.url).searchParams.get('for') === 'people' ? KEYS.people : KEYS.visitors;
  await ready(env, table);
  if (request.method === 'GET') {
    const { results } = await env.DB.prepare(`SELECT hash, created, last_used FROM ${table} ORDER BY created DESC`).all();
    return json({ macs: results });
  }
  if (request.method !== 'POST') return fail(405, 'Method not allowed');
  // Sign-in can come from a cookie, so only our own page may allow a Mac.
  if (request.headers.get('Origin') !== new URL(request.url).origin) return fail(403, 'Open this page on wellnest.services.');
  let body;
  try { body = await request.json(); } catch { return fail(400, 'Invalid request'); }
  const allow = String(body?.allow || ''), remove = String(body?.remove || '');
  if (/^[a-f0-9]{64}$/.test(remove)) {
    await env.DB.prepare(`DELETE FROM ${table} WHERE hash = ?`).bind(remove).run();
    return json({ ok: true });
  }
  if (!/^[a-f0-9]{64}$/.test(allow)) return fail(400, 'Invalid request');
  const now = Date.now();
  await env.DB.prepare(`INSERT INTO ${table} (hash, created, last_used) VALUES (?, ?, ?) ON CONFLICT (hash) DO UPDATE SET last_used = excluded.last_used`).bind(allow, now, now).run();
  await env.DB.prepare(`DELETE FROM ${table} WHERE hash NOT IN (SELECT hash FROM ${table} ORDER BY created DESC, rowid DESC LIMIT ?)`).bind(MAX_MACS).run();
  return json({ ok: true });
}
