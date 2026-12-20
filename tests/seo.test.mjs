// Discoverability: one address per page, app routes answered properly, IndexNow.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import worker, { cleanAddress } from '../cloudflare/worker.js';
import { pageUrl, submitIndexNow, handleIndexNow, INDEXNOW_KEY } from '../cloudflare/seo.js';

// A stand-in for Cloudflare's static files: pages answer 200, the rest 404.
const PAGES = new Set(['/', '/about', '/pricing', '/free-tools', '/guides']);
const assets = { fetch: async req => {
  const p = new URL(req.url).pathname;
  if (p === '/sitemap.xml') return new Response('<urlset><url><loc>https://wellnest.services/</loc></url><url><loc>https://wellnest.services/about</loc></url></urlset>');
  return new Response(PAGES.has(p) ? '<p>page</p>' : '<p>404 app shell</p>', { status: PAGES.has(p) ? 200 : 404, headers: { 'Content-Type': 'text/html' } });
} };
const env = { ASSETS: assets };
const clean = p => cleanAddress(env, new URL('https://wellnest.services' + p));

test('every page has one address: variants redirect to it', async () => {
  assert.equal(await clean('/Pricing'), '/pricing');
  assert.equal(await clean('/PrivacyPolicy'), '/privacypolicy');
  assert.equal(await clean('/TermsOfService.html'), '/termsofservice');
  assert.equal(await clean('/free-tools.html'), '/free-tools');
  assert.equal(await clean('/index.html'), '/');
  assert.equal(await clean('/about/'), '/about');
  assert.equal(await clean('/some-folder/'), null);    // only served with the slash: left alone
  // old app addresses Google still visits
  for (const [from, to] of [['/home', '/'], ['/Landing', '/'], ['/CareTeam', '/care-circle'], ['/Journal', '/reflection'], ['/ChronicPain', '/chronic-pain'],
    ['/Emergency', '/emergency-plan'], ['/dashboardPainModal', '/dashboard'], ['/Asthma', '/asthma'], ['/Epilepsy', '/epilepsy'], ['/Dashboard', '/dashboard']])
    assert.equal(await clean(from), to, from);
  assert.equal(await clean('/asthma'), null);          // already right
  for (const ok of ['/', '/about', '/pricing', '/assets/index-X.js', '/api/auth/me', '/admin/edit', '/404.html', '/about.html?wn_preview=abcdefghijklmnopqrstu'])
    assert.equal(await clean(ok), null, ok);

  const res = await worker.fetch(new Request('https://wellnest.services/Pricing?utm_source=x'), env);
  assert.equal(res.status, 301);
  assert.equal(res.headers.get('Location'), 'https://wellnest.services/pricing?utm_source=x');
  const old = await worker.fetch(new Request('https://wellnest.services/wellnest-website/free-tools.html'), env);
  assert.equal(old.headers.get('Location'), 'https://wellnest.services/free-tools'); // one hop, not two
});

test('app-only pages answer 200; private ones stay out of search results', async () => {
  const dash = await worker.fetch(new Request('https://wellnest.services/dashboard'), env);
  assert.equal(dash.status, 200);
  assert.equal(dash.headers.get('X-Robots-Tag'), 'noindex');
  const tpl = await worker.fetch(new Request('https://wellnest.services/free-symptom-diary-template'), env);
  assert.equal(tpl.status, 301);
  assert.equal(tpl.headers.get('Location'), 'https://wellnest.services/symptom-diary-guide');
  assert.equal((await worker.fetch(new Request('https://wellnest.services/no-such-page'), env)).status, 404);
  const dev = await worker.fetch(new Request('https://wellnest.example.workers.dev/about'), env);
  assert.equal(dev.headers.get('X-Robots-Tag'), 'noindex');   // duplicate host kept out of search
});

test('site files use clean, lower-case page addresses', () => {
  const root = new URL('..', import.meta.url).pathname;
  const files = readdirSync(root).filter(f => /\.(html|txt|xml)$/.test(f));
  const bad = /(https:\/\/wellnest\.services\/|\/wellnest-website\/)(?!404\.html)[A-Za-z0-9-]+\.html\b|(https:\/\/wellnest\.services\/|\/wellnest-website\/)(Pricing|PrivacyPolicy|TermsOfService)\b/;
  for (const f of files) assert.doesNotMatch(readFileSync(root + f, 'utf8'), bad, f);
  const sitemap = readFileSync(root + 'sitemap.xml', 'utf8');
  const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);
  assert.equal(new Set(locs).size, locs.length, 'no duplicate sitemap entries');
  assert.equal(readFileSync(root + INDEXNOW_KEY + '.txt', 'utf8').trim(), INDEXNOW_KEY);
});

