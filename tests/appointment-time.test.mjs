// Native segmented time controls could reject a valid local time in Safari.
// Validate only on Save, retain the typed value, and sync canonical HH:MM.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import worker from '../cloudflare/worker.js';

const source = readFileSync(new URL('../assets/dashboardbeta-calendar-20261107-wn2.js', import.meta.url), 'utf8');

function renderAppointmentForm(initialData, bundle = source) {
  const jsx = (type, props) => ({ type, ...props });
  const start = bundle.indexOf('function Xt('), end = bundle.indexOf('function ', start + 9);
  const slots = []; let cursor = 0, saved, focused = false;
  const K = { useState: initial => { const i = cursor++; if (!(i in slots)) slots[i] = typeof initial === 'function' ? initial() : initial; return [slots[i], value => { slots[i] = typeof value === 'function' ? value(slots[i]) : value; }]; } };
  const context = { K, $: { jsx, jsxs: jsx, Fragment: 'fragment' }, wnFreq: t => t.freq || '', WnMedOptions: null, WnAppointmentContactPicker: null, WnPopHead: null, WnSeverity: null, WN_POPUPS: {}, J: () => '2026-12-15', Se: () => [], Jt: () => [], qt: [], Kt: [], s: 'icon' };
  const component = vm.runInNewContext('(' + bundle.slice(start, end) + ')', context);
  const props = { kind: 'appt', initialData, onClose() {}, onSaveRecord: (kind, form, id) => { saved = { kind, form, id }; }, contacts: [] };
  const find = (node, test) => { if (!node || typeof node !== 'object') return; if (test(node)) return node; for (const child of [node.children].flat(Infinity)) { const hit = find(child, test); if (hit) return hit; } };
  const render = () => { cursor = 0; return component(props); };
  return { tree: render, find, saved: () => saved, state: () => slots, focused: () => focused,
    input: () => find(render(), n => n.id === 'wn-appointment-time'),
    enter: value => find(render(), n => n.id === 'wn-appointment-time').onChange({ target: { value } }),
    submit: () => find(render(), n => n.type === 'form').onSubmit({ preventDefault() {}, currentTarget: { elements: { namedItem: name => name === 'appointment-time' ? { focus: () => { focused = true; } } : null } } })
  };
}


const fixture = { title: 'Physiotherapy Check-up', date: '2027-01-27', notes: 'Bring results', specialist: 'Dr Example', loc: 'Clinic' };
const variants = [
  ['new', source],
  ['production worker', async () => {
    const response = await worker.fetch(new Request('https://wellnest.services/assets/dashboardbeta-calendar-20261107-wn2.js'), { ASSETS: { fetch: async () => new Response(source, { headers: { 'Content-Type': 'application/javascript' } }) } });
    assert.equal(response.status, 200);
    const bundle = await response.text();
    assert.ok(bundle.includes('function WnAppointmentContactPicker('), 'production contact enhancement remains active');
    return bundle;
  }]
];
for (const [label, getBundle] of variants) {
  test(label + ': new appointment saves 09:30 am and preserves appointment details', async () => {
    const bundle = typeof getBundle === 'function' ? await getBundle() : getBundle;
    const form = renderAppointmentForm(fixture, bundle);
    assert.equal(form.input().type, 'text', 'no native time validation');
    assert.equal(form.input().value, '');
    for (const part of ['0', '09:', '09:30', '09:30 am']) {
      form.enter(part);
      assert.equal(form.input().value, part, 'typed value must not be reset');
    }
    form.submit();
    assert.equal(form.saved().kind, 'appt');
    for (const [key, value] of Object.entries(fixture)) assert.equal(form.saved().form[key], value, key);
    assert.equal(form.saved().form.time, '09:30');
    assert.equal(form.saved().id, undefined);
  });
}
test('appointment time accepts 12-hour, 24-hour, legacy seconds and empty values', () => {
  for (const [typed, expected] of [['9:30 AM','09:30'],['13:30','13:30'],['1:30 pm','13:30'],['12:00 am','00:00'],['12:00 PM','12:00'],['00:00','00:00'],['23:59','23:59'],['09:30:45','09:30'],[' 09:30 a.m. ','09:30'],['',''],['  ','']]) {
    const form = renderAppointmentForm(fixture);
    form.enter(typed);
    form.submit();
    assert.equal(form.saved().form.time, expected, typed);
  }
});
test('editing an existing appointment preserves the record ID and normalises legacy time', () => {
  const form = renderAppointmentForm({ ...fixture, id: 'existing', time: '1:30 pm' });
  assert.equal(form.input().value, '13:30');
  form.enter('2:15 pm');
  form.submit();
  assert.equal(form.saved().id, 'existing');
  assert.equal(form.saved().form.time, '14:15');
  assert.equal(form.saved().form.notes, fixture.notes);
});
test('invalid times show a precise error, focus the field and never save; correction succeeds', () => {
  for (const typed of ['25:00','12:60','13:00 pm','00:30 am','9:','9:3','9:30 m','9:30:99','not a time']) {
    const form = renderAppointmentForm(fixture);
    form.enter(typed);
    form.submit();
    assert.equal(form.saved(), undefined, typed);
    assert.equal(form.input().value, typed);
    assert.equal(form.input()['aria-invalid'], true);
    assert.ok(form.focused());
    assert.match(form.find(form.tree(), n => n.role === 'alert').children, /Enter a valid time/);
    form.enter('09:30');
    assert.equal(form.input()['aria-invalid'], false);
    form.submit();
    assert.equal(form.saved().form.time, '09:30');
  }
});
test('invalid legacy time is not silently discarded on edit', () => {
  const form = renderAppointmentForm({ ...fixture, id: 'existing', time: '9:xx' });
  assert.equal(form.input().value, '9:xx');
  form.submit();
  assert.equal(form.saved(), undefined);
});
