// Daily unique visitors for the Ember Mac app.
//
//   GET    /api/analytics/ember?days=30&tz=660   daily counts, with "Authorization: Ember <key>"
//   DELETE /api/analytics/ember                  Ember disconnects itself (same header)
//   POST   /api/analytics/ember                  a signed-in admin allows or removes a Mac (/admin/ember)
//   GET    /api/analytics/ember/macs             connected Macs, for that page (admin)
//
// Ember makes its own random key and only ever shows the site a hash of it, so the
// key is never in a link, a page or this database. A key can read these daily counts
// and nothing else. It stops working after 180 days without use.
import { json, fail, sha256, rateLimited } from './lib.js';
import { isAnalyticsAdmin } from './analytics.js';

const DAY = 86400000;
const MAX_MACS = 5;
const UNUSED = 180 * DAY;

const ready = env => env.DB.prepare(`CREATE TABLE IF NOT EXISTS ember_keys (
  hash TEXT PRIMARY KEY, created INTEGER NOT NULL, last_used INTEGER NOT NULL)`).run();

function keyFrom(request) {
  const m = (request.headers.get('Authorization') || '').match(/^Ember ([A-Za-z0-9_-]{43})$/);
  return m ? m[1] : null;
}

// Daily unique visitors in the viewer's own time zone, oldest first, with quiet days as zero.
export async function dailyVisitors(env, days, tz, now = Date.now()) {
  const off = tz * 60000;
  const today = Math.floor((now + off) / DAY) * DAY;
  const first = today - (days - 1) * DAY;
  const { results } = await env.DB.prepare(
    `SELECT CAST((ts + ?1) / ?2 AS INTEGER) * ?2 AS d, COUNT(DISTINCT visitor) AS visitors, COUNT(*) AS views
     FROM page_views WHERE ts >= ?3 GROUP BY 1`,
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
  const live = await env.DB.prepare('SELECT COUNT(DISTINCT visitor) AS n FROM page_views WHERE ts >= ?').bind(now - 5 * 60000).first();
  return json({ days: await dailyVisitors(env, days, tz, now), live: live?.n || 0, generated: new Date(now).toISOString() });
}

// Requests from /admin/ember, signed in.
export async function handleEmberAdmin(request, env, user) {
  if (!(await isAnalyticsAdmin(env, user))) return fail(403, 'Only site admins can do this.', { signed_in_as: user?.email || null });
  await ready(env);
  if (request.method === 'GET') {
    const { results } = await env.DB.prepare('SELECT hash, created, last_used FROM ember_keys ORDER BY created DESC').all();
    return json({ macs: results });
  }
  if (request.method !== 'POST') return fail(405, 'Method not allowed');
  // Sign-in can come from a cookie, so only our own page may allow a Mac.
  if (request.headers.get('Origin') !== new URL(request.url).origin) return fail(403, 'Open this page on wellnest.services.');
  let body;
  try { body = await request.json(); } catch { return fail(400, 'Invalid request'); }
  const allow = String(body?.allow || ''), remove = String(body?.remove || '');
  if (/^[a-f0-9]{64}$/.test(remove)) {
    await env.DB.prepare('DELETE FROM ember_keys WHERE hash = ?').bind(remove).run();
    return json({ ok: true });
  }
  if (!/^[a-f0-9]{64}$/.test(allow)) return fail(400, 'Invalid request');
  const now = Date.now();
  await env.DB.prepare('INSERT INTO ember_keys (hash, created, last_used) VALUES (?, ?, ?) ON CONFLICT (hash) DO UPDATE SET last_used = excluded.last_used').bind(allow, now, now).run();
  await env.DB.prepare('DELETE FROM ember_keys WHERE hash NOT IN (SELECT hash FROM ember_keys ORDER BY created DESC, rowid DESC LIMIT ?)').bind(MAX_MACS).run();
  return json({ ok: true });
}
