import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {mergeAccountRecords} from '../cloudflare/worker.js';
import {reflectionStoreSource} from '../cloudflare/reflection-store.js';

// Journal entries, reminders and professional tips are kept by their own small store in
// the dashboard bundle. The sync changes made to it must leave it able to save.
const source = reflectionStoreSource(readFileSync(new URL('../assets/dashboardbeta-calendar-20261107-wn2.js', import.meta.url), 'utf8'));
const from = source.indexOf('var xt={reflection:'), to = source.indexOf('var wt=[[`reflection`');
const makeStore = new Function('G', source.slice(from, to) + ';return Ct')({pain: 'wn-pain'});

function setup() {
  const map = new Map(), storage = {getItem: k => map.has(k) ? map.get(k) : null, setItem: (k, v) => map.set(k, String(v))};
  let row = null;
  const save = input => {
    const merged = mergeAccountRecords(row?.data?.local_data || {}, input.data.local_data, input._tracker_ops, input._sync_protocol);
    return row = {id: 'b1', created_by_id: 'u1', data: {...input.data, local_data: merged}};
  };
  const client = {entities: {CloudDataBackup: {filter: async () => row ? [row] : [], create: async i => save(i), update: async (_, i) => save(i)}}};
  return {store: makeStore({client, storage, userId: 'u1'}), cloud: () => row.data.local_data};
}

for (const [key, entry] of [['reflection', {id: 'a', date: '2026-12-31', mood: 'Calm', entry: 'First'}], ['refReminders', {id: 'b', text: 'Breathe'}], ['refTips', {id: 'c', name: 'Pacing', description: 'Rest between tasks'}]]) {
  test(key + ': saves, edits, syncs and deletes', async () => {
    const {store, cloud} = setup();
    store.change(key, entry);
    assert.equal(store.read()[key].length, 1);
    await store.sync();
    assert.equal(cloud()[key][0].id, entry.id);
    store.change(key, {...entry, note: 'edited'});
    await store.sync();
    assert.equal(cloud()[key][0].note, 'edited');
    assert.equal(store.read()[key].length, 1);
    store.change(key, {...entry, note: 'edited'}, true);
    await store.sync();
    assert.equal(cloud()[key].length, 0);
    assert.equal(store.read()[key].length, 0);
  });
}
