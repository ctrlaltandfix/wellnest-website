// New visitors' trial buttons open sign-up in the finished pages; links about
// pricing do not. Runs the same steps as tools/build-cloudflare.mjs.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { stripBase } from '../cloudflare/sitepaths.js';
import { discovery } from '../tools/discovery.mjs';
import { homepage } from '../tools/homepage.mjs';
import { formatFooter } from '../tools/footer.mjs';
import { trackerComparison } from '../tools/tracker-comparison.mjs';
import { SIGNUP, TRIAL_TAG, trialLinks } from '../tools/trial-links.mjs';

const read = name => readFileSync(new URL('../' + name, import.meta.url), 'utf8');
const built = file => trialLinks(formatFooter(homepage(discovery(trackerComparison(stripBase(read(file)), file), file), file)), file);
const anchors = html => [...html.matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a>/g)].map(([, attributes, body]) => ({
  attributes, href: attributes.match(/href="([^"]*)"/)?.[1].replaceAll('&amp;', '&') || '',
  label: body.replace(/<svg[\s\S]*?<\/svg>/g, '').replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim(),
}));
const press = read('cloudflare/worker.js').match(/var WELLNEST_PRODUCT_FACTS_HTML = `([\s\S]*?)`;/)[1];

test('every trial button on every page opens sign-up, and pricing links stay', () => {
  const files = readdirSync(new URL('..', import.meta.url)).filter(name => name.endsWith('.html'));
  let trials = 0, pricing = 0;
  for (const [file, html] of [...files.map(name => [name, built(name)]), ['pricing/index.html', built('pricing/index.html')], ['press (server)', press]]) {
    for (const { href, label, attributes } of anchors(html)) {
      if (/^(?:start (?:a |my )?free|start wellnest free|sign up|track medications free)\b/i.test(label)) {
        assert.equal(href, SIGNUP, `${file}: ${label}`);
        trials++;
      }
      if (/pricing|plans|prices|premium|A\$/i.test(label)) {
        assert.ok(!href.includes('/signup'), `${file}: ${label}`);
        if (href.endsWith('/pricing')) pricing++;
      }
      if (attributes.includes('data-wn-trial')) assert.equal(href, SIGNUP, `${file}: ${label}`);
    }
    if (html.includes('data-wn-trial')) assert.ok(html.includes(TRIAL_TAG), `${file}: signed-in guard`);
  }
  assert.ok(trials > 90 && pricing > 50, `${trials} trial, ${pricing} pricing`);
});

test('the app and shared scripts use the same trial destinations', () => {
  const app = built('assets/index-calendar-20261117-wn3.js');
  assert.equal(app.split('"data-wn-trial":`/pricing`').length - 1, 13);
  assert.ok(app.includes('href:i?`#wp-plans`:`' + SIGNUP + '`,className:`wp-bottom-button`'));
  assert.ok(app.includes('/login?mode=signup&from_url=%2Fpricing'), 'paid plans keep their own route');
  const chrome = built('assets/wn-site-chrome-20261202e.js');
  assert.ok(chrome.includes('data-wn-trial="/pricing">Start free') && chrome.includes('<a href="/pricing">Pricing</a>'));
  assert.ok(built('assets/wn-offers-cards-20261211a.js').includes("['Start free', '" + SIGNUP + "']"));
});

test('a changed app bundle stops the build instead of leaving a stale link', () => {
  assert.throws(() => trialLinks('changed', 'assets/index-calendar-1.js'), /expected 3/);
});

test('signed-in people keep pricing; new visitors drop a half-chosen paid plan', () => {
  const click = session => {
    const store = new Map([['wn_pending_plan', 'yearly'], ['wn_pending_plan_at', '1']]);
    if (session) store.set('gotrue.user', session);
    const listeners = {}, link = { href: SIGNUP, getAttribute: () => '/pricing', setAttribute(_, value) { this.href = value; } };
    runInNewContext(read('tools/wn-trial-links.js'), {
      document: { addEventListener: (name, fn) => { listeners[name] = fn; } },
      localStorage: { getItem: key => store.get(key) ?? null, removeItem: key => store.delete(key) },
    });
    listeners.click({ target: { closest: () => link } });
    return [link.href, store.has('wn_pending_plan')];
  };
  assert.deepEqual(click(null), [SIGNUP, false]);
  assert.deepEqual(click('not json'), [SIGNUP, false]);
  assert.deepEqual(click(JSON.stringify({ token: { access_token: 'made-up' } })), ['/pricing', true]);
});
