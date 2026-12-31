// Subscription prompts for signed-in people.
// Dashboard: a trial reminder under the top bar with the days left in the
// free trial (or that it has ended) and buttons that open Stripe Checkout for
// the monthly or yearly plan. "Not now" hides it for a day.
// Settings: a Subscription card with the same buttons, or, for subscribers,
// their plan and a Manage billing button (Stripe's billing portal).
// Nothing is shown to complimentary or admin accounts, and the dashboard
// reminder is never shown to the site owner.
(() => {
  const API = '';
  const DAY = 86400000;
  const HIDE_KEY = 'wn-trial-banner-hidden-until';
  let access = null, loading = null, banner = null;

  const stored = () => { try { return JSON.parse(localStorage.getItem('gotrue.user') || 'null'); } catch { return null; } };
  async function refresh() {
    const u = stored();
    if (!u?.token?.refresh_token) return false;
    const res = await fetch(API + '/api/_identity/token', {
      method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: 'grant_type=refresh_token&refresh_token=' + encodeURIComponent(u.token.refresh_token),
    });
    if (!res.ok) return false;
    const t = await res.json();
    u.token = { ...u.token, ...t, expires_at: Date.now() + (t.expires_in || 3600) * 1000 };
    try { localStorage.setItem('gotrue.user', JSON.stringify(u)); } catch {}
    return true;
  }
  async function call(name, body = {}, retry = false) {
    const u = stored();
    const res = await fetch(API + '/api/functions/' + name, {
      method: 'POST', credentials: 'include', cache: 'no-store',
      headers: { 'Content-Type': 'application/json', ...(u?.token?.access_token ? { Authorization: 'Bearer ' + u.token.access_token } : {}) },
      body: JSON.stringify(body),
    });
    if (res.status === 401 && !retry && await refresh()) return call(name, body, true);
    if (!res.ok) throw Object.assign(new Error('request failed'), { status: res.status });
    return res.json();
  }

  const onDashboard = () => /^\/dashboard\/?$/.test(location.pathname);
  const onSettings = () => /^\/settings\/?$/.test(location.pathname);
  const PAID = { fullaccess: 'Premium Monthly', yearly: 'Premium Yearly' };
  let card = null;
  // The dashboard reminder is never shown to the site owner. Their email isn't
  // written here: the signed-in email is hashed (SHA-256) and compared with this
  // fingerprint, the same one as OWNER_EMAIL_SHA256 in cloudflare/admin-link.js.
  const OWNER_SHA256 = '29467590a4eab177c0f7df700ab22ebf8cf0973b20074e961628ab27a9633fa0';
  let ownerEmail = null, owner = false;
  const signedInEmail = () => {
    const u = stored();
    let email = u?.email || '';
    try { email = JSON.parse(atob(u.token.access_token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/'))).email || email; } catch {}
    return String(email).trim().toLowerCase();
  };
  async function checkOwner() {
    const email = signedInEmail();
    if (email === ownerEmail) return;
    let match = false;
    try {
      const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(email));
      match = [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, '0')).join('') === OWNER_SHA256;
    } catch {}
    ownerEmail = email; owner = match;
  }
  const hidden = () => {
    if (owner) return true;
    try { return Number(localStorage.getItem(HIDE_KEY) || 0) > Date.now(); } catch { return false; }
  };

  // Match the first charge rule in the Worker. Never imply that logging
  // stops when Premium ends, or that selecting a plan restarts a trial.
  function message(a) {
    const remaining = Date.parse(a.trialEndsAt || '') - Date.now();
    const trial = a.plan === 'trial' && remaining > 0;
    const days = trial ? Math.ceil(remaining / DAY) : 0;
    const when = days === 1 ? 'within a day' : `in ${days} days`;
    const title = trial ? `Your Premium trial ends ${when}.` : 'You’re on the Free plan.';
    const value = 'Symptom logging stays free. Premium includes dated PDF reports and new document uploads.';
    // Display a conservative warning near the boundary in case a tab is left open.
    const timing = !trial || remaining <= 2 * DAY + 60_000
      ? 'If you subscribe, billing starts at checkout.'
      : 'Check your first payment date in Stripe. Billing starts at checkout with 48 hours and 1 minute or less left in your trial.';
    return { title, body: value + ' ' + timing + ' Plans renew until cancelled.' };
  }

  function wireCheckout(el, status) {
    el.querySelectorAll('[data-plan]').forEach((button) => button.addEventListener('click', async () => {
      el.querySelectorAll('[data-plan]').forEach((b) => { b.disabled = true; });
      status.textContent = 'Opening secure checkout…';
      try {
        const res = await call('createCheckout', {
          productKey: button.dataset.plan,
          successUrl: location.origin + '/dashboard?from_checkout=1',
          cancelUrl: location.href,
        });
        if (res.url) { location.assign(res.url); return; }
        if (res.alreadySubscribed) { status.textContent = 'You are already subscribed. Thank you!'; return; }
        throw new Error('no url');
      } catch {
        status.textContent = 'Checkout could not open. Please try again, or choose a plan on the pricing page.';
        el.querySelectorAll('[data-plan]').forEach((b) => { b.disabled = false; });
      }
    }));
  }

  function buildCard(a) {
    const el = document.createElement('section');
    el.className = 'db-bento-card wn-sub-card';
    if (a.__preview) el.dataset.preview = '1';
    el.setAttribute('aria-labelledby', 'wn-sub-title');
    const paid = PAID[a.plan];
    el.innerHTML = `<p class="wn-sub-kicker">Subscription</p>
<h3 id="wn-sub-title" class="wn-sub-title"></h3>
<p class="wn-sub-text"></p>
<div class="wn-sub-actions"></div>
<p class="wn-trial-status wn-sub-status" role="status"></p>`;
    const status = el.querySelector('.wn-sub-status');
    const actions = el.querySelector('.wn-sub-actions');
    if (paid) {
      el.querySelector('.wn-sub-title').textContent = `You're subscribed to WellNest ${paid}.`;
      el.querySelector('.wn-sub-text').textContent = 'Thank you for supporting WellNest. Change your plan, update your card or see invoices in Stripe.';
      const manage = document.createElement('button');
      manage.type = 'button'; manage.className = 'wn-trial-cta'; manage.textContent = 'Manage billing';
      actions.append(manage);
      manage.addEventListener('click', async () => {
        manage.disabled = true; status.textContent = 'Opening billing…';
        try {
          const res = await call('billingPortal', { returnUrl: location.href });
          if (res.url) { location.assign(res.url); return; }
          throw new Error('no url');
        } catch {
          status.textContent = 'Billing could not open. Please try again shortly.';
          manage.disabled = false;
        }
      });
      return el;
    }
    // Trial or ended trial: copy on the left, the two plans as tiles on the right.
    el.classList.add('wn-sub-offer');
    const { title, body } = message(a);
    el.innerHTML = `<div class="wn-sub-copy">
  <p class="wn-sub-badge"></p>
  <h3 id="wn-sub-title" class="wn-sub-title">WellNest Premium</h3>
  <p class="wn-sub-text"></p>
  <a href="/wellnest-website/wellnest-sample-pain-report.pdf" target="_blank" rel="noreferrer" style="color:inherit;text-decoration:underline;text-underline-offset:3px">See a sample report (PDF)</a>
</div>
<div class="wn-sub-plans">
  <button type="button" class="wn-sub-plan" data-plan="fullaccess">
    <span class="wn-sub-plan-name">Monthly</span>
    <span class="wn-sub-plan-price">A$4.99<small>/month</small></span>
    <span class="wn-sub-plan-go">Subscribe monthly</span>
  </button>
  <button type="button" class="wn-sub-plan wn-sub-plan-best" data-plan="yearly">
    <span class="wn-sub-plan-name">Yearly <em>Save 25%</em></span>
    <span class="wn-sub-plan-price">A$44.99<small>/year</small></span>
    <span class="wn-sub-plan-go">Subscribe yearly</span>
  </button>
</div>
<p class="wn-trial-status wn-sub-status" role="status"></p>`;
    el.querySelector('.wn-sub-badge').textContent = title;
    el.querySelector('.wn-sub-text').textContent = body;
    wireCheckout(el, el.querySelector('.wn-sub-status'));
    if (a.__preview) {
      el.querySelectorAll('[data-plan]').forEach((button) => { button.disabled = true; });
    }
    return el;
  }

  function build(a) {
    const { title, body } = message(a);
    const el = document.createElement('div');
    el.className = 'db-container wn-trial-banner';
    el.setAttribute('role', 'region');
    el.setAttribute('aria-label', 'Subscription reminder');
    el.innerHTML = `<div class="wn-trial-copy"><strong></strong> <span></span></div>
<div class="wn-trial-actions">
  <button type="button" class="wn-trial-cta" data-plan="fullaccess">Subscribe for A$4.99/month</button>
  <button type="button" class="wn-trial-alt" data-plan="yearly">Subscribe for A$44.99/year</button>
  <button type="button" class="wn-trial-close" aria-label="Hide this reminder for today">Not now</button>
</div>
<p class="wn-trial-status" role="status"></p>`;
    el.querySelector('strong').textContent = title;
    el.querySelector('span').textContent = body;
    wireCheckout(el, el.querySelector('.wn-trial-status'));
    el.querySelector('.wn-trial-close').addEventListener('click', () => {
      try { localStorage.setItem(HIDE_KEY, String(Date.now() + DAY)); } catch {}
      el.remove(); banner = null;
    });
    return el;
  }

  async function load() {
    if (access || loading) return loading;
    if (!stored()?.token?.access_token) return null;
    loading = call('growthAccess').then((a) => { access = a; return a; }).catch(() => null).finally(() => { loading = null; });
    return loading;
  }

  async function applySettings() {
    // Settings uses the Subscription card instead of the older
    // "Premium trial · N days left" row (hidden by CSS via this flag).
    document.documentElement.toggleAttribute('data-wn-settings', onSettings());
    if (!onSettings()) { card?.remove(); return; }
    const a = access || await load();
    if (!a || !onSettings()) return;
    const adminPreview = a.plan === 'full' && owner;
    // Keep the production dashboard quiet for admin accounts, but let the
    // owner preview the customer-facing settings card without changing the
    // account's real access or billing state.
    const view = adminPreview
      ? { ...a, plan: 'trial', trialEndsAt: new Date(Date.now() + 30 * DAY).toISOString(), __preview: true }
      : a;
    if (!(view.plan === 'trial' || view.plan === 'free' || PAID[view.plan])) return;
    // Settings no longer has the old `.db-customise-panel` wrapper. Mount the
    // subscription card immediately before the membership rail rendered by
    // the dashboard, with a safe section fallback for future layout changes.
    const banner = document.querySelector('#root .db-section-banner');
    const anchor = banner?.nextElementSibling || banner;
    if (!anchor) return;
    if (!card) card = buildCard(view);
    if (anchor.nextElementSibling !== card) anchor.after(card);
  }

  async function apply() {
    await checkOwner();
    applySettings();
    if (!onDashboard() || hidden()) { banner?.remove(); return; }
    const a = access || await load();
    if (!a || !onDashboard() || hidden()) return;
    // Show only during or after the free trial: not for subscribers,
    // complimentary or admin accounts (their plan is a paid tier or "full").
    if (!(a.plan === 'trial' || a.plan === 'free')) return;
    const nav = document.querySelector('#root header.db-nav');
    if (!nav) return;
    if (!banner) banner = build(a);
    if (nav.nextElementSibling !== banner) nav.after(banner);
  }

  let queued = false;
  const schedule = () => { if (!queued) { queued = true; requestAnimationFrame(() => { queued = false; apply(); }); } };
  new MutationObserver(schedule).observe(document.documentElement, { childList: true, subtree: true });
  window.addEventListener('popstate', schedule);
  schedule();
})();
