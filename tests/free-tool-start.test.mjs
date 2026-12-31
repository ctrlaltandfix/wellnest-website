import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { PLANS, TRIAL_DAYS } from '../cloudflare/billing.js';
import { stripBase } from '../cloudflare/sitepaths.js';
import { trackerComparison } from '../tools/tracker-comparison.mjs';
import { discovery } from '../tools/discovery.mjs';
import { homepage } from '../tools/homepage.mjs';
import { formatFooter } from '../tools/footer.mjs';
import { trialLinks, SIGNUP } from '../tools/trial-links.mjs';
import { signupCallback } from '../tools/signup-callback.mjs';
import { clinicHandout } from '../tools/clinic-handout.mjs';
import { accountLoading, planDetails } from '../tools/plan-details.mjs';
import { shareKit } from '../tools/share-kit.mjs';
import { kitActions } from '../tools/kit-actions.mjs';
import { chartSignup } from '../tools/chart-signup.mjs';
import { guideSignup } from '../tools/guide-signup.mjs';
import { freeToolStart } from '../tools/free-tool-start.mjs';

const file = 'assets/index-calendar-20261117-wn3.js';
const before = [stripBase, trackerComparison, discovery, homepage, formatFooter, trialLinks, signupCallback,
  clinicHandout, planDetails, accountLoading, shareKit, kitActions, chartSignup, guideSignup]
  .reduce((text, step) => step(text, file), readFileSync(new URL('../' + file, import.meta.url), 'utf8'));
const app = freeToolStart(before, file);
const section = (source, start, stop) => source.slice(source.indexOf(start), source.indexOf(stop, source.indexOf(start)));
const privateText = 'PRIVATE TEST ENTRY & ? #';

// Execute the shipped form logic. Only the React runtime, browser, print popup
// and PDF library are simulated. No test data leaves the VM for a live app.
function mount(meds) {
  let index, field, form, offer;
  const state = [], actions = [], events = [];
  const controls = { allow: false, signedIn: false };
  function jsx(type, props) {
    if (type === 'form') form = props;
    if (props.id === 'wm-note' || props.placeholder === 'Brand or active ingredient') field = props;
    if (props.className?.endsWith(' wn-tool-invite')) offer = props;
    return { type, ...props };
  }
  const code = meds
    ? section(app, 'function sy()', 'var cy=')
    : section(app, 'function Jv()', 'function Yv(').replace('await import(`./wn-summary-pdf-20261231.js`)', 'summaryLibrary');
  const renderForm = runInNewContext('(' + code + ')', {
    R: { jsx, jsxs: jsx }, Uv: null, pe: null, Te: null, _e: null, Pe: null, A: null,
    Yv: null, je: null, Me: null, j: null, oy: {}, ry: '', ay: [], Wv: '',
    p: {
      useState(initial) {
        const n = index++;
        if (!(n in state)) state[n] = initial;
        return [state[n], next => { state[n] = typeof next === 'function' ? next(state[n]) : next; }];
      },
      useEffect() {}, useRef: current => ({ current }),
    },
    localStorage: { getItem(key) {
      if (controls.blocked) throw Error('Storage off');
      return controls.signedIn && key === 'gotrue.user' ? '{"token":"example"}' : null;
    } },
    Gv: { note: '' }, Kv: [{ id: 'note', label: 'Notes' }],
    iy: id => ({ id, name: '', strength: '', directions: '', notes: '' }),
    ny: data => { actions.push(data.medications[0].name); return controls.allow; },
    Av: async () => ({ jsPDF: class { save() { if (!controls.allow) throw Error('Save failed'); } } }),
    __vite__mapDeps() {}, summaryLibrary: { summaryPdf: (_, notes) => actions.push(notes[0][1]) },
    qv: (...args) => events.push(args), console: { error() {} },
  });
  function render() { index = 0; offer = undefined; renderForm(); return offer; }
  return {
    controls, events, actions, render,
    enter(value) { field.onChange({ target: { value } }); return render(); },
    async submit() {
      form.onSubmit({ preventDefault() {} });
      await new Promise(resolve => setImmediate(resolve));
      return render();
    },
  };
}

for (const meds of [false, true]) {
  test((meds ? 'medication list' : 'appointment PDF') + ' offers a private, optional trial only after success', async () => {
    const tool = mount(meds);
    assert.equal(tool.render(), undefined);
    assert.equal(await tool.submit(), undefined);
    assert.equal(tool.actions.length, 0);
    assert.equal(tool.enter(privateText), undefined);
    assert.equal(await tool.submit(), undefined, 'blocked popup or failed download');
    tool.controls.allow = true;
    const offer = await tool.submit();
    assert.deepEqual(tool.actions, [privateText, privateText]);
    const rendered = JSON.stringify(offer);
    assert.ok(!rendered.includes(privateText));
    assert.ok(rendered.includes(TRIAL_DAYS + ' days'));
    assert.ok(rendered.includes('No card needed'));
    assert.ok(rendered.includes('opens in a new tab'));
    for (const plan of Object.values(PLANS)) assert.ok(rendered.includes('A$' + (plan.amount / 100).toFixed(2)));
    const anchors = [...offer.children, ...offer.children.at(-1).children].filter(item => item?.type === 'a');
    assert.deepEqual(anchors.map(a => a.href), meds ? [SIGNUP, '/pricing', '/medication-tracker'] : [SIGNUP]);
    assert.equal(anchors[0]['data-wn-trial'], '/pricing');
    for (const link of anchors) {
      assert.equal(link.target, '_blank');
      assert.equal(link.rel, 'noopener noreferrer');
      assert.equal(link.referrerPolicy, 'no-referrer');
      assert.equal(link.onClick, undefined);
    }
    assert.deepEqual(tool.events, meds ? [] : [['wellnest_summary_pdf_download']]);
    tool.controls.signedIn = true;
    assert.equal(tool.render(), undefined);
    tool.controls.blocked = true;
    assert.ok(tool.render());
    assert.equal(tool.enter('edited'), undefined);
  });
}

test('printing, saved documents and the actual pricing event are independent of the invitation', () => {
  for (const [from, to] of [['function ty(', 'var ry='], ['function Jv()', 'o&&(0,R.jsxs)(`p`,{className:`wm-status`']]) {
    const original = section(before, from, to);
    assert.ok(original.length > 1000 && app.includes(original));
  }
  assert.equal(app.split('wellnest_summary_to_pricing').length, 2);
  assert.ok(app.includes('href:`/pricing`,className:`wm-btn`,onClick:()=>{qv(`wellnest_summary_to_pricing`)'));
  assert.ok(app.includes('@media print { .wn-tool-invite { display:none!important } }'));
});

test('the transform ignores other files and stops on unexpected markup', () => {
  assert.equal(freeToolStart('unrelated', 'free-medication-list.html'), 'unrelated');
  assert.throws(() => freeToolStart(before.replace('s&&(0,R.jsxs)(`div`,{className:`wn-tool-next`', ''), file), /free tool markup/);
  assert.throws(() => freeToolStart(app, file), /free tool markup/);
});
