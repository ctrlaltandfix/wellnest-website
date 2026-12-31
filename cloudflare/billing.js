// Billing with Stripe: Premium Monthly (A$4.99) and Premium Yearly (A$44.99).
//
// Secrets (Cloudflare dashboard → wellnest → Settings → Variables and secrets,
// type "Secret"; never in this repo):
//   STRIPE_SECRET_KEY       sk_live_… (or sk_test_… to try it out)
//   STRIPE_WEBHOOK_SECRET   whsec_… of the endpoint https://wellnest.services/api/stripe/webhook
// Optional variables: STRIPE_PRICE_MONTHLY / STRIPE_PRICE_YEARLY (price_…) to pin
// specific prices. Otherwise the prices are found by lookup key, then by matching
// an existing active AUD price, and created once if there is none.
//
// Access: every account has Premium for its first 30 days (no card needed). After
// that, Premium comes from a Stripe subscription (active, trialing or past_due),
// which is written to the account as subscription_tier "fullaccess" or "yearly".
//
// App functions (POST /api/functions/<name>, see data.js):
//   createCheckout   { productKey, successUrl, cancelUrl } -> { url } | { alreadySubscribed }
//   syncSubscription {} -> { synced, tier }   (also finds subscriptions made before the move)
//   growthAccess     {} -> { premium, plan, trialEndsAt, referralApplied }
//   billingPortal    { returnUrl } -> { url }   Stripe's page to change card / cancel
// Endpoints:
//   POST /api/stripe/webhook   Stripe events (signature checked)
//   GET  /api/billing/status   admins: is everything set up? (no secrets shown)
import { SITE, ALLOWED_ORIGINS, json, fail, now, sha256 } from "./lib.js";
import { isAnalyticsAdmin } from "./analytics.js";

import { trialEndsAt } from "./trial-window.js";
export { trialEndsAt, TRIAL_DAYS } from "./trial-window.js";
const DAY = 86_400_000;
export const PLANS = {
  fullaccess: { name: "WellNest Premium Monthly", amount: 499, interval: "month", lookup: "wellnest_premium_monthly", env: "STRIPE_PRICE_MONTHLY" },
  yearly: { name: "WellNest Premium Yearly", amount: 4499, interval: "year", lookup: "wellnest_premium_yearly", env: "STRIPE_PRICE_YEARLY" },
};
const PAID = new Set(["active", "trialing", "past_due"]);
export const WEBHOOK_URL = SITE + "/api/stripe/webhook";
export const WEBHOOK_EVENTS = ["checkout.session.completed", "customer.subscription.created", "customer.subscription.updated", "customer.subscription.deleted"];

export const SCHEMA = `CREATE TABLE IF NOT EXISTS subscriptions (
  user_id TEXT PRIMARY KEY, customer_id TEXT, subscription_id TEXT, status TEXT NOT NULL DEFAULT 'none',
  plan TEXT, price_id TEXT, current_period_end INTEGER, cancel_at_period_end INTEGER NOT NULL DEFAULT 0, updated TEXT NOT NULL)`;
const readyDatabases = new WeakSet();
export async function ensureBilling(env) {
  if (readyDatabases.has(env.DB)) return;
  await env.DB.prepare(SCHEMA).run();
  await env.DB.prepare("CREATE INDEX IF NOT EXISTS subscriptions_customer ON subscriptions(customer_id)").run();
  readyDatabases.add(env.DB);
}

// ---------- Stripe API ----------
function form(params, prefix = "", out = new URLSearchParams()) {
  for (const [k, v] of Object.entries(params)) {
    if (v === undefined || v === null) continue;
    const key = prefix ? `${prefix}[${k}]` : k;
    if (Array.isArray(v)) v.forEach((item, i) => typeof item === "object" ? form(item, `${key}[${i}]`, out) : out.append(`${key}[${i}]`, String(item)));
    else if (typeof v === "object") form(v, key, out);
    else out.append(key, String(v));
  }
  return out;
}

