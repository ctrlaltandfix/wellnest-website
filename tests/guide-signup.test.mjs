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
import { trialLinks, SIGNUP, TRIAL_TAG } from '../tools/trial-links.mjs';
import { signupCallback } from '../tools/signup-callback.mjs';
import { clinicHandout } from '../tools/clinic-handout.mjs';
import { accountLoading, planDetails } from '../tools/plan-details.mjs';
import { shareKit } from '../tools/share-kit.mjs';
import { kitActions } from '../tools/kit-actions.mjs';
import { guideSignup } from '../tools/guide-signup.mjs';
import worker from '../cloudflare/worker.js';

const read = file => readFileSync(new URL('../' + file, import.meta.url), 'utf8');
const before = file => [stripBase, trackerComparison, discovery, homepage, formatFooter, trialLinks,
  signupCallback, clinicHandout, planDetails, accountLoading, shareKit, kitActions]
  .reduce((text, step) => step(text, file), read(file));
const aside = /<aside class="gp-guide-choice"[^>]*>[\s\S]*?<\/aside>/;
const bundle = 'assets/index-calendar-20261117-wn3.js';
const source = before(bundle);
const app = guideSignup(source, bundle);
const start = app.indexOf('(0,R.jsxs)(`aside`,{className:`gp-guide-choice`');
const end = app.indexOf(',d&&(0,R.jsx)(Pv,', start);
const jsx = (type, props) => ({ type, ...props });
const offer = runInNewContext(app.slice(start, end), { R: { jsx, jsxs: jsx } });
const [disclosure, title, cost, links, preview, product] = offer.children;
const [trial, demo, pricing] = links.children;

test('the guides show current costs and a choice of signup, free preview and pricing', () => {
  assert.match(disclosure.children, /published by WellNest/);
  assert.match(title.children, /WellNest cost/);
  assert.ok(cost.children.includes(TRIAL_DAYS + ' days of Premium free'));
  assert.match(cost.children, /No card needed/);
  assert.match(cost.children, /logging symptoms for free/);
  assert.match(cost.children, /renew until cancelled/);
  for (const plan of [PLANS.fullaccess, PLANS.yearly]) {
    assert.ok(cost.children.includes('A$' + (plan.amount / 100).toFixed(2) + '/' + plan.interval));
  }
  assert.match(preview.children, /without an account/);
  assert.match(preview.children, /not a medical report/);
  assert.equal(links.children.length, 3);
  assert.equal(trial.href, SIGNUP);
  assert.equal(trial['data-wn-trial'], '/pricing');
  assert.equal(trial.onClick, undefined);
  assert.equal(demo.href, '/chronic-pain-diary#wd-workspace');
  assert.ok(read('chronic-pain-diary.html').includes('id="wd-workspace"'));
  assert.equal(pricing.href, '/pricing');
  for (const link of [demo, pricing]) {
    assert.equal(typeof link.onClick, 'function');
    assert.equal(link['data-wn-trial'], undefined);
  }
});

for (const slug of ['best-chronic-illness-tracker-apps', 'chronic-health-tracker-guide']) {
  test(slug + ' matches React on both URLs, leaving comparisons and sources intact', () => {
    for (const file of [slug + '.html', slug + '/index.html']) {
      const initial = before(file);
      const page = guideSignup(initial, file);
      assert.ok(page.includes(TRIAL_TAG));
      assert.equal(initial.replace(aside, ''), page.replace(aside, ''));
      const [box] = page.match(aside);
      const copy = Array.from(offer.children, node => node === links
        ? Array.from(links.children, link => link.children).join('') : node.children).join('');
      assert.equal(box.replace(/<[^>]+>/g, ''), copy);
      const anchors = Array.from(box.matchAll(/<a href="([^"]+)"([^>]*)>/g), m => [m[1].replace('&amp;', '&'), m[2]]);
      assert.deepEqual(anchors, [[trial.href, ' data-wn-trial="/pricing"'], [demo.href, ''], [pricing.href, ''], [product.href, '']]);
    }
  });
}

test('the Worker preserves trial priority and a single secondary product link in HTML and JS', async () => {
  assert.equal(product.href, '/chronic-illness-tracker');
  for (const path of ['best-chronic-illness-tracker-apps', 'chronic-health-tracker-guide', bundle]) {
    const js = path === bundle;
    const file = path + (js ? '' : '.html');
    const input = js ? app : guideSignup(before(file), file);
    const response = await worker.fetch(new Request('https://wellnest.services/' + path), {
      ASSETS: { fetch: async () => new Response(input, { headers: { 'Content-Type': js ? 'application/javascript' : 'text/html' } }) }
    });
    assert.equal(response.status, 200);
    const output = await response.text();
    if (js) {
      assert.ok(output.includes(app.slice(start, end)));
    } else {
      assert.equal(output.match(aside)[0], input.match(aside)[0]);
    }
  }
});

test('the trial button uses the existing signed-in guard and clears a stale plan on free signup', () => {
  for (const signedIn of [true, false]) {
    const handlers = {}, link = { ...trial }, removed = [];
    link.setAttribute = (name, value) => { link[name] = value; };
    link.getAttribute = name => link[name];
    runInNewContext(read('tools/wn-trial-links.js'), {
      document: { addEventListener: (name, fn) => { handlers[name] = fn; } },
      localStorage: { getItem: () => signedIn ? '{"token":"test"}' : null, removeItem: key => removed.push(key) },
    });
    handlers.click({ target: { closest: () => link } });
    assert.equal(link.href, signedIn ? '/pricing' : SIGNUP);
    assert.deepEqual(removed, signedIn ? [] : ['wn_pending_plan', 'wn_pending_plan_at']);
  }
});

test('guide changes are limited to the expected pages and fail if the shared markup drifts', () => {
  const file = 'chronic-health-tracker-guide.html';
  const original = read(file);
  assert.equal(guideSignup(original, 'pricing.html'), original);
  assert.throws(() => guideSignup(original + original, file), /single guide offer/);
  assert.throws(() => guideSignup(original.replace('Try a health report', 'Try something else'), file), /single guide offer/);
  assert.throws(() => guideSignup(source.replace('buyerGuideCta:!0', 'buyerGuideCta:!1'), bundle), /two buyer guides/);
});
