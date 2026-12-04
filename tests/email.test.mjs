import test from 'node:test';
import assert from 'node:assert/strict';
import { buildEmail, sendEmail, unsubscribeUrl, handleUnsubscribe, BUSINESS_LINE } from '../cloudflare/email.js';

// Minimal D1 stand-in: config secret, suppressions and waitlist.
function fakeDb() {
  const state = { secret: null, suppressed: new Set(), waitlist: new Set(['a@example.com']) };
  return {
    state,
    prepare(sql) {
      let args = [];
      const stmt = {
        bind(...a) { args = a; return stmt; },
        async first() {
          if (sql.includes("FROM config")) return state.secret ? { value: state.secret } : null;
          return null;
        },
        async run() {
          if (sql.includes("INSERT OR IGNORE INTO config")) state.secret ??= args[0];
          if (sql.includes("INSERT OR IGNORE INTO email_suppressions")) state.suppressed.add(args[0]);
          if (sql.includes("DELETE FROM waitlist")) state.waitlist.delete(args[0]);
          return {};
        },
      };
      return stmt;
    },
  };
}

test('buildEmail gives matching html and text parts with footer and unsubscribe', () => {
  const m = buildEmail({ title: 'Hello', preheader: 'Preview', greeting: 'Hi Sam,', paragraphs: ['First <para>.'], list: ['One'], button: 'Open', link: 'https://wellnest.services/x', after: ['Later.'], reason: 'Because.', unsubscribe: 'https://wellnest.services/api/unsubscribe?e=1&s=2' });
  assert.match(m.html, /First &lt;para&gt;\./);
  assert.match(m.html, /display:none[^>]*>Preview/);
  assert.ok(m.html.includes(BUSINESS_LINE));
  assert.ok(m.html.includes('Unsubscribe</a>'));
  assert.match(m.text, /^Hello\n\nHi Sam,\n\nFirst <para>\./);
  assert.ok(m.text.includes('- One'));
  assert.ok(m.text.includes('Open:\nhttps://wellnest.services/x'));
  assert.ok(m.text.includes('Unsubscribe: https://wellnest.services/api/unsubscribe?e=1&s=2'));
  assert.ok(m.text.includes('ABN 54 632 545 705'));
});

test('sendEmail adds one-click unsubscribe headers only when asked', async () => {
  const calls = [];
  const realFetch = globalThis.fetch;
  globalThis.fetch = async (url, init) => { calls.push(JSON.parse(init.body)); return new Response('{}', { status: 200 }); };
  try {
    await sendEmail({ RESEND_API_KEY: 'k' }, { to: 'a@example.com', subject: 's', html: 'h', text: 't' });
    await sendEmail({ RESEND_API_KEY: 'k', EMAIL_REPLY_TO: 'help@wellnest.services' }, { to: 'a@example.com', subject: 's', html: 'h', text: 't', unsubscribe: 'https://u', tag: 'free kit' });
  } finally { globalThis.fetch = realFetch; }
  assert.equal(calls[0].headers, undefined);
  assert.equal(calls[0].from, 'WellNest <hello@wellnest.services>');
  assert.deepEqual(calls[1].headers, { 'List-Unsubscribe': '<https://u>', 'List-Unsubscribe-Post': 'List-Unsubscribe=One-Click' });
  assert.equal(calls[1].reply_to, 'help@wellnest.services');
  assert.deepEqual(calls[1].tags, [{ name: 'category', value: 'free_kit' }]);
});

test('unsubscribe links are signed, GET only confirms, POST unsubscribes', async () => {
  const env = { DB: fakeDb() };
  const link = await unsubscribeUrl(env, 'A@Example.com');
  const get = await handleUnsubscribe(new Request(link), env);
  assert.match(await get.text(), /<form method="post">/);
  assert.equal(env.DB.state.suppressed.size, 0);

  const bad = await handleUnsubscribe(new Request(link.replace(/s=[^&]+/, 's=AAAA'), { method: 'POST' }), env);
  assert.match(await bad.text(), /isn&#39;t valid/);
  assert.equal(env.DB.state.suppressed.size, 0);

  const oneClick = await handleUnsubscribe(new Request(link, { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: 'List-Unsubscribe=One-Click' }), env);
  assert.equal(await oneClick.text(), 'Unsubscribed');
  assert.ok(env.DB.state.suppressed.has('a@example.com'));
  assert.ok(!env.DB.state.waitlist.has('a@example.com'));
});