export async function stripe(env, method, path, params, checkout = false) {
  if (!env.STRIPE_SECRET_KEY) throw Object.assign(new Error("Payments aren't set up yet (STRIPE_SECRET_KEY is missing)."), { status: 503 });
  const qs = method === "GET" && params ? "?" + form(params) : "";
  const headers = { Authorization: "Bearer " + env.STRIPE_SECRET_KEY, "Content-Type": "application/x-www-form-urlencoded", "Stripe-Version": "2024-06-20" };
  const body = method === "GET" ? undefined : form(params || {}).toString();
  if (checkout && method === "POST") {
    // The same request, even after a lost response, must reuse the same object.
    // A short window also coalesces double taps without sharing keys across plans.
    headers["Idempotency-Key"] = "wn-" + await sha256([path, Math.floor(Date.now() / 120000), body].join("\n"));
  }
  for (let attempt = 0; ; attempt++) {
    let res, data;
    try {
      res = await fetch("https://api.stripe.com/v1/" + path + qs, {
        method, headers, body, signal: AbortSignal.timeout(checkout ? 9000 : 20000),
      });
      data = await res.json();
    } catch {
      // A dropped connection may mean Stripe has already created the object.
    }
    if (res?.ok && data && typeof data === "object") return data;
    const hint = res?.headers.get("Stripe-Should-Retry");
    const transient = !res || res.ok || [408, 409, 429, 502, 503, 504].includes(res.status);
    const delay = Number(res?.headers.get("Retry-After") ?? (res?.status === 429 ? 1 : 0));
    if (checkout && attempt === 0 && hint !== "false" && (hint === "true" || transient) && delay >= 0 && delay <= 2) {
      await new Promise(resolve => setTimeout(resolve, Math.max(350, delay * 1000)));
      continue;
    }
    console.error("Stripe", method, path.split("/")[0], res?.status ?? "network error");
    const message = checkout ? "We couldn't open checkout. Please try again shortly."
      : res?.status === 401 ? "Stripe rejected the secret key. Check STRIPE_SECRET_KEY in Cloudflare."
      : "Payment provider error: " + (data?.error?.message || res?.status || "connection failed");
    throw Object.assign(new Error(message), { status: 502, stripe: res?.status });
  }
}

const checkoutStripe = (env, method, path, params) => stripe(env, method, path, params, true);

// Never interpret an incomplete lookup as an empty result and create a duplicate.
function listData(result) {
  if (!Array.isArray(result?.data)) throw Object.assign(new Error("Couldn't confirm payment details. Please try again."), { status: 502 });
  return result.data;
}

// The Stripe price for a plan (cached per Worker instance).
const priceCache = {};
export function clearPriceCache() { for (const k in priceCache) delete priceCache[k]; }
export async function priceFor(env, key, request = stripe) {
  const plan = PLANS[key];
  if (!Object.hasOwn(PLANS, key)) throw Object.assign(new Error("Unknown plan."), { status: 400 });
  if (env[plan.env]) return env[plan.env];
  if (priceCache[key]) return priceCache[key];
  const byLookup = await request(env, "GET", "prices", { lookup_keys: [plan.lookup], active: "true", limit: 1 });
  let price = listData(byLookup)[0];
  if (!price) {
    // Reuse a matching price from before (e.g. created with the old site).
    const all = await request(env, "GET", "prices", { active: "true", type: "recurring", currency: "aud", limit: 100 });
    price = listData(all).find(p => p.unit_amount === plan.amount && p.recurring?.interval === plan.interval && (p.recurring?.interval_count || 1) === 1);
  }
  if (!price) {
    price = await request(env, "POST", "prices", {
      currency: "aud", unit_amount: plan.amount, recurring: { interval: plan.interval }, lookup_key: plan.lookup,
      product_data: { name: plan.name }, tax_behavior: "inclusive",
    });
  }
  if (!price?.id) throw Object.assign(new Error("Couldn't confirm the plan price. Please try again."), { status: 502 });
  return (priceCache[key] = price.id);
}

// ---------- accounts ----------
async function row(env, userId) {
  await ensureBilling(env);
  return env.DB.prepare("SELECT * FROM subscriptions WHERE user_id = ?").bind(userId).first();
}

function tierOf(user) {
  try { return JSON.parse(user.data || "{}").subscription_tier || "free"; } catch { return "free"; }
}

// The Stripe customer for an account: remembered, or found by email (so people who
// subscribed before the move are recognised). Only checkout can create one.
async function customerFor(env, user, request = stripe) {
  const r = await row(env, user.id);
  if (r?.customer_id) return r.customer_id;
  const found = await request(env, "GET", "customers", { email: user.email, limit: 10 });
  const customer = listData(found).find(c => !c.deleted);
  return customer ? rememberCustomer(env, user, customer) : null;
}

