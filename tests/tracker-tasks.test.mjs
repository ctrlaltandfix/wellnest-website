import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { stripBase } from '../cloudflare/sitepaths.js';
import { trackerComparison } from '../tools/tracker-comparison.mjs';
import { discovery } from '../tools/discovery.mjs';
import { taskGuide } from '../tools/tracker-tasks.mjs';

const built = path => discovery(trackerComparison(stripBase(readFileSync(path, 'utf8')),path),path);

test('task comparisons precede promotions and match the interactive guide', () => {
  const page = built('best-chronic-illness-tracker-apps.html');
  assert.equal(page, built('best-chronic-illness-tracker-apps/index.html'));
  assert.equal(page.split('id="compare-by-task"').length, 2);
  assert.ok(page.indexOf('id="compare-by-task"') < page.indexOf('<aside class="gp-guide-choice"'));
  assert.ok(page.includes('id="tracker-comparison"'));
  assert.ok(page.includes('"dateModified":"2026-12-17"'));
  assert.ok(page.includes('<title>10 Chronic Health Tracker Apps Compared | WellNest</title>'));
  assert.ok(built('chronic-illness-tracker.html').includes('href="/best-chronic-illness-tracker-apps#compare-by-task"'));
  const app = built('assets/index-calendar-20261117-wn3.js');
  assert.ok(app.includes('e==="BestChronicIllnessTrackerApps"&&'+taskGuide(true)));
  const html = taskGuide(false);
  assert.ok(page.includes(html));
  assert.equal(html.match(/<details>/g).length,4);
  assert.ok(html.includes('wellnest-sample-pain-report.pdf'));
  assert.ok(html.includes('Membership availability'));
  for (const [,href] of html.matchAll(/href="([^"]+)"/g)) {
    assert.ok(taskGuide(true).includes(JSON.stringify(href)));
  }
});
