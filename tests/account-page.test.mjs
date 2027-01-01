import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync, mkdtempSync, rmSync } from 'node:fs';
import { createServer } from 'node:http';
import { once } from 'node:events';
import { tmpdir } from 'node:os';
import { extname, join } from 'node:path';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { stripBase } from '../cloudflare/sitepaths.js';
import { publicOnlyScripts, LOADER } from '../cloudflare/outside-scripts.js';
import worker from '../cloudflare/worker.js';
import { accountLoading } from '../tools/plan-details.mjs';
import { signupCallback, SIGNIN_ASSET } from '../tools/signup-callback.mjs';
import { trialLinks } from '../tools/trial-links.mjs';
import { accountPage } from '../tools/account-page.mjs';

const read = file => stripBase(readFileSync(file, 'utf8'));
const fallback = publicOnlyScripts([trialLinks, signupCallback, accountLoading].reduce(
  (text, step) => step(text, '404.html'), read('404.html')).replace('</head>', '<script defer src="/wn-stats.js"></script></head>'));
const page = accountPage(fallback);
const app = 'assets/index-calendar-20261117-wn3.js';

test('direct account routes skip homepage assets, keep the form, and preload its exact module', () => {
  assert.ok(page.length < fallback.length / 3);
  assert.doesNotMatch(page, /wn-hero-|hb-hero-copy|wn-home-faq|wn-home-entity|wn-landing-art|rel="canonical"/);
  assert.ok(page.includes('href="/assets/' + SIGNIN_ASSET + '"'));
  assert.ok(signupCallback(read(app), app).includes('./' + SIGNIN_ASSET));
  for (const part of ['Your account | WellNest', '/contact', '/wn-stats.js', LOADER, 'wn-login-20261202a.js',
    'window.__WN_IDENTITY__', 'wn-trial-links.js', 'wn-site-chrome-', '/assets/' + app.slice(7)]) {
    assert.ok(page.includes(part));
  }
  assert.ok(page.includes('var ok = location.origin === L ? true : null;'));
  assert.throws(() => accountPage(fallback.replace('id="wn-account-start"', '')), /Review account/);
  for (const [, path] of page.matchAll(/(?:href|src)="\/(assets\/[^"?]+)/g)) assert.ok(existsSync(path), path);
});