test('IndexNow: page addresses, submission and the admin endpoint', async () => {
  assert.equal(pageUrl('about.html'), 'https://wellnest.services/about');
  assert.equal(pageUrl('about/index.html'), 'https://wellnest.services/about');
  assert.equal(pageUrl('index.html'), 'https://wellnest.services/');
  assert.equal(pageUrl('admin/edit.html'), null);
  assert.equal(pageUrl('robots.txt'), null);

  const sent = [];
  globalThis.fetch = async (url, init) => { sent.push({ url: String(url), body: JSON.parse(init.body) }); return new Response('', { status: 202 }); };
  const r = await submitIndexNow(['https://wellnest.services/about', 'https://wellnest.services/about', 'https://evil.example/x']);
  assert.deepEqual(r, { submitted: 1, status: 202, ok: true, detail: undefined });
  assert.equal(sent[0].url, 'https://api.indexnow.org/indexnow');
  assert.deepEqual(sent[0].body, { host: 'wellnest.services', key: INDEXNOW_KEY, keyLocation: `https://wellnest.services/${INDEXNOW_KEY}.txt`, urlList: ['https://wellnest.services/about'] });

  const post = body => new Request('https://wellnest.services/api/seo/indexnow', { method: 'POST', body: JSON.stringify(body) });
  assert.equal((await handleIndexNow(post({}), env, { email: 'x@y.z' })).status, 403);
  const all = await (await handleIndexNow(post({}), { ...env, ADMIN_EMAILS: 'owner@example.com' }, { email: 'owner@example.com', role: 'admin' })).json();
  assert.equal(all.submitted, 2);                               // every sitemap page
  assert.deepEqual(sent.at(-1).body.urlList, ['https://wellnest.services/', 'https://wellnest.services/about']);
});

test("the app's own redirects to its .html pages are left alone", () => {
  const root = new URL('..', import.meta.url).pathname;
  const app = readdirSync(root + 'assets').filter(f => /^index-calendar-.*\.js$/.test(f)).map(f => readFileSync(root + 'assets/' + f, 'utf8')).join('');
  for (const slug of ['free-tools', 'free-medication-list', 'free-symptom-summary-maker'])
    assert.ok(app.includes(`path:\`/${slug}\`,element:(0,R.jsx)(Fb,{to:\`/${slug}.html\`})`), slug); // pointing them at themselves loops
  assert.doesNotMatch(app, /canonicalPath:`[^`]*(\.html|[A-Z])[^`]*`/);
});

test('large images: WebP to browsers that take it, the original otherwise, cached for a week', async () => {
  const files = { '/imported/a.png': ['PNG', 'image/png'], '/imported/a.webp': ['WEBP', 'image/webp'], '/imported/b.png': ['PNGB', 'image/png'] };
  const e = { ASSETS: { fetch: async req => { const f = files[new URL(req.url).pathname]; return f ? new Response(f[0], { headers: { 'Content-Type': f[1] } }) : new Response('nf', { status: 404 }); } } };
  const get = (p, accept) => worker.fetch(new Request('https://wellnest.services' + p, { headers: { Accept: accept } }), e);
  let r = await get('/imported/a.png', 'image/avif,image/webp,*/*');
  assert.equal(await r.text(), 'WEBP');
  assert.equal(r.headers.get('Content-Type'), 'image/webp');
  assert.equal(r.headers.get('Vary'), 'Accept');
  assert.match(r.headers.get('Cache-Control'), /max-age=604800/);
  r = await get('/imported/a.png', 'image/png,*/*');                       // e.g. link-preview bots
  assert.equal(await r.text(), 'PNG');
  assert.equal(r.headers.get('Vary'), 'Accept');
  r = await get('/imported/b.png', 'image/webp,*/*');                      // no smaller copy: original
  assert.equal(await r.text(), 'PNGB');
});

test('structured data: one block per page, valid, with share image and breadcrumbs', () => {
  const root = new URL('..', import.meta.url).pathname;
  const sitemap = readFileSync(root + 'sitemap.xml', 'utf8');
  for (const [, slug] of sitemap.matchAll(/<loc>https:\/\/wellnest\.services\/?([^<]*)<\/loc>/g)) {
    const file = (slug || 'index') + '.html', html = readFileSync(root + file, 'utf8');
    assert.equal((html.match(/id="wn-seo-extra"/g) || []).length, 1, file);
    for (const m of html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)) JSON.parse(m[1]);
    assert.match(html, new RegExp(`<meta property="og:image" content="https://wellnest\\.services/og/${slug || 'index'}\\.png" />`), file);
    assert.ok(readFileSync(root + 'og/' + (slug || 'index') + '.png').length > 1000, 'share image exists: ' + file);
    if (slug) assert.match(html, /"@type":"BreadcrumbList"/, file);
    assert.doesNotMatch(html, /favicon\.svg"\}/, file + ': PNG logo');
  }
});

