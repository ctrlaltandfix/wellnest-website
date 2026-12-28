import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { stripBase } from '../cloudflare/sitepaths.js';
import { trackerComparison } from '../tools/tracker-comparison.mjs';
import { discovery } from '../tools/discovery.mjs';
import { taskGuide } from '../tools/tracker-tasks.mjs';

const modified = slug => readFileSync('sitemap.xml','utf8').split('/'+slug+'</loc>')[1].match(/<lastmod>([^<]+)/)[1];
const built = path => discovery(trackerComparison(stripBase(readFileSync(path, 'utf8')),path),path);

test('task comparisons precede promotions and match the interactive guide', () => {
  const page = built('best-chronic-illness-tracker-apps.html');
  assert.equal(page, built('best-chronic-illness-tracker-apps/index.html'));
  assert.equal(page.split('id="compare-by-task"').length, 2);
  assert.ok(page.indexOf('id="compare-by-task"') < page.indexOf('<aside class="gp-guide-choice"'));
  assert.ok(page.includes('id="tracker-comparison"'));
  assert.ok(page.includes('"dateModified":"' + modified('best-chronic-illness-tracker-apps') + '"'));
  assert.ok(page.includes('<title>10 Symptom Tracker Apps Compared | WellNest</title>'));
  assert.ok(built('chronic-illness-tracker.html').includes('href="/best-chronic-illness-tracker-apps#compare-by-task"'));
  const app = built('assets/index-calendar-20261117-wn3.js');
  assert.ok(app.includes('e==="BestChronicIllnessTrackerApps"&&'+taskGuide(true)));
  const html = taskGuide(false);
  assert.ok(page.includes(html));
  assert.equal(html.match(/<details>/g).length,5);
  assert.ok(html.includes('wellnest-sample-pain-report.pdf'));
  assert.ok(html.includes('Membership availability'));
  for (const value of ['https://guavahealth.com/', '/wellnest-vs-bearable', '/wellnest-vs-manage-my-pain', '/wellnest-vs-careclinic', '/chronic-pain-diary#wd-workspace']) {
    assert.ok(html.includes('href="' + value + '"'));
  }
  for (const [,href] of html.matchAll(/href="([^"]+)"/g)) {
    assert.ok(taskGuide(true).includes(JSON.stringify(href)));
  }
});

test('Bearable comparison gives each product a source and links the blank report before sign-up', () => {
  const page = built('wellnest-vs-bearable.html');
  assert.equal(page, built('wellnest-vs-bearable/index.html'));
  assert.ok(page.includes('"dateModified":"' + modified('wellnest-vs-bearable') + '"'));
  const app = built('assets/index-calendar-20261117-wn3.js');
  const start = '<div class="compare-decision">';
  const end = '</div></section><section class="reveal">';
  const body = page.split(start)[1].split(end)[0];
  assert.ok(app.includes('__html:' + JSON.stringify(body)));
  for (const label of ['Bearable’s plans', 'bearable-free-vs-premium-features/', 'CSV export', 'WellNest’s plans', 'href="/pricing"', 'requires Premium', 'href="/chronic-pain-diary#wd-workspace"', 'href="/wellnest-sample-pain-report.pdf"']) {
    assert.ok(body.includes(label), label);
  }
  for (const output of [app, page]) {
    assert.ok(output.includes('Bearable Alternative for Chronic Conditions | WellNest'));
    assert.ok(output.includes('WellNest vs Bearable for chronic conditions'));
    assert.ok(!output.includes('Bearable is a popular general-purpose'));
  }
});
