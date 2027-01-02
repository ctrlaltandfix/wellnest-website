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

// tools/trial-links.mjs then sends these to sign-up (tests/trial-links.test.mjs).
test('all Start free links on public pages open pricing before the trial link step', () => {
  const pages = [...read('sitemap.xml').matchAll(/<loc>https:\/\/wellnest\.services\/([^<]*)<\/loc>/g)].map(match => match[1] || 'index');
  pages.push('founding-members', '404');
  for (const path of new Set(pages)) {
    const html = built(path + '.html');
    for (const [, attributes, body] of html.matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a>/gi)) {
      const label = body.replace(/<[^>]*>/g, '').trim();
      if (/^start (?:a )?free\b/i.test(label)) {
        const href = attributes.match(/href="([^"]+)"/)?.[1];
        assert.equal(new URL(href, 'https://wellnest.services').pathname, '/pricing', `${path}: ${label}`);
      }
    }
    assert.doesNotMatch(html, /<a [^>]*href="\/signup"[^>]*>Pricing/, path);
  }
  assert.ok(built('crps-tracker.html').includes('href="/pricing" class="cp-hero-trial"'));
  assert.ok(built('assets/wn-site-chrome-20261202e.js').includes('href="/pricing">Start free'));
  assert.ok(built('index.html').includes('<title>Chronic Illness Tracker &amp; Symptom Diary | WellNest</title>'));
  assert.ok(built('index.html').includes('<a href="/pricing">Start free</a>'));
});

test('comparison summaries, source note and AI facts stay aligned in generated output', () => {
  const oldPreviewAside = 'No account or payment card for the preview. The full app is free for 30 days with no card needed; after that, logging stays free and Premium is AU$4.99/month or AU$44.99/year.';
  const currentPreviewAside = 'No account or payment card for the preview. The full app is free for 30 days with no card needed; after that, logging stays free and Premium is optional; see the pricing page for current terms.';
  const oldPriceCopy = 'Optional Premium costs AU$4.99/month or AU$44.99/year.';
  const oldPreviewPriceCopy = 'Premium is AU$4.99/month or AU$44.99/year.';
  const comparison = built('best-chronic-illness-tracker-apps.html');
  assert.equal(comparison, built('best-chronic-illness-tracker-apps/index.html'));
  assert.equal(read('best-chronic-illness-tracker-apps.html').split(oldPreviewAside).length - 1, 1);
  assert.equal(read('assets/index-calendar-20261117-wn3.js').split(oldPreviewAside).length - 1, 1);
  assert.equal(comparison.split(currentPreviewAside).length - 1, 1);
  assert.equal(read('best-chronic-illness-tracker-apps.html').split(oldPriceCopy).length - 1, 2);
  assert.equal(read('assets/index-calendar-20261117-wn3.js').split(oldPriceCopy).length - 1, 1);
  const rows = [...comparison.matchAll(/<tr><td>([^<]+)<\/td>/g)].map(([, name]) => name);
  assert.deepEqual(rows, [
    'WellNest', 'Visible', 'Human Health', 'Chronic Insights', 'Flaredown',
    'Bearable', 'Guava', 'Rox', 'Manage My Pain', 'CareClinic',
  ]);
  assert.ok(comparison.includes("Human Health's official product page describes a free chronic-illness symptom tracker."));
  assert.ok(comparison.includes("Bearable's official page describes symptom and mood tracking, reports, and correlations or patterns across tracked information."));
  assert.ok(comparison.includes('reviewed 16 December 2026'));
  assert.ok(comparison.includes('not independent product testing'));
  assert.ok(comparison.includes('Other competitor feature, plan, export and platform details retain earlier review dates'));
  assert.ok(comparison.includes('This comparison is published by WellNest, which is included.'));
  assert.ok(comparison.includes('href="https://www.human.health/"'));
  assert.ok(comparison.includes('href="https://bearable.app/"'));
  assert.ok(comparison.includes('Premium is optional; see the pricing page for current terms.'));
  assert.doesNotMatch(comparison, /AU\$4\.99\/month|AU\$44\.99\/year/);

  const guide = built('chronic-health-tracker-guide.html');
  assert.ok(guide.includes('href="/best-chronic-illness-tracker-apps#tracker-comparison"'));
  const app = built('assets/index-calendar-20261117-wn3.js');
  assert.ok(app.includes("Bearable's official page describes symptom and mood tracking"));
  assert.ok(app.includes('Free symptom tracking for chronic illness'));
  assert.equal(app.split(currentPreviewAside).length - 1, 1);
  assert.equal(app.split(oldPreviewAside).length - 1, 0);
  assert.equal(app.split(oldPriceCopy).length - 1, 0);
  assert.equal(app.split(oldPreviewPriceCopy).length - 1, 1);
  assert.ok(app.includes('A free account includes 30 days of Premium without a card. After that, logging stays free and Premium is AU$4.99/month or AU$44.99/year.'));

  const llms = read('llms.txt') + read('llms-full.txt');
  assert.doesNotMatch(llms, /A?U?\$4\.99|A?U?\$44\.99/);
  assert.ok(llms.includes('30 days of Premium'));
  assert.ok(read('llms-full.txt').includes('checkout may start billing immediately'));
});

