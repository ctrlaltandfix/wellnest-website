// Landing page header and footer on selected inner pages.
// The page's own header and footer are hidden by CSS
// (wn-site-chrome-20261201.css); copies of the landing page's header and
// footer are placed just outside the app root, so the app never re-renders
// over them. Works on first load and after in-app navigation.
(() => {
  // Path -> how the top of the page looks under the header: "dark" pages have
  // a dark hero (header starts clear like the landing page), "light" pages
  // get the dark bar from the start.
  const PAGES = {
    '/chronic-pain-diary': 'light',
    '/asthma-tracker': 'dark',
    '/seizure-diary': 'dark',
    '/symptom-tracker-app': 'dark',
    '/best-chronic-illness-tracker-apps': 'light',
    '/pricing': 'light',
    // Sign in / sign up page.
    '/login': 'dark',
    // Condition and product pages (.cp-page template).
    '/chronic-illness-tracker': 'dark',
    '/crps-tracker': 'dark',
    '/fibromyalgia-tracker': 'dark',
    '/medication-tracker': 'dark',
    '/emergency-action-plan': 'dark',
    '/medical-expense-tracker': 'dark',
    '/demo': 'dark',
    // Guides, free tools and information pages (.gp-page template).
    '/guides': 'light',
    '/chronic-health-tracker-guide': 'light',
    '/flare-up-diary-guide': 'light',
    '/symptom-diary-guide': 'light',
    '/appointment-prep-checklist': 'light',
    '/asthma-action-plan-guide': 'light',
    '/seizure-first-aid-and-diary': 'light',
    '/crps-symptoms-guide': 'light',
    '/wellnest-vs-bearable': 'light',
    '/wellnest-vs-manage-my-pain': 'light',
    '/wellnest-vs-careclinic': 'light',
    '/how-to-describe-pain-to-your-doctor': 'light',
    '/pain-scale-chart': 'light',
    '/about': 'light',
    '/for-clinicians': 'light',
    '/contact': 'light',
    '/press': 'light',
    '/free-tools': 'light',
    '/free-medication-list': 'light',
    '/free-symptom-summary-maker': 'light',
    '/colour-quest': 'light',
    '/privacypolicy': 'light',
    '/termsofservice': 'light',
  };
  const norm = (p) => p.replace(/^\/wellnest-website(?=\/|$)/, '').replace(/\.html$/, '').replace(/\/index$/, '').replace(/\/+$/, '') || '/';

  const logo = '<span class="hb-brand-icon" aria-hidden="true"><img class="hb-brand-mark" src="/branding/wellnest-logo-transparent-20261113.png" alt="" width="35" height="35" decoding="async"></span><span>well<span class="hb-brand-emphasis">nest</span></span>';
  const menuIcon = '<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="4" x2="20" y1="12" y2="12"></line><line x1="4" x2="20" y1="6" y2="6"></line><line x1="4" x2="20" y1="18" y2="18"></line></svg>';
  const HEADER = `<header class="hb-header"><div class="hb-container hb-nav">
<a href="/" class="hb-brand hb-brand-light" aria-label="WellNest homepage">${logo}</a>
<nav id="wn-chrome-navigation" class="hb-nav-links" aria-label="Main navigation"><a href="/#hb-features">Why WellNest</a><a href="/#hb-how">How it works</a><a href="/#hb-conditions">Made for you</a><a href="/free-tools">Free tools</a><a href="/pricing">Pricing</a><a href="/dashboard" class="hb-mobile-signin">Sign in</a></nav>
<div class="hb-nav-actions"><a class="hb-nav-signin" href="/dashboard">Sign in</a><a class="hb-nav-cta" href="/pricing">Sign up</a><button type="button" class="hb-menu-toggle" aria-label="Open navigation menu" aria-expanded="false" aria-controls="wn-chrome-navigation">${menuIcon}</button></div>
</div></header>`;

  const fb = (href, label, path, color) => `<a href="${href}" target="_blank" rel="noopener noreferrer"><svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="${color}" fill-rule="evenodd" d="${path}"></path></svg>${label}</a>`;
  const SOCIAL = [
    fb('https://www.facebook.com/profile.php?id=61574308757486', 'Facebook', 'M14 22v-9h3l.5-3H14V8.1c0-.9.3-1.6 1.7-1.6h2V3.8c-.4-.1-1.5-.3-2.9-.3-2.7 0-4.6 1.7-4.6 4.8V10h-3v3h3v9z', '#1877f2'),
    fb('https://www.instagram.com/wellnest.services/', 'Instagram', 'M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3zm5 3a5 5 0 1 1 0 10 5 5 0 0 1 0-10m0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6m5.5-3.5a1.2 1.2 0 1 1 0 2.4 1.2 1.2 0 0 1 0-2.4', '#c13584'),
    fb('https://www.youtube.com/@WellNestServices', 'YouTube', 'M23 7a3 3 0 0 0-2.2-2.2C18.8 4.3 12 4.3 12 4.3s-6.8 0-8.8.5A3 3 0 0 0 1 7a30 30 0 0 0 0 10 3 3 0 0 0 2.2 2.2c2 .5 8.8.5 8.8.5s6.8 0 8.8-.5A3 3 0 0 0 23 17a30 30 0 0 0 0-10M10 15.5v-7l6 3.5z', '#c90000'),
  ].join('');
  const links = (items) => items.map(([h, t, ext]) => ext ? `<a href="${h}" target="_blank" rel="noopener noreferrer">${t}</a>` : `<a href="${h}">${t}</a>`).join('');
  const GUIDES = [['/symptom-tracker-app', 'Symptom tracker app'], ['/pain-scale-chart', 'Pain scale chart 1–10'], ['/medication-tracker', 'Medication tracker'], ['/fibromyalgia-tracker', 'Fibromyalgia tracker'], ['/medical-expense-tracker', 'Medical expense tracker'], ['/emergency-action-plan', 'Emergency action plan'], ['/how-to-describe-pain-to-your-doctor', 'Describing pain to your doctor'], ['/flare-up-diary-guide', 'Flare-up diary guide'], ['/symptom-diary-guide', 'Symptom diary guide'], ['/crps-symptoms-guide', 'CRPS symptoms guide'], ['/asthma-action-plan-guide', 'Asthma action plan guide'], ['/seizure-first-aid-and-diary', 'Seizure first aid &amp; diary'], ['/chronic-health-tracker-guide', 'Chronic health tracker guide'], ['/best-chronic-illness-tracker-apps', 'Best chronic illness tracker apps'], ['/wellnest-vs-bearable', 'WellNest vs Bearable'], ['/wellnest-vs-careclinic', 'WellNest vs CareClinic'], ['/wellnest-vs-manage-my-pain', 'WellNest vs Manage My Pain'], ['/press', 'Press']];
  // Footer logo: the landing page footer's mark (light on the dark card).
  const footLogo = '<span class="hb-brand-icon" aria-hidden="true"><img class="hb-brand-mark" src="/landing/homebeta-header-mark.webp" alt="" width="35" height="35" decoding="async"></span><span>well<span class="hb-brand-emphasis">nest</span></span>';
  const FOOTER = `<footer class="hb-footer wn-has-guides"><div class="hb-container">
<div class="hb-footer-top"><div><a href="/" class="hb-brand" aria-label="WellNest homepage">${footLogo}</a><p>A calmer place for the details<br>that matter to you.</p><div class="hb-footer-social" role="group" aria-label="WellNest on social media">${SOCIAL}</div></div>
<div class="hb-footer-links">
<div><span>Explore</span>${links([['/pricing', 'Plans &amp; pricing'], ['/chronic-pain-diary', 'Interactive preview'], ['/dashboard', 'Your dashboard']])}</div>
<div><span>Free resources</span>${links([['/free-tools', 'All free tools'], ['/free-medication-list', 'Printable medication list'], ['/free-symptom-summary-maker', 'Appointment summary maker'], ['/appointment-prep-checklist', 'Appointment checklist'], ['/guides', 'All guides &amp; tools'], ['/for-clinicians', 'For clinicians']])}<details class="wn-guides"><summary>Guides &amp; trackers <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></summary><div class="wn-guides-list">${links(GUIDES)}</div></details></div>
<div><span>Information</span>${links([['/about', 'About WellNest'], ['/contact', 'Contact'], ['/privacypolicy', 'Privacy policy'], ['/termsofservice', 'Terms of service']])}</div>
<div><span>Available on</span>${links([['https://apps.apple.com/au/app/wellnest/id6759418128', 'App Store ↗', true], ['/dashboard', 'Web app ↗']])}</div>
</div></div>
<nav class="hb-footer-more" aria-label="Guides and trackers"><span>Guides &amp; trackers</span>${links(GUIDES)}</nav>
<div class="hb-footer-bottom"><span>© 2026 WellNest. Thoughtfully made for everyday life.</span><span>WellNest does not replace professional medical advice.</span></div>
</div></footer>`;

  const html = document.documentElement;
  let head = null, foot = null;

  const make = (cls, markup) => {
    const el = document.createElement('div');
    el.className = `hb-site ${cls}`;
    el.innerHTML = markup;
    return el;
  };

  const closeMenu = () => {
    if (!head) return;
    head.querySelector('.hb-nav-links')?.classList.remove('hb-nav-open');
    const btn = head.querySelector('.hb-menu-toggle');
    if (btn) { btn.setAttribute('aria-expanded', 'false'); btn.setAttribute('aria-label', 'Open navigation menu'); }
  };

  const onScroll = () => {
    if (head) head.toggleAttribute('data-wn-glass', window.scrollY > 8);
  };

  const apply = () => {
    const root = document.getElementById('root');
    const page = PAGES[norm(location.pathname)];
    const mode = typeof page === 'object' ? page.top : page;
    const withFooter = !(typeof page === 'object' && page.footer === false);
    if (!root || !mode) {
      html.removeAttribute('data-wn-chrome');
      head?.remove(); foot?.remove();
      head = foot = null;
      return;
    }
    html.setAttribute('data-wn-chrome', mode);
    if (!head) {
      head = make('wn-chrome-head', HEADER);
      head.querySelector('.hb-menu-toggle').addEventListener('click', (e) => {
        const nav = head.querySelector('.hb-nav-links');
        const open = !nav.classList.contains('hb-nav-open');
        nav.classList.toggle('hb-nav-open', open);
        e.currentTarget.setAttribute('aria-expanded', String(open));
        e.currentTarget.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
      });
      head.querySelector('.hb-nav-links').addEventListener('click', (e) => { if (e.target.closest('a')) closeMenu(); });
    }
    // Sign up always opens the plans; on the pricing page itself it scrolls down to them.
    const signUp = head.querySelector('.hb-nav-cta');
    signUp.href = '/pricing';
    if (!signUp.dataset.wnPlans) {
      signUp.dataset.wnPlans = '1';
      signUp.addEventListener('click', (event) => {
        if (norm(location.pathname) !== '/pricing') return;
        const plans = document.querySelector('.wn-free-plan, .pricing-grid');
        if (!plans) return;
        event.preventDefault();
        closeMenu();
        const top = plans.getBoundingClientRect().top + window.scrollY - (head.offsetHeight + 20);
        window.scrollTo({ top: Math.max(0, top), behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
      });
    }
    if (head.nextElementSibling !== root) root.before(head);
    if (withFooter) {
      if (!foot) foot = make('wn-chrome-foot', FOOTER);
      if (foot.previousElementSibling !== root) root.after(foot);
    } else { foot?.remove(); foot = null; }
    html.style.setProperty('--wn-chrome-h', `${head.offsetHeight}px`);
    onScroll();
  };

  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeMenu(); });
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', () => { if (head) html.style.setProperty('--wn-chrome-h', `${head.offsetHeight}px`); });
  window.addEventListener('popstate', () => setTimeout(apply));
  for (const m of ['pushState', 'replaceState']) {
    const orig = history[m];
    history[m] = function (...args) { const r = orig.apply(this, args); setTimeout(apply); return r; };
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', apply);
  else apply();
})();
