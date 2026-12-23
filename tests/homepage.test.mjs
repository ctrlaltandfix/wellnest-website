import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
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
    assert.equal(page.split("Take a look inside the app").length - 1, 1);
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
      ? 'href:`#hb-product-tour`,className:`hb-hero-demo-link`,"aria-haspopup":"dialog"'
      : 'href="#hb-product-tour" class="hb-hero-demo-link" aria-haspopup="dialog"'));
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
  }
  assert.ok(app.includes('(0,R.jsx)(WellNestProductTour,{inline:true})'));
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

test('the six previews form one group between condition links and My Story', () => {
  const order = ['wn-examples', 'wn-prep-fold', 'wn-tour-fold', 'wn-kit-slot', 'wn-extras', 'wn-storage'];
  for (const page of [build('index.html'), build('404.html')]) {
    const group = page.match(/<div id="wn-resources" role="group"[^>]*>([\s\S]*?)<\/details><\/div><\/section>/)[1];
    assert.deepEqual([...group.matchAll(/<details class="([^"]+)">/g)].map(match => match[1]), order);
    assert.equal(page.match(/<summary class="wn-preview">/g).length, order.length);
    assert.ok(page.indexOf('id="hb-conditions"') < page.indexOf(group));
    assert.ok(page.indexOf(group) < page.indexOf('id="wn-story"'));
    assert.ok(page.indexOf('wn-founder-card') < page.indexOf('wn-ribbon-card'));
  }
});

test('homepage previews have matching illustrations and copy before and after startup', () => {
  const home = build('index.html');
  const fallback = build('404.html');
  const app = build(bundle);
  for (const [fold, art, heading, description] of [
    ['wn-examples', '/assets/wn-how-compass.svg', 'Explore sample records and reports', 'See how daily notes become a pain report.'],
    ['wn-prep-fold', '/assets/wn-visit-diary.svg', 'Appointment prep', 'Review a pain summary and a checklist for your visit.'],
    ['wn-tour-fold', '/assets/wn-tour-preview.svg', 'Take a look inside the app', 'Browse 11 screens without signing up.'],
    ['wn-kit-slot', '/assets/wn-privacy-ember-kit.svg', 'Get the free appointment prep kit', 'Get a pain scale and visit checklist by email.'],
    ['wn-extras', '/landing/ember-mascot-cutout.webp', 'Meet Ember · Coming soon', 'See how Ember could help you review your diary.'],
    ['wn-storage', '/assets/wn-privacy-ember-kit.svg', 'Privacy and backup', 'Read the privacy policy and see your backup options.'],
  ]) {
    const start = new RegExp('<details class="' + fold + '">\\s*<summary class="wn-preview">([\\s\\S]*?)</summary>');
    const label = home.match(start)[1];
    assert.equal(fallback.match(start)[1], label);
    assert.ok(app.includes(JSON.stringify(label).slice(1,-1)));
    if (fold === 'wn-extras') {
      for (const page of [home, fallback, app]) {
        const panel = page.slice(page.indexOf('Meet Ember · Coming soon'), page.indexOf('wn-storage'));
        assert.equal(panel.split('hb-ember-card').length, 2);
        assert.ok(panel.includes('Gentle check-ins') && panel.includes('hb-ember-disclaimer'));
      }
    } else if (fold !== 'wn-tour-fold') {
      const html = home.split('<details class="' + fold + '">')[1].split('</details>')[0];
      assert.ok(app.includes('__html:' + JSON.stringify(html)), fold);
    }
    assert.ok(label.includes('src="' + art + '"'));
    assert.ok(label.includes('<strong>' + heading + '</strong> ' + description));
  }
});

test('appointment prep has its own disclosure with a PDF fallback and checklist', () => {
  for (const page of [build('index.html'), build('404.html')]) {
    const samples = page.match(/<details class="wn-examples">([\s\S]*?)<\/details>/)[1];
    const prep = page.match(/<details class="wn-prep-fold">([\s\S]*?)<\/details>/)[1];
    assert.ok(samples.includes('wn-gallery') && !samples.includes('hb-night-section'));
    assert.ok(prep.includes('class="hb-night-layout" href="/wellnest-sample-pain-report.pdf"'));
    assert.ok(prep.includes('href="/appointment-prep-checklist"'));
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
      'Often invisible', 'You’re not on your own', 'founder-cg.webp', 'wn-steps', 'hb-card-lilac', 'hb-card-mint', 'hb-card-peach',
      'pain-report-preview.webp', 'app-banner-mobile-20261210.webp', 'app-banner-20261210.webp', 'ember-mascot-cutout.webp']) {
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

test('the inline tour cannot match the legacy modal replacement selector', async () => {
  const { createProductTour } = await import('../assets/inline-product-tour.js');
  const jsx = (type, props) => ({type, ...props});
  const Tour = createProductTour({jsx, jsxs: jsx}, {
    useRef: () => ({ current: null }), useEffect() {}, useState: value => [value, () => {}]
  });
  const inline = Tour({inline:true});
  assert.equal(inline.id, 'hb-product-tour');
  assert.equal(inline.type, 'div');
  assert.equal(inline.role, 'region');
  assert.equal(Tour().type, 'section');
});