test('signup and login retain noindex on a direct asset and the original fallback', async () => {
  for (const path of ['/signup?free=1', '/login?mode=signup', '/login']) {
    for (const direct of [true, false]) {
      const env = { ASSETS: { fetch: () => new Response(direct ? page : fallback, {
        status: direct ? 200 : 404, headers: { 'Content-Type': 'text/html' }
      }) } };
      const res = await worker.fetch(new Request('https://wellnest.services' + path), env);
      assert.equal(res.status, 200);
      assert.equal(res.headers.get('X-Robots-Tag'), 'noindex');
      if (direct) assert.equal(res.headers.get('Cache-Control'), 'private, no-store');
      const html = await res.text();
      assert.match(html, /name="robots" content="noindex/);
      assert.doesNotMatch(html, /rel="canonical"/);
      assert.match(html, /wn-account-start/);
    }
  }
});

// No real accounts or mail. Load the real React app and provider form locally.
// External network loads are blocked and the identity endpoints are fixtures.
async function journey() {
  const check = (value, reason) => { if (!value) throw Error(reason); };
  const tick = () => new Promise(resolve => setTimeout(resolve, 50));
  async function open(path, width) {
    const frame = document.createElement('iframe');
    frame.width = width;
    frame.height = 1160;
    frame.src = path;
    const ready = new Promise(resolve => frame.onload = resolve);
    document.body.append(frame);
    await ready;
    const doc = frame.contentDocument;
    for (let i = 0; i < 80 && !doc.querySelector('.si-btn-primary:enabled'); i++) await tick();
    check(doc.querySelector('.si-btn-primary:enabled'), 'Form unavailable at ' + path);
    return doc;
  }
  try {
    const form = await open('/signup?from_url=%2Fdashboard&free=1', 375);
    check(form.querySelector('.si-title').textContent === 'Create your account', 'Wrong signup mode');
    check(form.querySelector('.wn-login-marketing') && !form.querySelector('.wn-login-marketing :checked'), 'Marketing choice');
    check(form.querySelector('.si-providers')?.textContent.includes('Google'), 'Missing Google');
    check(form.querySelector('.si-card').getBoundingClientRect().right <= 376, 'Mobile overflow');
    // The waves slide by transform, so they are not redrawn every frame, and hold still while someone types.
    const waves = () => form.getAnimations().filter(a => a.effect.target?.closest?.('.si-waves'));
    check(waves().length === 3 && waves().every(a => a.effect.getKeyframes().every(k => 'transform' in k)), 'Wave strips slide');
    check(form.querySelector('.si-waves').offsetWidth > 0 && form.documentElement.scrollWidth <= 376, 'Waves stay in the banner');
    form.querySelector('#si-email').focus();
    check(form.activeElement.id !== 'si-email' || !form.querySelector('#si-email').matches(':focus') ||
      waves().every(a => a.playState === 'paused'), 'Waves pause while typing');
    const retry = [...form.querySelectorAll('button')].find(b => b.textContent.includes('Need a new confirmation'));
    check(retry?.offsetWidth > 0, 'Resend link not visible');
    retry.click();
    await tick();
    check(!form.querySelector('#si-password') && form.querySelector('#si-email'), 'Expected only email');
    const expired = await open('/login#confirmation_token=fictional', 1024);
    check(expired.querySelector('.si-title').textContent === 'Get a new link' &&
      expired.querySelector('#si-email') && !expired.querySelector('#si-password'), 'Expired link recovery');
    document.body.textContent = 'account passed';
  } catch (error) { document.body.textContent = error.message; }
}

const chrome = ['/usr/bin/google-chrome', '/usr/bin/chromium-browser',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'].find(existsSync);
test('mobile signup and expired email recovery work in the account shell', { skip: !chrome }, async () => {
  const profile = mkdtempSync(join(tmpdir(), 'wn-signup-'));
  const requests = [];
  const server = createServer((req, res) => {
    const path = new URL(req.url, 'http://127.0.0.1').pathname;
    const send = (type, body, status = 200) => {
      res.writeHead(status, { 'Content-Type': type });
      res.end(body);
    };
    res.setHeader('Content-Security-Policy', "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; form-action 'none'");
    if (path === '/check') return send('text/html', '<!doctype html><body><script>(' + journey.toString() + ')()</script>');
    if (path === '/login' || path === '/signup') {
      return send('text/html; charset=utf-8', page.replace('L = "https://wellnest.services"', 'L = location.origin'));
    }
    if (path.startsWith('/api/_identity/')) {
      requests.push(path);
      if (path.endsWith('/settings')) return send('application/json', '{"external":{"email":true,"google":true},"disable_signup":false,"autoconfirm":false}');
      if (path.endsWith('/verify')) return send('application/json', '{"msg":"This confirmation link has expired or was already used. Request a new email or sign in if you’ve already confirmed."}', 404);
    }
    if (path === '/wn-trial-links.js') return send('text/javascript', read('tools/wn-trial-links.js'));
    const file = path.slice(1);
    const type = { '.css': 'text/css', '.js': 'text/javascript', '.woff2': 'font/woff2' }[extname(file)];
    if (type && /^(assets|landing)\/(?:[\w-]+\/)*[\w.-]+$/.test(file) && existsSync(file)) {
      return send(type, file === app ? signupCallback(read(app), app) : readFileSync(file));
    }
    send('text/plain', 'Not found', 404);
  });
  try {
    server.listen(0, '127.0.0.1');
    await once(server, 'listening');
    const { stdout } = await promisify(execFile)(chrome, ['--headless','--disable-gpu','--no-first-run','--disable-background-networking',
      '--hide-scrollbars','--user-data-dir=' + profile,'--virtual-time-budget=20000','--dump-dom',
      'http://127.0.0.1:' + server.address().port + '/check'], { timeout: 40000 });
    assert.equal(stdout.match(/<body>([\s\S]*?)<\/body>/)?.[1].slice(0, 180), 'account passed', requests.join(', '));
    assert.equal(requests.filter(p => p.endsWith('/verify')).length, 1);
    assert.equal(requests.filter(p => /\/(signup|resend)$/.test(p)).length, 0);
  } finally {
    server.close();
    server.closeAllConnections();
    rmSync(profile, { recursive: true, force: true });
  }
});
