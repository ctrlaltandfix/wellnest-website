import test from 'node:test';
import assert from 'node:assert/strict';
import { buildAliases, labelsFor, phoneChanges, reconcileDoses, splitLabel, tokensOf, recentDates } from '../cloudflare/dose-aliases.js';

const today = new Date().toISOString().slice(0, 10);
const web = { meds: [
  { id: 'k2x9f0a1b3c4', name: 'Panadol', routine: ['morning', 'night'] },
  { id: 'q7w8e9r0t1y2', name: 'Gabapentin 300mg', routine: ['morning'] },
  { id: 'z1z1z1z1z1z1', name: 'Ventolin', routine: [] },
] };
// The phone keeps its own ids, built from the name, and writes four labels per dose.
const phone = { meds: [
  { id: 'panadol', name: 'Panadol', routine: ['morning', 'night'] },
  { id: 'gabapentin300mg', name: 'gabapentin 300mg ', routine: ['morning'] },
  { id: 'ventolin', name: 'Ventolin' },
], medlog: { '2026-11-20': ['panadol__morning', 'med-panadol__morning', 'panadol', 'med-panadol', 'gabapentin300mg__morning', 'med-gabapentin300mg__morning'] } };
const phoneLabels = (slug, slot) => [`${slug}__${slot}`, `med-${slug}__${slot}`, slug, `med-${slug}`];

test('phone medication ids are linked to web medications by name', () => {
  const a = buildAliases({}, web, phone);
  assert.equal(a.webOf('panadol'), 'k2x9f0a1b3c4');
  assert.equal(a.webOf('med-panadol'), 'k2x9f0a1b3c4');
  assert.equal(a.webOf('gabapentin300mg'), 'q7w8e9r0t1y2');
  assert.equal(a.webOf('k2x9f0a1b3c4'), 'k2x9f0a1b3c4');
  assert.equal(a.webOf('unknown-thing'), null);
  assert.deepEqual(splitLabel('med-panadol__night'), { base: 'med-panadol', slot: 'night', sep: '__' });
  assert.deepEqual(splitLabel('panadol_morning'), { base: 'panadol', slot: 'morning', sep: '_' });
  assert.deepEqual(splitLabel('med_list'), { base: 'med_list', slot: '', sep: '' });
  assert.ok(labelsFor('k2x9f0a1b3c4__morning', a).includes('med-panadol__morning'));
});

test('links learned from the phone are remembered for web-only saves', () => {
  const learned = buildAliases({}, web, phone).aliases;
  const later = buildAliases(learned, web, null);
  assert.equal(later.webOf('panadol'), 'k2x9f0a1b3c4');
});

test('only name labels the phone uses are linked', () => {
  const a = buildAliases({}, web, { meds: [{ id: 'k2x9f0a1b3c4', name: 'Panadol' }], medlog: { '2026-11-20': ['panadol__morning'] } });
  assert.equal(a.aliases.panadol, 'k2x9f0a1b3c4');
  assert.equal(a.aliases['med-panadol'], undefined);
  assert.equal(labelsFor('k2x9f0a1b3c4__morning', a).length, 2);
});

test('a medication the phone has not ticked yet gets the label style it uses for others', () => {
  const a = buildAliases({}, web, { meds: [{ id: 'k2x9f0a1b3c4', name: 'Panadol' }], medlog: { '2026-11-20': ['panadol__morning', 'med-panadol__morning'] } });
  assert.equal(a.webOf('ventolin'), 'z1z1z1z1z1z1');
  assert.equal(a.aliases['med-ventolin'], 'z1z1z1z1z1z1');
  assert.ok(labelsFor('q7w8e9r0t1y2__morning', a).length >= 2, 'gabapentin gets phone labels too');
});

test('names shared by two medications are not guessed', () => {
  const dup = { meds: [...web.meds, { id: 'dup000000000', name: 'Panadol' }] };
  const a = buildAliases({}, dup, { meds: [{ id: 'panadol', name: 'Panadol' }] });
  assert.equal(a.aliases.panadol, undefined);
});

test('a phone tick shows on the web, and a web tick shows on the phone', () => {
  const alias = buildAliases({}, web, phone);
  // phone ticked Panadol morning (its four labels)
  let r = reconcileDoses({ medlog: { [today]: phoneLabels('panadol', 'morning') }, deleted: [], ops: [], alias, today });
  assert.ok(r.medlog[today].includes('k2x9f0a1b3c4__morning'), 'web label added');
  // web ticked Gabapentin morning
  r = reconcileDoses({ medlog: { [today]: ['q7w8e9r0t1y2__morning'] }, deleted: [], ops: [{ date: today, token: 'q7w8e9r0t1y2__morning', taken: true }], alias, today });
  for (const l of phoneLabels('gabapentin300mg', 'morning').slice(0, 2)) assert.ok(r.medlog[today].includes(l), `phone label ${l}`);
});

