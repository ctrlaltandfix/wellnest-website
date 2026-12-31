import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { stripBase } from '../cloudflare/sitepaths.js';
import { discovery } from '../tools/discovery.mjs';
import { formatFooter } from '../tools/footer.mjs';
import { homepage } from '../tools/homepage.mjs';
import { trackerComparison } from '../tools/tracker-comparison.mjs';
import { SIGNUP, TRIAL_TAG, trialLinks } from '../tools/trial-links.mjs';

const read = file => readFileSync(new URL('../' + file, import.meta.url), 'utf8');
const built = file => trialLinks(formatFooter(homepage(discovery(trackerComparison(stripBase(read(file)), file), file), file)), file);
const app = built('assets/index-calendar-20261117-wn3.js');
const page = built('chronic-pain-diary.html');

// Exercise the actual generated React expression with just the preview state.
const jsx = (type, props) => ({ type, ...props });
const expression = app.match(/children:m\}\),(.{1,1200}?),!g&&\(0,R\.jsx\)\("details",\{className:"wn-preview-help"/)?.[1];
function render(C, g = false) {
  assert.ok(expression?.includes('className:"wn-preview-diary"'));
  return runInNewContext(expression, { R: { jsx, jsxs: jsx }, C, g });
}

test('only a complete entry before download shows the extra diary action', () => {
  assert.ok(!page.includes('class="wn-preview-diary"'));
  assert.equal(render({ hasData: false }), false);
  assert.equal(render({ hasData: true, hasIncompleteExtraField: true }), false);
  assert.equal(render({ hasData: true }, true), false);
  const panel = render({ hasData: true });
  assert.equal(panel.className, 'wn-preview-diary');
  assert.equal(panel.children.filter(child => child.type === 'a').length, 1);
  const copy = panel.children.map(child => child.children).join(' ');
  assert.match(copy, /30 days of Premium\. No card needed/);
  assert.match(copy, /entry stays in this tab and won’t transfer to your account/);
});

test('the preview opens a fresh diary without the entry, tracker or referrer', () => {
  const panel = render({ hasData: true, notes: 'Fictional note', tracker: 'seizure' });
  assert.doesNotMatch(JSON.stringify(panel), /Fictional note|seizure/);
  const link = panel.children.find(child => child.type === 'a');
  assert.equal(link.href, '/signup?from_url=%2Fdashboard&free=1');
  assert.equal(link.target, '_blank');
  assert.equal(link.rel, 'noopener noreferrer');
  assert.equal(link.referrerPolicy, 'no-referrer');
  assert.match(link['aria-label'], /Start a free diary \(opens in a new tab\)/);
  assert.ok(!link.onClick);
});

test('the shared guard keeps signed-in visitors on the plans path', () => {
  assert.ok(page.includes(TRIAL_TAG));
  for (const signedIn of [false, true]) {
    const link = render({ hasData: true }).children.find(child => child.type === 'a');
    assert.equal(link['data-wn-trial'], '/pricing');
    const listeners = {};
    runInNewContext(read('tools/wn-trial-links.js'), {
      document: { addEventListener(name, listener) { listeners[name] = listener; } },
      localStorage: {
        getItem: key => signedIn && key === 'gotrue.user' ? '{"token":{"access_token":"fictional"}}' : null,
        removeItem() {}
      }
    });
    listeners.click({ target: { closest: selector => selector === 'a[data-wn-trial]' && {
      getAttribute: name => link[name],
      setAttribute: (name, value) => { link[name] = value; }
    } } });
    assert.equal(link.href, signedIn ? '/pricing' : SIGNUP);
  }
});
