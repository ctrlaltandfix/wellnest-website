import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { discovery } from '../tools/discovery.mjs';
import { homepage } from '../tools/homepage.mjs';
import { stripBase } from '../cloudflare/sitepaths.js';
import { entryDetails } from '../assets/wn-diary-entry.js';

const read = file => readFileSync(file, 'utf8');
const built = file => homepage(discovery(stripBase(read(file)), file), file);
const app = built('assets/index-calendar-20261117-wn3.js');
// Use the actual form validator without booting the router or an account.
const start = app.indexOf('iv={pain:{title:');
const end = app.indexOf('var fv=', start);
assert.ok(start > 0 && end > start);
const build = runInNewContext('var ' + app.slice(start, end) + ';dv', {Date});
function entry(kind, reading, fields) {
  const config = build(kind, reading, null, new Date(2026,11,28), fields);
  return entryDetails(config, kind);
}

test('the diary accepts notes alone, skips blanks and preserves a deliberate zero', () => {
  const plain = entry('pain', null, {notes:'  Stopped cooking.  ', symptoms:'other diary'});
  assert.equal(plain.date, '28 Dec 2026');
  assert.equal(plain.reading, undefined);
  assert.deepEqual(plain.fields, [['Triggers / notes','Stopped cooking.']]);
  const zero = entry('pain', 0, {});
  assert.equal(zero.reading.value, '0/10');
  assert.deepEqual(zero.fields, []);
  assert.throws(() => entry('pain', null, {notes:' '}), /Enter a reading/);
  assert.throws(() => entry('pain', 2, {customLabel:'Question for my GP'}), /Complete both/);
  assert.throws(() => entryDetails({preview:false},'pain'), /public diary/);
});

test('the entry shows readings, symptoms and custom answers just once in each diary', () => {
  const asthma = entry('asthma', 410, {symptoms:'Tightness',trigger:'Dust',relieverPuffs:'0'});
  assert.equal(asthma.reading.value, '410 L/min');
  assert.deepEqual(asthma.fields, [['Symptoms','Tightness'],['Trigger','Dust'],['Reliever puffs','0']]);
  const seizure = entry('seizure', 45, {
    seizureType:'Unclear', possibleTriggers:'Unknown', recovery:'Rested',
    customLabel:'Witness notes', customValue:'Paused while speaking.'
  });
  assert.equal(seizure.theme.title, 'Seizure diary');
  assert.equal(seizure.reading.value,'45 sec');
  assert.deepEqual(seizure.fields, [['Type','Unclear'],['Possible triggers','Unknown'],
    ['Notes / recovery','Rested'],['Witness notes','Paused while speaking.']]);
  assert.equal(entry('pain',null,{notes:'x'.repeat(220)}).fields[0][1].length,160);
  assert.deepEqual(entry('pain', null, {customLabel:'Daily impact',customValue:'Left early.'}).fields,
    [['Daily impact','Left early.']]);
});

test('personal PDF, sample and saved diary have different labels and destinations', () => {
  for (const file of ['index.html','404.html']) {
    const html = built(file);
    assert.equal(html.split('one pain, asthma or seizure diary entry').length - 1, 2);
    assert.ok(html.includes('href="/wellnest-sample-pain-report.pdf"'));
    assert.ok(html.includes('href="/chronic-pain-diary#wd-workspace"'));
  }
  for (const page of [app, built('chronic-pain-diary.html'), built('chronic-pain-diary/index.html')]) {
    assert.ok(page.includes('download a note without a reading'));
    assert.ok(page.includes('WellNest-diary-entry.pdf'));
    assert.ok(page.includes('Premium lets you export dated reports from your saved diary.'));
    assert.ok(!page.includes('Nothing is added to your PDF until you choose.'));
  }
  assert.ok(app.includes('import("./wn-diary-entry.js")'));
  assert.ok(app.includes('Preparing PDF…'));
  assert.equal(app.includes('Preparing sample…'),false);
});
