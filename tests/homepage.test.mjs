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
    for (const token of ['Your health diary ', 'between visits.', 'I stopped chopping vegetables after five minutes.', 'wn-kit-mount']) {
      assert.equal(page.split(token).length - 1, 1, token);
    }
    assert.ok(!page.includes('hb-night-section hb-section'));
    assert.ok(page.includes('hb-hero-ctas'));
    assert.ok(page.includes('hb-fc'));
  }
  for (const id of ['hb-features', 'wn-story']) {
    const html = home.split('<section id="' + id + '" class="wn-brief">')[1].split('</section>')[0];
    assert.ok(app.includes('__html:' + JSON.stringify(html)));
  }
  for (const page of [home, app]) {
    assert.ok(page.includes('https://wellnest.services/chronic-health-tracker-guide'));
    assert.ok(page.includes('/wellnest-sample-pain-report.pdf'));
  }
  assert.ok(app.includes('(0,R.jsx)(WellNestProductTour,{})'));
});

test('homepage build rejects missing or duplicate start markers and skips unrelated files', () => {
  const home = read('index.html');
  const start = '<section class="hb-features hb-section"';
  for (const replacement of ['', start + start]) {
    assert.throws(() => homepage(home.replace(start, replacement), 'index.html'), /homepage boundary/);
  }
  assert.equal(homepage(home, 'pricing.html'), home);
});