test('a web untick clears every phone label, and an older phone copy cannot tick it again', () => {
  const alias = buildAliases({}, web, phone);
  const ticked = [...phoneLabels('panadol', 'morning'), 'k2x9f0a1b3c4__morning'];
  let r = reconcileDoses({ medlog: { [today]: ticked }, deleted: [], ops: [{ date: today, token: 'k2x9f0a1b3c4__morning', taken: false, baseTaken: true }], alias, today });
  assert.deepEqual(r.medlog[today] || [], []);
  // the phone, not yet refreshed, sends its old copy with the morning labels still in it
  r = reconcileDoses({ medlog: { [today]: ['panadol__morning', 'med-panadol__morning'] }, deleted: r.deleted, ops: [], alias, today });
  assert.ok(!(r.medlog[today] || []).some((l) => l.endsWith('__morning')), 'still unticked');
});

test('the phone untick is worked out from its previous copy in the same session', () => {
  const window = recentDates(today);
  const before = tokensOf({ [today]: [...phoneLabels('panadol', 'morning'), ...phoneLabels('panadol', 'night')] }, window);
  const after = tokensOf({ [today]: phoneLabels('panadol', 'night') }, window);
  const ops = phoneChanges(before, after, window);
  assert.ok(ops.some((o) => o.token === 'panadol__morning' && o.taken === false));
  const alias = buildAliases({}, web, phone);
  const server = { [today]: [...before[today], 'k2x9f0a1b3c4__morning', 'k2x9f0a1b3c4__night'] };
  const r = reconcileDoses({ medlog: server, deleted: [], ops, alias, today });
  assert.ok(!r.medlog[today].includes('k2x9f0a1b3c4__morning'), 'web morning cleared');
  assert.ok(r.medlog[today].includes('k2x9f0a1b3c4__night'), 'web night kept');
});

test('a dose ticked again after an untick comes back on both apps', () => {
  const alias = buildAliases({}, web, phone);
  let r = reconcileDoses({ medlog: { [today]: ['k2x9f0a1b3c4__morning'] }, deleted: [], ops: [{ date: today, token: 'k2x9f0a1b3c4__morning', taken: false }], alias, today });
  r = reconcileDoses({ medlog: { [today]: ['panadol__morning'] }, deleted: r.deleted, ops: [{ date: today, token: 'panadol__morning', taken: true }], alias, today });
  assert.ok(r.medlog[today].includes('k2x9f0a1b3c4__morning'));
});

test('an empty phone copy after a failed load is not read as unticking everything', () => {
  const window = recentDates(today);
  const before = tokensOf({ [today]: [...phoneLabels('panadol', 'morning'), ...phoneLabels('panadol', 'night')] }, window);
  assert.equal(phoneChanges(before, {}, window).filter((o) => !o.taken).length, 0);
});

test('the first save of a phone session only adds ticks', () => {
  const window = recentDates(today);
  assert.deepEqual(phoneChanges(undefined, tokensOf({ [today]: ['panadol__morning'] }, window), window), []);
});

test('unknown labels and old days are left alone', () => {
  const alias = buildAliases({}, web, phone);
  const r = reconcileDoses({ medlog: { '2025-01-01': ['panadol__morning'], [today]: ['mystery__night'] }, deleted: [], ops: [], alias, today });
  assert.deepEqual(r.medlog['2025-01-01'], ['panadol__morning']);
  assert.deepEqual(r.medlog[today], ['mystery__night']);
});

// Formats seen in real phone data: single-underscore slots and labels built from a
// medication's "also known as" name.
test('single-underscore labels follow ticks and unticks', () => {
  const alias = buildAliases({}, web, { meds: [{ id: 'k2x9f0a1b3c4', name: 'Panadol' }], medlog: { '2026-11-20': ['panadol__morning', 'panadol_morning'] } });
  const ticked = ['k2x9f0a1b3c4__morning', 'k2x9f0a1b3c4_morning', 'panadol__morning', 'panadol_morning', 'panadol'];
  let r = reconcileDoses({ medlog: { [today]: ticked }, deleted: [], ops: [{ date: today, token: 'k2x9f0a1b3c4__morning', taken: false, baseTaken: true }], alias, today });
  assert.deepEqual(r.medlog[today] || [], [], 'web untick clears both separator styles');
  r = reconcileDoses({ medlog: { [today]: ['panadol_morning'] }, deleted: [], ops: [{ date: today, token: 'panadol_morning', taken: true }], alias, today });
  assert.ok(r.medlog[today].includes('k2x9f0a1b3c4__morning'), 'phone single-underscore tick reaches the web');
});

test('labels built from the also-known-as name are linked', () => {
  const meds = { meds: [{ id: 'a1b2c3d4e5f6', name: 'Panadol Osteo', alsoKnownAs: 'Paracetamol', routine: ['morning'] }] };
  const alias = buildAliases({}, meds, { meds: meds.meds, medlog: { '2026-11-20': ['paracetamol__morning', 'med-paracetamol__morning'] } });
  assert.equal(alias.webOf('paracetamol'), 'a1b2c3d4e5f6');
  assert.equal(alias.webOf('med-paracetamol'), 'a1b2c3d4e5f6');
  const r = reconcileDoses({ medlog: { [today]: ['a1b2c3d4e5f6__morning'] }, deleted: [], ops: [{ date: today, token: 'a1b2c3d4e5f6__morning', taken: true }], alias, today });
  assert.ok(r.medlog[today].includes('paracetamol__morning'), 'web tick shows under the phone label');
});
