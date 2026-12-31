// WellNest email: one place that builds and sends every message from hello@wellnest.services.
//
// Inbox placement depends on authentication (SPF, DKIM, DMARC — all handled in DNS and by Resend),
// sender reputation, and the message itself. This module covers the message side:
//  - a real plain-text part that matches the HTML (not just a bare link)
//  - enough readable text next to the logo, so the email isn't treated as "image only"
//  - a hidden preview line, a sign-off, who sent it (business name and ABN) and why it was sent
//  - List-Unsubscribe and one-click unsubscribe headers (RFC 8058) on anything that isn't an
//    account email, as Gmail and Yahoo require of bulk senders
//  - a Reply-To of admin@wellnest.services, the one address people contact WellNest on

export const SITE = "https://wellnest.services";
export const DEFAULT_FROM = "WellNest <hello@wellnest.services>";
export const CONTACT_EMAIL = "admin@wellnest.services";
export const BUSINESS_LINE = "WellNest is run by CTRL ALT and FIX (ABN 54 632 545 705), Australia.";
const LOGO = `${SITE}/landing/wellnest-email-logo.png`;

const enc = new TextEncoder();
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

function b64url(bytes) {
  let s = "";
  for (const b of bytes) s += String.fromCharCode(b);
  return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}
function b64urlText(text) { return b64url(enc.encode(text)); }
function fromB64urlText(str) {
  const s = String(str || "").replace(/-/g, "+").replace(/_/g, "/");
  const bin = atob(s + "=".repeat((4 - s.length % 4) % 4));
  return new TextDecoder().decode(Uint8Array.from(bin, c => c.charCodeAt(0)));
}

// ---------- unsubscribe links ----------
async function signingKey(env) {
  let row = await env.DB.prepare("SELECT value FROM config WHERE key = 'signing_secret'").first();
  if (!row) {
    const seed = b64url(crypto.getRandomValues(new Uint8Array(48)));
    await env.DB.prepare("INSERT OR IGNORE INTO config (key, value) VALUES ('signing_secret', ?)").bind(seed).run();
    row = await env.DB.prepare("SELECT value FROM config WHERE key = 'signing_secret'").first();
  }
  return crypto.subtle.importKey("raw", enc.encode(row.value + "|unsubscribe"), { name: "HMAC", hash: "SHA-256" }, false, ["sign", "verify"]);
}

export async function unsubscribeUrl(env, email) {
  const address = String(email || "").trim().toLowerCase();
  const sig = b64url(new Uint8Array(await crypto.subtle.sign("HMAC", await signingKey(env), enc.encode(address))));
  return `${SITE}/api/unsubscribe?e=${b64urlText(address)}&s=${sig}`;
}

async function verifiedAddress(env, e, s) {
  try {
    const address = fromB64urlText(e).trim().toLowerCase();
    if (!address || address.length > 254 || !s) return "";
    const sig = Uint8Array.from(atob(String(s).replace(/-/g, "+").replace(/_/g, "/") + "=".repeat((4 - String(s).length % 4) % 4)), c => c.charCodeAt(0));
    return (await crypto.subtle.verify("HMAC", await signingKey(env), sig, enc.encode(address))) ? address : "";
  } catch {
    return "";
  }
}

