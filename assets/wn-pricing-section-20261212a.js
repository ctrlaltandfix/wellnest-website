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
    monthly: { key: 'fullaccess', amount: '4.99', period: 'month', note: 'If you subscribe, billing starts after your trial.' },
    yearly: { key: 'yearly', amount: '44.99', period: 'year', note: 'Save A$14.89 over 12 monthly payments. Billed yearly.' },
  };
  const FEATURES = [
    'Bring dated PDF reports to appointments',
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
#homebeta #wn-pricing > .hb-container {
  width: min(100% - clamp(3rem, 9vw, 12rem), 120rem) !important;
  max-width: none;
  padding: 0;
  margin-inline: auto;
}
#wn-pricing .wn-price-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: clamp(16px, 1.2vw, 22px);
}
#wn-pricing :is(.wn-price-copy, .wn-price-card) {
  container-type: inline-size;
  display: flex;
  flex-direction: column;
  padding: clamp(24px, 2.25vw, 42px);
  border-radius: clamp(20px, 2vw, 30px);
  box-shadow: 0 12px 32px -28px #0a442750;
}
#wn-pricing .wn-price-copy {
  background: radial-gradient(ellipse at 92% 0, #dcfa97ab, transparent 58%),
    linear-gradient(130deg, #ecfae5, #f9fff4 60%, #daf2df);
  border: 1px solid #18573830;
}
#wn-pricing .wn-price-card {
  color: #fff;
  background: radial-gradient(ellipse at 17% 0, #287859, transparent 68%),
    linear-gradient(125deg, #134738, #092b25);
}
#wn-pricing :is(h2, h3, p, ul) { margin: 0; }
#wn-pricing .wn-price-welcome {
  position: relative;
  padding-right: 33%;
  margin-bottom: clamp(14px, 3cqw, 24px);
}
#wn-pricing .wn-price-welcome::after, #wn-pricing .wn-price-amount::after {
  content: "";
  position: absolute;
  right: -2%;
  top: 50%;
  transform: translateY(-50%);
  width: 38%;
  aspect-ratio: 220/164;
  background: url("${base}/assets/wn-plan-art.svg") center top / 100% 200% no-repeat;
  pointer-events: none;
}
#wn-pricing .wn-price-kicker {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 16px;
  color: #155c43;
  font-size: clamp(16px, 3cqw, 22px);
  font-weight: 750;
}
#wn-pricing .wn-price-kicker svg { color: #24764e; }
#wn-pricing h2 {
  color: #103b30;
  font-size: clamp(30px, 7.8cqw, 60px);
  line-height: 1.02;
  text-wrap: balance;
}
#homebeta #wn-pricing h2 em { color: #18704e !important; display: block; }
#wn-pricing .wn-price-lead {
  color: #34584a;
  line-height: 1.5;
  font-size: clamp(16px, 3.1cqw, 21px);
  text-wrap: pretty;
  margin-bottom: clamp(18px, 4cqw, 28px);
}
#wn-pricing :is(.wn-price-checks,.wn-price-features) {
  display: grid;
  gap: clamp(10px, 2cqw, 15px);
  padding: clamp(18px, 3.4cqw, 26px) 0;
  border-top: 1px solid #235f4533;
  list-style: none;
}
#wn-pricing .wn-price-checks { margin-block: auto; }
#wn-pricing .wn-price-features { border-color: #d2f1e139; }
#wn-pricing li {
  display: flex;
  align-items: center;
  gap: 11px;
  font-size: clamp(16px, 2.9cqw, 20px);
  font-weight: 600;
  line-height: 1.35;
}
#wn-pricing li svg {
  box-sizing: border-box;
  flex: none;
  width: 1.45em;
  height: 1.45em;
  padding: .26em;
  border-radius: 50%;
  color: #185c41;
  background: #d4efd4;
}
#wn-pricing .wn-price-features li svg { color: #dcfa97; background: #dcfa9726; }
#wn-pricing .wn-price-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: clamp(18px, 3.2cqw, 24px);
}
#wn-pricing .wn-price-name {
  display: inline-flex;
  align-items: center;
  gap: 9px;
  color: white;
  font-size: clamp(21px, 4.5cqw, 32px);
  font-weight: 800;
  letter-spacing: -.035em;
  line-height: 1.12;
}
#wn-pricing .wn-price-name svg { color: #dcfa97; width: 1em; height: 1em; }
#wn-pricing .wn-price-badge {
  border-radius: 999px;
  background: #dcfa971a;
  border: 1px solid #dcfa9755;
  color: #e3ffa5;
  padding: 7px 13px;
  font-size: clamp(13px, 2.55cqw, 16px);
  font-weight: 700;
}
#wn-pricing .wn-price-toggle {
  display: grid;
  grid-template-columns: 2fr 3fr;
  gap: 4px;
  padding: 5px;
  background: #092c26cf;
  border: 1px solid #c4f5ca35;
  border-radius: 999px;
}
#wn-pricing .wn-price-toggle button {
  appearance: none;
  border: 0;
  border-radius: 999px;
  background: transparent;
  color: #e2f3ea;
  min-height: 44px;
  cursor: pointer;
  font-size: clamp(14px, 2.8cqw, 18px);
  font-weight: 700;
  line-height: 1.2;
  padding: 8px;
  transition: background-color .18s ease;
}
#wn-pricing .wn-price-toggle button:hover { background: #ffffff14; }
#wn-pricing .wn-price-toggle button[aria-pressed=true] { color: #103b30; background: #dcfa97; }
#wn-pricing .wn-price-amount {
  position: relative;
  display: flex;
  align-items: baseline;
  flex-wrap: wrap;
  gap: 6px 10px;
  margin: clamp(20px, 4cqw, 30px) 0 8px;
}
#wn-pricing .wn-price-amount::after {
  width: min(26%, 162px);
  right: 0;
  top: 65%;
  background-position: center bottom;
}
#wn-pricing .wn-price-amount strong {
  color: #fff;
  font-size: clamp(42px, 12cqw, 84px);
  font-weight: 800;
  letter-spacing: -.045em;
  line-height: 1;
}
#wn-pricing .wn-price-amount span {
  color: #d4eee1;
  font-size: clamp(16px, 3.1cqw, 21px);
}
#wn-pricing .wn-price-note {
  color: #d4eee1;
  font-size: clamp(14px, 2.65cqw, 17px);
  line-height: 1.4;
  max-width: 74%;
  text-wrap: pretty;
  margin-bottom: 20px;
}
#wn-pricing :is(.wn-price-preview,.wn-price-cta) {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 12px clamp(18px, 4cqw, 28px);
  min-height: 54px;
  border-radius: 999px;
  font-size: clamp(16px, 3cqw, 20px);
  font-weight: 750;
  line-height: 1.25;
  text-decoration: none;
  transition: background-color .18s ease;
}
#wn-pricing :is(.wn-price-preview,.wn-price-cta) svg { flex: none; width: 1.25em; height: 1.25em; }
#wn-pricing .wn-price-preview {
  align-self: flex-start;
  gap: 20px;
  background: #fff9;
  color: #104936;
  border: 1px solid #1a704875;
}
#wn-pricing .wn-price-preview:hover { background: #def5d9; }
#wn-pricing .wn-price-cta { margin-top: auto; background: #dcfa97; color: #103b30; }
#wn-pricing .wn-price-cta:hover { background: #efffc6; }
#wn-pricing .wn-price-fine {
  margin-top: 14px;
  text-align: center;
  font-size: clamp(14px, 2.6cqw, 16px);
  line-height: 1.5;
  color: #d4eee1;
}
#wn-pricing .wn-price-fine a {
  color: white;
  font-weight: 700;
  text-decoration: underline;
  text-underline-offset: 3px;
}
#wn-pricing .wn-price-fine a:hover { color: #dcfa97; }
#wn-pricing :is(button,a):focus-visible { outline: 3px solid white; outline-offset: 3px; }
#wn-pricing .wn-price-preview:focus-visible { outline-color: #186846; }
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
@media (max-width: 1024px) {
  #homebeta #wn-pricing > .hb-container { width: calc(100% - 24px) !important; }
}
@media (max-width: 920px) {
  #wn-pricing .wn-price-grid { grid-template-columns: minmax(0, 1fr); }
  #wn-pricing :is(.wn-price-copy,.wn-price-card) { padding: clamp(18px, 4.5vw, 32px); }
}
@container (max-width: 380px) {
  #wn-pricing .wn-price-welcome { padding-right: 29%; }
  #wn-pricing .wn-price-welcome::after { width: 31%; }
  #wn-pricing h2 { font-size: clamp(24px, 8cqw, 30px); }
  #wn-pricing .wn-price-toggle { grid-template-columns: 1fr 1.85fr; }
  #wn-pricing .wn-price-toggle button { padding-inline: 4px; }
  #wn-pricing .wn-price-preview { align-self: stretch; gap: 6px; padding-inline: 14px; font-size: 15px; }
  #wn-pricing .wn-price-amount strong { font-size: 11.8cqw; }
  #wn-pricing .wn-price-amount span { font-size: 14px; }
  #wn-pricing .wn-price-note { max-width: 100%; }
  #wn-pricing .wn-price-amount::after { width: 22%; top: 50%; }
}
@media (prefers-reduced-motion: reduce) { #wn-pricing * { transition: none !important; } }
`;

  const build = () => {
    const section = document.createElement('section');
    section.id = 'wn-pricing';
    section.setAttribute('aria-labelledby', 'wn-pricing-title');
    section.innerHTML = `<div class="hb-container"><div class="wn-price-grid">
<div class="wn-price-copy">
<div class="wn-price-welcome">
<p class="wn-price-kicker">${SPROUT}Free plan · A$0</p>
<h2 id="wn-pricing-title">Free after your trial. <em>Upgrade when you’re ready.</em></h2>
</div>
<p class="wn-price-lead">Every new account starts with 30 days of Premium. No card is needed to create an account. After day 30, your account stays on Free unless you subscribe.</p>
<ul class="wn-price-checks">
<li>${CHECK}Keep logging symptoms for free</li>
<li>${CHECK}Use the Free plan after your first 30 days</li>
<li>${CHECK}Pay only if you choose to subscribe</li>
</ul>
<a class="wn-price-preview" href="${base}/wellnest-sample-pain-report.pdf" target="_blank" rel="noopener"><span>See a sample pain report (PDF)</span>${ARROW}</a>
<p class="wn-sample-explainer">Fictional example: a dated pain entry records intensity, location and its effect on a daily activity.</p>
</div>
<div class="wn-price-card">
<div class="wn-price-head"><h3 class="wn-price-name">${SPROUT}WellNest Premium</h3><span class="wn-price-badge">Your first 30 days are free</span></div>
<div class="wn-price-toggle" role="group" aria-label="Billing period">
<button type="button" data-plan="monthly" aria-pressed="true">Monthly</button>
<button type="button" data-plan="yearly" aria-pressed="false">Yearly · save A$14.89</button>
</div>
<p class="wn-price-amount" aria-live="polite"><strong></strong><span></span></p>
<p class="wn-price-note"></p>
<ul class="wn-price-features">${FEATURES.map((f) => `<li>${CHECK}${f}</li>`).join('')}</ul>
<a class="wn-price-cta" href="${base}/pricing"><span>Start free</span>${ARROW}</a>
<p class="wn-price-fine">No card needed. <a href="${base}/pricing">View subscription options</a></p>
</div>
</div>
<section class="wn-plan-comparison" aria-labelledby="wn-plan-comparison-title">
<h3 id="wn-plan-comparison-title">Free vs Premium after your first 30 days</h3>
<div class="wn-plan-comparison-scroll" role="region" aria-label="Free and Premium plan comparison" tabindex="0">
<table><thead><tr><th scope="col">Plan detail</th><th scope="col">Free</th><th scope="col">Premium</th></tr></thead>
<tbody>
<tr><th scope="row">After day 30</th><td>Your account stays Free unless you subscribe.</td><td>Keep Premium with an active subscription.</td></tr>
<tr><th scope="row">Records and logging</th><td>Keep logging symptoms with the Free plan.</td><td>Access the Premium features shown in the plan details.</td></tr>
<tr><th scope="row">Payment</th><td>No card is needed to create an account.</td><td>Card details are requested at checkout; billing terms are shown with each paid plan.</td></tr>
</tbody></table></div></section>
</div></div>`;

    const show = (name) => {
      const plan = PLANS[name];
      section.querySelectorAll('.wn-price-toggle button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.plan === name)));
      section.querySelector('.wn-price-amount strong').textContent = 'A$' + plan.amount;
      section.querySelector('.wn-price-amount span').textContent = '/ ' + plan.period;
      section.querySelector('.wn-price-amount').setAttribute('aria-label', plan.amount + ' Australian dollars per ' + plan.period);
      section.querySelector('.wn-price-note').textContent = plan.note;
    };
    section.querySelectorAll('.wn-price-toggle button').forEach((b) => b.addEventListener('click', () => show(b.dataset.plan)));
    // The toggle compares prices only. Visitors choose a plan on the pricing page.
    section.querySelector('.wn-price-cta').href = `${base}/pricing`;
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
    const heroActions = document.querySelector('#homebeta .hb-hero-ctas');
    if (heroActions && !document.getElementById('wn-start-clarity')) {
      const notice = document.createElement('details');
      notice.id = 'wn-start-clarity';
      notice.className = 'wn-start-clarity';
      notice.innerHTML = `<summary>Free trial, privacy &amp; examples</summary>
        <div class="wn-start-body"><p><strong>30 days of Premium are included. No card at sign-up.</strong> After day 30, your account stays Free unless you subscribe.</p><p>Optional cloud backup in Settings can sync supported records to your WellNest account when enabled. Read the <a href="${base}/privacypolicy">Privacy Policy</a> for more about your information and choices.</p><p class="wn-start-clarity-links"><a href="#hb-product-tour">Explore the no-account tour</a><a href="${base}/wellnest-sample-pain-report.pdf">Read a sample report (PDF)</a><a href="${base}/pricing">Compare paid plans</a></p></div>`;
      heroActions.after(notice);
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
