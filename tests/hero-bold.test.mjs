import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { stripBase } from '../cloudflare/sitepaths.js';
import { trackerComparison } from '../tools/tracker-comparison.mjs';
import { discovery } from '../tools/discovery.mjs';
import { homepage } from '../tools/homepage.mjs';

const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
const build = path => homepage(discovery(trackerComparison(stripBase(read(path)), path), path), path);
const bundle = 'assets/index-calendar-20261117-wn3.js';
const css = read('assets/wn-hero-bold-20261227.css');

test('the links follow the feature card in HTML and React', () => {
  for (const page of [build('index.html'), build('404.html'), build(bundle)]) {
    const card = page.includes('(tv,{topic:t') ? page.indexOf('(tv,{topic:t') : page.indexOf('hb-fc-stage');
    const tools = page.indexOf('wn-hero-tools'), iphone = page.indexOf('wn-iphone');
    const sample = page.indexOf('wn-sample-tile'), trust = page.indexOf('hb-hero-trust');
    assert.ok(card > 0 && card < tools && tools < iphone && iphone < sample && sample < trust);
    assert.equal(page.split('wn-hero-tools').length, 2);
    assert.match(page.slice(sample - 90, sample + 60), /\/wellnest-sample-pain-report\.pdf/);
  }
});

test('each trust tile has its supporting line in HTML and React', () => {
  for (const page of [build('index.html'), build('404.html'), build(bundle)]) {
    for (const copy of ['Your health data is never sold.', 'Compare devices, privacy and cost.', 'By a founder with multiple chronic health conditions.']) {
      assert.equal(page.split(copy).length, 2, copy);
    }
  }
});

test('the trial disclosure is placed between the two links', () => {
  assert.ok(read('assets/wn-pricing-section-20261212a.js')
    .includes("tools.insertBefore(notice, tools.querySelector('.wn-sample-tile'))"));
});

test('feature previews keep the pause control and rotate every seven seconds', () => {
  const app = build(bundle);
  assert.ok(app.includes('setTimeout(()=>setSlide((e+1)%ids.length),7000)'));
  assert.ok(app.includes('hb-fc-playback') && app.includes('prefers-reduced-motion: reduce'));
});

test('hero styles only touch the homepage hero, and motion is opt-in', () => {
  const plain = css.replace(/\/\*[\s\S]*?\*\//g, '');
  for (const [, selector] of plain.matchAll(/([^{}]+)\{(?=[^{}]*\})/g)) {
    for (const part of selector.split(/,\s*(?![^()]*\))/)) assert.match(part.trim(), /^(?:#homebeta){4,5} \S/, part);
  }
  const motion = plain.indexOf('prefers-reduced-motion: no-preference');
  assert.ok(motion > 0 && !/transform [\d.]+s/.test(plain.slice(0, motion).replace(/summary::after \{[^}]*\}/g, '')));
  for (const [, path] of css.matchAll(/url\("(?!data:)([^"]+)"\)/g)) {
    assert.ok(existsSync(new URL('../assets/' + path, import.meta.url)), path);
  }
});

test('the preloaded photo is the one the hero shows', () => {
  const page = build('index.html');
  for (const name of ['hero-ranges-20261227.webp', 'hero-ranges-mobile-20261227.webp']) {
    assert.ok(page.includes('fetchpriority="high" href="/landing/' + name) && css.includes(name), name);
  }
});

test('the sticker wording and the curve under "One clear picture." are present', () => {
  assert.ok(css.includes('content: "30 days of\\A premium\\A included"'));
  const curve = css.split('.hb-hero h1 > .hb-hero-headline-live::after {')[1].split('}\n')[0];
  assert.match(curve, /M2 17Q135 -6 404 5Q430 6 438 12Q254 1 6 20Z/);
});