async function rememberCustomer(env, user, customer) {
  if (!customer?.id) throw Object.assign(new Error("Couldn't confirm your billing account. Please try again."), { status: 502 });
  await env.DB.prepare(`INSERT INTO subscriptions (user_id, customer_id, updated) VALUES (?, ?, ?)
    ON CONFLICT(user_id) DO UPDATE SET customer_id = excluded.customer_id, updated = excluded.updated`).bind(user.id, customer.id, now()).run();
  return customer.id;
}

function planOfPrice(price) {
  const interval = price?.recurring?.interval;
  return interval === "year" ? "yearly" : "fullaccess";
}

// Record a Stripe subscription on the account it belongs to.
export async function applySubscription(env, userId, sub) {
  await ensureBilling(env);
  const price = sub.items?.data?.[0]?.price;
  const plan = planOfPrice(price);
  const tier = PAID.has(sub.status) ? plan : "free";
  const updated = now();
  const subscription = env.DB.prepare(`INSERT INTO subscriptions (user_id, customer_id, subscription_id, status, plan, price_id, current_period_end, cancel_at_period_end, updated)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    ON CONFLICT(user_id) DO UPDATE SET customer_id = excluded.customer_id, subscription_id = excluded.subscription_id, status = excluded.status,
      plan = excluded.plan, price_id = excluded.price_id, current_period_end = excluded.current_period_end,
      cancel_at_period_end = excluded.cancel_at_period_end, updated = excluded.updated`)
    .bind(userId, typeof sub.customer === "string" ? sub.customer : sub.customer?.id, sub.id, sub.status, plan, price?.id || null,
      sub.current_period_end ? sub.current_period_end * 1000 : null, sub.cancel_at_period_end ? 1 : 0, updated);
  const account = env.DB.prepare("UPDATE users SET data = json_set(data, '$.subscription_tier', ?), updated_date = ? WHERE id = ?")
    .bind(tier, updated, userId);
  // D1 rolls back both changes if either statement fails.
  await env.DB.batch([subscription, account]);
  return tier;
}

// The subscription that counts for a customer: a paying one first, newest first.
function best(subs) {
  const rank = s => (PAID.has(s.status) ? 2 : 0) + (s.status === "active" ? 1 : 0);
  return [...subs].sort((a, b) => rank(b) - rank(a) || b.created - a.created)[0] || null;
}

export async function syncSubscription(env, user) {
  if (!env.STRIPE_SECRET_KEY) return { synced: false };
  return syncCustomer(env, user, await customerFor(env, user), stripe);
}

async function syncCustomer(env, user, customer, request) {
  if (!customer) return { synced: false, tier: tierOf(user) };
  const subs = await request(env, "GET", "subscriptions", { customer, status: "all", limit: 20 });
  const sub = best(listData(subs));
  const before = tierOf(user);
  const tier = sub ? await applySubscription(env, user.id, sub) : before;
  return { synced: tier !== before, tier };
}

export async function growthAccess(env, user) {
  if (!user) return { premium: false, plan: "free", referralApplied: false };
  const tier = tierOf(user);
  let complimentary = false;
  try { complimentary = !!JSON.parse(user.data || "{}").complimentary_full_access; } catch {}
  const ends = trialEndsAt(user);
  const plan = Object.hasOwn(PLANS, tier) ? tier : user.role === "admin" || complimentary ? "full" : ends > Date.now() ? "trial" : "free";
  return { premium: plan !== "free", plan, trialEndsAt: ends ? new Date(ends).toISOString() : null, referralApplied: false };
}

function safeUrl(u, fallback) {
  try {
    const url = new URL(u);
    if (ALLOWED_ORIGINS.has(url.origin)) return url.toString();
  } catch {}
  return fallback;
}

