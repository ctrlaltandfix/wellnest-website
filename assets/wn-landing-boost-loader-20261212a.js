// Makes sure the landing page sign-up changes (wn-landing-boost) are on every page
// that runs the site's main script, not only the homepage file. Without this, a
// visitor the app sends to the homepage without a full page load (for example
// /dashboard while signed out) saw the long Ember card, the kids apps banner and
// no free kit email box. Loaded from the end of index-calendar-20261117-wn3.js.
//
// If the wn-landing-boost files are ever renamed, update the two names below.
(() => {
  if (window.__wnBoostLoader) return;
  window.__wnBoostLoader = true;
  const CSS = 'wn-landing-boost-20261211.css';
  const JS = 'wn-landing-boost-20261211.js';
  const url = (name) => new URL('./' + name, import.meta.url).href;
  function ensureStyle(name) {
    const file = name.split('?')[0];
    if (document.querySelector(`link[rel="stylesheet"][href*="/${file}"]`)) return;
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = url(name);
    document.head.append(link);
  }
  ensureStyle(CSS);
  ensureStyle('wn-footer-20261212a.css');

  // Client-side navigation can render the home screen in another page's document.
  // Install the same ordered styles as index.html once the home screen appears.
  const homeStyles = [
    'wn-hero-20261212a.css?v=20261218-features',
    'wn-hero-bold-20261227.css?v=straight-sticker',
    'wn-track-bold-20261228.css?v=story-ribbon',
    'wn-how.css?v=20261216',
    'wn-conditions.css?v=20261216',
    'wn-privacy-ember-kit.css?v=20261216',
    'wn-audience.css?v=20261216',
    'wn-card-spacing.css?v=20261216',
    'wn-home-phone-20261216.css'
  ];
  let stylesReady = false;
  if (!document.querySelector('script[src*="wn-footer-20261212a.js"]')) {
    const footerJs = document.createElement('script');
    footerJs.src = url('wn-footer-20261212a.js');
    document.head.append(footerJs);
  }
  // Landing feature cards (React, in shadow roots), landing page only.
  const onLanding = () => /^\/(index\.html)?$/.test(location.pathname.replace('/wellnest-website/', '/'));
  // Reconnect when React replaces the static card or returns to the homepage.
  let currentExample, stopExample;
  function syncExample() {
    const card = document.querySelector('#hb-how .wn-entry');
    if (card === currentExample) return;
    stopExample?.();
    currentExample = card;
    if (!card) return;
    const choices = [...card.querySelectorAll('input[name="wn-example"]')];
    const button = card.querySelector('.wn-rotation');
    const slides = card.querySelector('.wn-scenes');
    if (!button || !slides || choices.length !== 3) return;

    let paused = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let visible = false, timer;
    function schedule() {
      clearTimeout(timer);
      const label = paused ? 'Play example cards' : 'Pause example cards';
      button.title = label;
      button.setAttribute('aria-label', label);
      button.querySelector('path').setAttribute('d', paused ? 'M5 3L18 10L5 17Z' : 'M4 3h4v14H4zM12 3h4v14h-4z');
      slides.setAttribute('aria-live', paused ? 'polite' : 'off');
      if (paused || !visible || document.hidden) return;
      timer = setTimeout(() => {
        const index = choices.findIndex(choice => choice.checked);
        choices[(index + 1) % choices.length].checked = true;
        schedule();
      }, 10000);
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      schedule();
    });
    observer.observe(card);
    document.addEventListener('visibilitychange', schedule);
    button.hidden = false;
    button.onclick = () => { paused = !paused; schedule(); };
    card.onchange = schedule;
    const focus = event => {
      if (event.target.matches('input:focus-visible')) {
        paused = true;
        schedule();
      }
    };
    schedule();
    card.addEventListener("focusin", focus);
    stopExample = () => {
      clearTimeout(timer);
      observer.disconnect();
      document.removeEventListener('visibilitychange', schedule);
      card.removeEventListener("focusin", focus);
      card.onchange = button.onclick = null;
      stopExample = null;
    };
  }
  let card = false;
  const loadCard = () => {
    syncExample();
    if (card) return;
    if (!stylesReady && document.getElementById('homebeta')) {
      homeStyles.forEach(ensureStyle);
      stylesReady = true;
    }
    if (!onLanding() || !document.querySelector('#homebeta .hb-product-tour .wn-tour')) return;
    card = true;
    import('./wn-landing-cards-20261212b.js?v=feature-dialog').catch(() => { card = false; });
  };
  new MutationObserver(loadCard).observe(document.documentElement, { childList: true, subtree: true });
  loadCard();
  // Open the full card from the hero. Keep the diary URL as a fallback.
  document.addEventListener('click', event => {
    const link = event.target.closest?.('#homebeta a.hb-hero-demo-link, #homebeta .wn-feature-list a[data-screen]');
    if (!link || event.defaultPrevented || event.button !== 0 ||
        event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const tour = document.getElementById('wn-tour-card');
    if (!tour?.dataset.tourReady) return;
    event.preventDefault();
    link.focus({ preventScroll: true });
    tour.dispatchEvent(new CustomEvent('wn-pain-tour', { detail: link.dataset.screen }));
  });
  if (!document.querySelector(`script[src*="${JS}"]`)) {
    const script = document.createElement('script');
    script.src = url(JS) + '?v=resource-icons';
    document.head.append(script);
  }
})();
