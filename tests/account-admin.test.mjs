import assert from 'node:assert/strict';
import { test } from 'node:test';
import { DatabaseSync } from 'node:sqlite';
import { handleAccountAdmin } from '../cloudflare/account-admin.js';

const origin = 'https://wellnest.services';
const endpoint = origin + '/api/admin/accounts';
const admin = { id: 'site-admin', role: 'admin' };

function fixture() {
  const db = new DatabaseSync(':memory:');
  db.exec(`
    CREATE TABLE users (id TEXT PRIMARY KEY, email TEXT, full_name TEXT, provider TEXT, role TEXT,
      created_date TEXT, confirmed_at TEXT, data TEXT, updated_date TEXT);
    CREATE TABLE subscriptions (user_id TEXT, customer_id TEXT, subscription_id TEXT, status TEXT,
      plan TEXT, current_period_end INTEGER, cancel_at_period_end INTEGER);
  `);
  const date = '2026-11-16';
  const insert = db.prepare('INSERT INTO users VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)');
  for (let i = 0; i <= 25; i++) {
    const id = String(i).padStart(2, '0');
    insert.run(id, `person${id}@example.test`, i === 25 ? 'Sam Example' : '', 'email', 'user', date, i ? date : null, '{"subscription_tier":"free"}', date);
  }
  insert.run(admin.id, 'admin@example.test', '', 'google', 'admin', date, date, '{}', date);
  db.prepare('INSERT INTO subscriptions VALUES (?, ?, ?, ?, ?, ?, ?)').run('25', 'cus_ABC', 'sub_ABC', 'active', 'yearly', 1790000000000, 1);
  const env = {
    STRIPE_SECRET_KEY: 'sk_test_fixture',
    DB: {
      prepare(sql) {
        return { bind: (...args) => ({ all: async () => ({ results: db.prepare(sql).all(...args) }), first: async () => db.prepare(sql).get(...args), run: () => db.prepare(sql).run(...args) }), run: async () => db.prepare(sql).run() };
      },
      async batch(statements) {
        db.exec('BEGIN');
        try {
          statements.forEach(statement => statement.run());
          db.exec('COMMIT');
        } catch (error) {
          db.exec('ROLLBACK');
          throw error;
        }
      },
    },
  };
  const services = { isAdmin: async (_, user) => user?.role === 'admin', ensureBilling: async () => {}, stripe: () => { throw Error('Unexpected Stripe call'); } };
  return { db, env, services, request: (search = '', options, user = admin) => handleAccountAdmin(new Request(endpoint + search, options), env, user, services) };
}

test('account list enforces admin access, projects allowed fields and uses stable pagination', async () => {
  const { request } = fixture();
  assert.equal((await request('', {}, { role: 'user' })).status, 403);
  const response = await request();
  assert.equal(response.headers.get('cache-control'), 'private, no-store');
  const first = await response.json();
  assert.equal(first.accounts.length, 25);
  assert.ok(first.next);
  const rest = await (await request('?after=' + encodeURIComponent(first.next))).json();
  assert.deepEqual(rest.accounts.map(account => account.id), ['01', '00']);
  const { accounts: [account] } = await (await request('?q=cus_ABC')).json();
  assert.equal(account.email, 'person25@example.test');
  assert.equal(account.billing.subscriptionUrl, 'https://dashboard.stripe.com/test/subscriptions/sub_ABC');
  assert.equal(account.billing.ending, true);
  assert.equal(Object.hasOwn(account, 'data'), false);
  assert.equal((await request('?after=invalid')).status, 400);
});

test('checkout detail verifies ownership and limits billing information to selected fields', async () => {
  const { request, services } = fixture();
  services.stripe = async (_, method, path, params) => {
    assert.equal(method, 'GET');
    assert.equal(path, 'checkout/sessions');
    assert.equal(params.customer, 'cus_ABC');
    assert.equal(params.subscription, 'sub_ABC');
    assert.equal(params.status, 'complete');
    return { data: [
      { mode: 'subscription', client_reference_id: '25', metadata: { user_id: 'other' }, payment_status: 'unpaid' },
      { mode: 'subscription', subscription: 'sub_ABC', payment_link: 'plink_test', payment_status: 'paid', created: 1790000000, url: 'do not return' },
    ] };
  };
  assert.deepEqual(await (await request('?id=25')).json(), {
    linked: true, checkout: { source: 'Stripe Payment Link', startedAt: 1790000000, paymentStatus: 'paid' },
  });
  assert.deepEqual(await (await request('?id=00')).json(), { linked: false, checkout: null });
});

test('complimentary access requires confirmation and same origin and audits only actual changes', async () => {
  const { request, db } = fixture();
  const update = (id, complimentary, source = origin) => request('?id=' + id, {
    method: 'POST', headers: { Origin: source, 'Content-Type': 'application/json' }, body: JSON.stringify({ complimentary }),
  });
  assert.equal((await update('25', true, 'https://other.example')).status, 403);
  assert.equal((await update('00', true)).status, 409);
  assert.equal((await update(admin.id, true)).status, 403);
  assert.equal((await (await update('25', true)).json()).account.complimentary, true);
  assert.equal((await (await update('25', true)).json()).account.complimentary, true);
  assert.equal((await (await update('25', false)).json()).account.complimentary, false);
  assert.deepEqual(db.prepare('SELECT action FROM account_admin_audit ORDER BY rowid').all().map(row => row.action), ['grant_complimentary', 'revoke_complimentary']);
  assert.deepEqual(JSON.parse(db.prepare("SELECT data FROM users WHERE id='25'").get().data), {
    subscription_tier: 'free', complimentary_full_access: false,
  });
  assert.equal(db.prepare("SELECT status FROM subscriptions WHERE user_id='25'").get().status, 'active');
});

