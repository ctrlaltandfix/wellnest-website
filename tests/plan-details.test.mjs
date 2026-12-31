import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { stripBase } from '../cloudflare/sitepaths.js';
import { accountLoading, planDetails } from '../tools/plan-details.mjs';
import { trialLinks } from '../tools/trial-links.mjs';
import { clinicHandout } from '../tools/clinic-handout.mjs';
import { trackerComparison } from '../tools/tracker-comparison.mjs';
import { discovery } from '../tools/discovery.mjs';
import { homepage } from '../tools/homepage.mjs';
import { formatFooter } from '../tools/footer.mjs';

const read = path => stripBase(readFileSync(new URL('../' + path, import.meta.url), 'utf8'));
const app = 'assets/index-calendar-20261117-wn3.js';
const banner = read('assets/wn-trial-banner-20261202e.js');
const boost = read('assets/wn-landing-boost-20261211.js');

test('static pricing and checkout views agree on value, privacy, renewal and first charge', () => {
  for (const file of [app, 'pricing.html', 'pricing/index.html']) {
    const pageText = homepage(discovery(trackerComparison(read(file), file), file), file);
    const page = planDetails(clinicHandout(trialLinks(formatFooter(pageText), file), file), file);
    for (const word of ['Keep logging symptoms for free.', 'dated PDF', 'upload new documents',
      'Save A$14.89', '48 hours and 1 minute', 'Otherwise billing starts at checkout.',
      'Settings', 'Manage billing', 'Service providers help run the app', 'until cancelled.']) {
      assert.ok(page.includes(word), file + ': ' + word);
    }
    assert.doesNotMatch(page, /First 30 days free, then AU\$|We never sell or share your data|Billing starts after your free 30 days/);
    if (file === app) {
      assert.ok(page.includes('productKey===`yearly`?`yearly`:`monthly`'));
      assert.ok(page.includes('/login?mode=signup&from_url=%2Fpricing'));
    } else {
      for (const period of ['monthly','yearly']) assert.ok(page.includes('Renews ' + period + ' until cancelled.'));
    }
  }
  assert.equal(planDetails('unchanged', 'index.html'), 'unchanged');
  assert.throws(() => planDetails('stale', app), /Pricing copy changed/);
});

test('homepage and pricing comparisons show what is included for each option', () => {
  for (const script of [boost, read('assets/wn-pricing-section-20261212a.js')]) {
    assert.match(script, /one-entry PDF.*date range/);
    assert.match(script, /Open documents you already saved.*upload new ones/);
    assert.ok(script.includes('A$4.99 a month or A$44.99 a year.'));
  }
  assert.ok(read('assets/wn-pricing-20261202a.js').includes('/wellnest-sample-pain-report.pdf'));
  assert.ok(banner.includes('/wellnest-sample-pain-report.pdf'));
  assert.ok(readFileSync('wellnest-sample-pain-report.pdf','ascii').startsWith('%PDF-'));
});

test('the pricing card keeps existing members in Settings and new visitors on free signup', () => {
  for (const token of [false,true]) {
    let card;
    const page = {querySelector(selector) {
      if (selector === '.pricing-grid') return { before: element => { card = element.innerHTML; } };
      if (selector.includes('faq-section')) return {before() {}};
      return null;
    }};
    const document = {querySelector: () => page, createElement: () => ({
      setAttribute() {}, querySelector() { return {addEventListener() {}}; },
    })};
    const localStorage = {getItem: () => JSON.stringify({token})};
    const body = boost.slice(boost.indexOf('  const SIGNUP'),boost.indexOf('  const paidTerms'));
    runInNewContext(body + '\nfreePlan();', {document,localStorage});
    assert.ok(card.includes(token ? 'href="/settings"' : 'href="/signup?from_url=%2Fdashboard&free=1"'));
    if (token) assert.doesNotMatch(card, /Create free account|Start my free trial/);
  }
});

test('dashboard and Settings distinguish late checkout and free logging', () => {
  const now = 1800000000000, DAY = 86400000;
  const script = banner.slice(banner.indexOf('  function message(a)'),banner.indexOf('  function wireCheckout'));
  const message = runInNewContext(script + '\nmessage', { DAY, Date: {now: () => now, parse: Date.parse} });
  const cutoff = 2 * DAY + 60000;
  for (const left of [30 * DAY, cutoff + 1, cutoff, DAY, 0, -DAY]) {
    const { title, body } = message({plan:'trial', trialEndsAt:new Date(now + left).toISOString()});
    assert.ok(body.includes('Symptom logging stays free.'));
    assert.ok(body.includes('Plans renew until cancelled.'));
    assert.equal(body.includes('If you subscribe, billing starts at checkout.'), left <= cutoff);
    assert.equal(title.includes('Free plan'), left <= 0);
  }
  assert.match(message({plan:'free'}).title, /Free plan/);
  assert.doesNotMatch(banner, /uninterrupted access/);
});

test('only account routes replace the fallback homepage while the form loads', () => {
  for (const file of ['404.html','index.html']) {
    const text = accountLoading(read(file), file);
    const guard = text.match(/<script id="wn-account-start">([\s\S]*?)<\/script>/)[1];
    for (const path of ['/signup', '/login/', '/','/pricing','/dashboard','/login-extra']) {
      let hidden = false;
      const document = {documentElement:{ setAttribute(){ hidden = true; } }};
      runInNewContext(guard,{document,location:{pathname:path}});
      assert.equal(hidden, path === '/signup' || path === '/login/');
    }
    assert.ok(text.includes('.wn-account-start:has(+ #root > #homebeta)'));
    assert.ok(text.includes('href="/contact">contact support'));
  }
});

test('the Terms show the selected billing interval without changing cancellation or renewal', () => {
  for (const file of [app, 'termsofservice.html', 'termsofservice/index.html']) {
    const before = read(file);
    const terms = planDetails(before, file);
    const section = page => page.split('5. Subscriptions and Payments')[1].split('6. ')[0];
    assert.ok(terms.includes('Last updated: 31 December 2026'));
    assert.ok(section(terms).includes('Stripe bills your subscription monthly or yearly, depending on the plan you choose at checkout.'));
    assert.ok(section(terms).includes('Your subscription will automatically renew unless you cancel'));
    assert.equal(section(terms).split('Your subscription will automatically renew')[1], section(before).split('Your subscription will automatically renew')[1]);
    assert.ok(!terms.includes('recurring monthly basis'));
  }
  assert.equal(planDetails(read('privacypolicy.html'), 'privacypolicy.html'), read('privacypolicy.html'));
});