function unsubscribePage(title, message, form = "") {
  return new Response(`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex"><title>${esc(title)} · WellNest</title>
<style>body{margin:0;background:#f3f6f1;color:#17332b;font:16px/1.55 Arial,Helvetica,sans-serif}main{max-width:480px;margin:56px auto;padding:32px;background:#fff;border-radius:20px}h1{font-size:24px;margin:16px 0 8px}button{font:inherit;font-weight:bold;background:#1f5c4a;color:#fff;border:0;border-radius:999px;padding:12px 22px;cursor:pointer}button:focus-visible{outline:3px solid #d8fc99;outline-offset:2px}a{color:#1f5c4a}</style></head>
<body><main><img src="${LOGO}" width="160" alt="WellNest"><h1>${esc(title)}</h1><p>${esc(message)}</p>${form}<p><a href="${SITE}">Back to wellnest.services</a></p></main></body></html>`,
    { headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store", "X-Robots-Tag": "noindex" } });
}

async function ensureSuppressions(env) {
  await env.DB.prepare("CREATE TABLE IF NOT EXISTS email_suppressions (email TEXT PRIMARY KEY COLLATE NOCASE, created TEXT NOT NULL, source TEXT)").run();
}

// GET shows a confirm button (mail scanners open links, so a visit alone never unsubscribes).
// POST unsubscribes: from that button, or from the mail app's one-click unsubscribe.
export async function handleUnsubscribe(request, env) {
  const url = new URL(request.url);
  const address = await verifiedAddress(env, url.searchParams.get("e"), url.searchParams.get("s"));
  if (!address) return unsubscribePage("This link isn't valid", "The unsubscribe link is incomplete or has been changed. Copy the whole link from the email, or contact us at wellnest.services/contact.");
  if (request.method === "GET" || request.method === "HEAD") {
    return unsubscribePage("Unsubscribe from WellNest emails",
      "Stop WellNest sending emails to this address, apart from emails about an account you hold (such as password resets).",
      `<form method="post"><button type="submit">Unsubscribe</button></form>`);
  }
  if (request.method !== "POST") return new Response("Method not allowed", { status: 405 });
  await ensureSuppressions(env);
  await env.DB.prepare("INSERT OR IGNORE INTO email_suppressions (email, created, source) VALUES (?, ?, ?)").bind(address, new Date().toISOString(), "unsubscribe-link").run();
  try { await env.DB.prepare("DELETE FROM waitlist WHERE email = ?").bind(address).run(); } catch { /* no waitlist table yet */ }
  const type = request.headers.get("Content-Type") || "";
  const body = type.includes("form") ? await request.text().catch(() => "") : "";
  if (body.includes("List-Unsubscribe=One-Click")) return new Response("Unsubscribed", { status: 200 });
  return unsubscribePage("You're unsubscribed", "WellNest won't send any more emails to this address, apart from emails about an account you hold.");
}

// ---------- building messages ----------
function wrapText(text, width = 76) {
  return String(text).split("\n").map(line => {
    const out = [];
    let cur = "";
    for (const word of line.split(" ")) {
      if ((cur + " " + word).trim().length > width && cur) { out.push(cur); cur = word; } else cur = (cur ? cur + " " : "") + word;
    }
    out.push(cur);
    return out.join("\n");
  }).join("\n");
}

/**
 * Build a branded message with matching HTML and plain-text parts.
 * @param {object} m
 *  title, preheader, greeting, paragraphs[], list[], button, link, after[], reason, unsubscribe (URL)
 */
export function buildEmail(m) {
  const paragraphs = (m.paragraphs || []).filter(Boolean);
  const after = (m.after || []).filter(Boolean);
  const list = (m.list || []).filter(Boolean);
  const p = t => `<p style="margin:0 0 14px;font-size:15px;line-height:24px;color:#17332b">${esc(t)}</p>`;
  const footerLinks = [`<a href="${SITE}" style="color:#5b6f68">wellnest.services</a>`, `<a href="${SITE}/privacypolicy" style="color:#5b6f68">Privacy policy</a>`]
    .concat(m.unsubscribe ? [`<a href="${esc(m.unsubscribe)}" style="color:#5b6f68">Unsubscribe</a>`] : []).join(" &nbsp;|&nbsp; ");

  const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${esc(m.title)}</title></head>
<body style="margin:0;padding:0;background:#f3f6f1;font-family:Arial,Helvetica,sans-serif;color:#17332b">
${m.preheader ? `<div style="display:none;max-height:0;overflow:hidden;mso-hide:all">${esc(m.preheader)}</div>` : ""}
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#f3f6f1"><tr><td align="center" style="padding:32px 16px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:560px;background:#ffffff;border-radius:16px">
<tr><td style="padding:28px 32px 0"><a href="${SITE}" style="text-decoration:none"><img src="${LOGO}" width="150" alt="WellNest" style="display:block;width:150px;max-width:100%;height:auto;border:0"></a></td></tr>
<tr><td style="padding:22px 32px 0">
<h1 style="margin:0 0 16px;font-size:22px;line-height:28px;color:#17332b">${esc(m.title)}</h1>
${m.greeting ? p(m.greeting) : ""}${paragraphs.map(p).join("")}
${list.length ? `<ul style="margin:0 0 16px;padding-left:20px;font-size:15px;line-height:24px;color:#17332b">${list.map(i => `<li style="margin:0 0 4px">${esc(i)}</li>`).join("")}</ul>` : ""}
${m.button && m.link ? `<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin:6px 0 18px"><tr><td bgcolor="#1f5c4a" style="border-radius:999px"><a href="${esc(m.link)}" style="display:inline-block;padding:12px 24px;color:#ffffff;text-decoration:none;font-weight:bold;font-size:15px;border-radius:999px">${esc(m.button)}</a></td></tr></table>
<p style="margin:0 0 18px;font-size:13px;line-height:20px;color:#5b6f68;word-break:break-all">If the button doesn't work, copy this link into your browser: <a href="${esc(m.link)}" style="color:#1f5c4a">${esc(m.link)}</a></p>` : ""}
${after.map(p).join("")}
<p style="margin:0 0 4px;font-size:15px;line-height:24px">Thanks,<br>The WellNest team</p>
</td></tr>
<tr><td style="padding:22px 32px 28px"><p style="margin:0 0 8px;padding-top:16px;border-top:1px solid #e3ebe2;font-size:12px;line-height:18px;color:#5b6f68">${esc(m.reason || "You're receiving this email because of activity on wellnest.services.")} ${esc(BUSINESS_LINE)}</p>
<p style="margin:0;font-size:12px;line-height:18px;color:#5b6f68">${footerLinks}</p></td></tr>
</table></td></tr></table></body></html>`;

  const text = [
    m.title, "",
    m.greeting, m.greeting ? "" : null,
    ...paragraphs.flatMap(t => [wrapText(t), ""]),
    ...(list.length ? [...list.map(i => `- ${i}`), ""] : []),
    ...(m.button && m.link ? [`${m.button}:`, m.link, ""] : []),
    ...after.flatMap(t => [wrapText(t), ""]),
    "Thanks,", "The WellNest team", SITE, "",
    "--",
    wrapText(m.reason || "You're receiving this email because of activity on wellnest.services."),
    BUSINESS_LINE,
    `Privacy policy: ${SITE}/privacypolicy`,
    ...(m.unsubscribe ? [`Unsubscribe: ${m.unsubscribe}`] : []),
  ].filter(l => l !== null && l !== undefined).join("\n");

  return { html, text };
}

// One user-requested kit only. Never change account marketing preferences or
// add a contact until the email provider accepts this specific request.
export async function requestFreeKit(env, email, name) {
  if (!env.RESEND_API_KEY?.trim()) return null;
  let existing;
  try {
    await ensureSuppressions(env);
    if (await env.DB.prepare("SELECT 1 FROM email_suppressions WHERE email = ?").bind(email).first()) return null;
    existing = await env.DB.prepare("SELECT 1 FROM waitlist WHERE email = ? AND list = 'freeKit'").bind(email).first();
    const link = `${SITE}/free-tools`;
    const unsubscribe = await unsubscribeUrl(env, email);
    const firstName = String(name || "").trim().split(/\s+/)[0].slice(0, 40);
    const message = buildEmail({
      title: "Your free WellNest kit",
      preheader: "Printable trackers and tools for your next appointment. Free, with no account needed.",
      greeting: firstName ? `Hi ${firstName},` : "Hi,",
      paragraphs: [
        "Thanks for asking for the free WellNest kit. Everything is on one page, ready to print or fill in on screen before your next GP or specialist appointment.",
        "The browser tools work without an account, and what you type stays on your device. The kit includes:"
      ],
      list: [
        "A printable medication list",
        "An appointment summary maker",
        "An interactive report preview",
        "A printable 0 to 10 pain scale",
        "An appointment preparation checklist"
      ],
      button: "Open the free kit",
      link,
      after: ["If you'd like to keep your symptoms, medications and appointments in one place between visits, you can try the full WellNest app free for 30 days at wellnest.services."],
      reason: "You're receiving this email because this address was entered to get the free kit at wellnest.services.",
      unsubscribe
    });
    const accepted = await sendEmail(env, { to: email, subject: "Your free WellNest kit", ...message, unsubscribe, tag: "free_kit" });
    if (!accepted) return null;
  } catch {
    // A provider error may include the recipient or a private unsubscribe link.
    return null;
  }
  if (!existing) {
    try {
      // An unsubscribe can happen while waiting for the provider.
      await env.DB.prepare(`INSERT OR IGNORE INTO waitlist (email, name, list, created_date)
        SELECT ?, ?, 'freeKit', ? WHERE NOT EXISTS (SELECT 1 FROM email_suppressions WHERE email = ?)`)
        .bind(email, String(name || "").slice(0, 120), new Date().toISOString(), email).run();
    } catch {
      // The email was already accepted. Avoid prompting a duplicate send.
      console.error("Unable to record accepted kit request");
    }
  }
  return { success: true, already_registered: !!existing };
}

// Older call sites pass (title, body, button, link).
export function emailLayout(title, body, button, link) {
  return buildEmail({ title, paragraphs: [body], button, link, after: ["If you didn't ask for this, you can ignore this email."] }).html;
}

// ---------- sending ----------
// Retry once within the signup request. A user-requested resend gets a new key
// and link, but both attempts here must send the identical confirmation.
async function deliverConfirmation(apiKey, body) {
  const headers = {
    Authorization: `Bearer ${apiKey}`,
    "Content-Type": "application/json",
    "Idempotency-Key": `account-confirmation/${crypto.randomUUID()}`,
  };
  for (let attempt = 0; attempt < 2; attempt++) {
    let response;
    try {
      response = await fetch("https://api.resend.com/emails", {
        method: "POST", headers, body, redirect: "error", signal: AbortSignal.timeout(4500),
      });
    } catch {
      // A lost response can mean the provider already accepted the message.
    }
    if (response?.ok) return true;
    const delay = attempt === 0 ? await confirmationRetryDelay(response) : null;
    if (delay === null) {
      // Provider response bodies and exceptions can contain addresses or links.
      console.error("Confirmation email failed", response?.status ?? "network error");
      return false;
    }
    await new Promise(resolve => setTimeout(resolve, delay));
  }
  return false;
}

async function confirmationRetryDelay(response) {
  if (!response) return 300;
  const { status } = response;
  if (status === 409 || status === 429) {
    const error = await response.json().catch(() => null);
    const transient = status === 409 ? "concurrent_idempotent_requests" : "rate_limit_exceeded";
    if (error?.name !== transient) return null;
  } else if (![408, 500, 502, 503, 504].includes(status)) {
    return null;
  }
  // Resend specifies Retry-After in seconds. Leave longer waits for a manual resend.
  const seconds = Number(response.headers.get("Retry-After") ?? (status === 429 ? 1 : 0));
  return Number.isFinite(seconds) && seconds >= 0 && seconds <= 2 ? Math.max(300, seconds * 1000) : null;
}

/**
 * Send one email through Resend.
 * @param {object} o to, subject, html, text, unsubscribe (URL; adds List-Unsubscribe headers), replyTo, tag
 */
export async function sendEmail(env, { to, subject, html, text, unsubscribe, replyTo, tag }) {
  if (tag === "account_confirmation" && !env.RESEND_API_KEY?.trim()) {
    console.error("Confirmation email unavailable: missing provider configuration");
    return false;
  }
  if (tag === "free_kit" && !env.RESEND_API_KEY?.trim()) return false;
  if (!env.RESEND_API_KEY) {
    console.log(`[email not sent: RESEND_API_KEY missing] to=${to} subject=${subject}\n${text}`);
    return true;
  }
  const payload = { from: env.EMAIL_FROM || DEFAULT_FROM, to: [to], reply_to: replyTo || CONTACT_EMAIL, subject, html, text };
  if (unsubscribe) {
    payload.headers = {
      "List-Unsubscribe": `<${unsubscribe}>`,
      "List-Unsubscribe-Post": "List-Unsubscribe=One-Click",
    };
  }
  if (tag) payload.tags = [{ name: "category", value: String(tag).replace(/[^\w-]/g, "_").slice(0, 60) }];
  if (tag === "account_confirmation") return deliverConfirmation(env.RESEND_API_KEY.trim(), JSON.stringify(payload));
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${tag === "free_kit" ? env.RESEND_API_KEY.trim() : env.RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify(payload),
    ...(tag === "free_kit" ? { redirect: "error", signal: AbortSignal.timeout(8000) } : {}),
  });
  if (!res.ok && tag !== "free_kit") console.error("Resend error", res.status, (await res.text()).slice(0, 300));
  return res.ok;
}
