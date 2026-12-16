import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { publicHttpsRedirect } from '../cloudflare/seo.js';
import { stripBase } from '../cloudflare/sitepaths.js';
import { discovery } from '../tools/discovery.mjs';
import { trackerComparison } from '../tools/tracker-comparison.mjs';

const read = name => readFileSync(name, 'utf8');
const built = name => discovery(trackerComparison(stripBase(read(name)), name), name);

test('HTTP public pages permanently consolidate on HTTPS while retaining attribution', () => {
  for (const path of ['/', '/pain-scale-chart?utm_source=a%20b&x=1', '//example.org/']) {
    const url = new URL('http://wellnest.services' + path);
    for (const method of ['GET', 'HEAD']) {
      const result = publicHttpsRedirect(method, url);
      assert.equal(result.status, 301);
      assert.equal(result.headers.get('location'), 'https://wellnest.services' + path);
    }
    assert.equal(publicHttpsRedirect('POST', url), null);
  }
  for (const value of ['https://wellnest.services/', 'http://localhost/', 'http://wellnest.services/api/test', 'http://wellnest.services/admin']) {
    assert.equal(publicHttpsRedirect('GET', new URL(value)), null);
  }
});

test('signup and price links keep their own destinations on search landing pages', () => {
  for (const [, path] of read('sitemap.xml').matchAll(/<loc>https:\/\/wellnest\.services\/([^<]*)<\/loc>/g)) {
    const html = built((path || 'index') + '.html');
    // The landing page's Start free buttons open pricing (owner's choice).
    if (path) assert.doesNotMatch(html, /<a [^>]*href="\/pricing"[^>]*>(?:<span>)?Start (?:a )?free/, path);
    assert.doesNotMatch(html, /<a [^>]*href="\/signup"[^>]*>Pricing/, path);
  }
  assert.ok(built('crps-tracker.html').includes('href="/signup" class="cp-hero-trial"'));
  // The header free-start CTA goes directly to account creation; pricing stays separate.
  assert.ok(built('assets/wn-site-chrome-20261202e.js').includes('href="/login?mode=signup&amp;from_url=%2Fdashboard&amp;free=1">Start free'));
  assert.ok(built('index.html').includes('<title>WellNest | Chronic Health Tracker app for Chronic Illness</title>'));
  // Landing free-start CTAs go to account creation, while the pricing link remains available.
  const home = built('index.html');
  assert.doesNotMatch(home, /<a [^>]*href="\/signup"[^>]*>\s*(?:<span>)?(?:Start free|Sign up|Try WellNest free)/);
  assert.ok(home.includes('<a href="/login?mode=signup&amp;from_url=%2Fdashboard&amp;free=1">Start free</a>'));
  assert.ok(home.includes('<a href="/pricing">Pricing</a>'));
});

test('weekly printable, report preview and signup survive hydration', () => {
  const app = built('assets/index-calendar-20261117-wn3.js');
  assert.ok(app.includes('function xv(e,t){return`/signup`}'));
  assert.ok(app.includes('Start my free diary →'));
  assert.ok(app.includes('href:`/pricing`,children:`View plans and renewal terms`'));
  assert.ok(app.includes('destination:`signup`,placement:`pain_scale_chart`'));
  assert.ok(read('seven-day-pain-diary.pdf').startsWith('%PDF-'));
  for (const suffix of ['.html', '/index.html']) {
    const chart = built('pain-scale-chart' + suffix);
    const demo = built('chronic-pain-diary' + suffix);
    for (const text of ['Free printable pain scale chart (0–10)', '/pain-scale-chart-0-10.pdf', '/seven-day-pain-diary.pdf', 'Try a digital entry free']) {
      assert.ok(chart.includes(text) && app.includes(text), text);
    }
    assert.ok(demo.includes('href="/signup">Start a free account'));
    assert.ok(demo.includes('Chronic pain tracker<br/>') && app.includes('`Chronic pain tracker`'));
    assert.ok(!demo.includes('wn-cpd-20261206a.js'));
  }
});

test('page stats distinguish signup from login without retaining form parameters', () => {
  const events = [];
  const location = new URL('https://wellnest.services/login?mode=signup&token=private');
  const context = {
    location, navigator: {}, URLSearchParams, crypto,
    document: {addEventListener() {}}, window: {addEventListener() {}},
    history: {replaceState() {}, pushState() {}}, setTimeout: fn => fn(),
    fetch: (_, {body}) => { events.push(JSON.parse(body)); return Promise.resolve(); },
  };
  const stats = read('tools/wn-stats.js');
  runInNewContext(stats, context);
  context.history.replaceState();
  location.search = '?mode=login';
  context.history.pushState();
  location.search = '?mode=signup';
  context.history.replaceState();
  context.navigator.globalPrivacyControl = true;
  runInNewContext(stats, context);
  assert.deepEqual(events.map(e => e.p), ['/signup', '/login', '/signup']);
  assert.ok(!JSON.stringify(events).includes('private'));
});
