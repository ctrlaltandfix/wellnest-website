import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { stripBase } from '../cloudflare/sitepaths.js';

const source = stripBase(readFileSync('assets/wn-trial-banner-20261202e.js', 'utf8'));
const free = { plan: 'free', trialEndsAt: null };
const trial = { plan: 'trial', trialEndsAt: new Date(Date.now() + 86400000).toISOString() };
const tick = () => new Promise(resolve => setImmediate(resolve));

// Run the shipped script with local DOM, network and clock doubles. No live sessions.
function element() {
  const parts = new Map(), events = {};
  return {
    children: [], style: {}, dataset: {}, classList: { add() {} }, setAttribute() {},
    set textContent(value) { this.text = value; this.children = []; },
    get textContent() { return this.text; },
    set innerHTML(html) {
      parts.clear();
      this.html = html;
      this.plans = [...html.matchAll(/data-plan="(\w+)"/g)].map(([, plan]) => ({ ...element(), dataset: { plan } }));
    },
    querySelector(key) {
      if (!parts.has(key)) parts.set(key, element());
      return parts.get(key);
    },
    querySelectorAll(key) { assert.equal(key, '[data-plan]'); return this.plans; },
    addEventListener(type, fn) { events[type] = fn; },
    click() { if (!this.disabled) return events.click(); },
    append(child) { this.children.push(child); },
    after(child) { this.nextElementSibling = child; child.previous = this; },
    remove() { if (this.previous?.nextElementSibling === this) this.previous.nextElementSibling = null; },
  };
}

async function page(pathname, replies, token = { access_token: 'session' }) {
  const anchor = element(), timers = new Map(), calls = [], redirects = [];
  const storage = new Map([['gotrue.user', JSON.stringify({ token })]]);
  const location = { pathname, origin: 'https://wellnest.services', assign: url => redirects.push(url) };
  location.href = location.origin + pathname;
  let schedule;
  runInNewContext(source, {
    location, window: { addEventListener() {} }, AbortController,
    localStorage: { getItem: key => storage.get(key), setItem: (k, v) => storage.set(k, v), removeItem: k => storage.delete(k) },
    document: {
      createElement: element, documentElement: { toggleAttribute() {} },
      querySelector: key => key === '#root header.db-nav' ? anchor : { nextElementSibling: anchor },
    },
    MutationObserver: class { constructor(fn) { schedule = fn; } observe() {} },
    requestAnimationFrame: fn => fn(),
    setTimeout(fn, ms) { timers.set(fn, ms); return fn; }, clearTimeout: fn => timers.delete(fn),
    fetch: async (url, init) => {
      calls.push({ name: url.split('/').pop(), body: init.body, auth: init.headers.Authorization });
      const reply = replies.shift();
      if (reply === 'hang') return new Promise((_, reject) => init.signal.addEventListener('abort', () => reject(init.signal.reason)));
      if (reply instanceof Error) throw reply;
      if (typeof reply === 'number') return { ok: false, status: reply };
      return { ok: true, json: async () => reply };
    },
  });
  await tick();
  return {
    calls, redirects, timers, schedule, storage,
    get card() { return anchor.nextElementSibling; },
    get status() { return this.card.querySelector(pathname === '/settings' ? '.wn-sub-status' : '.wn-trial-status'); },
    get action() { return this.card.querySelector('.wn-sub-actions').children[0]; },
    async timeout() { assert.equal(timers.size, 1); timers.keys().next().value(); await tick(); },
  };
}

