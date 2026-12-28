import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { stripBase } from '../cloudflare/sitepaths.js';
import { trackerComparison } from '../tools/tracker-comparison.mjs';
import { discovery } from '../tools/discovery.mjs';
import { homepage } from '../tools/homepage.mjs';

const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
const build = path => homepage(discovery(trackerComparison(stripBase(read(path)), path), path), path);
const bundle = 'assets/index-calendar-20261117-wn3.js';

test('homepage and app show one matching diary example and retain the guide and trial', () => {
  const app = build(bundle);
  const home = build('index.html');
  for (const page of [home, build('404.html'), app]) {
    assert.doesNotMatch(page, /Take a look inside the app|Privacy and backup|Explore sample records and reports|wn-prep-fold/);
    for (const token of ['Multiple conditions. ', page === app ? 'hb-hero-headline-live`,children:`One clear picture.`' : 'hb-hero-headline-live">One clear picture.</span>', 'I stopped chopping vegetables after five minutes.', 'wn-kit-mount']) {
      assert.equal(page.split(token).length - 1, 1, token);
    }
    assert.ok(!page.includes('wn-try'));
    const heroActions = page.slice(page.indexOf('hb-hero-primary-actions'), page.indexOf('hb-hero-primary-actions') + 260);
    assert.ok(heroActions.includes(page === app
      ? 'href:`/signup?from_url=%2Fdashboard&free=1`'
      : 'href="/signup?from_url=%2Fdashboard&amp;free=1"'));
    assert.ok(page.includes('No credit card required'));
    assert.ok(page.includes('30 days of Premium'));
    assert.ok(!page.includes(', then keep logging symptoms free'));
    assert.ok(!page.includes('hb-night-section hb-section'));
    assert.ok(page.includes('hb-hero-ctas'));
    assert.ok(page.includes('See how it works') && !page.includes('Explore WellNest at your own pace.'));
    assert.ok(page.includes(page === app
      ? 'href:`/chronic-illness-tracker`,className:`hb-hero-demo-link`,"aria-haspopup":"dialog"'
      : 'href="/chronic-illness-tracker" class="hb-hero-demo-link" aria-haspopup="dialog"'));
    assert.ok(page.includes('hb-fc'));
  }
  const intro = home.split('<section id="hb-features" class="wn-brief"><div>')[1].split('</div><div id="wn-resources"')[0];
  const story = home.split('<section id="wn-story" class="wn-brief">')[1].split('</section>')[0];
  for (const html of [intro, story]) assert.ok(app.includes('__html:' + JSON.stringify(html)));
  for (const page of [home, app]) {
    assert.ok(page.indexOf('wn-founder-card') < page.indexOf('wn-ribbon-card'));
    assert.ok(page.indexOf('wn-kit-mount') < page.indexOf('hb-questions hb-section'));
    assert.ok(page.includes('https://wellnest.services/chronic-health-tracker-guide'));
    assert.ok(page.includes('/wellnest-sample-pain-report.pdf'));
    assert.ok(page.includes('Compare 10 trackers'));
    for (const href of ['/chronic-pain-diary#wd-workspace', '/best-chronic-illness-tracker-apps#compare-by-task']) {
      assert.ok(page.includes(href), href);
    }
    assert.ok(!page.includes('Used WellNest on iPhone?'), 'My story has no App Store review line');
  }
  assert.ok(!app.includes('WellNestProductTour,{inline:true}'));
});

