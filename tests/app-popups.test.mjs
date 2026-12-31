import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {dashboardPopupsSource} from '../cloudflare/dashboard-popups.js';

const read = p => readFileSync(new URL('../' + p, import.meta.url), 'utf8');

test('pop-up parts are left alone when the bundle is not the expected one', () => {
  assert.equal(dashboardPopupsSource('changed'), 'changed');
  assert.match(read('cloudflare/worker.js'), /dashboardPopupsSource\(dashboardLiveSource\(/);
});

test('view rows: blanks are tidied away, long details get a full row, zero still counts', () => {
  const source = read('cloudflare/dashboard-popups.js'), start = source.indexOf('function wnRowClass'), end = source.indexOf('function WnPopHead');
  const {row, band} = new Function(source.slice(source.indexOf('function wnBand'), end) + 'return {row: wnRowClass, band: wnBand}')();
  assert.ok(start > 0);
  for (const blank of [null, undefined, '', [], 'Not provided']) assert.equal(row('Time', blank), 'is-empty');
  assert.equal(row('Reliever puffs used', 0), '');
  assert.equal(row('Notes', 'ok'), 'is-wide');
  assert.deepEqual([1, 3, 4, 6, 7, 10].map(band), ['mild', 'mild', 'moderate', 'moderate', 'severe', 'severe']);
});