export async function createCheckout(env, user, b) {
  if (!user) throw Object.assign(new Error("Please sign in first."), { status: 401 });
  const key = String(b.productKey || "");
  if (!Object.hasOwn(PLANS, key)) throw Object.assign(new Error("Unknown plan."), { status: 400 });
  // Reuse the first lookup. Check both legacy subscriptions and the local tier
  // before creating any new Stripe objects.
  let customer = await customerFor(env, user, checkoutStripe);
  const sync = await syncCustomer(env, user, customer, checkoutStripe);
  if (Object.hasOwn(PLANS, sync.tier)) return { alreadySubscribed: true };
  if (!customer) {
    const created = await checkoutStripe(env, "POST", "customers", { email: user.email, name: user.full_name || undefined, metadata: { user_id: user.id } });
    customer = await rememberCustomer(env, user, created);
  }
  const price = await priceFor(env, key, checkoutStripe);
  // Card details now, first charge when the account's free 30 days end (Stripe
  // needs a trial end at least 2 days away; otherwise billing starts today).
  const trialEnd = trialEndsAt(user);
  const subscription_data = { metadata: { user_id: user.id, plan: key } };
  if (trialEnd > Date.now() + 2 * DAY + 60_000) subscription_data.trial_end = Math.floor(trialEnd / 1000);
  const session = await checkoutStripe(env, "POST", "checkout/sessions", {
    mode: "subscription", customer, client_reference_id: user.id,
    line_items: [{ price, quantity: 1 }],
    success_url: safeUrl(b.successUrl, SITE + "/dashboard?from_checkout=1"),
    cancel_url: safeUrl(b.cancelUrl, SITE + "/pricing"),
    allow_promotion_codes: "true",
    metadata: { user_id: user.id, plan: key },
    subscription_data,
  });
  if (!session?.url) throw Object.assign(new Error("We couldn't open checkout. Please try again shortly."), { status: 502 });
  return { url: session.url };
}

export async function billingPortal(env, user, b) {
  if (!user) throw Object.assign(new Error("Please sign in first."), { status: 401 });
  const customer = await customerFor(env, user);
  if (!customer) throw Object.assign(new Error("There's no billing account yet. Choose a plan on the pricing page first."), { status: 404 });
  const session = await stripe(env, "POST", "billing_portal/sessions", { customer, return_url: safeUrl(b.returnUrl, SITE + "/settings") });
  return { url: session.url };
}

