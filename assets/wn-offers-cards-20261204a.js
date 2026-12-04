// "For patients" / "For GPs" cards on the landing page, plus homepage link
// tracking. These used to come from a separate Cloudflare Worker
// ("wellnest-home-offers") that also rewrote the page with old wording, which
// is why the old landing page sometimes showed. Everything now lives here.
(() => {
  const CARDS = `<section id="wn-visit-offers" aria-label="WellNest for patients and clinicians">
<article><span class="audience">For patients</span><h2>Spend less time remembering and more time being understood.</h2><p>Track what matters, understand your health patterns and share your journey with confidence at your next appointment.</p><details><summary>See a sample pain log</summary><p><b>Monday · 6/10</b><br>My back hurt after the drive home.</p><p><b>Tuesday · 3/10</b><br>A short walk helped.</p></details><small class="wn-hint">Explore with sample data. No sign-up needed.</small><div class="actions"><a href="/demo" data-wn-action="try_demo">Try the sample tracker</a><a href="/signup" data-wn-action="view_trial">Start a 30-day free trial</a></div></article>
<article><span class="audience">For GPs and practice teams</span><h2>See what changed between visits.</h2><p>Better understand your patient’s health journey with a clear overview of their symptoms, medications and appointments. Bring it all together in one downloadable report to support more productive consultations and informed care decisions.</p><div class="actions"><a href="/contact" data-wn-action="clinic_enquiry">Ask about clinic access</a></div></article>
</section>`;

  const place = () => {
    if (document.getElementById('wn-visit-offers')) return;
    const hero = document.querySelector('#hb-main .hb-hero');
    const features = document.getElementById('hb-features');
    if (hero) hero.insertAdjacentHTML('afterend', CARDS);
    else if (features) features.insertAdjacentHTML('beforebegin', CARDS);
  };

  // "How it works" in the header scrolls to the features section.
  const fixHowItWorks = () => {
    const link = [...document.querySelectorAll('a')].find((a) => a.textContent.trim().toLowerCase() === 'how it works' && !a.dataset.wnHow);
    if (!link) return;
    link.dataset.wnHow = '1';
    link.href = '#hb-features';
    link.addEventListener('click', (e) => {
      const target = document.getElementById('hb-features');
      if (!target) return;
      e.preventDefault();
      target.style.scrollMarginTop = '24px';
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      history.replaceState(null, '', '#hb-features');
    });
  };

  const run = () => { place(); fixHowItWorks(); };
  new MutationObserver(run).observe(document.documentElement, { childList: true, subtree: true });
  run();

  // Which homepage links people use (GA4 event homepage_action).
  document.addEventListener('click', (event) => {
    const link = event.target.closest?.('a[href]');
    if (!link || typeof window.gtag !== 'function') return;
    const url = new URL(link.href, location.href);
    if (url.origin !== location.origin || !document.getElementById('hb-main')) return;
    const action = link.dataset.wnAction || ({ '/pricing': 'view_trial', '/demo': 'try_demo', '/contact': 'contact', '/practiceportal/': 'clinician_login' })[url.pathname];
    if (!action) return;
    const placement = link.closest('#wn-visit-offers') ? 'audience_cards' : link.closest('.hb-hero') ? 'hero' : link.closest('.hb-final-section') ? 'closing' : 'navigation';
    window.gtag('event', 'homepage_action', { action_name: action, placement });
  });
})();
