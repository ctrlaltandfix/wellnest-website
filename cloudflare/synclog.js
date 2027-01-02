// Sync log: a short record of how the iPhone app and the web dashboard save the
// account backup, so routine sync problems can be diagnosed from real traffic.
//
//   GET /api/admin/sync-log   newest entries, for site admins (shown at /admin/sync)
//
// Only shapes are stored (sizes, revisions, dose-log dates with token counts and
// token formats with IDs masked, status and error text), never medication names,
// notes or other record contents. The newest 300 entries are kept.
//
// Backups can be well over 1 MB, so this never parses a whole request or reply:
// it scans the text for the few small fields it needs. Each request is written
// before it runs and completed afterwards, so a request the platform cuts off
// (for example for exceeding its CPU limit) still shows up, marked unfinished.
import { currentUser, json, fail } from './lib.js';
import { isAnalyticsAdmin } from './analytics.js';

const KEEP = 3000;
let tableReady = null;

const ensureTable = (env) => (tableReady ||= env.DB.prepare(
  `CREATE TABLE IF NOT EXISTS sync_log (
     id INTEGER PRIMARY KEY AUTOINCREMENT, at TEXT NOT NULL, user_id TEXT, client TEXT NOT NULL,
     method TEXT NOT NULL, path TEXT NOT NULL, status INTEGER NOT NULL, ms INTEGER, detail TEXT NOT NULL DEFAULT '{}')`,
).run().catch((error) => { tableReady = null; throw error; }));

const isNative = (request) => /^WellNest\//.test(request.headers.get('User-Agent') || '');
const isWrite = (method) => method === 'POST' || method === 'PUT' || method === 'PATCH' || method === 'DELETE';

// Which requests to record: everything the iPhone app sends to the API, and the
// web dashboard's saves of the account backup (its 30-second reads are skipped).
export function shouldLog(request, url) {
  if (!url.pathname.startsWith('/api/') || url.pathname.startsWith('/api/admin/sync-log')) return false;
  if (url.pathname.startsWith('/api/analytics/')) return false;
  if (isNative(request)) return true;
  return isWrite(request.method) && /\/entities\/CloudDataBackup(\/|$)/.test(url.pathname);
}

// The first JSON object stored under `key` in a JSON text, parsed on its own.
// Skips non-object values (trackerDeleted.medlog is a list) and huge objects.
export function objectAt(text, key, limit = 300000) {
  if (!text) return undefined;
  const needle = JSON.stringify(key);
  for (let from = 0; ;) {
    const at = text.indexOf(needle, from);
    if (at < 0) return undefined;
    from = at + needle.length;
    let i = from;
    while (text[i] === ' ' || text[i] === '\n' || text[i] === '\r' || text[i] === '\t') i++;
    if (text[i] !== ':') continue;
    i++;
    while (text[i] === ' ' || text[i] === '\n' || text[i] === '\r' || text[i] === '\t') i++;
    if (text[i] !== '{') continue;
    let depth = 0, inString = false, escaped = false;
    for (let j = i; j < text.length && j - i < limit; j++) {
      const ch = text[j];
      if (inString) {
        if (escaped) escaped = false;
        else if (ch === '\\') escaped = true;
        else if (ch === '"') inString = false;
      } else if (ch === '"') inString = true;
      else if (ch === '{') depth++;
      else if (ch === '}' && --depth === 0) {
        try { return JSON.parse(text.slice(i, j + 1)); } catch { return undefined; }
      }
    }
    return undefined;
  }
}

const fingerprint = (id) => { let h = 2166136261; for (const c of String(id)) h = Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0; return h.toString(36).slice(0, 6); };

// The record list stored under `"key":` in text: of every array with that name, the
// one holding records (objects), largest first. Deleted-record markers share the
// names ("trackerDeleted": {"appts": [...]}) but hold strings, so they are skipped.
function arrayAt(text, key) {
  const needle = JSON.stringify(key) + ':';
  let best;
  for (let at = text.indexOf(needle); at >= 0; at = text.indexOf(needle, at + needle.length)) {
    let i = at + needle.length;
    while (text[i] === ' ') i++;
    if (text[i] !== '[') continue;
    let depth = 0, inString = false, end = -1;
    for (let j = i; j < text.length; j++) {
      const ch = text[j];
      if (inString) { if (ch === '\\') j++; else if (ch === '"') inString = false; }
      else if (ch === '"') inString = true;
      else if (ch === '[') depth++;
      else if (ch === ']' && --depth === 0) { end = j; break; }
    }
    if (end < 0) continue;
    let list; try { list = JSON.parse(text.slice(i, end + 1)); } catch { continue; }
    const records = list.length === 0 || list.some((r) => r && typeof r === 'object' && !Array.isArray(r));
    if (records && (!best || list.length > best.length)) best = list;
  }
  return best;
}

const numberAt = (text, key) => {
  const m = text && text.match(new RegExp(`${JSON.stringify(key)}\\s*:\\s*(-?\\d+)`));
  return m ? Number(m[1]) : null;
};

