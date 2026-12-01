// Dashboard: trial reminder for signed-in people who have not subscribed.
// Shows under the dashboard's top bar with the days left in the free trial
// (or that it has ended) and buttons that open Stripe Checkout for the
// monthly or yearly plan. Hidden for subscribers, complimentary and admin
// accounts. "Not now" hides it for a day.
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
  const hidden = () => { try { return Number(localStorage.getItem(HIDE_KEY) || 0) > Date.now(); } catch { return false; } };

  function message(a) {
    const ends = Date.parse(a.trialEndsAt || '');
    if (a.plan === 'trial' && Number.isFinite(ends)) {
      const days = Math.max(0, Math.ceil((ends - Date.now()) / DAY));
      const when = days === 0 ? 'today' : days === 1 ? 'in 1 day' : `in ${days} days`;
      return { title: `Your free trial ends ${when}.`, body: 'Subscribe now to keep uninterrupted access to your WellNest account after your trial ends.' };
    }
    return { title: 'Your free trial has ended.', body: 'Subscribe to WellNest to get uninterrupted access to your full account again.' };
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
  <button type="button" class="wn-trial-alt" data-plan="yearly">Or A$44.99/year</button>
  <button type="button" class="wn-trial-close" aria-label="Hide this reminder for today">Not now</button>
</div>
<p class="wn-trial-status" role="status"></p>`;
    el.querySelector('strong').textContent = title;
    el.querySelector('span').textContent = body;
    el.querySelectorAll('[data-plan]').forEach((button) => button.addEventListener('click', async () => {
      const status = el.querySelector('.wn-trial-status');
      el.querySelectorAll('[data-plan]').forEach((b) => { b.disabled = true; });
      status.textContent = 'Opening secure checkout…';
      try {
        const res = await call('createCheckout', {
          productKey: button.dataset.plan,
          successUrl: location.origin + '/dashboard?from_checkout=1',
          cancelUrl: location.href,
        });
        if (res.url) { location.assign(res.url); return; }
        if (res.alreadySubscribed) { status.textContent = 'You are already subscribed. Thank you!'; setTimeout(() => el.remove(), 2500); return; }
        throw new Error('no url');
      } catch {
        status.textContent = 'Checkout could not open. Please try again, or choose a plan on the pricing page.';
        el.querySelectorAll('[data-plan]').forEach((b) => { b.disabled = false; });
      }
    }));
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

  async function apply() {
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
