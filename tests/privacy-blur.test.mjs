import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {DatabaseSync} from 'node:sqlite';
import worker from '../cloudflare/worker.js';
import {privacyBlurSource, PRIVACY_SOURCE} from '../cloudflare/privacy-blur.js';

const path = '/assets/dashboardbeta-calendar-20261107-wn2.js';
const db = new DatabaseSync(':memory:');
const prepare = (sql, args = []) => ({
  bind: (...a) => prepare(sql, a),
  first: async () => db.prepare(sql).get(...args) ?? null,
  all: async () => ({results: db.prepare(sql).all(...args)}),
  run: async () => ({meta: {changes: Number(db.prepare(sql).run(...args).changes)}}),
});
const env = {
  DB: {prepare, batch: async list => { for (const s of list) await s.run(); return []; }},
  ASSETS: {fetch: async () => new Response(readFileSync(new URL('..' + path, import.meta.url), 'utf8'), {headers: {'Content-Type': 'text/javascript'}})},
};

test('the dashboard is served with the blur setting, and every contact spot is covered', async () => {
  const served = await (await worker.fetch(new Request('https://wellnest.services' + path), env, {waitUntil() {}})).text();
  // The change is all or nothing, so finding the setting means every spot matched.
  assert.ok(served.includes('function WnBlurSetting('));
  assert.equal(served.split('(0,$.jsx)(WnBlurButton,{page:!0})').length, 4, 'Care Circle, Appointments and Emergency Plan');
  assert.equal(served.split('(0,$.jsx)(WnBlurButton,{})').length, 3, 'contact and appointment pop-ups');
  assert.match(served, /children:`Related contacts`\}\),r!==`appts`&&\(0,\$\.jsx\)\(WnBlurButton,\{page:r\}\)/, 'the filtered contacts in every section');
  assert.equal(privacyBlurSource(served), served);
});
test('an unexpected bundle is left alone', () => assert.equal(privacyBlurSource('changed'), 'changed'));
test('a contact keeps their title and first name readable, and the rest is blurred', async () => {
  const start = PRIVACY_SOURCE.indexOf('function wnNameParts('), end = PRIVACY_SOURCE.indexOf('function WnName(');
  const parts = new Function(PRIVACY_SOURCE.slice(start, end) + 'return wnNameParts')();
  for (const [name, shown, hidden] of [
    ['Dr. Jane Citizen', 'Dr. Jane', 'Citizen'], ['Professor Sam Lee Example', 'Professor Sam', 'Lee Example'],
    ['Associate Professor Jo Example', 'Associate Professor Jo', 'Example'], ['A/Prof Jo Example', 'A/Prof Jo', 'Example'],
    ['Jane Citizen', 'Jane', 'Citizen'], ['Jane', 'Jane', ''], ['Dr Citizen', 'Dr', 'Citizen'],
    ['Citizen, Jane', '', 'Citizen, Jane'], ['', '', ''],
  ]) assert.deepEqual(parts(name), [shown, hidden], name);
  const served = await (await worker.fetch(new Request('https://wellnest.services' + path), env, {waitUntil() {}})).text();
  assert.equal(served.split('(0,$.jsx)(WnName,{name:').length, 9, 'both overview lines, Care Circle, its pop-up, related contacts, both appointment views and emergency contacts');
});