// The homepage is the page Google crawls most; its footer must link to every
// content page in the sitemap, in the page and in the app's copy (the app
// redraws the page after loading). tools/footer-guides-links.py adds the row.
test('homepage links (page and app) reach every sitemap page', async () => {
  const { readFileSync } = await import('node:fs');
  const root = new URL('..', import.meta.url).pathname;
  const home = readFileSync(root + 'index.html', 'utf8');
  const app = readFileSync(root + home.match(/assets\/index[^"/]*\.js/)[0], 'utf8');
  const sitemap = readFileSync(root + 'sitemap.xml', 'utf8');
  const pages = [...sitemap.matchAll(/<loc>https:\/\/wellnest\.services(\/[^<]*)<\/loc>/g)].map(m => m[1]).filter(p => p !== '/');
  const inPage = new Set([...home.matchAll(/href="\/wellnest-website(\/[^"#?]*)"/g)].map(m => m[1].replace(/\.html$/, '')));
  // Deliberately not in the footer (removed at the owner's request).
  const unlinked = new Set(['/colour-quest']);
  const missing = pages.filter(p => !inPage.has(p) && !unlinked.has(p));
  assert.deepEqual(missing, [], 'homepage HTML has no link to: ' + missing.join(', '));
  for (const p of ['/pain-scale-chart', '/symptom-tracker-app', '/wellnest-vs-bearable', '/crps-symptoms-guide']) {
    assert.ok(app.includes('href:`' + p + '`'), 'app homepage has no link to ' + p);
  }
});

test('daily IndexNow job sends only new or changed pages, and remembers them', async () => {
  const { scheduledIndexNow } = await import('../cloudflare/seo.js');
  let xml = '<urlset><url><loc>https://wellnest.services/</loc><lastmod>2026-11-01</lastmod></url><url><loc>https://wellnest.services/about</loc><lastmod>2026-10-01</lastmod></url></urlset>';
  const store = {};
  const DB = { prepare: sql => ({
    bind: v => ({ run: async () => { store.indexnow_sent = v; } }),
    first: async () => store.indexnow_sent ? { value: store.indexnow_sent } : null,
  }) };
  const sentBodies = [];
  const realFetch = globalThis.fetch;
  globalThis.fetch = async (url, init) => { sentBodies.push(JSON.parse(init.body)); return new Response('', { status: 200 }); };
  try {
    const env = { DB, ASSETS: { fetch: async () => new Response(xml) } };
    assert.equal((await scheduledIndexNow(env)).submitted, 2);
    assert.equal((await scheduledIndexNow(env)).submitted, 0);   // nothing changed
    xml = xml.replace('2026-10-01', '2026-11-09');
    const r = await scheduledIndexNow(env);
    assert.equal(r.submitted, 1);
    assert.deepEqual(sentBodies.at(-1).urlList, ['https://wellnest.services/about']);
    assert.equal(sentBodies.length, 2);
  } finally { globalThis.fetch = realFetch; }
});

test('deployed cron backs off on 429, retries newest first and keeps unsent pages pending', async () => {
  const { runIndexNowCron } = await import('../cloudflare/seo.js');
  assert.match(readFileSync('cloudflare/entry.js', 'utf8'), /scheduled: runIndexNowCron/);
  const xml = Array.from({length: 7}, (_, i) => '<url><loc>https://wellnest.services/p' + i + '</loc><lastmod>2026-12-0' + (i+1) + '</lastmod></url>').join('');
  let value, job;
  const DB = {prepare: () => ({
    run: async () => {}, first: async () => ({value}),
    bind: v => ({run: async () => {value = v;}})
  })};
  const run = async () => {
    await runIndexNowCron({}, {DB, ASSETS:{fetch: async () => new Response(xml)}}, {waitUntil(p){ job = p; }});
    return job;
  };
  const calls = [], original = globalThis.fetch;
  globalThis.fetch = async (_, init) => {
    calls.push(JSON.parse(init.body).urlList);
    return new Response('', {status: calls.length === 1 ? 429 : 202, headers:{'Retry-After':'259200'}});
  };
  try {
    const start = Date.now();
    assert.equal((await run()).submitted, 0);
    assert.ok(JSON.parse(value).retryAt >= start + 259200000);
    await run();
    assert.equal(calls.length, 1);
    value = JSON.stringify({...JSON.parse(value), retryAt: 0});
    assert.equal((await run()).submitted, 5);
    assert.deepEqual(calls[1], calls[0]);
    assert.equal(calls[1][0], 'https://wellnest.services/p6');
    assert.equal((await run()).submitted, 2);
    assert.equal((await run()).submitted, 0);
    assert.equal(calls.length, 3);
  } finally { globalThis.fetch = original; }
});

test('OpenSEO verification file and canonical sitemap dates are valid', () => {
  const key = '5e09e4dd6e174c838e815750a4292e74';
  assert.equal(readFileSync(key + '.txt', 'utf8').trim(), key);
  const xml = readFileSync('sitemap.xml', 'utf8');
  const pages = [...xml.matchAll(/<loc>([^<]+)<\/loc>\s*<lastmod>([^<]+)<\/lastmod>/g)];
  assert.equal(pages.length, xml.split('<url>').length - 1);
  assert.equal(new Set(pages.map(m => m[1])).size, pages.length);
  for (const [,url,date] of pages) {
    assert.equal(new URL(url).origin, 'https://wellnest.services');
    assert.equal(new Date(date).toISOString().slice(0,10), date);
  }
});
