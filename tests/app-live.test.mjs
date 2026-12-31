import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {dashboardLiveSource} from '../cloudflare/dashboard-live.js';

const read = p => readFileSync(new URL('../' + p, import.meta.url), 'utf8');
const bundle = read('assets/dashboardbeta-calendar-20261107-wn2.js');
const live = dashboardLiveSource(bundle);
const parts = live.slice(live.indexOf('var wnHold ='));
const load = name => new Function('$', 'K', 'J', parts + ';return ' + name)({}, {}, () => '2026-12-31');

test('live overview parts are added once, or not at all if the bundle has changed', () => {
  assert.ok(live.includes('(0,$.jsx)(WnPainChart,{days:_'));
  assert.ok(!live.includes('Every entry adds clinical context'));
  assert.ok(live.includes('wnNotes=wnTileNotes(e,p,l)'));
  assert.equal(dashboardLiveSource(live), live);
  assert.equal(dashboardLiveSource('changed'), 'changed');
  assert.match(read('cloudflare/worker.js'), /dashboardLiveSource\(dashboardDetailsSource\(/);
});

test('tile notes use the newest record up to today and stay quiet without records', () => {
  const notes = load('wnTileNotes'), today = '2026-12-31';
  const full = notes({
    pain: [{date: '2026-12-20', severity: 9}, {date: today, severity: 0}, {date: '2027-02-01', severity: 5}],
    asthma: [{date: '2026-12-28', peakFlow: 390}], epilepsy: [{date: '2026-12-21'}, {date: 'not a date'}],
    meds: [{id: 'a', routine: ['morning', 'night']}, {id: 'b'}], medlog: {[today]: ['a__morning']},
    contacts: [{}], expenses: [{}, {}], exercises: [], reflection: null
  }, [{date: '2027-01-03', title: 'Pain specialist'}], today);
  assert.equal(full.pain, 'Last entry today · 0/10');
  assert.equal(full.asthma, 'Last entry 28 Dec · 390 L/min');
  assert.equal(full.epilepsy, 'Last event 21 Dec');
  assert.equal(full.meds, '1 of 2 doses taken today');
  assert.equal(full.appts, 'Next 3 Jan · Pain specialist');
  assert.equal(full.contacts, '1 contact saved');
  assert.equal(full.expenses, '2 expenses recorded');
  assert.ok(!full.exercises && !full.reflection);
  assert.ok(Object.values(notes({}, [], today)).every(v => !v));
});