test('application selection isolates accounts, pagination and mutations', async () => {
  const { env, request } = fixture();
  assert.equal((await request('?app=unknown')).status, 400);
  assert.equal((await request('?app=doodleverse')).status, 503);
  const db = new DatabaseSync(':memory:');
  db.exec('CREATE TABLE scribblesphere_users (id TEXT PRIMARY KEY, email TEXT, created_at INTEGER); CREATE TABLE scribblesphere_billing (user_id TEXT, customer_id TEXT);');
  for (let i = 0; i < 26; i++) db.prepare('INSERT INTO scribblesphere_users VALUES (?, ?, ?)').run(String(i).padStart(2, '0'), `artist${i}@example.test`, 1790000000000);
  db.exec("INSERT INTO scribblesphere_billing VALUES ('25', 'cus_Doodle')");
  env.DOODLEVERSE_DB = { prepare: sql => ({ bind: (...args) => ({ all: async () => ({ results: db.prepare(sql).all(...args) }) }) }) };
  assert.equal((await request('?app=doodleverse', {}, { role: 'user' })).status, 403);
  const first = await (await request('?app=doodleverse')).json();
  assert.equal(first.accounts.length, 25);
  assert.equal(first.accounts[0].email, 'artist25@example.test');
  assert.equal(first.accounts[0].billing.status, 'check_in_stripe');
  assert.equal(first.accounts[0].capabilities.complimentary, false);
  assert.equal(first.accounts[0].billing.plan, null);
  const second = await (await request('?app=doodleverse&after=' + encodeURIComponent(first.next))).json();
  assert.deepEqual(second.accounts.map(a => a.id), ['00']);
  assert.equal((await request('?app=doodleverse&after=["bad","25"]')).status, 400);
  const search = await (await request('?app=doodleverse&q=cus_Doodle')).json();
  assert.equal(search.accounts.length, 1);
  assert.equal((await (await request('?app=doodleverse&q=' + encodeURIComponent("' OR 1=1 --"))).json()).accounts.length, 0);
  assert.equal((await request('?app=doodleverse&id=missing')).status, 404);
  assert.equal((await request('?app=doodleverse&id=25', { method: 'POST', headers: { Origin: origin, 'Content-Type': 'application/json' }, body: '{"complimentary":true}' })).status, 405);
  const wellnest = await (await request('?app=wellnest&q=person25')).json();
  assert.equal(wellnest.accounts[0].complimentary, false);
  assert.equal(wellnest.accounts[0].email, 'person25@example.test');
});

test('only the owner admin can permanently remove a WellNest account, with typed confirmation', async () => {
  const { db, request } = fixture();
  db.exec(`CREATE TABLE records (entity TEXT, id TEXT, owner_id TEXT, created_date TEXT, updated_date TEXT, data TEXT);
    CREATE TABLE tokens (token_hash TEXT, user_id TEXT, kind TEXT, expires_at INTEGER);`);
  db.prepare('INSERT INTO records VALUES (?, ?, ?, ?, ?, ?)').run('PainEntry', 'r1', '03', 'd', 'd', '{}');
  db.prepare('INSERT INTO tokens VALUES (?, ?, ?, ?)').run('t1', '03', 'refresh', 1);
  const owner = { id: 'site-admin', role: 'admin', email: 'Email.ChrisGreenfield@gmail.com' };
  const remove = (id, confirmEmail, user, headers = {}) => request('?id=' + id, {
    method: 'DELETE', headers: { Origin: origin, 'Content-Type': 'application/json', ...headers }, body: JSON.stringify({ confirmEmail }),
  }, user);

  const { accounts } = await (await request('?q=person03', {}, owner)).json();
  assert.equal(accounts[0].canRemove, true);
  const otherView = await (await request('?q=person03')).json();
  assert.equal(otherView.accounts[0].canRemove, false);

  assert.equal((await remove('03', 'person03@example.test', admin)).status, 403);
  assert.equal((await remove('03', 'wrong@example.test', owner)).status, 400);
  assert.equal((await remove('03', 'person03@example.test', owner, { Origin: 'https://evil.example' })).status, 403);
  assert.equal((await remove('site-admin', 'admin@example.test', owner)).status, 403);
  db.prepare('UPDATE subscriptions SET cancel_at_period_end = 0 WHERE user_id = ?').run('25');
  assert.equal((await remove('25', 'person25@example.test', owner)).status, 409);

  const removed = await remove('03', 'person03@example.test', owner);
  assert.equal(removed.status, 200);
  assert.equal(db.prepare('SELECT COUNT(*) AS n FROM users WHERE id = ?').get('03').n, 0);
  assert.equal(db.prepare('SELECT COUNT(*) AS n FROM records WHERE owner_id = ?').get('03').n, 0);
  assert.equal(db.prepare('SELECT COUNT(*) AS n FROM tokens WHERE user_id = ?').get('03').n, 0);
  assert.equal(db.prepare('SELECT action FROM account_admin_audit').get().action, 'remove_account:person03@example.test');
});