// ---------- webhook ----------
const enc = new TextEncoder();
async function hmacHex(secret, text) {
  const key = await crypto.subtle.importKey("raw", enc.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return [...new Uint8Array(await crypto.subtle.sign("HMAC", key, enc.encode(text)))].map(b => b.toString(16).padStart(2, "0")).join("");
}

// Stripe-Signature: t=<seconds>,v1=<hex>[,v1=…]. Rejects old or forged events.
export async function verifyStripeSignature(secret, payload, header, toleranceSeconds = 300, nowMs = Date.now()) {
  if (!secret || !header) return false;
  let t = null; const sigs = [];
  for (const piece of header.split(",")) {
    const [k, v] = piece.split("=");
    if (k === "t") t = Number(v);
    else if (k === "v1" && v) sigs.push(v);
  }
  if (!t || !sigs.length || Math.abs(nowMs / 1000 - t) > toleranceSeconds) return false;
  const expected = await hmacHex(secret, `${t}.${payload}`);
  return sigs.some(s => s.length === expected.length && [...s].reduce((d, c, i) => d | (c.charCodeAt(0) ^ expected.charCodeAt(i)), 0) === 0);
}

async function userForCustomer(env, customerId, metaUser) {
  await ensureBilling(env);
  if (metaUser) {
    const u = await env.DB.prepare("SELECT id FROM users WHERE id = ?").bind(metaUser).first();
    if (u) return u.id;
  }
  const r = await env.DB.prepare("SELECT user_id FROM subscriptions WHERE customer_id = ?").bind(customerId).first();
  if (r) return r.user_id;
  // A subscription from before the move: match the customer's email to an account.
  // (Stripe's "Send test event" uses made-up customers: no account, but not an error.)
  const c = await webhookResource(env, "customers", customerId);
  if (!c?.email) return null;
  const u = await env.DB.prepare("SELECT id FROM users WHERE email = ? COLLATE NOCASE").bind(c.email).first();
  return u?.id || null;
}

// A Stripe test fixture may refer to a nonexistent object. A timeout, rate limit
// or unreadable response is different: Stripe must retry that delivery.
async function webhookResource(env, resource, id) {
  try {
    const obj = await stripe(env, "GET", resource + "/" + id);
    if (!obj?.id || obj.id !== id) throw new Error("Invalid Stripe response");
    return obj;
  } catch (error) {
    if (error?.stripe === 404) return null;
    throw error;
  }
}

async function currentSubscription(env, customerId, fallback) {
  const subs = await stripe(env, "GET", "subscriptions", { customer: customerId, status: "all", limit: 20 });
  if (!Array.isArray(subs?.data)) throw new Error("Invalid subscription list");
  return best(subs.data) || fallback;
}

export async function handleStripeWebhook(request, env) {
  if (request.method !== "POST") return fail(405, "Use POST.");
  const payload = await request.text();
  const header = request.headers.get("Stripe-Signature");
  let valid = false;
  for (const secret of await webhookSecrets(env)) if (await verifyStripeSignature(secret, payload, header)) { valid = true; break; }
  if (!valid) {
    console.error("Stripe webhook: bad signature");
    return fail(400, "Invalid signature");
  }
  const event = JSON.parse(payload);
  const obj = event.data?.object || {};
  const checkout = event.type === "checkout.session.completed" && obj.mode === "subscription" && obj.subscription;
  if (!checkout && !event.type?.startsWith("customer.subscription.")) return json({ received: true });
  try {
    const customerId = obj.customer?.id || obj.customer;
    if (!customerId) return json({ received: true, matched: false });
    let sub = checkout ? await webhookResource(env, "subscriptions", obj.subscription.id || obj.subscription) : obj;
    if (!sub) return json({ received: true, matched: false });
    const metaUser = (checkout && obj.client_reference_id) || obj.metadata?.user_id;
    const userId = await userForCustomer(env, customerId, metaUser);
    if (!userId) return json({ received: true, matched: false });

    // A delayed checkout can refer to a canceled or superseded subscription.
    // Reconcile it just like a subscription event, keeping normal checkouts fast.
    const saved = await row(env, userId);
    if (!checkout || !PAID.has(sub.status) || (saved?.subscription_id && saved.subscription_id !== sub.id)) {
      sub = await currentSubscription(env, customerId, sub);
    }
    if (!sub.id || !sub.status || (sub.customer?.id || sub.customer) !== customerId) throw new Error("Invalid subscription");
    // An old Stripe customer ID can still carry this user's metadata. Its
    // cancellation says nothing about a paid plan on another customer ID.
    if (saved?.customer_id && saved.customer_id !== customerId && PAID.has(saved.status) && !PAID.has(sub.status)) {
      return json({ received: true, matched: false });
    }
    await applySubscription(env, userId, sub);
  } catch {
    console.error("Stripe webhook: subscription sync failed, retry needed");
    return fail(503, "Unable to confirm subscription. Please retry.");
  }
  return json({ received: true });
}

// Signing secrets accepted for webhooks: STRIPE_WEBHOOK_SECRET from Cloudflare, and
// the one Stripe returned when /api/billing/status?fix=webhook created the endpoint
// (kept in the database's config table, server-side only).
const SAVED_SECRET = "stripe_webhook_secret";
export async function webhookSecrets(env) {
  const out = [];
  if (env.STRIPE_WEBHOOK_SECRET) out.push(env.STRIPE_WEBHOOK_SECRET);
  try {
    const r = await env.DB.prepare("SELECT value FROM config WHERE key = ?").bind(SAVED_SECRET).first();
    if (r?.value) out.push(r.value);
  } catch {}
  return out;
}

// Point Stripe at this site: create the webhook endpoint (or add missing events to it).
async function fixWebhook(env) {
  const hooks = (await stripe(env, "GET", "webhook_endpoints", { limit: 50 })).data || [];
  const ours = hooks.find(h => h.url === WEBHOOK_URL);
  if (!ours) {
    const created = await stripe(env, "POST", "webhook_endpoints", {
      url: WEBHOOK_URL, enabled_events: WEBHOOK_EVENTS, description: "WellNest on Cloudflare (wellnest.services)",
    });
    await env.DB.prepare("INSERT INTO config (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value").bind(SAVED_SECRET, created.secret).run();
    return "Created the webhook for " + WEBHOOK_URL + " and saved its signing secret.";
  }
  const events = ours.enabled_events || [];
  const missing = events.includes("*") ? [] : WEBHOOK_EVENTS.filter(e => !events.includes(e));
  const changes = {};
  if (missing.length) changes.enabled_events = [...events, ...missing];
  if (ours.status !== "enabled") changes.disabled = "false";
  if (Object.keys(changes).length) { await stripe(env, "POST", "webhook_endpoints/" + ours.id, changes); return "Updated the existing webhook for " + WEBHOOK_URL + "."; }
  return "The webhook for " + WEBHOOK_URL + " was already set up.";
}

// ---------- admin check ----------
export async function handleBillingStatus(request, env, user) {
  if (!(await isAnalyticsAdmin(env, user))) return fail(403, "Only site admins can see this.");
  const out = {
    secretKey: env.STRIPE_SECRET_KEY ? (env.STRIPE_SECRET_KEY.startsWith("sk_live_") ? "set (live mode)" : env.STRIPE_SECRET_KEY.startsWith("sk_test_") ? "set (test mode)" : "set (unrecognised format)") : "MISSING",
    webhookSecret: env.STRIPE_WEBHOOK_SECRET ? (env.STRIPE_WEBHOOK_SECRET.startsWith("whsec_") ? "set" : "set (unrecognised format)") : "not set in Cloudflare",
    webhookUrlExpected: WEBHOOK_URL, prices: {}, webhooks: [], problems: [],
  };
  if (!env.STRIPE_SECRET_KEY) { out.problems.push("Add STRIPE_SECRET_KEY as a Secret in Cloudflare."); return json(out); }
  try {
    if (new URL(request.url).searchParams.get("fix") === "webhook") out.fixed = await fixWebhook(env);
    const account = await stripe(env, "GET", "account");
    out.account = { id: account.id, name: account.settings?.dashboard?.display_name || account.business_profile?.name, chargesEnabled: account.charges_enabled };
    if (!account.charges_enabled) out.problems.push("Stripe says this account can't take payments yet (finish activation in Stripe).");
    for (const key of Object.keys(PLANS)) {
      const id = await priceFor(env, key);
      const p = await stripe(env, "GET", "prices/" + id);
      out.prices[key] = { id, amount: p.unit_amount / 100, currency: p.currency, interval: p.recurring?.interval, active: p.active };
    }
    const hooks = await stripe(env, "GET", "webhook_endpoints", { limit: 50 });
    out.webhooks = (hooks.data || []).map(h => ({ url: h.url, status: h.status, events: h.enabled_events }));
    const ours = out.webhooks.find(h => h.url === WEBHOOK_URL);
    if (!ours) out.problems.push(`No Stripe webhook points at ${WEBHOOK_URL}. To set it up automatically, open ${SITE}/api/billing/status?fix=webhook while signed in.`);
    else {
      if (ours.status !== "enabled") out.problems.push("The webhook for this site is disabled in Stripe.");
      const missing = ours.events.includes("*") ? [] : WEBHOOK_EVENTS.filter(e => !ours.events.includes(e));
      if (missing.length) out.problems.push("The webhook is missing these events: " + missing.join(", "));
    }
    const old = out.webhooks.filter(h => h.url !== WEBHOOK_URL && h.status === "enabled");
    if (old.length) out.notes = ["Stripe also sends events to: " + [...new Set(old.map(h => h.url))].join(", ") + ". Those belong to the old site; once it's no longer used, they can be disabled in Stripe (Developers → Webhooks)."];
  } catch (e) {
    out.problems.push(e.message);
  }
  const saved = (await webhookSecrets(env)).length > (env.STRIPE_WEBHOOK_SECRET ? 1 : 0);
  if (saved) out.webhookSecretSavedBySetup = true;
  if (!env.STRIPE_WEBHOOK_SECRET && !saved) out.problems.push(`No webhook signing secret yet. Open ${SITE}/api/billing/status?fix=webhook while signed in.`);
  out.ok = !out.problems.length;
  return json(out);
}

export async function billingFunction(env, request, name, user, b) {
  switch (name) {
    case "createCheckout": return json(await createCheckout(env, user, b));
    case "syncSubscription": return json(user ? await syncSubscription(env, user) : { synced: false });
    case "growthAccess": return json(await growthAccess(env, user));
    case "billingPortal": return json(await billingPortal(env, user, b));
  }
  return null;
}