// Token format with record IDs masked: "wn_m3k9x2a_ab12c__morning" becomes
// "<wn-id>__morning", so the slot naming the phone uses is visible.
export function tokenShape(token) {
  const s = String(token);
  const kind = (id) => /^[0-9a-f]{8}-[0-9a-f]{4}-/i.test(id) ? '<uuid>' : /^\d+$/.test(id) ? '<number>' : /^wn_/.test(id) ? '<wn-id>' : /^med-/.test(id) ? '<med-id>' : '<id>';
  const at = s.lastIndexOf('__');
  if (at > 0) return `${kind(s.slice(0, at))}__${s.slice(at + 2, at + 32)}`;
  return s.replace(/[A-Za-z0-9_-]{6,}/g, kind).slice(0, 60);
}

// Newest three dates in a dose log with their token counts, plus token formats.
export function doseSummary(log) {
  if (!log || typeof log !== 'object' || Array.isArray(log)) return null;
  const days = Object.keys(log).filter((k) => /^\d{4}-\d{2}-\d{2}/.test(k)).sort();
  const shown = days.slice(-3);
  const shapes = new Set();
  for (const day of shown) if (Array.isArray(log[day])) for (const token of log[day]) if (shapes.size < 6) shapes.add(tokenShape(token));
  return {
    dates: Object.fromEntries(shown.map((d) => [d, Array.isArray(log[d]) ? log[d].length : typeof log[d]])),
    total_dates: days.length,
    formats: [...shapes],
  };
}

// Small facts from a backup body, found by scanning rather than parsing it.
export function scan(text) {
  if (!text) return null;
  const out = { revision: numberAt(text, 'sync_revision'), protocol: numberAt(text, '_sync_protocol') };
  for (const key of ['medlog', 'wn-medlog']) {
    const summary = doseSummary(objectAt(text, key));
    if (summary) (out.dose_log ||= {})[key] = summary;
  }
  // Record lists: how many records each holds and, for appointments, which are newest,
  // so a record held by one app and missing from the other shows up. IDs are cut to a
  // 6-character fingerprint; no titles, notes or other content are logged.
  const lists = {};
  for (const key of ['appts', 'wn-appts', 'appointments', 'pain', 'asthma', 'ep', 'meds', 'contacts', 'exercises', 'reflection']) {
    const list = arrayAt(text, key);
    if (!Array.isArray(list)) continue;
    const entry = { n: list.length };
    if (/appt|appointment/.test(key)) {
      const today = new Date(Date.now() + 11 * 3600e3).toISOString().slice(0, 10); // Sydney
      entry.today = list.filter((r) => r && String(r.date || '').slice(0, 10) === today).length;
      entry.newest = list.filter((r) => r && r.date).sort((a, b) => String(b.date).localeCompare(String(a.date))).slice(0, 3)
        .map((r) => `${String(r.date).slice(5, 10)}:${fingerprint(r.id)}`);
    }
    lists[key] = entry;
  }
  if (Object.keys(lists).length) out.lists = lists;
  const flags = ['_dose_ops', '_tracker_ops', 'backup_key', 'local_data'].filter((k) => text.includes(JSON.stringify(k)));
  if (flags.length) out.fields = flags;
  return out;
}

const safe = (promise) => promise.catch(() => null);

async function sha8(text) {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(String(text)));
  return [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, '0')).join('');
}
function jwtClaims(token) {
  try {
    const part = String(token).split('.')[1];
    return JSON.parse(atob(part.replace(/-/g, '+').replace(/_/g, '/') + '='.repeat((4 - part.length % 4) % 4)));
  } catch { return null; }
}

// The sign-in an iPhone request carries: the access token's age, its session, whether the
// server accepted it, and for a token renewal which refresh token was offered and whether
// the server still has it. Hashes are cut to 8 characters.
async function authFingerprint(env, request, url, requestText, user) {
  try {
    const out = {};
    const header = request.headers.get('Authorization') || '';
    if (header.startsWith('Bearer ')) {
      const c = jwtClaims(header.slice(7)) || {};
      out.access = {
        issued: c.iat ? new Date(c.iat * 1000).toISOString() : null,
        expires_in_min: c.exp ? Math.round((c.exp * 1000 - Date.now()) / 60000) : null,
        session: c.session_id ? String(c.session_id).slice(0, 8) : null,
        accepted: !!user,
      };
      if (c.sub) out.claimed_user_full = String(c.sub);
    } else out.access = null;
    if (url.pathname.endsWith('/_identity/token') && requestText) {
      let body = null;
      try { body = JSON.parse(requestText); } catch { body = Object.fromEntries(new URLSearchParams(requestText)); }
      out.grant = body?.grant_type || null;
      if (body?.refresh_token) {
        const hash = await sha8(body.refresh_token);
        const row = await env.DB.prepare("SELECT user_id, expires_at FROM tokens WHERE token_hash = ? AND kind = 'refresh'").bind(hash).first().catch(() => null);
        out.refresh = { session: hash.slice(0, 8), known: !!row };
        if (row?.user_id) out.claimed_user_full = row.user_id;
      }
    }
    return out;
  } catch { return null; }
}

