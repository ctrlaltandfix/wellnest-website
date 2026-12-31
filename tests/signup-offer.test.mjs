import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

const read = path => readFileSync(new URL('../assets/' + path, import.meta.url), 'utf8');
const script = read('wn-login-20261202a.js');
const form = read('signin-a7102026-calendar-20261107-wn2.js');
const pricing = '/login?mode=signup&from_url=%2Fpricing';
const now = 1800000000000;

// Exercise the actual observer against the two text nodes rendered by the
// account form. Missing methods on storage make accidental writes fail.
function display(url, key = 'yearly', pendingAt = now) {
  let place;
  const title = {}, subtitle = {}, card = {}, location = new URL(url, 'https://wellnest.services');
  const body = {
    querySelector: selector => ({
      '.si-title': title, '.si-title + .si-sub': subtitle,
    })[selector],
    querySelectorAll: () => [],
  };
  const intro = { querySelector: selector => selector === '.wn-login-benefits' ? {} : card };
  const page = { querySelector: selector => ({ '.si-card-body': body, '.si-intro': intro })[selector] };
  const document = { documentElement: { setAttribute() {} }, querySelector: () => page };
  const localStorage = { getItem(name) {
    if (key === 'blocked') throw new Error('Storage off');
    return name === 'wn_pending_plan' ? key : pendingAt;
  } };
  class MutationObserver {
    constructor(fn) { place = fn; }
    observe() {}
  }
  runInNewContext(script, { window: {}, location, localStorage, URLSearchParams, document, MutationObserver, Date: { now: () => now } });
  return (heading = 'Create your account', original = 'Start tracking in a calm, private space.') => {
    title.textContent = heading;
    subtitle.textContent = original;
    place();
    return [subtitle.textContent, card.textContent];
  };
}

test('the sign-up note targets the subtitle directly after the title, separate from the password hint', () => {
  assert.match(form, /className:`si-title`,children:P\}\),\(0,d.jsx\)\(`p`,\{className:`si-sub`,children:M/);
  assert.ok(form.includes('Use at least 8 characters for your password.'));
  for (const path of ['/signup', '/signup?free=1&from_url=%2Fdashboard', pricing + '&free=1']) {
    const [note, card] = display(path)();
    assert.match(note, /30 days.*No card needed.*logging for free/);
    assert.doesNotMatch(note, /Stripe|A\$/);
    assert.equal(card, 'No card needed to start');
  }
});

test('paid signup labels the selected price only on a fresh return to pricing', () => {
  for (const [key, price] of [['yearly', 'A$44.99 a year'], ['fullaccess', 'A$4.99 a month']]) {
    const [note, card] = display(pricing, key, now - 86399999)();
    assert.ok(note.includes(price));
    assert.match(note, /Stripe Checkout/);
    assert.equal(card, 'Card needed at Stripe Checkout');
  }
  for (const [key, time] of [['invalid', now], ['blocked', now], ['fullaccess', now - 86400000], ['yearly', now + 1], ['yearly', null], ['yearly', 'bad']]) {
    assert.doesNotMatch(display(pricing, key, time)()[0], /You chose|A\$|Stripe/);
  }
});

test('switching modes leaves sign-in, confirmation and recovery copy alone', () => {
  for (const path of [pricing, '/signup?free=1']) {
    const render = display(path);
    const first = render();
    for (const title of ['Welcome back', 'Check your email', 'Reset your password', 'Set your password']) {
      assert.deepEqual(render(title, 'Original copy'), ['Original copy', 'No card needed to start']);
    }
    assert.deepEqual(render(), first);
  }
});
