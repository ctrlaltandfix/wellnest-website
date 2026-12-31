// Exercise the deployed identity routes with an in-memory D1 stand-in and no network.
import { test, after, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import { DatabaseSync } from 'node:sqlite';
import worker from '../cloudflare/worker.js';

const db = new DatabaseSync(':memory:');
const prepare = (sql, args = []) => ({
  bind: (...values) => prepare(sql, values),
  first: async () => db.prepare(sql).get(...args) ?? null,
  all: async () => ({ results: db.prepare(sql).all(...args) }),
  run: async () => ({ meta: { changes: Number(db.prepare(sql).run(...args).changes) } }),
});
const DB = { prepare, batch: async list => Promise.all(list.map(statement => statement.run())) };
const sentAt = email => db.prepare('SELECT confirmation_sent_at FROM users WHERE email = ?').get(email).confirmation_sent_at;
const originalFetch = globalThis.fetch;
let calls, responses, logs, env;
beforeEach(t => {
  calls = [];
  responses = [];
  logs = [];
  env = { DB, RESEND_API_KEY: 'mock-key' };
  for (const method of ['log', 'warn', 'error']) t.mock.method(console, method, (...args) => logs.push(args.join(' ')));
});
globalThis.fetch = async (url, init) => {
  const { to } = JSON.parse(init.body);
  calls.push({ url, ...init, sentAt: sentAt(to[0]), key: new Headers(init.headers).get('Idempotency-Key') });
  const response = responses.shift();
  if (response instanceof Error) throw response;
  return response ?? Response.json({ id: 'mock-id' });
};
after(() => { globalThis.fetch = originalFetch; db.close(); });

async function call(path, body, accessToken, method = 'POST') {
  const headers = { 'Content-Type': 'application/json', 'CF-Connecting-IP': '192.0.2.12' };
  if (accessToken) headers.Authorization = 'Bearer ' + accessToken;
  const response = await worker.fetch(new Request('https://wellnest.services/api/' + path, {
    method, headers,
    body: JSON.stringify(body),
  }), env, { waitUntil() {} });
  return { status: response.status, data: await response.json() };
}
const post = (route, body) => call('_identity/' + route, body);
const signup = email => post('signup', { email, password: 'test-password' });

test('a transient failure retries one identical request and records acceptance before returning', async () => {
  const email = 'retry@example.test';
  responses.push(new Response(null, { status: 503 }));
  const result = await signup(email);
  assert.equal(result.status, 200);
  assert.equal(calls.length, 2);
  const [first, second] = calls;
  assert.equal(first.url, 'https://api.resend.com/emails');
  assert.equal(first.method, 'POST');
  assert.ok(first.key);
  assert.equal(first.key, second.key);
  assert.equal(first.body, second.body);
  assert.ok(first.signal instanceof AbortSignal);
  assert.notEqual(first.signal, second.signal);
  assert.deepEqual(calls.map(call => call.sentAt), [null, null]);
  assert.ok(sentAt(email));
  assert.equal(result.data.confirmation_sent_at, sentAt(email));
  assert.equal(db.prepare("SELECT count(*) AS n FROM tokens JOIN users ON users.id = tokens.user_id WHERE email = ? AND kind = 'confirm'").get(email).n, 1);
  const token = JSON.parse(first.body).text.match(/confirmation_token=([^\s]+)/)[1];
  const verified = await post('verify', { type: 'signup', token });
  assert.equal(verified.status, 200);
  assert.ok(verified.data.access_token);
});

test('a rejected message stays unsent, and an explicit resend uses a fresh key and link', async () => {
  const email = 'rejected@example.test';
  responses.push(Response.json({ message: 'confirmation_token=sensitive ' + email }, { status: 403 }));
  assert.equal((await signup(email)).status, 500);
  assert.equal(calls.length, 1);
  assert.equal(sentAt(email), null);
  assert.doesNotMatch(logs.join(' '), /rejected@example|confirmation_token|sensitive/);
  assert.equal((await post('resend', { email })).status, 200);
  assert.equal(calls.length, 2);
  assert.notEqual(calls[0].key, calls[1].key);
  assert.notEqual(calls[0].body, calls[1].body);
  const accepted = sentAt(email);
  assert.ok(accepted);
  responses.push(Response.json({ name: 'daily_quota_exceeded' }, { status: 429 }));
  assert.equal((await post('resend', { email })).status, 503);
  assert.equal(calls.length, 3);
  assert.equal(sentAt(email), accepted);
});

test('missing configuration never claims success or logs confirmation content', async () => {
  const email = 'unconfigured@example.test';
  delete env.RESEND_API_KEY;
  assert.equal((await signup(email)).status, 500);
  env.RESEND_API_KEY = '  ';
  assert.equal((await post('resend', { email })).status, 503);
  assert.equal(calls.length, 0);
  assert.equal(sentAt(email), null);
  assert.doesNotMatch(logs.join(' '), /unconfigured@example|confirmation_token|Confirm your WellNest/);
});

test('network errors stop after two attempts without recording success or exposing details', async () => {
  const email = 'offline@example.test';
  responses.push(new Error(email), new Error('confirmation_token=sensitive'));
  assert.equal((await signup(email)).status, 500);
  assert.equal(calls.length, 2);
  assert.equal(calls[0].key, calls[1].key);
  assert.equal(calls[0].body, calls[1].body);
  assert.equal(sentAt(email), null);
  assert.doesNotMatch(logs.join(' '), /offline@example|confirmation_token|sensitive/);
});

test('a long rate limit is respected, while a brief limit can recover on resend', async () => {
  const email = 'limited@example.test';
  const limited = seconds => Response.json({ name: 'rate_limit_exceeded' }, {
    status: 429, headers: { 'Retry-After': String(seconds) },
  });
  responses.push(limited(60));
  assert.equal((await signup(email)).status, 500);
  assert.equal(calls.length, 1);
  assert.equal(sentAt(email), null);
  responses.push(limited(0));
  assert.equal((await post('resend', { email })).status, 200);
  assert.equal(calls.length, 3);
  assert.equal(calls[1].key, calls[2].key);
  assert.ok(sentAt(email));
});

test('a late first confirmation starts one full trial, unchanged by a second link or password reset', async t => {
  const email = 'delayed@example.test';
  const day = 86400000;
  t.mock.timers.enable({ apis: ['Date'], now: Date.parse('2026-12-05T00:00:00Z') });
  const confirmedAt = () => db.prepare('SELECT confirmed_at FROM users WHERE email = ?').get(email).confirmed_at;
  const access = async session => {
    assert.equal(session.status, 200);
    const result = await call('functions/growthAccess', {}, session.data.access_token);
    assert.equal(result.status, 200);
    assert.equal(result.data.plan, 'trial');
    assert.equal(result.data.premium, true);
    return Date.parse(result.data.trialEndsAt);
  };
  assert.equal((await signup(email)).status, 200);
  t.mock.timers.tick(35 * day);
  assert.equal(confirmedAt(), null);

  // Two valid links issued before the user opens either one.
  const resend = async () => {
    assert.equal((await post('resend', { email })).status, 200);
    return JSON.parse(calls.at(-1).body).text.match(/confirmation_token=([^\s]+)/)[1];
  };
  const first = await resend();
  const second = await resend();
  const initial = await post('verify', { type: 'signup', token: first });
  const start = confirmedAt();
  assert.equal(Date.parse(start), Date.now());
  const end = await access(initial);
  assert.equal(end, Date.parse(start) + 30 * day);
  t.mock.timers.tick(60_000);
  assert.equal((await post('verify', { type: 'signup', token: first })).status, 404);
  const repeated = await post('verify', { type: 'signup', token: second });
  assert.equal(await access(repeated), end);
  assert.equal(confirmedAt(), start);

  t.mock.timers.tick(5 * day);
  assert.equal((await post('recover', { email })).status, 200);
  const token = JSON.parse(calls.at(-1).body).text.match(/recovery_token=([^\s]+)/)[1];
  const recovered = await post('verify', { type: 'recovery', token });
  assert.equal(recovered.status, 200);
  const reset = await call('_identity/user', { password: 'changed-password' }, recovered.data.access_token, 'PUT');
  assert.equal(reset.status, 200);
  assert.equal(await access(recovered), end);
  assert.equal(confirmedAt(), start);
});
