// Exercise the deployed routing path with signed synthetic events and in-memory D1.
import { after, beforeEach, test } from 'node:test';
import assert from 'node:assert/strict';
import { createHmac } from 'node:crypto';
import { registerHooks } from 'node:module';
import { DatabaseSync } from 'node:sqlite';
import { ensureSchema } from '../cloudflare/lib.js';
import { SCHEMA, WEBHOOK_URL } from '../cloudflare/billing.js';

// Only the unrelated mailer binding needs a Workers runtime.
const shim = registerHooks({
  resolve(specifier, context, next) {
    return specifier === 'cloudflare:workers'
      ? { shortCircuit: true, url: 'data:text/javascript,export%20class%20WorkerEntrypoint%20%7B%7D' }
      : next(specifier, context);
  },
});
const { default: worker } = await import('../cloudflare/entry.js');
shim.deregister();

const db = new DatabaseSync(':memory:');
const prepare = (sql, args = []) => ({
  bind: (...values) => prepare(sql, values),
  first: async () => db.prepare(sql).get(...args) ?? null,
  run: async () => ({ success: true, meta: db.prepare(sql).run(...args) }),
  all: async () => ({ results: db.prepare(sql).all(...args) }),
});
const DB = {
  prepare,
  async batch(statements) {
    db.exec('BEGIN');
    try {
      const results = [];
      for (const statement of statements) results.push(await statement.run());
      db.exec('COMMIT');
      return results;
    } catch (error) {
      db.exec('ROLLBACK');
      throw error;
    }
  },
};
const env = { DB, STRIPE_SECRET_KEY: 'sk_test_mock', STRIPE_WEBHOOK_SECRET: 'whsec_mock' };
await ensureSchema(env);
db.exec(SCHEMA);

const active = {
  id: 'sub_new', customer: 'cus_1', status: 'active', created: 2, metadata: { user_id: 'u1' },
  items: { data: [{ price: { id: 'price_1', recurring: { interval: 'year' } } }] },
};
const canceled = { ...active, id: 'sub_old', status: 'canceled', created: 1 };
function checkout(sub) {
  return { id: 'evt_' + sub.id, type: 'checkout.session.completed', data: { object: {
    mode: 'subscription', subscription: sub.id, customer: sub.customer, client_reference_id: 'u1',
  } } };
}
function deliver(event) {
  const body = JSON.stringify(event);
  const t = Math.floor(Date.now() / 1000);
  const signature = createHmac('sha256', env.STRIPE_WEBHOOK_SECRET).update(t + '.' + body).digest('hex');
  return worker.fetch(new Request(WEBHOOK_URL, {
    method: 'POST', headers: { 'Stripe-Signature': 't=' + t + ',v1=' + signature }, body,
  }), env);
}
function account() {
  const { tier } = db.prepare("SELECT json_extract(data, '$.subscription_tier') AS tier FROM users WHERE id = 'u1'").get();
  const subs = db.prepare('SELECT subscription_id FROM subscriptions').all();
  return { tier, ids: subs.map(s => s.subscription_id) };
}

const originalFetch = globalThis.fetch;
let respondOnce, subscriptions;
beforeEach(() => {
  db.exec(`DELETE FROM subscriptions;
    DELETE FROM users;
    INSERT INTO users (id, email, provider, confirmed_at, full_name, role, data, created_date, updated_date)
    VALUES ('u1', 'new@example.test', 'email', '2026-01-01', 'Member', 'user', '{}', '2026-01-01', '2026-01-01')`);
  subscriptions = [canceled, active];
  respondOnce = null;
  globalThis.fetch = async (input, init) => {
    const url = new URL(input);
    assert.equal(url.origin, 'https://api.stripe.com');
    assert.equal(init.method, 'GET');
    if (respondOnce) {
      const response = respondOnce;
      respondOnce = null;
      return response();
    }
    if (url.pathname === '/v1/customers/cus_1') return Response.json({ id: 'cus_1', email: 'new@example.test' });
    if (url.pathname === '/v1/subscriptions') {
      const customer = url.searchParams.get('customer');
      assert.ok(customer);
      assert.equal(url.searchParams.get('status'), 'all');
      return Response.json({ data: subscriptions.filter(s => s.customer === customer) });
    }
    const sub = subscriptions.find(s => url.pathname === '/v1/subscriptions/' + s.id);
    return sub ? Response.json(sub) : Response.json({ error: { message: 'Missing fixture' } }, { status: 404 });
  };
});
after(() => { globalThis.fetch = originalFetch; db.close(); });