test('checkout failures allow a deliberate retry or plan comparison without resuming a past selection', async () => {
  for (const route of ['/dashboard', '/settings']) {
    for (const failure of [503, new Error('offline'), {}, 'hang']) {
      const url = 'https://checkout.stripe.com/example';
      const p = await page(route, [route === '/dashboard' ? trial : free, failure, { url }]);
      assert.match(p.card.html, /role="status"/);
      const [monthly, yearly] = p.card.plans;
      const click = yearly.click();
      assert.ok(monthly.disabled && yearly.disabled);
      if (failure === 'hang') await p.timeout();
      await click;
      assert.ok(!monthly.disabled && !yearly.disabled);
      assert.deepEqual(p.calls.map(c => c.name), ['growthAccess', 'createCheckout']);
      assert.equal(JSON.parse(p.calls[1].body).productKey, 'yearly');
      assert.deepEqual(p.redirects, []);
      const [link] = p.status.children;
      assert.equal(link.href, '/pricing');
      p.storage.set('wn_pending_plan', 'yearly');
      p.storage.set('wn_pending_plan_at', String(Date.now()));
      link.click();
      assert.ok(!p.storage.has('wn_pending_plan') && !p.storage.has('wn_pending_plan_at'));
      assert.equal(p.calls.length, 2);
      await monthly.click();
      assert.equal(JSON.parse(p.calls[2].body).productKey, 'fullaccess');
      assert.deepEqual(p.redirects, [url]);
      assert.equal(p.status.children.length, 0);
      assert.equal(p.timers.size, 0);
    }
  }
});

test('an expired checkout session leads to Settings sign-in without replaying checkout', async () => {
  const p = await page('/dashboard', [free, 401], { access_token: 'old', refresh_token: 'refresh' });
  await p.card.plans[0].click();
  assert.equal(p.status.children[0].href, '/login?from_url=%2Fsettings');
  assert.deepEqual(p.calls.map(c => c.name), ['growthAccess', 'createCheckout']);
  assert.deepEqual(p.redirects, []);
});

test('a failed Settings lookup shows neutral recovery and retries only on request', async () => {
  for (const reply of ['hang', 500, new Error('offline'), {}, { plan: 'unknown' }]) {
    const p = await page('/settings', [reply, free]);
    if (reply === 'hang') await p.timeout();
    assert.equal(p.card.plans.length, 0);
    assert.equal(p.status.children[0].href, '/pricing');
    p.schedule(); p.schedule(); await tick();
    assert.equal(p.calls.length, 1);
    await p.action.click();
    await tick();
    assert.deepEqual(p.calls.map(c => c.name), ['growthAccess', 'growthAccess']);
    assert.equal(p.card.plans.length, 2);
    assert.equal(p.timers.size, 0);
  }
});

test('anonymous responses and stale credentials never become free offers', async () => {
  const anonymous = { plan: 'free', premium: false, referralApplied: false };
  for (const reply of [401, anonymous]) {
    const p = await page('/settings', [reply]);
    assert.equal(p.status.children[0].href, '/login?from_url=%2Fsettings');
    assert.equal(p.card.plans.length, 0);
    assert.ok(!(await page('/dashboard', [reply])).card);
  }
  const expired = await page('/settings', [401, new Error('offline')],
    { access_token: 'old', refresh_token: 'refresh' });
  assert.equal(expired.status.children[0].href, '/login?from_url=%2Fsettings');
  assert.deepEqual(expired.calls.map(c => c.name), ['growthAccess', 'token']);
  const p = await page('/settings', [anonymous, { access_token: 'new' }, { plan: 'yearly' }],
    { access_token: 'old', refresh_token: 'refresh' });
  assert.deepEqual(p.calls.map(c => c.name), ['growthAccess', 'token', 'growthAccess']);
  assert.equal(p.calls[2].auth, 'Bearer new');
  assert.equal(p.action.textContent, 'Manage billing');
  assert.equal(p.card.plans.length, 0);
});

test('paid and complimentary accounts are excluded, and existing subscriptions do not open checkout', async () => {
  for (const plan of ['full', 'yearly', 'fullaccess']) {
    assert.ok(!(await page('/dashboard', [{ plan }])).card);
    const p = await page('/settings', [{ plan }, 503]);
    if (plan === 'full') assert.ok(!p.card);
    else {
      assert.equal(p.card.plans.length, 0);
      await p.action.click();
      assert.equal(p.status.children.length, 0);
      assert.equal(p.calls[1].name, 'billingPortal');
    }
  }
  assert.equal((await page('/settings', [], null)).calls.length, 0);
  const paid = await page('/settings', [{ plan: 'yearly' }, 401]);
  await paid.action.click();
  assert.equal(paid.status.children[0].href, '/login?from_url=%2Fsettings');
  const p = await page('/dashboard', [trial, { alreadySubscribed: true }]);
  await p.card.plans[0].click();
  assert.match(p.status.textContent, /already subscribed/);
  assert.deepEqual(p.redirects, []);
});
