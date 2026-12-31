// Landing page pricing section (#wn-pricing): Compare both billing periods without choosing a plan.
// The top bar's "Pricing" link scrolls to it on the homepage, and opens
// /#wn-pricing from any other page. Loaded from the app's entry bundle so it
// runs on every page; the section itself is only added on the homepage.
(() => {
  if (window.__wnPricingSection) return;
  window.__wnPricingSection = true;

  const LANDING = ['/', '/index.html', '/wellnest-website/', '/wellnest-website/index.html'];
  const onLanding = () => LANDING.includes(location.pathname) && !!document.getElementById('homebeta');
  const base = location.pathname.startsWith('/wellnest-website/') ? '/wellnest-website' : '';

  const PLANS = [
    { label: 'Monthly', amount: '4.99' },
    { label: 'Yearly', amount: '44.99' },
  ];
  const FEATURES = [
    'Export PDF reports for your doctor',
    'Share updates with your Care Circle',
    'Access backed-up records across devices',
  ];
  const CHECK = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>';
  const ARROW = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 7h10v10"/><path d="M7 17 17 7"/></svg>';
  const SPROUT = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 20h10"/><path d="M10 20c5.5-2.5.8-6.4 3-10"/><path d="M9.5 9.4c1.1.8 1.8 2.2 2.3 3.7-2 .4-3.5.4-4.8-.3-1.2-.6-2.3-1.9-3-4.2 2.8-.5 4.4 0 5.5.8z"/><path d="M14.1 6a7 7 0 0 0-1.1 4c1.9-.1 3.3-.6 4.3-1.4 1-1 1.6-2.3 1.7-4.6-2.7.1-4 1-4.9 2z"/></svg>';

  const CSS = `
#wn-pricing {
  background: linear-gradient(#eaf2ec, #edf2ea);
  padding: 0 0 clamp(20px, 2vw, 36px);
  scroll-margin-top: 92px;
  color: #103b30;
}
/* Match the content edges of the feature list and app tour above. */
#root #homebeta #wn-pricing > .hb-container.wn-price-container {
  width: min(90%, 1200px) !important;
  max-width: none;
  padding: 0;
  margin-inline: auto;
  container-type: inline-size;
}
#wn-pricing :is(h2, h3, p, ul, dl, dd) { margin: 0; }
#wn-pricing #wn-pricing-title {
  margin-bottom: clamp(18px, 2vw, 28px);
  color: #103b30;
  font-size: clamp(32px, 3.65vw, 56px);
  line-height: 1.06;
  letter-spacing: -.04em;
}
#wn-pricing .wn-price-card {
  --inset: clamp(18px, 4cqw, 48px);
  --lime: #dcfa97;
  --line: 1px solid #d2f1e139;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  align-items: center;
  gap: var(--inset);
  padding: var(--inset);
  border-radius: clamp(20px, 2vw, 30px);
  box-shadow: 0 12px 32px -28px #0a442750;
  background: radial-gradient(ellipse at 10% 0, #287859, transparent 65%),
    linear-gradient(125deg, #134738, #092b25);
  color: white;
  font-size: clamp(16px, 1.55cqw, 19px);
  line-height: 1.45;
}
#wn-pricing .wn-price-head {
  position: relative;
  padding-right: 24%;
  margin-bottom: 14px;
}
#wn-pricing .wn-price-head::after {
  content: "";
  position: absolute;
  right: 0;
  top: 50%;
  transform: translateY(-50%);
  width: min(24%, 136px);
  aspect-ratio: 220/164;
  background: url("${base}/assets/wn-plan-art.svg") center bottom / 100% 200% no-repeat;
  pointer-events: none;
}
#wn-pricing .wn-price-name {
  display: flex;
  align-items: center;
  gap: 8px;
  color: var(--lime);
  font-size: clamp(16px, 1.85cqw, 22px);
  font-weight: 700;
  line-height: 1.2;
  letter-spacing: -.02em;
}
#wn-pricing .wn-price-name svg { flex: none; width: 1.1em; height: 1.1em; }
#wn-pricing .wn-price-trial {
  margin-top: 8px;
  font-size: clamp(29px, 4.1cqw, 50px);
  line-height: 1.08;
  letter-spacing: -.045em;
  font-weight: 800;
  text-wrap: balance;
}
#wn-pricing .wn-price-explain { color: #e5f4eb; text-wrap: pretty; }
#wn-pricing .wn-price-features {
  display: grid;
  gap: 10px;
  padding: 0;
  margin-top: 20px;
  list-style: none;
}
#wn-pricing .wn-price-features li {
  display: flex;
  align-items: center;
  gap: 10px;
  font-weight: 600;
  line-height: 1.35;
}
#wn-pricing .wn-price-features svg {
  flex: none;
  box-sizing: border-box;
  width: 1.4em;
  height: 1.4em;
  padding: .24em;
  border-radius: 50%;
  color: var(--lime);
  background: #dcfa9726;
}
#wn-pricing .wn-price-billing {
  border-left: var(--line);
  padding-left: var(--inset);
  display: grid;
  align-content: center;
  align-self: stretch;
  container-type: inline-size;
}
#wn-pricing .wn-rates {
  display: grid;
  grid-template-columns: 46% 54%;
}
#wn-pricing .wn-rates > div + div {
  border-left: var(--line);
  padding-left: 6cqw;
}
#wn-pricing .wn-rates dt {
  color: #d4eee1;
  font-weight: 650;
  line-height: 1.25;
}
#wn-pricing .wn-rates dd {
  margin-top: 6px;
  font-size: clamp(25px, 11.2cqw, 60px);
  font-weight: 800;
  line-height: 1.1;
  letter-spacing: -.05em;
}
#wn-pricing .wn-price-saving {
  margin: 18px 0 24px;
  font-size: clamp(15px, 3.7cqw, 18px);
  color: #e5f4eb;
  text-wrap: pretty;
}
#wn-pricing .wn-price-saving strong { color: var(--lime); }
#wn-pricing .wn-price-cta {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  padding: 12px;
  min-height: 52px;
  border-radius: 999px;
  background: var(--lime);
  color: #103b30;
  font-size: clamp(15px, 4.3cqw, 20px);
  font-weight: 750;
  line-height: 1.25;
  text-decoration: none;
  text-align: center;
  transition: background-color .18s ease;
}
#wn-pricing .wn-price-cta svg { flex: none; width: 1.15em; height: 1.15em; }
#wn-pricing .wn-price-cta:hover { background: #efffc6; }
#wn-pricing .wn-price-fine {
  margin-top: 12px;
  text-align: center;
  font-size: clamp(14px, 3.5cqw, 16px);
  color: #d4eee1;
}
#wn-pricing .wn-price-cta:focus-visible { outline: 3px solid white; outline-offset: 3px; }
@container (max-width: 740px) {
  #wn-pricing .wn-price-card { grid-template-columns: minmax(0, 1fr); gap: 22px; }
  #wn-pricing .wn-price-trial { font-size: clamp(23px, 8cqw, 40px); }
  #wn-pricing .wn-price-head::after { width: min(24%, 102px); }
  #wn-pricing .wn-price-billing { border-left: 0; border-top: var(--line); padding: 20px 0 0; }
  #wn-pricing .wn-price-saving { margin: 14px 0 18px; }
}
#wn-pricing .wn-plan-comparison {
  margin-top: clamp(18px, 3vw, 32px);
  padding: clamp(18px, 3vw, 28px);
  border: 1px solid #18573830;
  border-radius: 20px;
  background: #f9fff4;
  color: #103b30;
}
#wn-pricing .wn-plan-comparison h3 { margin: 0 0 14px; font-size: clamp(20px, 3vw, 28px); line-height: 1.2; }
#wn-pricing .wn-plan-comparison-scroll { overflow-x: auto; }
#wn-pricing .wn-plan-comparison-scroll:focus-visible { outline: 3px solid #186846; outline-offset: 3px; }
#wn-pricing .wn-plan-comparison table { width: 100%; border-collapse: collapse; text-align: left; }
#wn-pricing .wn-plan-comparison :is(th,td) { min-width: 10rem; padding: 12px; border-bottom: 1px solid #235f4533; vertical-align: top; font-size: clamp(14px, 2.4vw, 17px); line-height: 1.5; }
#wn-pricing .wn-plan-comparison thead th { color: #155c43; font-weight: 800; }
#wn-pricing .wn-plan-comparison tbody th { width: 22%; color: #103b30; font-weight: 750; }
#wn-pricing .wn-plan-comparison tbody td { color: #34584a; }
#homebeta #wn-start-clarity {
  max-width: 38rem;
  margin-block-start: .5rem;
  color: #edf8ed;
}
#wn-start-clarity > summary {
  display: list-item;
  width: fit-content;
  cursor: pointer;
  padding-block: .35rem;
  color: #e3ffa5;
  font-size: .9rem;
  font-weight: 600;
  line-height: 1.4;
}
#wn-start-clarity summary:focus-visible,
#wn-start-clarity a:focus-visible { outline: 2px solid currentColor; outline-offset: 3px; }
#wn-start-clarity .wn-start-body {
  position: fixed;
  inset: auto;
  z-index: 9999;
  margin: 0;
  box-sizing: border-box;
  color: #edf8ed;
  width: min(38rem, calc(100vw - 24px));
  overflow: auto;
  overscroll-behavior: contain;
  box-shadow: 0 14px 40px #001b1866;
  padding: .85rem 1rem;
  border: 1px solid #d8fa8d55;
  border-radius: 14px;
  background: #0a2420;
}
#homebeta #wn-start-clarity p { margin: 0; color: inherit; font-size: .95rem; line-height: 1.5; }
#homebeta #wn-start-clarity p + p { margin-block-start: .6rem; }
#wn-start-clarity a { color: #e3ffa5; text-decoration: underline; text-underline-offset: 3px; }
#wn-start-clarity .wn-start-clarity-links { display: flex; flex-wrap: wrap; gap: .5rem 1rem; }
#wn-pricing .wn-sample-explainer { max-width: 42rem; margin-top: 10px !important; color: #34584a; font-size: 14px; line-height: 1.5; }
@media (prefers-reduced-motion: reduce) { #wn-pricing * { transition: none !important; } }
`;

  const build = () => {
    const section = document.createElement('section');
    section.id = 'wn-pricing';
    section.setAttribute('aria-labelledby', 'wn-pricing-title');
    section.innerHTML = `<div class="hb-container wn-price-container wn-plan-panel">
<div class="wn-plan-intro"><h2 id="wn-pricing-title">Plans &amp; pricing</h2>
  <p>Choose monthly or yearly billing. Both options include all Premium features.</p></div>
<div class="wn-price-card">
  <div class="wn-price-benefits">
    <div class="wn-price-head">
      <h3 class="wn-price-name">${SPROUT}WellNest Premium</h3>
      <p class="wn-price-trial">Free for 30 days</p>
    </div>
    <p class="wn-price-explain">No card needed at sign-up. After 30 days, keep logging symptoms for free or subscribe to keep Premium.</p>
    <ul class="wn-price-features">${FEATURES.map(f => `<li>${CHECK}${f}</li>`).join('')}</ul>
  </div>
  <div class="wn-price-billing">
    <dl class="wn-rates" aria-label="Premium subscription prices">
      ${PLANS.map(plan => `<div><dt>${plan.label}</dt><dd>A$${plan.amount}</dd></div>`).join('')}
    </dl>
    <p class="wn-price-saving">Pay yearly and <strong>save A$14.89</strong> over 12 months.</p>
    <a class="wn-price-cta" href="${base}/pricing">View subscription options ${ARROW}</a>
    <p class="wn-price-fine">Subscriptions renew until cancelled.</p>
  </div>
</div>
<section class="wn-plan-comparison" aria-labelledby="wn-plan-comparison-title">
<details><summary id="wn-plan-comparison-title">Compare Free and Premium</summary>
<div class="wn-plan-comparison-scroll" role="region" aria-label="Free and Premium plan comparison" tabindex="0">
<table><thead><tr><th scope="col">Plan detail</th><th scope="col">Free</th><th scope="col">Premium</th></tr></thead>
<tbody>
<tr><th scope="row">After day 30</th><td>Your account stays Free unless you subscribe.</td><td>Keep Premium with an active subscription.</td></tr>
<tr><th scope="row">Symptom diary</th><td>Keep logging symptoms with the Free plan.</td><td>Keep logging symptoms and prepare reports from your diary.</td></tr>
<tr><th scope="row">Appointment reports</th><td>Make a one-entry PDF in the free preview.</td><td>Choose a date range for a PDF of saved pain entries.</td></tr>
<tr><th scope="row">Documents</th><td>Open documents you already saved.</td><td>Open saved documents and upload new ones.</td></tr>
<tr><th scope="row">Payment</th><td>A$0. No card needed.</td><td>A$4.99 a month or A$44.99 a year. Renews until cancelled.</td></tr>
</tbody></table></div></details></section>
</div>`;

    // Match the visible plan, excluding the heading and expandable comparison.
    if (typeof ResizeObserver !== 'undefined') {
      const plan = section.querySelector('.wn-price-card');
      const size = new ResizeObserver(([entry]) => {
        const home = plan.closest('#homebeta');
        if (!home) return size.disconnect();
        home.style.setProperty('--wn-plan-height', (entry.borderBoxSize?.[0]?.blockSize ?? plan.offsetHeight) + 'px');
      });
      size.observe(plan, { box: 'border-box' });
    }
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
    const heroActions = document.querySelector('#homebeta .hb-hero-ctas');
    if (heroActions && !document.getElementById('wn-start-clarity')) {
      const notice = document.createElement('details');
      notice.id = 'wn-start-clarity';
      notice.className = 'wn-start-clarity';
      notice.innerHTML = `<summary>Free trial, privacy &amp; examples</summary>
        <div class="wn-start-body"><p><strong>30 days of Premium are included. No credit card required at sign-up.</strong></p><p>Optional cloud backup in Settings can sync supported records to your WellNest account when enabled. Read the <a href="${base}/privacypolicy">Privacy Policy</a> for more about your information and choices.</p><p class="wn-start-clarity-links"><a href="#hb-product-tour">Explore the no-account tour</a><a href="${base}/wellnest-sample-pain-report.pdf">Read a sample report (PDF)</a><a href="${base}/pricing">Compare paid plans</a></p></div>`;
      const tools = document.querySelector('#homebeta .wn-hero-tools');
      if (tools) tools.insertBefore(notice, tools.querySelector('.wn-sample-tile'));
      else heroActions.after(notice);
      const trigger = notice.querySelector('summary');
      const panel = notice.querySelector('.wn-start-body');
      if (panel.showPopover) panel.setAttribute('popover', 'manual');
      let timer, pinned = false;
      const position = () => {
        const rect = trigger.getBoundingClientRect();
        if (rect.bottom <= 0 || rect.top >= innerHeight) return close();
        const above = rect.top - 12;
        const below = innerHeight - rect.bottom - 12;
        panel.style.maxHeight = Math.max(0, above, below) + 'px';
        panel.style.left = Math.max(12, Math.min(rect.left, innerWidth - panel.offsetWidth - 12)) + 'px';
        panel.style.top = (below >= panel.offsetHeight || below >= above
          ? rect.bottom : rect.top - panel.offsetHeight) + 'px';
      };
      const outside = event => {
        if (!notice.contains(event.target)) close();
      };
      const escape = event => {
        if (event.key !== 'Escape') return;
        if (panel.contains(document.activeElement)) trigger.focus({preventScroll:true});
        close();
      };
      function close() {
        clearTimeout(timer);
        pinned = false;
        if (panel.hidePopover && panel.isConnected) panel.hidePopover();
        notice.open = false;
        document.removeEventListener('pointerdown', outside, true);
        document.removeEventListener('focusin', outside);
        document.removeEventListener('keydown', escape);
        window.removeEventListener('scroll', position);
        window.removeEventListener('resize', position);
      }
      function show() {
        clearTimeout(timer);
        if (notice.open) return;
        notice.open = true;
        if (panel.showPopover) panel.showPopover();
        position();
        document.addEventListener('pointerdown', outside, true);
        document.addEventListener('focusin', outside);
        document.addEventListener('keydown', escape);
        window.addEventListener('scroll', position, {passive:true});
        window.addEventListener('resize', position);
      }
      trigger.addEventListener('click', event => {
        event.preventDefault();
        if (pinned) return close();
        pinned = true;
        show();
      });
      trigger.addEventListener('pointerenter', event => {
        if (event.pointerType === 'mouse') show();
      });
      panel.addEventListener('pointerenter', () => clearTimeout(timer));
      for (const part of [trigger, panel]) {
        part.addEventListener('pointerleave', () => {
          clearTimeout(timer);
          if (!pinned) timer = setTimeout(() => {
            if (!panel.contains(document.activeElement)) close();
          }, 180);
        });
      }
      panel.addEventListener('click', event => {
        if (event.target.closest('a[href="#hb-product-tour"]')) {
          const tour = document.querySelector('#homebeta .wn-tour-fold');
          if (tour) tour.open = true;
        }
        if (event.target.closest('a')) close();
      });
    }
    if (!document.getElementById('wn-pricing-style')) {
      const style = document.createElement('style');
      style.id = 'wn-pricing-style';
      style.textContent = CSS;
      document.head.append(style);
    }
    if (!document.getElementById('wn-pricing')) {
      const anchor = document.querySelector('#homebeta #wn-story') || document.querySelector('#homebeta .hb-questions') || document.querySelector('#homebeta #hb-ember') || document.querySelector('#homebeta .hb-final-section') || document.querySelector('#homebeta footer');
      if (!anchor) return;
      anchor.before(build());
    }
    // "A private place for what matters most." sits above the Ember card,
    // and the free kit box stays below Ember.
    const ember = document.querySelector('#homebeta #hb-ember');
    const privacy = document.querySelector('#homebeta #hb-privacy');
    if (ember && privacy && privacy.nextElementSibling !== ember) ember.before(privacy);
    const kit = document.getElementById('wn-kit');
    if (ember && kit && !kit.closest('.wn-kit-slot') && (ember.compareDocumentPosition(kit) & Node.DOCUMENT_POSITION_PRECEDING)) {
      const quest = document.getElementById('hb-colour-quest');
      (quest && quest.previousElementSibling === ember ? quest : ember).after(kit);
    }    if (arrivedForPricing) {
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
