// "For patients" / "For GPs" cards on the landing page. These used to be added
// by the SEO platform's script; they now live here. The cards sit directly before
// the privacy section and are styled by wn-offers-cards and hb-plain CSS.
(() => {
  const CARDS = [
    {
      audience: 'For patients',
      heading: 'Spend less time remembering and',
      emphasis: 'more time being understood.',
      text: 'Track what matters, understand your health patterns and share your journey with confidence at your next appointment.',
      links: [['Start free', '/login?mode=signup&from_url=%2Fdashboard&free=1'], ['Try the free diary', '/chronic-pain-diary']],
    },
    {
      audience: 'For GPs',
      heading: 'See the whole picture',
      emphasis: 'in one report.',
      text: 'Better understand your patient’s health journey with a clear overview of their symptoms, medications and appointments. Bring it all together in one downloadable report to support more productive consultations and informed care decisions.',
      links: [['How it works for clinicians', '/for-clinicians'], ['Contact us', '/contact']],
    },
  ];
  const build = () => {
    const section = document.createElement('section');
    section.id = 'wn-visit-offers';
    section.className = 'wn-visit-offers';
    section.setAttribute('aria-label', 'Who WellNest is for');
    for (const card of CARDS) {
      const article = document.createElement('article');
      const label = document.createElement('span');
      label.className = 'audience';
      label.textContent = card.audience;
      const h2 = document.createElement('h2');
      const accent = document.createElement('em');
      accent.textContent = card.emphasis;
      h2.append(card.heading, ' ', accent);
      const p = document.createElement('p');
      p.textContent = card.text;
      const actions = document.createElement('div');
      actions.className = 'actions';
      for (const [text, href] of card.links) {
        const a = document.createElement('a');
        a.href = href;
        a.textContent = text;
        actions.append(a);
      }
      article.append(label, h2, p, actions);
      section.append(article);
    }
    return section;
  };
  const place = () => {
    const privacy = document.getElementById('hb-privacy');
    if (!privacy) return;
    const offers = document.getElementById('wn-visit-offers') || build();
    // Sits right after the free kit box when it's there (the privacy section
    // now sits above the Ember card), otherwise just before privacy.
    const kit = document.getElementById('wn-kit');
    if (kit) { if (kit.nextElementSibling !== offers) kit.after(offers); }
    else if (privacy.previousElementSibling !== offers) privacy.before(offers);
  };
  new MutationObserver(place).observe(document.documentElement, { childList: true, subtree: true });
  place();
})();

// "How it works" link and homepage link tracking (moved from the retired
// wellnest-home-offers worker).
(() => {
  // "How it works" in the header scrolls to the "Track. Understand. Take Control."
  // heading (below the iPhone banner in #hb-how), clear of the fixed top bar.
  const howTarget = () => document.querySelector('#hb-how .hb-section-intro') || document.getElementById('hb-how');
  let howAnimation = 0;
  const goToHow = (smooth) => {
    const target = howTarget();
    if (!target) return false;
    const header = document.querySelector('.hb-header');
    const offset = (header ? header.getBoundingClientRect().height : 80) + 28;
    const y = () => Math.max(0, Math.min(target.getBoundingClientRect().top + window.scrollY - offset, document.documentElement.scrollHeight - window.innerHeight));
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    cancelAnimationFrame(howAnimation);
    if (!smooth || reduce) {
      window.scrollTo({ top: y(), behavior: 'instant' });
      setTimeout(() => window.scrollTo({ top: y(), behavior: 'instant' }), 200);
      return true;
    }
    // Our own short animation: re-aims at the heading every frame (content above
    // can still be loading) and stops if the visitor scrolls themselves.
    const start = window.scrollY;
    const startTime = performance.now();
    const duration = Math.min(1000, 350 + Math.abs(y() - start) / 8);
    let cancelled = false;
    const cancel = () => { cancelled = true; cancelAnimationFrame(howAnimation); };
    const stopEvents = ['wheel', 'touchstart', 'keydown'];
    stopEvents.forEach((type) => window.addEventListener(type, cancel, { once: true, passive: true }));
    const step = (now) => {
      if (cancelled) return;
      const progress = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      window.scrollTo({ top: start + (y() - start) * eased, behavior: 'instant' });
      if (progress < 1) { howAnimation = requestAnimationFrame(step); return; }
      stopEvents.forEach((type) => window.removeEventListener(type, cancel));
      setTimeout(() => { if (!cancelled && Math.abs(target.getBoundingClientRect().top - offset) > 2) window.scrollTo({ top: y(), behavior: 'instant' }); }, 250);
    };
    howAnimation = requestAnimationFrame(step);
    return true;
  };
  const fixHowItWorks = () => {
    const link = [...document.querySelectorAll('a')].find((a) => a.textContent.trim().toLowerCase() === 'how it works' && !a.dataset.wnHow);
    if (!link) return;
    link.dataset.wnHow = '1';
    link.href = '#hb-how';
    link.addEventListener('click', (e) => {
      if (!howTarget()) return;
      e.preventDefault();
      goToHow(true);
      history.replaceState(null, '', '#hb-how');
    });
  };
  // Arriving from another page via /#hb-how.
  if (location.hash === '#hb-how') {
    const tryLanding = (n) => { if (!goToHow(false) && n > 0) setTimeout(() => tryLanding(n - 1), 250); };
    window.addEventListener('load', () => setTimeout(() => tryLanding(12), 50), { once: true });
  }

  new MutationObserver(fixHowItWorks).observe(document.documentElement, { childList: true, subtree: true });
  fixHowItWorks();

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
