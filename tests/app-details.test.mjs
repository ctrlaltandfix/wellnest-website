import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {dashboardDetailsSource} from '../cloudflare/dashboard-cards.js';

const worker = readFileSync(new URL('../cloudflare/worker.js', import.meta.url), 'utf8');
const bundle = readFileSync(new URL('../assets/dashboardbeta-calendar-20261107-wn2.js', import.meta.url), 'utf8');

test('overview details are added once, or not at all if the bundle has changed', () => {
  const added = dashboardDetailsSource(bundle);
  assert.ok(added.includes('className:`db-hero-date`'));
  assert.equal(added.split('(0,$.jsx)(WnDoseRing,').length, 2);
  assert.equal(added.split('(0,$.jsx)(WnDateBadge,').length, 4);
  assert.equal(added.split('className:`db-routine-progress`').length, 2);
  assert.equal(dashboardDetailsSource(added), added);
  assert.equal(dashboardDetailsSource('changed'), 'changed');
  new Function(added.slice(added.indexOf('function WnDoseRing(')));
  assert.match(worker, /dashboardDetailsSource\(dashboardLabelsSource\(/);
});