test('weekly printable, report preview and signup survive hydration', () => {
  const app = built('assets/index-calendar-20261117-wn3.js');
  assert.ok(app.includes('function xv(e,t){return`/pricing`}'));
  assert.ok(app.includes('Start my free diary →'));
  assert.ok(app.includes('href:`/pricing`,children:`View plans and renewal terms`'));
  assert.ok(app.includes('destination:`pricing`,placement:`pain_scale_chart`'));
  assert.ok(read('seven-day-pain-diary.pdf').startsWith('%PDF-'));
  for (const suffix of ['.html', '/index.html']) {
    const chart = built('pain-scale-chart' + suffix);
    const demo = built('chronic-pain-diary' + suffix);
    const title = 'Free Printable Pain Scale Chart (0–10) and 7-Day Diary PDF';
    assert.ok(chart.includes('<title>' + title + '</title>'));
    assert.ok(chart.includes('"name":"' + title + '"'));
    for (const text of [title, 'Print a 7-day pain diary or try a digital entry without signing up.', 'Free printable pain scale chart (0–10)', '/pain-scale-chart-0-10.pdf', '/seven-day-pain-diary.pdf', 'Try a digital entry free']) {
      assert.ok(chart.includes(text) && app.includes(text), text);
    }
    assert.ok(demo.includes('href="/pricing">Explore plans'));
    assert.ok(demo.includes('class="demo-primary" href="/pricing">Compare plans'));
    assert.ok(chart.includes('href="/chronic-pain-diary#wd-workspace"'));
    assert.ok(app.includes('href:`/chronic-pain-diary#wd-workspace`,children:`Try a digital entry free'));
    assert.ok(app.includes('className:`demo-primary`,href:n,onClick:te,children:[`Compare plans'));
    assert.ok(demo.includes('Chronic pain tracker<br/>') && app.includes('`Chronic pain tracker`'));
    for (const label of ['Track pain and flares', 'See patterns over time', 'Prepare for your specialist', 'one WellNest account', 'With Premium, export a dated PDF pain report']) {
      assert.ok(demo.includes(label) && app.includes(label), label);
    }
    assert.ok(demo.indexOf('wn-pain-heading') < demo.indexOf('id="wd-workspace"'));
    assert.ok(demo.includes('href="#wd-workspace"') && demo.includes('href="/wellnest-sample-pain-report.pdf"'));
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

test('Australian GP examples and chart links survive startup with current article dates', () => {
  const app = built('assets/index-calendar-20261117-wn3.js');
  for (const suffix of ['.html', '/index.html']) {
    for (const [slug, phrase] of [['chronic-health-tracker-guide', 'For an Australian GP appointment'], ['pain-scale-chart', 'Keep a pain diary for your next GP visit']]) {
      const page = built(slug + suffix);
      assert.ok(page.includes(phrase) && app.includes(phrase), slug + suffix);
      const date = read('sitemap.xml').split('/' + slug + '</loc>')[1].match(/<lastmod>([^<]+)/)[1];
      assert.ok(page.includes('"dateModified":"' + date + '"'), slug + suffix);
    }
  }
});

test('pain diary hero and interactive preview fit phone and desktop widths', async t => {
  const { existsSync, mkdtempSync, writeFileSync, rmSync } = await import('node:fs');
  const { execFileSync } = await import('node:child_process');
  const { pathToFileURL } = await import('node:url');
  const { tmpdir } = await import('node:os');
  const chrome = '/usr/bin/google-chrome';
  if (!existsSync(chrome)) return t.skip('Chrome unavailable');
  const dir = mkdtempSync(tmpdir() + '/wn-diary-');
  try {
    const html = built('chronic-pain-diary.html');
    const styles = [...html.matchAll(/href="\/(assets\/[^"?]+\.css)/g)].map(([,p]) =>
      '<link rel="stylesheet" href="' + pathToFileURL(p).href + '">').join('');
    const body = html.slice(html.indexOf('<div id="root">'), html.indexOf('</main>') + 7)
      .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '');
    const fixture = '<!doctype html><meta charset="utf-8">' + styles + body;
    const check = `<script>
      const errors = [];
      for (const w of [320,390,768,1024,1440]) {
        const frame = document.body.appendChild(document.createElement('iframe'));
        frame.width = w;
        frame.height = 5000;
        const doc = frame.contentDocument;
        doc.write(${JSON.stringify(fixture)});
        doc.close();
      }
      window.onload = async () => {
        for (const frame of document.querySelectorAll('iframe')) {
          const d = frame.contentDocument;
          await d.fonts.ready;
          for (const sel of ['.wd-hero','.wn-pain-grid','.demo-tabs','.demo-card']) {
            const el = d.querySelector(sel);
            if (!el?.offsetWidth || el.scrollWidth > el.clientWidth+1 || el.getBoundingClientRect().right > +frame.width+1)
              errors.push(frame.width + sel);
          }
        }
        document.body.textContent = errors.join(' ') || 'diary fits';
      };
    </script>`;
    writeFileSync(dir + '/test.html', '<!doctype html><body>' + check);
    const out = execFileSync(chrome, ['--headless','--disable-gpu','--no-first-run','--hide-scrollbars',
      '--user-data-dir=' + dir, '--virtual-time-budget=6000','--dump-dom',pathToFileURL(dir + '/test.html').href],
      {encoding:'utf8',timeout:90000,maxBuffer:4000000});
    assert.ok(out.includes('<body>diary fits</body>'), out.slice(-350));
  } finally { rmSync(dir, {recursive:true,force:true,maxRetries:10,retryDelay:200}); }
});

