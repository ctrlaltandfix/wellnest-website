// Appointment time box: Safari rejected the box with "Invalid value" (Dec 2026).
// The box now keeps its own value while typing and every time is saved as HH:MM.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const source = readFileSync(new URL('../assets/dashboardbeta-calendar-20261107-wn2.js', import.meta.url), 'utf8');

function renderAppointmentForm(initialData) {
  const jsx = (type, props) => ({ type, ...props });
  const start = source.indexOf('function Xt('), end = source.indexOf('function ', start + 9);
  const slots = []; let cursor = 0, saved;
  const K = { useState: initial => { const i = cursor++; if (!(i in slots)) slots[i] = typeof initial === 'function' ? initial() : initial; return [slots[i], value => { slots[i] = typeof value === 'function' ? value(slots[i]) : value; }]; } };
  const context = { K, $: { jsx, jsxs: jsx, Fragment: 'fragment' }, WnMedOptions: null, WnAppointmentContactPicker: null, J: () => '2026-12-15', Se: () => [], Jt: () => [], qt: [], Kt: [], s: 'icon' };
  const component = vm.runInNewContext('(' + source.slice(start, end) + ')', context);
  const props = { kind: 'appt', initialData, onClose() {}, onSaveRecord: (_kind, form) => { saved = form; } };
  const find = (node, test) => { if (!node || typeof node !== 'object') return; if (test(node)) return node; for (const child of [node.children].flat(Infinity)) { const hit = find(child, test); if (hit) return hit; } };
  const render = () => { cursor = 0; return component(props); };
  return { tree: render, find, saved: () => saved, state: () => slots };
}

test('appointment time box keeps its own value and saves HH:MM', () => {
  const form = renderAppointmentForm({ title: 'Results', date: '2026-12-15', time: '1:30 pm' });
  let tree = form.tree();
  const input = form.find(tree, n => n.type === 'time' && n.step === 60);
  assert.ok(input, 'time input found');
  assert.equal(input.value, undefined, 'not a controlled value, so Safari is not reset while typing');
  assert.equal(input.defaultValue, '13:30', 'older "1:30 pm" values open as 13:30');
  const target = { value: '13:30:31', valueAsNumber: 48631000 };
  input.onChange({ currentTarget: target });
  assert.equal(target.value, '13:30', 'seconds are dropped from the box');
  tree = form.tree();
  const formNode = form.find(tree, n => n.type === 'form');
  formNode.onSubmit({ preventDefault() {} });
  assert.equal(form.saved().time, '13:30');
});

test('appointment time can be left empty', () => {
  const form = renderAppointmentForm({ title: 'Results', date: '2026-12-15' });
  let tree = form.tree();
  const input = form.find(tree, n => n.type === 'time' && n.step === 60);
  assert.equal(input.defaultValue, '');
  input.onChange({ currentTarget: { value: '', valueAsNumber: NaN } });
  form.tree();
  form.find(form.tree(), n => n.type === 'form').onSubmit({ preventDefault() {} });
  assert.equal(form.saved().time, '');
});