// A Google sign-in finishing, so a fresh iPhone sign-in shows up beside the phone's requests.
export async function logSignIn(env, request, userId, refreshToken, target) {
  try {
    await ensureTable(env);
    const detail = {
      ua: (request.headers.get('User-Agent') || '').slice(0, 80),
      session: refreshToken ? (await sha8(refreshToken)).slice(0, 8) : null,
      returns_to: target === 'ember' ? 'ember live view' : /ios-auth|^wellnest:/.test(String(target)) ? 'iphone app' : 'website',
    };
    await env.DB.prepare('INSERT INTO sync_log (at, user_id, client, method, path, status, ms, detail) VALUES (?, ?, ?, ?, ?, ?, NULL, ?)')
      .bind(new Date().toISOString(), userId, detail.returns_to === 'iphone app' ? 'iphone' : 'web', 'GOOGLE', '/google-sign-in', 200, JSON.stringify(detail)).run();
  } catch {}
}

// Write the entry before the request runs; returns its id, or null.
export async function startSync(env, request, url, requestText) {
  try {
    await ensureTable(env);
    const user = await currentUser(env, request).catch(() => null);
    const detail = { bytes: requestText ? requestText.length : Number(request.headers.get('Content-Length')) || 0, ua: (request.headers.get('User-Agent') || '').slice(0, 80), unfinished: true };
    // Which sign-in the iPhone presents, as short fingerprints (never the tokens themselves),
    // so a stale saved sign-in can be told apart from a fresh one.
    let claimedUser = null;
    if (isNative(request)) {
      const auth = await authFingerprint(env, request, url, requestText, user);
      if (auth) { detail.auth = auth; claimedUser = auth.claimed_user_full || null; delete auth.claimed_user_full; }
    }
    if (url.search) detail.query = url.search.slice(0, 200);
    const row = await env.DB.prepare('INSERT INTO sync_log (at, user_id, client, method, path, status, ms, detail) VALUES (?, ?, ?, ?, ?, 0, NULL, ?) RETURNING id')
      .bind(new Date().toISOString(), user?.id || claimedUser || null, isNative(request) ? 'iphone' : 'web', request.method, url.pathname.slice(0, 200), JSON.stringify(detail)).first();
    return row ? { id: row.id, detail } : null;
  } catch {
    return null;
  }
}

// Complete the entry with the server's answer.
export async function finishSync(env, entry, requestText, response, ms) {
  if (!entry) return;
  try {
    const detail = { ...entry.detail };
    delete detail.unfinished;
    const sent = scan(requestText);
    if (sent) detail.sent = sent;
    const replyText = await response.text().catch(() => '');
    detail.reply_bytes = replyText.length;
    if (response.status >= 400) {
      let reply = null;
      if (replyText.length < 20000) try { reply = JSON.parse(replyText); } catch {}
      detail.error = String(reply?.error || reply?.message || replyText).slice(0, 300);
    } else {
      const stored = scan(replyText);
      if (stored && (stored.revision != null || stored.dose_log || stored.lists)) detail.stored = { revision: stored.revision, dose_log: stored.dose_log, lists: stored.lists };
    }
    await env.DB.prepare('UPDATE sync_log SET status = ?, ms = ?, detail = ? WHERE id = ?').bind(response.status, ms, JSON.stringify(detail), entry.id).run();
    await safe(env.DB.prepare('DELETE FROM sync_log WHERE id <= (SELECT MAX(id) FROM sync_log) - ?').bind(KEEP).run());
  } catch {
    // Logging must never affect the request it describes.
  }
}

// Record a request that threw inside the Worker.
export async function failSync(env, entry, error, ms) {
  if (!entry) return;
  try {
    const detail = { ...entry.detail, error: String(error?.message || error).slice(0, 300) };
    delete detail.unfinished;
    await env.DB.prepare('UPDATE sync_log SET status = ?, ms = ?, detail = ? WHERE id = ?').bind(-1, ms, JSON.stringify(detail), entry.id).run();
  } catch {}
}

const parse = (text) => { try { return JSON.parse(text); } catch { return null; } };

export async function handleSyncLog(request, env) {
  const user = await currentUser(env, request);
  if (!user) return fail(401, 'Authentication required');
  if (!(await isAnalyticsAdmin(env, user))) return fail(403, "This account can't see the sync log.");
  await ensureTable(env);
  const url = new URL(request.url);
  const mine = url.searchParams.get('all') !== '1';
  const rows = await env.DB.prepare(
    `SELECT id, at, user_id, client, method, path, status, ms, detail FROM sync_log ${mine ? 'WHERE user_id = ? OR user_id IS NULL' : ''} ORDER BY id DESC LIMIT 150`,
  ).bind(...(mine ? [user.id] : [])).all();
  return json({ entries: (rows.results || []).map((r) => ({ ...r, detail: parse(r.detail) || {} })) });
}