test('the Meds preview shows progress, next dose and refill without changing the action', () => {
  for (const page of [build('index.html'), build('404.html'), build(bundle)]) {
    const meds = page.slice(page.indexOf('hb-fc-p2', page.indexOf('hb-fc-panels')), page.indexOf('hb-fc-p3', page.indexOf('hb-fc-panels')));
    for (const label of ['Track doses and refills', '<b>3 of 4</b> doses taken today', 'Next dose', '8 pm', 'Refill reminder', 'In 5 days', 'Track medications free']) {
      assert.ok(meds.includes(label), label);
    }
    assert.doesNotMatch(meds, /mg ·|96%|second-guess/);
    assert.match(meds, /hb-fc-btn"[, ]+href[=:]"\/pricing"/);
  }
});

test('Track by condition only links to the four condition trackers', () => {
  for (const page of [build('index.html'), build('404.html')]) {
    const row = page.split('<nav id="hb-conditions"')[1].split('</nav>')[0];
    assert.deepEqual([...row.matchAll(/href="([^"]+)"/g)].map(match => match[1]),
      ['/chronic-pain-diary', '/crps-tracker', '/asthma-tracker', '/seizure-diary']);
  }
});

test('the kit and Ember render in order without dropdowns', () => {
  for (const page of [build('index.html'), build('404.html'), build(bundle)]) {
    const group = page.slice(page.indexOf('wn-resources'), page.indexOf('wn-story', page.indexOf('wn-resources')));
    assert.ok(group.includes('wn-kit-mount') && group.indexOf('wn-kit-mount') < group.indexOf('wn-extras'));
    assert.doesNotMatch(group, /details|summary|wn-preview/);
    assert.equal(group.split('Meet <em>Ember</em>').length, 2);
    assert.ok(group.includes('Coming soon') && group.includes('Summarise changes for your doctor'));
    assert.ok(!group.includes('Gentle check-ins'));
  }
});

test('removed resource cards and panels stay absent', () => {
  for (const page of [build('index.html'), build('404.html')]) {
    assert.doesNotMatch(page, /wn-examples|wn-gallery|Explore sample records and reports/);
    assert.doesNotMatch(page, /wn-prep-fold|wn-tour-fold|wn-storage|wn-phones|wn-audience-links/);
  }
});

test('the hero prioritises signup and tour, with one crawlable guide in the hero strip', () => {
  for (const page of [build('index.html'), build('404.html'), build(bundle)]) {
    const primary = page.indexOf('hb-hero-primary-actions');
    const trust = page.indexOf('hb-hero-trust', primary);
    const hero = page.slice(primary, trust);
    assert.ok(primary > 0 && trust > primary);
    assert.ok(hero.indexOf('Start my free trial') >= 0 && hero.indexOf('Start my free trial') < hero.indexOf('See how it works'));
    assert.ok(hero.indexOf('See how it works') < hero.indexOf('Get the iPhone app'));
    assert.equal(page.split('Read the chronic health tracker guide').length - 1, 1);
    assert.ok(page.slice(trust, trust + 1800).includes('https://wellnest.services/chronic-health-tracker-guide'));
    assert.ok(!page.includes('With WellNest Premium, share a PDF summary with your doctor.'));
    assert.ok(page.includes('Can I track more than one condition?'));
    assert.ok(page.includes('What can I try without an account?'));
  }
});

test('hero reordering rejects changed or ambiguous action boundaries', () => {
  const home = read('index.html');
  for (const token of ['hb-button hb-button-appstore', 'hb-hero-demo-link', 'Doctor-ready reports']) {
    assert.throws(() => homepage(home.replace(token, 'changed'), 'index.html'), /check homepage boundary/);
  }
  const cta = home.match(/<a [^>]*class="hb-hero-demo-link"[^>]*>/)[0];
  assert.throws(() => homepage(home + cta, 'index.html'), /check homepage boundary/);
});

test('homepage build rejects missing or duplicate start markers and skips unrelated files', () => {
  const home = read('index.html');
  const start = '<section class="hb-features hb-section"';
  for (const replacement of ['', start + start]) {
    assert.throws(() => homepage(home.replace(start, replacement), 'index.html'), /homepage boundary/);
  }
  assert.equal(homepage(home, 'pricing.html'), home);
});

test('founder, ribbon and illustrations survive the static and app builds', () => {
  for (const page of [build('index.html'), build('404.html'), build(bundle)]) {
    for (const token of ['My <em>story</em>', 'WellNest began as CRPSense (created in 2023)',
      'more time being understood by my medical care team.', 'wn-founder-card', 'wn-founder-orbits', 'wn-founder-heart', 'wn-founder-quote',
      'wn-ribbon-art', 'A small ribbon for <em>an ongoing story.</em>', 'wn-ribbon-points',
      'Often invisible', 'You’re not on your own', 'founder-cg.webp', 'wn-steps',
      'ember-mascot-cutout.webp']) {
      assert.ok(page.includes(token), token);
    }
  }
  const css = read('assets/wn-hero-20261212a.css');
  for (const name of ['visit-diary', 'how-steps', 'health-folder', 'condition-art', 'audience-art', 'privacy-ember-kit']) {
    assert.ok(css.includes('wn-' + name + '.svg'), name);
  }
  const version = build('index.html').match(/wn-hero-[\w-]+\.css\?v=[\w-]+/)[0];
  assert.ok(build('assets/wn-landing-boost-loader-20261212a.js').includes(version));
});

test('one-entry action, finished sample and founder link are available on first paint', () => {
  for (const file of ['index.html','404.html']) {
    const home = build(file);
    assert.ok(home.includes('class="hb-fc-btn" href="/chronic-pain-diary#wd-workspace">Try one entry free'));
    assert.ok(home.includes('href="/wellnest-sample-pain-report.pdf" class="wn-sample-tile"'));
    assert.ok(home.includes('class="wn-story-link" href="#wn-founder"'));
    assert.ok(home.includes('class="wn-create-pdf" href="/chronic-pain-diary#wd-workspace"'));
    assert.ok(home.includes('class="wn-sample" href="/wellnest-sample-pain-report.pdf"'));
  }
});

test('report help is usable before a download and contains only fixed feedback subjects', () => {
  for (const file of ['chronic-pain-diary.html', 'chronic-pain-diary/index.html']) {
    const page = build(file);
    const help = page.split('<details class="wn-preview-help">')[1].split('</details>')[0];
    assert.ok(page.includes('Download my PDF'));
    assert.ok(help.includes('leave out names, health details'));
    assert.equal((help.match(/href=/g)||[]).length,4);
    for (const topic of ['Adding an entry', 'Saving the PDF', 'Page layout', 'Other idea']) {
      assert.ok(help.includes('href="mailto:admin@wellnest.services?subject=WellNest%20preview%20-%20' +
        encodeURIComponent(topic) + '"'));
    }
  }
});

test('dashboard feedback needs no record state and leaves safety and privacy links intact', () => {
  const app = build('assets/dashboardbeta-calendar-20261107-wn2.js');
  const index = app.indexOf('className:"wn-dashboard-feedback"');
  const start = app.lastIndexOf('(0,$.jsx)(`footer`', index);
  const end = app.indexOf(',(0,$.jsx)(Yt,{modalState:', index);
  assert.ok(start >= 0 && end > index && end - start < 2000);
  const jsx = (type, props) => ({type, ...props});
  const footer = runInNewContext(app.slice(start,end), { $:{jsx,jsxs:jsx} });
  const [safety, navigation, feedback] = footer.children.children;
  assert.match(safety.children, /In an emergency call 000/);
  assert.equal(navigation.children[1].href, '/PrivacyPolicy');
  assert.equal(feedback.type, 'details');
  assert.equal(feedback.children[0].children, 'Give feedback');
  assert.match(feedback.children[1].children, /leave out names, health details/);
  assert.equal(feedback.children[2].href,'mailto:admin@wellnest.services?subject=WellNest%20dashboard%20feedback');
});
