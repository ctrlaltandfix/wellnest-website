import test from 'node:test';
import assert from 'node:assert/strict';
import { execFile } from 'node:child_process';
import { once } from 'node:events';
import { existsSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { createServer } from 'node:http';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { promisify } from 'node:util';
import { stripBase } from '../cloudflare/sitepaths.js';
import { discovery } from '../tools/discovery.mjs';
import { homepage } from '../tools/homepage.mjs';
import { trackerComparison } from '../tools/tracker-comparison.mjs';

// Exercise the new design even when the live switch is off. Preserve media
// queries and stylesheet order, but leave app scripts and analytics out.
function fixture() {
  const file = 'index.html';
  const source = stripBase(readFileSync(file, 'utf8'));
  const html = homepage(discovery(trackerComparison(source, file), file), file, true);
  const links = html.match(/<link rel="stylesheet"[^>]*href="\/assets\/[^"]+"[^>]*>/g);
  assert.ok(links.some(link => link.includes('/assets/wn-home-calm.css')));
  const body = html.slice(html.indexOf('<div id="root">'), html.indexOf('<section id="wn-story"'));
  assert.ok(body.includes('class="wn-feature-list"'));
  return '<!doctype html><meta charset="utf-8">' + links.join('') +
    '<style>*, *::before, *::after { animation:none!important; transition:none!important }</style>' +
    body.replace(/<script\b[\s\S]*?<\/script>/g, '') + '</div></div>';
}

async function measure() {
  const errors = [];
  await Promise.all([320, 390, 768, 1024, 1440, 2560].map(async width => {
    const frame = document.createElement('iframe');
    frame.width = width;
    frame.height = 900;
    frame.src = '/home';
    const loaded = new Promise(resolve => { frame.onload = resolve; });
    document.body.append(frame);
    await loaded;
    const doc = frame.contentDocument;
    const get = selector => doc.querySelector(selector);
    const check = (ok, message) => { if (!ok) errors.push(width + 'px ' + message); };
    function fits(selector) {
      const el = get(selector);
      if (!el) throw Error('missing ' + selector);
      const r = el.getBoundingClientRect();
      check(r.height > 0 && r.width > 0 && r.left >= -1 && r.right <= width + 1 &&
        el.scrollWidth <= el.clientWidth + 1 && frame.contentWindow.getComputedStyle(el).visibility === 'visible',
        selector + ' bounds ' + [r.left, r.right, r.height].map(Math.round) +
        ', content ' + el.scrollWidth + '/' + el.clientWidth);
      return r;
    }
    try {
      await doc.fonts.ready;
      check([...doc.fonts].some(f => f.status === 'loaded'), 'local fonts failed to load');
      check(get('link[href*="wn-home-calm.css"]')?.sheet, 'missing calm stylesheet');
      const heading = fits('#hb-main h1');
      const lead = fits('.hb-hero-lead');
      const start = '.hb-hero-primary-actions .hb-button';
      const tour = '.hb-hero-demo-link';
      const a = fits(start), b = fits(tour);
      const target = new URL(get(start).href);
      check(target.pathname === '/signup' && target.searchParams.get('free') === '1' &&
        target.searchParams.get('from_url') === '/dashboard', 'trial destination ' + target.href);
      check(get(tour).pathname === '/chronic-illness-tracker' && get(tour).getAttribute('aria-haspopup') === 'dialog',
        'tour fallback ' + get(tour).href);
      check(heading.bottom <= lead.top + 1 && lead.bottom <= a.top + 1, 'hero copy overlaps trial');
      check(a.height >= 44 && b.height >= 44 && (a.right <= b.left || a.bottom <= b.top),
        'trial and tour overlap or are too short ' + [a.height, b.height]);
      const terms = fits('.hb-hero-risk');
      check(terms.top >= Math.max(a.bottom, b.bottom) - 1, 'trial terms overlap actions');
      for (const [i, label] of ['30 days of Premium', 'No credit card required'].entries()) {
        const selector = '.hb-hero-risk > span:nth-child(' + (i + 1) + ')';
        fits(selector);
        check(get(selector).textContent.trim() === label, 'missing ' + label);
      }
      // Mirror the selected state from React to check all five layouts on
      // first paint, including the longer seizure and medication examples.
      const tabs = [...doc.querySelectorAll('.hb-fc-tabs [role="tab"]')];
      check(tabs.length === 5, 'expected five preview tabs, got ' + tabs.length);
      fits('.hb-fc-tabs');
      for (const tab of tabs) {
        const id = '#' + tab.getAttribute('aria-controls');
        for (const item of tabs) {
          const active = item === tab;
          const panel = doc.getElementById(item.getAttribute('aria-controls'));
          item.classList.toggle('is-active', active);
          item.setAttribute('aria-selected', active);
          panel.classList.toggle('is-active', active);
          panel.setAttribute('aria-hidden', !active);
        }
        fits('#' + tab.id);
        fits(id);
        const panels = fits('.hb-fc-panels');
        const title = fits(id + ' .hb-fc-title');
        const action = fits(id + ' .hb-fc-btn');
        check(title.bottom <= action.top && action.bottom <= panels.bottom + 1,
          id + ' title/action/panel bounds ' + [title.bottom, action.top, action.bottom, panels.bottom]);
      }
      const benefits = fits('.wn-explanation h2');
      check(benefits.top >= terms.bottom - 1, 'benefits overlap the offer');
      for (const screen of ['chronic-pain', 'medications', 'appointments', 'expenses']) {
        const selector = '.wn-feature-list a[data-screen="' + screen + '"]';
        const link = fits(selector);
        check(link.top >= benefits.bottom - 1 && link.height >= 44 && get(selector).hasAttribute('href'),
          screen + ' shortcut missing a usable link below the heading');
      }
      const create = fits('.wn-create-pdf'), sample = fits('.wn-sample');
      check(Math.abs(create.height - sample.height) <= 1, 'PDF action heights');
      if (create.right < sample.left) check(Math.abs(create.top - sample.top) <= 1, 'PDF actions align');
      check(doc.documentElement.scrollWidth <= width + 1, 'page width ' + doc.documentElement.scrollWidth);
    } catch (error) {
      check(false, error.message);
    }
  }));
  document.body.textContent = errors.join(' | ') || 'layout passed';
}

const chrome = ['/usr/bin/google-chrome', '/usr/bin/chromium-browser'].find(existsSync);
test('calm homepage keeps the offer, feature links and all preview states readable', { skip: !chrome }, async () => {
  const page = fixture();
  // Serve fonts and styles from the same origin so Chrome uses the site fonts.
  const server = createServer((req, res) => {
    const path = new URL(req.url, 'http://127.0.0.1').pathname;
    res.setHeader('Content-Security-Policy', "default-src 'none'; script-src 'unsafe-inline'; frame-src 'self'; style-src 'self' 'unsafe-inline'; font-src 'self'; img-src data:");
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    if (path === '/') return res.end('<!doctype html><body><script>(' + measure + ')()</script>');
    if (path === '/home') return res.end(page);
    if (!/^\/(assets\/[\w-]+\.css|landing\/fonts\/[\w-]+\.woff2)$/.test(path) || !existsSync(path.slice(1))) {
      return res.writeHead(404).end();
    }
    res.setHeader('Content-Type', path.endsWith('.css') ? 'text/css; charset=utf-8' : 'font/woff2');
    res.end(readFileSync(path.slice(1)));
  });
  const profile = mkdtempSync(join(tmpdir(), 'wn-calm-'));
  try {
    server.listen(0, '127.0.0.1');
    await once(server, 'listening');
    const { stdout } = await promisify(execFile)(chrome, ['--headless', '--disable-gpu', '--no-first-run',
      '--disable-background-networking', '--hide-scrollbars', '--user-data-dir=' + profile,
      '--virtual-time-budget=8000', '--dump-dom', 'http://127.0.0.1:' + server.address().port + '/'],
      { timeout: 30000 });
    assert.equal(stdout.match(/<body>([\s\S]*?)<\/body>/)?.[1].slice(0, 2400), 'layout passed');
  } finally {
    server.close();
    server.closeAllConnections();
    rmSync(profile, { recursive: true, force: true });
  }
});

test('the homepage switch covers both shells, app navigation, copy and playback', () => {
  const build = (file, calm) => homepage(discovery(trackerComparison(stripBase(readFileSync(file, 'utf8')), file), file), file, calm);
  const style = 'wn-home-calm.css?v=2';
  for (const calm of [false, true]) {
    for (const file of ['index.html', '404.html', 'assets/wn-landing-boost-loader-20261212a.js']) {
      const html = build(file, calm);
      assert.equal(html.split(style).length - 1, Number(calm), file);
      if (calm) assert.ok(html.indexOf(style) > html.indexOf('wn-home-phone-20261216.css'));
      if (file.endsWith('.js')) assert.equal(html.includes('let paused = true;'), calm);
      else assert.equal(html.includes('Bring a clear record of your flare-ups'), calm);
    }
    const app = build('assets/index-calendar-20261117-wn3.js', calm);
    assert.equal(app.includes('const [paused,setPaused]=p.useState(true);'), calm);
    assert.equal(app.includes('Bring a clear record of your flare-ups'), calm);
    assert.ok(app.includes('onClick:()=>setPaused(value=>!value)'));
  }
});
