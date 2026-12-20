// Preserve the existing service entrypoint used by Doodleverse email sign-in.
export { ScribblesphereMailer } from './doodleverse-mailer.js';
import worker from './worker.js';
import { publicHttpsRedirect, scheduledIndexNow } from './seo.js';
import { handleOutreach } from './outreach.js';
import { corsHeaders, fail } from './lib.js';
import { handleSiteQuestion } from './site-questions.js';
import { handleUnsubscribe } from './email.js';
import { shouldLog, startSync, finishSync, failSync, handleSyncLog } from './synclog.js';

// Pass a request to the main Worker, recording account backup traffic in the sync log.
async function logged(request, env, ctx, url) {
  if (!shouldLog(request, url)) return worker.fetch(request, env, ctx);
  const requestText = request.method === 'GET' || request.method === 'HEAD' ? '' : await request.clone().text().catch(() => '');
  const entry = await startSync(env, request, url, requestText);
  const started = Date.now();
  let response;
  try {
    response = await worker.fetch(request, env, ctx);
  } catch (error) {
    await failSync(env, entry, error, Date.now() - started);
    throw error;
  }
  const done = finishSync(env, entry, requestText, response.clone(), Date.now() - started);
  if (ctx?.waitUntil) ctx.waitUntil(done); else await done;
  return response;
}

// Baseline browser security headers for every response, unless a route sets its own.
// HSTS tells browsers to use HTTPS for a year (no subdomains, no preload list).
const SECURITY_HEADERS = {
  'Strict-Transport-Security': 'max-age=31536000',
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'X-Frame-Options': 'SAMEORIGIN',
};

export function withSecurityHeaders(response, url) {
  if (!response || response.status === 101 || response.webSocket) return response;
  const out = new Response(response.body, response);
  for (const [key, value] of Object.entries(SECURITY_HEADERS)) {
    if (key === 'Strict-Transport-Security' && url.protocol !== 'https:') continue;
    if (!out.headers.has(key)) out.headers.set(key, value);
  }
  // Brand images can be fetched by other sites (directory listings, press).
  if (url.pathname.startsWith('/assets/brand/')) out.headers.set('Access-Control-Allow-Origin', '*');
  return out;
}

export default {
  ...worker,
  // Override the legacy bundled cron so the deployed job uses the tested source.
  async scheduled(event, env, ctx) {
    await env.DB.prepare('CREATE TABLE IF NOT EXISTS config (key TEXT PRIMARY KEY, value TEXT NOT NULL)').run();
    ctx.waitUntil(scheduledIndexNow(env));
  },
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    return withSecurityHeaders(await route(request, env, ctx, url), url);
  },
};

async function route(request, env, ctx, url) {
    const redirect = publicHttpsRedirect(request.method, url);
    if (redirect) return redirect;
    if (['GET', 'HEAD'].includes(request.method) && /^\/auth\/signup\/?$/.test(url.pathname)) {
      url.pathname = '/login';
      url.searchParams.set('mode', 'signup');
      return Response.redirect(url, 302);
    }
    if (url.pathname === '/api/unsubscribe') {
      try { return await handleUnsubscribe(request, env); } catch (e) { console.error('unsubscribe', e); return new Response('Please try again in a moment.', { status: 503 }); }
    }
    if (url.pathname === '/api/site-question') {
      try { return await handleSiteQuestion(request, env); } catch (e) { console.error('site question', e); return fail(503, 'Your question could not be sent. Please try again.'); }
    }
    if (url.pathname === '/api/admin/sync-log' && request.method === 'GET') {
      try { return await handleSyncLog(request, env); } catch { return fail(503, 'Unable to load the sync log.'); }
    }
    if (url.pathname !== '/api/outreach/leads') return logged(request, env, ctx, url);
    const cors = corsHeaders(request);
    if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors });
    let response;
    try {
      // Authenticate through the production Worker's existing session handling.
      const identityUrl = new URL('/api/auth/me', url);
      const identity = await worker.fetch(new Request(identityUrl, { headers: request.headers }), env, ctx);
      if (!identity.ok) return identity;
      response = await handleOutreach(request, env, await identity.json());
    } catch {
      response = fail(503, 'Unable to load or save leads. Please try again.');
    }
    const headers = new Headers(response.headers);
    for (const [key, value] of Object.entries(cors)) headers.set(key, value);
    return new Response(response.body, { status: response.status, headers });
}
