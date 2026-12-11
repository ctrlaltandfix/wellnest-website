// Landing page pricing section (#wn-pricing): Monthly first, then Yearly.
// The top bar's "Pricing" link scrolls to it on the homepage, and opens
// /#wn-pricing from any other page. Loaded from the app's entry bundle so it
// runs on every page; the section itself is only added on the homepage.
(() => {
  if (window.__wnPricingSection) return;
  window.__wnPricingSection = true;

  const LANDING = ['/', '/index.html', '/wellnest-website/', '/wellnest-website/index.html'];
  const onLanding = () => LANDING.includes(location.pathname) && !!document.getElementById('homebeta');
  const base = location.pathname.startsWith('/wellnest-website/') ? '/wellnest-website' : '';

  const PLANS = {
    monthly: { key: 'fullaccess', amount: '4.99', period: 'month', note: 'Billed monthly after your 30-day free trial.' },
    yearly: { key: 'yearly', amount: '44.99', period: 'year', note: 'That’s about A$3.75 a month, billed yearly after your trial.' },
  };
  const FEATURES = [
    'Symptom, pain and wellbeing tracking',
    'Medications, appointments and health history',
    'Clear, appointment-ready PDF reports',
    'Care-circle sharing and cloud access',
    'On the web and iPhone',
  ];
  const CHECK = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>';
  const ARROW = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 7h10v10"/><path d="M7 17 17 7"/></svg>';
  const SPROUT = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 20h10"/><path d="M10 20c5.5-2.5.8-6.4 3-10"/><path d="M9.5 9.4c1.1.8 1.8 2.2 2.3 3.7-2 .4-3.5.4-4.8-.3-1.2-.6-2.3-1.9-3-4.2 2.8-.5 4.4 0 5.5.8z"/><path d="M14.1 6a7 7 0 0 0-1.1 4c1.9-.1 3.3-.6 4.3-1.4 1-1 1.6-2.3 1.7-4.6-2.7.1-4 1-4.9 2z"/></svg>';

  const CSS = `
#wn-pricing { background: #edf2ea; padding: clamp(40px, 5vw, 64px) 0; scroll-margin-top: 92px; color: #12352b; }
#wn-pricing .wn-price-grid {
  display: grid; grid-template-columns: minmax(0, 1fr) minmax(340px, 500px);
  gap: clamp(28px, 4vw, 56px); align-items: center;
}
#wn-pricing .wn-price-kicker { margin: 0 0 12px; color: #4b675c; font: 600 13px/1.3 Geist, Inter, system-ui, sans-serif; letter-spacing: .06em; text-transform: uppercase; }
#wn-pricing h2 {
  margin: 0 0 16px; color: #12352b; font-family: "Bricolage Grotesque", Geist, sans-serif; font-weight: 800;
  font-size: clamp(34px, 4.2vw, 52px); line-height: 1.04; letter-spacing: -0.035em;
}
#wn-pricing .wn-price-lead { margin: 0 0 20px; max-width: 34em; color: #4b675c; font-size: 17px; line-height: 1.6; }
#wn-pricing .wn-price-checks { display: grid; gap: 10px; margin: 0 0 22px; padding: 0; list-style: none; }
#wn-pricing .wn-price-checks li, #wn-pricing .wn-price-features li { display: flex; align-items: center; gap: 10px; }
#wn-pricing .wn-price-checks li { font-size: 17px; color: #1d3d33; }
#wn-pricing .wn-price-checks svg, #wn-pricing .wn-price-features svg { flex: none; color: #2f7a4e; }
#wn-pricing .wn-price-preview svg { display: inline-block; margin-left: 6px; vertical-align: -2px; }
#wn-pricing .wn-price-preview {
  display: inline; color: #12352b; font-weight: 700; font-size: 15px; line-height: 1.6;
  text-decoration: underline; text-decoration-color: #12352b59; text-underline-offset: 4px;
}
#wn-pricing .wn-price-preview:hover { text-decoration-color: currentColor; }
#wn-pricing .wn-price-card {
  padding: 26px 28px 22px; border-radius: 26px; background: #ffffff; border: 1px solid #12352b12;
  box-shadow: 0 24px 50px -32px #07211959;
}
#wn-pricing .wn-price-head { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px; margin-bottom: 18px; }
#wn-pricing .wn-price-name { display: inline-flex; align-items: center; gap: 8px; margin: 0; font: 700 18px/1.2 Geist, Inter, system-ui, sans-serif; color: #12352b; }
#wn-pricing .wn-price-name svg { color: #2f7a4e; }
#wn-pricing .wn-price-badge { padding: 7px 13px; border-radius: 999px; background: #e0fa9e; color: #12352b; font-size: 13px; font-weight: 600; }
#wn-pricing .wn-price-toggle { display: inline-flex; gap: 4px; padding: 4px; margin-bottom: 18px; border-radius: 999px; background: #eef4ec; }
#wn-pricing .wn-price-toggle button {
  appearance: none; border: 0; margin: 0; cursor: pointer; padding: 9px 18px; border-radius: 999px;
  background: transparent; color: #2b4a40; font: 700 14px/1.2 Geist, Inter, system-ui, sans-serif;
  transition: background-color .15s ease, color .15s ease;
}
#wn-pricing .wn-price-toggle button[aria-pressed="true"] { background: #12352b; color: #ffffff; }
#wn-pricing .wn-price-toggle button:focus-visible, #wn-pricing .wn-price-cta:focus-visible, #wn-pricing .wn-price-preview:focus-visible { outline: 2px solid #4a7a14; outline-offset: 3px; }
#wn-pricing .wn-price-amount { display: flex; align-items: baseline; gap: 8px; margin: 0; }
#wn-pricing .wn-price-amount strong {
  font-family: "Bricolage Grotesque", Geist, sans-serif; font-weight: 800; font-size: clamp(46px, 5vw, 60px);
  line-height: 1; letter-spacing: -0.04em; color: #12352b;
}
#wn-pricing .wn-price-amount span { color: #4b675c; font-size: 16px; }
#wn-pricing .wn-price-note { margin: 8px 0 18px; color: #4b675c; font-size: 14px; }
#wn-pricing .wn-price-features { display: grid; gap: 11px; margin: 0; padding: 18px 0 20px; list-style: none; border-top: 1px solid #12352b14; }
#wn-pricing .wn-price-features li { font-size: 15px; font-weight: 600; color: #12352b; }
#wn-pricing .wn-price-cta {
  display: flex; align-items: center; justify-content: space-between; gap: 12px; width: 100%;
  min-height: 54px; padding: 0 22px; border-radius: 999px; background: #e0fa9e; color: #12352b;
  font: 700 16px/1.2 Geist, Inter, system-ui, sans-serif; text-decoration: none; transition: background-color .15s ease;
}
#wn-pricing .wn-price-cta:hover { background: #d2f27f; }
#wn-pricing .wn-price-fine { margin: 12px 0 0; text-align: center; color: #4b675c; font-size: 13.5px; }
@media (max-width: 900px) {
  #wn-pricing .wn-price-grid { grid-template-columns: 1fr; }
  #wn-pricing .wn-price-card { padding: 22px 20px 18px; }
}
@media (prefers-reduced-motion: reduce) { #wn-pricing * { transition: none !important; } }
`;

  const build = () => {
    const section = document.createElement('section');
    section.id = 'wn-pricing';
    section.setAttribute('aria-labelledby', 'wn-pricing-title');
    section.innerHTML = `<div class="hb-container"><div class="wn-price-grid">
<div class="wn-price-copy">
<p class="wn-price-kicker">A small step towards feeling more in control</p>
<h2 id="wn-pricing-title">A clearer picture.<br>A simple price.</h2>
<p class="wn-price-lead">Start with 30 days of Premium, on us. Take your time, find your rhythm and see if WellNest feels right for you.</p>
<ul class="wn-price-checks">
<li>${CHECK}No card needed to try it</li>
<li>${CHECK}Your records stay yours after the trial</li>
<li>${CHECK}Keep logging free, or choose Premium</li>
</ul>
<a class="wn-price-preview" href="${base}/chronic-pain-diary">Rather explore first? Try the interactive <span style="white-space:nowrap">preview${ARROW}</span></a>
</div>
<div class="wn-price-card">
<div class="wn-price-head"><p class="wn-price-name">${SPROUT}WellNest Premium</p><span class="wn-price-badge">Your first 30 days are free</span></div>
<div class="wn-price-toggle" role="group" aria-label="Billing period">
<button type="button" data-plan="monthly" aria-pressed="true">Monthly</button>
<button type="button" data-plan="yearly" aria-pressed="false">Yearly · save 25%</button>
</div>
<p class="wn-price-amount" aria-live="polite"><strong></strong><span></span></p>
<p class="wn-price-note"></p>
<ul class="wn-price-features">${FEATURES.map((f) => `<li>${CHECK}${f}</li>`).join('')}</ul>
<a class="wn-price-cta" href="${base}/signup?from_url=%2Fpricing"><span>Start my 30-day free trial</span>${ARROW}</a>
<p class="wn-price-fine">Continue to WellNest to create your account.</p>
</div>
</div></div>`;

    let current = 'monthly';
    const show = (name) => {
      const plan = PLANS[name];
      current = name;
      section.querySelectorAll('.wn-price-toggle button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.plan === name)));
      section.querySelector('.wn-price-amount strong').textContent = 'A$' + plan.amount;
      section.querySelector('.wn-price-amount span').textContent = '/ ' + plan.period;
      section.querySelector('.wn-price-amount').setAttribute('aria-label', plan.amount + ' Australian dollars per ' + plan.period);
      section.querySelector('.wn-price-note').textContent = plan.note;
    };
    section.querySelectorAll('.wn-price-toggle button').forEach((b) => b.addEventListener('click', () => show(b.dataset.plan)));
    // Same hand-off as the pricing page: remember the plan, then create the account.
    section.querySelector('.wn-price-cta').addEventListener('click', () => {
      const plan = PLANS[current];
      try { localStorage.setItem('wn_pending_plan', plan.key); } catch {}
      if (typeof window.gtag === 'function') {
        window.gtag('event', 'wellnest_trial_plan_selected', { plan: plan.key, next_step: 'account_setup', source: 'landing_pricing' });
      }
    });
    show('monthly');
    return section;
  };

  // Scroll to the section, re-aiming each frame (content above can still be loading).
  let animation = 0;
  const goToPricing = (smooth) => {
    const target = document.getElementById('wn-pricing');
    if (!target) return false;
    const header = document.querySelector('.hb-header');
    const offset = (header ? header.getBoundingClientRect().height : 80) + 12;
    const y = () => Math.max(0, Math.min(target.getBoundingClientRect().top + window.scrollY - offset, document.documentElement.scrollHeight - window.innerHeight));
    cancelAnimationFrame(animation);
    if (!smooth || matchMedia('(prefers-reduced-motion: reduce)').matches) {
      window.scrollTo({ top: y(), behavior: 'instant' });
      setTimeout(() => window.scrollTo({ top: y(), behavior: 'instant' }), 200);
      return true;
    }
    const start = window.scrollY;
    const startTime = performance.now();
    const duration = Math.min(1000, 350 + Math.abs(y() - start) / 8);
    let cancelled = false;
    const cancel = () => { cancelled = true; cancelAnimationFrame(animation); };
    const stops = ['wheel', 'touchstart', 'keydown'];
    stops.forEach((t) => window.addEventListener(t, cancel, { once: true, passive: true }));
    const step = (now) => {
      if (cancelled) return;
      const p = Math.min(1, (now - startTime) / duration);
      window.scrollTo({ top: start + (y() - start) * (1 - Math.pow(1 - p, 3)), behavior: 'instant' });
      if (p < 1) { animation = requestAnimationFrame(step); return; }
      stops.forEach((t) => window.removeEventListener(t, cancel));
      setTimeout(() => { if (!cancelled && Math.abs(target.getBoundingClientRect().top - offset) > 2) window.scrollTo({ top: y(), behavior: 'instant' }); }, 250);
    };
    animation = requestAnimationFrame(step);
    return true;
  };

  // Top bar "Pricing" -> the landing section.
  const isPricingLink = (a) => {
    try { return /^\/pricing\/?$/i.test(new URL(a.href, location.href).pathname.replace('/wellnest-website/', '/')); } catch { return false; }
  };
  const fixNav = () => {
    document.querySelectorAll('.hb-header .hb-nav-links a').forEach((a) => {
      if (a.dataset.wnPricing === '1' || !isPricingLink(a)) return;
      a.dataset.wnPricing = '1';
      a.href = base + '/#wn-pricing';
      a.addEventListener('click', (event) => {
        if (!onLanding() || !document.getElementById('wn-pricing')) return; // other pages: normal link to /#wn-pricing
        event.preventDefault();
        goToPricing(true);
        history.replaceState(null, '', '#wn-pricing');
      });
    });
  };

  let arrivedForPricing = location.hash === '#wn-pricing';
  const place = () => {
    fixNav();
    if (!onLanding()) return;
    if (!document.getElementById('wn-pricing-style')) {
      const style = document.createElement('style');
      style.id = 'wn-pricing-style';
      style.textContent = CSS;
      document.head.append(style);
    }
    if (!document.getElementById('wn-pricing')) {
      const anchor = document.querySelector('#homebeta #hb-ember') || document.querySelector('#homebeta .hb-final-section') || document.querySelector('#homebeta footer');
      if (!anchor) return;
      anchor.before(build());
    }
    // "A private place for what matters most." sits above the Ember card,
    // and the free kit box stays below Ember.
    const ember = document.querySelector('#homebeta #hb-ember');
    const privacy = document.querySelector('#homebeta #hb-privacy');
    if (ember && privacy && privacy.nextElementSibling !== ember) ember.before(privacy);
    const kit = document.getElementById('wn-kit');
    if (ember && kit && (ember.compareDocumentPosition(kit) & Node.DOCUMENT_POSITION_PRECEDING)) {
      const quest = document.getElementById('hb-colour-quest');
      (quest && quest.previousElementSibling === ember ? quest : ember).after(kit);
    }
    const offers = document.getElementById('wn-visit-offers');
    const after = document.getElementById('wn-kit') || document.getElementById('hb-colour-quest') || ember;
    if (ember && offers && after && after.nextElementSibling !== offers
      && (ember.compareDocumentPosition(offers) & Node.DOCUMENT_POSITION_PRECEDING)) after.after(offers);
    if (arrivedForPricing) {
      arrivedForPricing = false;
      const settle = () => setTimeout(() => goToPricing(false), 60);
      if (document.readyState === 'complete') settle(); else window.addEventListener('load', settle, { once: true });
    }
  };

  let queued = false;
  const schedule = () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => { queued = false; place(); });
  };
  new MutationObserver(schedule).observe(document.documentElement, { childList: true, subtree: true });
  place();
})();