test('after generating a PDF, signup and feedback links use only fixed public values', () => {
  const app = built('assets/index-calendar-20261117-wn3.js');
  const ready = app.split('className:`demo-report-ready`')[1].split('className:`demo-share-public`')[0];
  assert.ok(ready.includes('won’t transfer to your account'));
  assert.ok(ready.includes('href:`/signup?from_url=%2Fdashboard&free=1`'));
  assert.ok(ready.includes('`wellnest_demo_to_signup`,{placement:`after_report`}'));
  assert.ok(!ready.includes('/pricing'));
  const feedback = app.split('className:`demo-feedback-inline`')[1].split('className:`demo-note`')[0];
  assert.ok(feedback.includes('What would make this report more useful?'));
  assert.ok(feedback.includes('href:`mailto:admin@wellnest.services?subject=WellNest%20report%20feedback`'));
  assert.ok(feedback.includes('Please do not include symptoms'));
  assert.ok(!feedback.includes('short conversation'));
});

test('an open page reports its time each minute only while it is being used', () => {
  const sent = [], on = {}; let tick, now = 1e12;
  const win = { addEventListener: (k, f) => { on[k] = f; }, setInterval: f => { tick = f; } }; win.top = win.self = win;
  class Clock extends Date { static now() { return now; } }
  runInNewContext(read('tools/wn-stats.js'), {
    location: new URL('https://wellnest.services/pricing'), navigator: {}, URLSearchParams, crypto, Date: Clock, window: win,
    document: { addEventListener() {}, visibilityState: 'visible', referrer: '' }, history: {}, setTimeout: f => f(),
    fetch: (_, { body }) => { sent.push(JSON.parse(body)); return Promise.resolve(); },
  });
  const wait = m => { now += m * 60000; tick(); };
  wait(1); wait(1); wait(1); assert.deepEqual(sent.filter(e => e.t === 'l').map(e => e.d), [60, 120, 180]);
  wait(2); assert.equal(sent.filter(e => e.t === 'l').length, 3, 'quiet once nobody is there');
  on.scroll(); wait(1); assert.equal(sent.at(-1).d, 360);
  assert.ok(sent.every(e => Object.keys(e).every(k => ['t', 'id', 's', 'p', 'r', 'u', 'c', 'd'].includes(k))), 'nothing new is collected');
});

test('only a browser marked as the owner’s says so, and just with each page view', () => {
  for (const mark of [null, '1']) {
    const sent = [];
    runInNewContext(read('tools/wn-stats.js'), {
      location: new URL('https://wellnest.services/pricing'), navigator: {}, URLSearchParams, crypto, window: { addEventListener() {} },
      document: { addEventListener() {}, visibilityState: 'visible', referrer: '' }, history: {}, setTimeout: f => f(), localStorage: { getItem: k => (k === 'wn-own' ? mark : null) },
      fetch: (_, { body }) => { sent.push(JSON.parse(body)); return Promise.resolve(); },
    });
    assert.equal(sent.length, 1); assert.equal(sent[0].o, mark ? 1 : undefined);
  }
});