const paid = { tier: 'yearly', ids: ['sub_new'] };
for (const [failure, response] of [
  ['rate limit', () => Response.json({}, { status: 429 })],
  ['provider outage', () => Response.json({}, { status: 503 })],
  ['network error', () => { throw new TypeError('Connection failed'); }],
  ['timeout', () => { throw new DOMException('Timed out', 'TimeoutError'); }],
  ['invalid JSON', () => new Response('broken')],
]) {
  test('checkout retries after ' + failure + ' and duplicate delivery keeps one subscription', async () => {
    const event = checkout(active);
    respondOnce = response;
    assert.equal((await deliver(event)).status, 503);
    assert.deepEqual(account(), { tier: null, ids: [] });
    assert.equal((await deliver(event)).status, 200);
    assert.deepEqual(account(), paid);
    assert.equal((await deliver(event)).status, 200);
    assert.deepEqual(account(), paid);
  });
}

test('a failed account update rolls back the subscription and redelivery commits both changes', async () => {
  const event = checkout(active);
  db.exec(`CREATE TRIGGER fail_tier BEFORE UPDATE OF data ON users
    BEGIN SELECT RAISE(ABORT, 'temporary error'); END`);
  try {
    assert.equal((await deliver(event)).status, 503);
    assert.deepEqual(account(), { tier: null, ids: [] });
  } finally {
    db.exec('DROP TRIGGER fail_tier');
  }
  assert.equal((await deliver(event)).status, 200);
  assert.deepEqual(account(), paid);
});

test('transient legacy customer lookup failure recovers on redelivery by email', async () => {
  const event = { type: 'customer.subscription.created', data: { object: { ...active, metadata: {} } } };
  respondOnce = () => Response.json({}, { status: 502 });
  assert.equal((await deliver(event)).status, 503);
  assert.deepEqual(account(), { tier: null, ids: [] });
  assert.equal((await deliver(event)).status, 200);
  assert.deepEqual(account(), paid);
});

test('late checkout and deletion for an older subscription preserve its active replacement', async () => {
  assert.equal((await deliver(checkout(active))).status, 200);
  assert.deepEqual(account(), paid);
  assert.equal((await deliver(checkout(canceled))).status, 200);
  assert.deepEqual(account(), paid);
  const deletion = { type: 'customer.subscription.deleted', data: { object: canceled } };
  respondOnce = () => Response.json({});
  assert.equal((await deliver(deletion)).status, 503);
  assert.deepEqual(account(), paid);
  assert.equal((await deliver(deletion)).status, 200);
  assert.deepEqual(account(), paid);
  subscriptions = [canceled, { ...active, status: 'canceled' }];
  assert.equal((await deliver({ ...deletion, data: { object: subscriptions[1] } })).status, 200);
  assert.deepEqual(account(), { tier: 'free', ids: ['sub_new'] });
});

test('a cancellation under a previous customer ID cannot overwrite the current paid account', async () => {
  const previous = { ...canceled, customer: 'cus_0' };
  subscriptions = [previous, active];
  assert.equal((await deliver(checkout(active))).status, 200);
  assert.equal((await deliver(checkout(previous))).status, 200);
  assert.deepEqual(account(), paid);
  assert.equal((await deliver({ type: 'customer.subscription.deleted', data: { object: previous } })).status, 200);
  assert.deepEqual(account(), paid);
});

test('a nonexistent Stripe test object is acknowledged without altering the account', async () => {
  const result = await deliver(checkout({ ...active, id: 'sub_missing' }));
  assert.equal(result.status, 200);
  assert.deepEqual(await result.json(), { received: true, matched: false });
  assert.deepEqual(account(), { tier: null, ids: [] });
});
