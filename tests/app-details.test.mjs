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
  // The buttons follow the greeting as a row of their own, beside neither the words nor the card.
  assert.ok(added.includes('children:[E,`.`]})]})]}),(0,$.jsxs)(`div`,{className:`db-hero-actions`'));
  assert.ok(added.includes('` Schedule appointment`]})]}),(0,$.jsxs)(`div`,{className:`db-hero-window'));
  assert.equal(added.split('(0,$.jsx)(WnDateBadge,').length, 4);
  assert.equal(dashboardDetailsSource(added), added);
  assert.equal(dashboardDetailsSource('changed'), 'changed');
  new Function(added.slice(added.indexOf('function WnDoseRing(')));
  assert.match(worker, /dashboardDetailsSource\(dashboardLabelsSource\(/);
});

test('the overview date reads like Thursday, 31st of December, 2026', () => {
  const added = dashboardDetailsSource(bundle), from = added.indexOf('function wnLongDate(');
  const format = new Function(added.slice(from, added.indexOf('function WnDoseRing(', from)) + ';return wnLongDate')();
  assert.equal(format(new Date(2026, 11, 31)), 'Thursday, 31st of December, 2026');
  const endings = Array.from({ length: 31 }, (_, i) => format(new Date(2027, 0, i + 1)).match(/\d+(\w\w) of/)[1]);
  const expected = Array(31).fill('th');
  for (const [day, ending] of [[1, 'st'], [21, 'st'], [31, 'st'], [2, 'nd'], [22, 'nd'], [3, 'rd'], [23, 'rd']]) expected[day - 1] = ending;
  assert.deepEqual(endings, expected);
});
