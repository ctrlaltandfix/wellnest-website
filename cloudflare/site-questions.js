// "Ask us a question" chat bubble on the public site (assets/wn-chat-*.js).
// A visitor leaves their email and a question; it is saved in D1 and emailed
// to the WellNest inbox. The inbox address is the CHAT_INBOX secret in
// Cloudflare, so it never appears in this public repo or in the browser.
// The email comes from the WellNest sender with Reply-To set to the visitor.
import { json, fail, rateLimited } from './lib.js';

const MAX_MESSAGE = 2000;
export const ADMIN_INBOX = 'admin@wellnest.services';
const EMAIL_RE = /^[^\s@<>()",;:]+@[^\s@<>()",;:]+\.[^\s@<>()",;:]{2,}$/;
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const clean = (s, max) => String(s || '').replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, '').trim().slice(0, max);

let tableReady = false;
async function ensureTable(env) {
  if (tableReady) return;
  await env.DB.prepare(`CREATE TABLE IF NOT EXISTS site_questions (
    id TEXT PRIMARY KEY, created INTEGER NOT NULL, name TEXT, email TEXT NOT NULL,
    message TEXT NOT NULL, page TEXT, emailed INTEGER NOT NULL DEFAULT 0)`).run();
  tableReady = true;
}

export async function handleSiteQuestion(request, env) {
  if (request.method !== 'POST') return fail(405, 'Method not allowed.');
  const origin = request.headers.get('Origin');
  if (origin) {
    const host = new URL(origin).hostname;
    const allowed = host === new URL(request.url).hostname || host === 'wellnest.services' || host.endsWith('.wellnest.services');
    if (!allowed) return fail(403, 'Not allowed.');
  }
  let body;
  try { body = await request.json(); } catch { return fail(400, 'Please try again.'); }
  // Bots fill the hidden "website" field; pretend it worked.
  if (body.website) return json({ ok: true });
  const name = clean(body.name, 80);
  const email = clean(body.email, 160).toLowerCase();
  const message = clean(body.message, MAX_MESSAGE);
  const page = clean(body.page, 200);
  if (!EMAIL_RE.test(email)) return fail(400, 'Enter an email address so we can reply.');
  if (message.length < 3) return fail(400, 'Type your question first.');

  if (await rateLimited(env, request, 'site_question', 5, 3600)) {
    return fail(429, 'You have sent a few questions already. Please try again in an hour.');
  }

  await ensureTable(env);
  const id = crypto.randomUUID();
  await env.DB.prepare('INSERT INTO site_questions (id, created, name, email, message, page) VALUES (?, ?, ?, ?, ?, ?)')
    .bind(id, Date.now(), name, email, message, page).run();

  // Alerts go to the CHAT_INBOX secret (one or more addresses, comma-separated)
  // and always to the public admin inbox.
  const inbox = [...new Set([...String(env.CHAT_INBOX || '').split(/[\s,;]+/), ADMIN_INBOX]
    .map(a => a.trim().toLowerCase()).filter(a => EMAIL_RE.test(a)))];
  if (!env.RESEND_API_KEY) {
    console.error('Site question saved but not emailed: RESEND_API_KEY is missing', id);
    return json({ ok: true });
  }
  const who = name ? `${name} <${email}>` : email;
  const text = `New question from the WellNest website\n\nFrom: ${who}\nPage: https://wellnest.services${page || '/'}\n\n${message}\n\nReply to this email to answer them directly (it goes to ${email}).`;
  const html = `<div style="font-family:Arial,Helvetica,sans-serif;color:#17332b;font-size:15px;line-height:1.5">
<p style="font-size:18px;font-weight:bold;margin:0 0 12px">New question from the WellNest website</p>
<p style="margin:0"><b>From:</b> ${esc(who)}</p>
<p style="margin:0 0 12px"><b>Page:</b> https://wellnest.services${esc(page || '/')}</p>
<div style="white-space:pre-wrap;background:#f3f6f1;border-radius:10px;padding:14px">${esc(message)}</div>
<p style="color:#5b6f68;font-size:13px">Reply to this email to answer them directly (it goes to ${esc(email)}).</p></div>`;
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json', 'Idempotency-Key': 'site-question-' + id },
    body: JSON.stringify({
      from: env.EMAIL_FROM || 'WellNest <hello@wellnest.services>',
      to: inbox,
      reply_to: email,
      subject: `WellNest question from ${name || email}`.slice(0, 140),
      text, html,
    }),
  });
  if (res.ok) await env.DB.prepare('UPDATE site_questions SET emailed = 1 WHERE id = ?').bind(id).run();
  else console.error('Site question email failed', res.status, (await res.text()).slice(0, 300));
  return json({ ok: true });
}
