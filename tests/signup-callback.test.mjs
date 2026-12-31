import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { stripBase } from '../cloudflare/sitepaths.js';
import { trackerComparison } from '../tools/tracker-comparison.mjs';
import { discovery } from '../tools/discovery.mjs';
import { homepage } from '../tools/homepage.mjs';
import { formatFooter } from '../tools/footer.mjs';
import { trialLinks } from '../tools/trial-links.mjs';
import { signupCallback } from '../tools/signup-callback.mjs';

const file = 'assets/index-calendar-20261117-wn3.js';
const raw = stripBase(readFileSync(new URL('../' + file, import.meta.url), 'utf8'));
const page = homepage(discovery(trackerComparison(raw, file), file), file);
const source = trialLinks(formatFooter(page), file);
const built = signupCallback(source, file);
// Evaluate the real callback/controller and safe return URL helper in isolation.
const controller = built.match(/let g=async\(\)=>\{try\{u\(!0\),f\(null\);let e=await bo\(\);[\s\S]*?(?=;return\(0,R\.jsx\)\(os\.Provider)/)?.[0];
const safeReturn = built.match(/function Bo\(e,t\)\{try\{let n=new URL\(e\|\|`\/dashboard`,t\)[\s\S]*?(?=function Vo\()/)?.[0];
const origin = 'https://wellnest.services';
function storage() {
  const values = new Map();
  return { getItem: key => values.get(key) ?? null, setItem: (key, value) => values.set(key, String(value)), removeItem: key => values.delete(key) };
}

function browser() {
  assert.ok(controller && safeReturn);
  const calls = [], events = [], redirects = [], state = {};
  const localStorage = storage(), sessionStorage = storage();
  const user = { id: 'example', created_date: new Date().toISOString(), subscription_tier: 'free' };
  const run = (type, { fail, stall, synced } = {}) => runInNewContext(safeReturn + ';' + controller + ';g()', {
    localStorage, sessionStorage, URL, Wo: 'wn_oauth_attempt',
    window: { location: { origin, replace: url => redirects.push(url) }, gtag: (...args) => events.push(args.slice(0, 2)) },
    bo: async () => type ? { type, user } : null, Po: async () => user,
    Y: {
      auth: { me: async () => {
        calls.push('me');
        if (fail) throw Object.assign(new Error('Failed session check'), { status: 401 });
        return synced && calls.includes('syncSubscription') ? { ...user, subscription_tier: 'yearly' } : user;
      } },
      functions: { invoke: async name => {
        calls.push(name);
        if (stall) return new Promise(() => {});
        return { data: { synced } };
      } },
    },
    as: async () => { calls.push('growthAccess'); return { plan: 'trial' }; }, ts: () => null,
    n: update => { state.user = typeof update === 'function' ? update(state.user) : update; },
    o: value => { state.signedIn = value; }, f: value => { state.error = value; },
    i: value => { state.callback = value; }, u: value => { state.loading = value; },
    c: () => {}, h: () => {}, console: { error() {} },
  });
  return { run, localStorage, sessionStorage, user, calls, events, redirects, state };
}

test('email confirmation and Google redirect before billing, then reconcile once on the destination', async () => {
  for (const type of ['confirmation', 'oauth']) {
    const b = browser();
    await b.run(type, { stall: true });
    assert.deepEqual(b.redirects, [origin + '/dashboard']);
    assert.deepEqual(b.calls, ['me']);
    await b.run(null, { synced: true });
    assert.deepEqual(b.events, [['event', 'sign_up']]);
    assert.deepEqual(b.calls, ['me', 'me', 'onNewUserSignup', 'growthAccess', 'syncSubscription', 'me']);
    assert.equal(b.state.signedIn, true);
    assert.equal(b.state.user.subscription_tier, 'yearly');
  }
});

test('paid intent, explicit return, expired intent and unsafe return keep the existing navigation rules', async () => {
  for (const [plan, age, explicit, path] of [
    ['fullaccess', 1000, null, '/pricing'], ['yearly', 1000, null, '/pricing'],
    ['yearly', 86_400_001, null, '/dashboard'], ['yearly', 1000, '/appointments', '/appointments'],
    ['yearly', 1000, 'https://example.test/untrusted', '/dashboard'],
  ]) {
    const b = browser();
    b.localStorage.setItem('wn_pending_plan', plan);
    b.localStorage.setItem('wn_pending_plan_at', Date.now() - age);
    if (explicit) b.sessionStorage.setItem('wn_auth_return', explicit);
    await b.run('confirmation');
    assert.deepEqual(b.redirects, [origin + path]);
    assert.equal(b.sessionStorage.getItem('wn_auth_return'), null);
    assert.equal(b.localStorage.getItem('wn_pending_plan'), plan);
  }
});

test('failed identity checks stay signed out without a redirect, signup event or billing request', async () => {
  const b = browser();
  await b.run('oauth', { fail: true });
  assert.deepEqual(b.calls, ['me']);
  assert.equal(b.state.signedIn, false);
  assert.equal(b.state.loading, false);
  assert.equal(b.state.error.type, 'auth_required');
  assert.deepEqual(b.events, []);
  assert.deepEqual(b.redirects, []);
});

test('password recovery, invite and ordinary sign-in still use the full account check', async () => {
  for (const type of ['recovery', 'invite', null]) {
    const b = browser();
    b.user.created_date = '2020-01-01T00:00:00Z';
    await b.run(type);
    if (type) assert.equal(b.state.callback.type, type);
    assert.equal(b.state.signedIn, true);
    assert.deepEqual(b.calls, ['me', 'growthAccess', 'syncSubscription']);
    assert.deepEqual(b.redirects, []);
    assert.deepEqual(b.events, []);
  }
});

test('callback transform rejects stale or ambiguous bundles and ignores unrelated files', () => {
  assert.throws(() => signupCallback(source.replace('if(await _())window.location.replace', 'if(false)window.location.replace'), file), /expected one/);
  assert.throws(() => signupCallback(source + source, file), /expected one/);
  assert.equal(signupCallback('unchanged', 'assets/other.js'), 'unchanged');
});
