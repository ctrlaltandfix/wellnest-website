// Signs the Ember Mac app's live view in as the site's owner, after they've signed in with their own browser.
// Google doesn't allow sign-in inside other apps, so this brings a finished sign-in back (the way command line tools do it):
//
//   GET  /api/analytics/ember/signin    who is signed in here, for the page at /admin/ember?for=signin (admin)
//   POST /api/analytics/ember/signin    the owner taps "Sign in to Ember": a one-time code, tied to Ember's challenge (admin, our own page only)
//   POST /api/analytics/ember/session   Ember swaps the code, with the secret behind the challenge, for a normal website session
//
// The page sends the code to 127.0.0.1, so only an app on the same computer can receive it, and only the Ember that
// asked knows the secret. A code works once, for two minutes. Only hashes are stored, and a session is never in an address.
import { json, fail, sha256, randomToken, rateLimited } from './lib.js';
import { isAnalyticsAdmin } from './analytics.js';

const TTL = 2 * 60000;
const TOKEN = /^[A-Za-z0-9_-]{43}$/;
const ready = env => env.DB.prepare(`CREATE TABLE IF NOT EXISTS ember_signins (
  code TEXT PRIMARY KEY, challenge TEXT NOT NULL, user_id TEXT NOT NULL, expires INTEGER NOT NULL)`).run();
const bodyOf = async request => { try { return JSON.parse((await request.text()).slice(0, 2000)) || {}; } catch { return {}; } };

export async function handleEmberSignin(request, env, user) {
  if (!(await isAnalyticsAdmin(env, user))) return fail(403, 'Only site admins can do this.', { signed_in_as: user?.email || null });
  if (request.method === 'GET') return json({ email: user.email });
  if (request.method !== 'POST') return fail(405, 'Method not allowed');
  // Sign-in can come from a cookie, so only our own page may ask.
  if (request.headers.get('Origin') !== new URL(request.url).origin) return fail(403, 'Open this page on wellnest.services.');
  const challenge = String((await bodyOf(request)).challenge || '');
  if (!/^[a-f0-9]{64}$/.test(challenge)) return fail(400, 'Invalid request');
  await ready(env);
  const code = randomToken(32), now = Date.now();
  await env.DB.prepare('DELETE FROM ember_signins WHERE expires < ? OR user_id = ?').bind(now, user.id).run();
  await env.DB.prepare('INSERT INTO ember_signins (code, challenge, user_id, expires) VALUES (?, ?, ?, ?)').bind(await sha256(code), challenge, user.id, now + TTL).run();
  return json({ code });
}

// No sign-in: the code and the secret are the permission.
export async function handleEmberSession(request, env, { issueSession, gotrueUser, logSignIn }) {
  if (request.method !== 'POST') return fail(405, 'Method not allowed');
  if (await rateLimited(env, request, 'ember-session', 20, 600)) return fail(429, 'Too many requests');
  const { code, secret } = await bodyOf(request);
  if (!TOKEN.test(String(code)) || !TOKEN.test(String(secret))) return fail(400, 'Invalid request');
  await ready(env);
  // Gone as soon as it's tried, right or wrong
  const row = await env.DB.prepare('DELETE FROM ember_signins WHERE code = ? RETURNING challenge, user_id, expires').bind(await sha256(code)).first();
  if (!row || row.expires < Date.now() || row.challenge !== await sha256(secret)) return fail(401, 'This sign-in has expired. Start again in Ember.');
  const user = await env.DB.prepare('SELECT * FROM users WHERE id = ? AND confirmed_at IS NOT NULL').bind(row.user_id).first();
  if (!(await isAnalyticsAdmin(env, user))) return fail(403, 'Only site admins can do this.');
  const session = await issueSession(env, user);
  await logSignIn(env, request, user.id, session.refresh_token, 'ember');
  return json({ session, user: gotrueUser(user) });
}
