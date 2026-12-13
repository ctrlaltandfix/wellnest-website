// Each landing page change (tools/landing-changes.json) must be fully on or
// fully off, so the undo/redo switch keeps working.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { stateOf } from '../tools/landing-changes.mjs';

const { changes } = JSON.parse(readFileSync(new URL('../tools/landing-changes.json', import.meta.url), 'utf8'));

for (const change of changes) {
  test(`landing change ${change.id} is fully on or off: ${change.title}`, () => {
    assert.notEqual(stateOf(change), 'mixed', 'Part of this change was edited by hand, so it can no longer be switched. Update tools/landing-changes.json.');
  });
}

const source = name => readFileSync(new URL('../' + name, import.meta.url), 'utf8');

test('free signup comes before optional examples in both HTML and the app', () => {
  const app = source('assets/index-calendar-20261117-wn3.js');
  for (const page of ['index.html', '404.html', 'assets/index-calendar-20261117-wn3.js']) {
    const html = source(page);
    const start = html.indexOf('hb-hero-ctas');
    assert.ok(start >= 0 && start < html.indexOf('hb-hero-picker'), page);
    if (page.endsWith('.html')) {
      assert.equal(html.match(/<a class="hb-fc-btn" href="\/pricing">/g)?.length, 4); // opens pricing (owner's choice)
      assert.ok(html.includes('wellnest-sample-pain-report.pdf'));
    }
  }
  assert.equal(app.match(/placement:"preview"/g)?.length, 4);
});

test('landing pricing compares plans without preselecting a paid subscription', () => {
  const pricing = source('assets/wn-pricing-section-20261212a.js');
  const cents = [...pricing.matchAll(/amount: '([0-9.]+)'/g)].map(m => Math.round(Number(m[1]) * 100));
  assert.deepEqual(cents, [499, 4499]);
  assert.ok(pricing.includes('save A$' + ((12 * cents[0] - cents[1]) / 100).toFixed(2)));
  assert.ok(!pricing.includes('wn_pending_plan'));
  assert.ok(pricing.includes('/pricing">View subscription options'));
});
