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
    'wn-hero-20261212a.css?v=20261218-diary',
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
  let card = false;
  const loadCard = () => {
    if (card) return;
    if (!stylesReady && document.getElementById('homebeta')) {
      homeStyles.forEach(ensureStyle);
      stylesReady = true;
    }
    if (!onLanding() || !document.querySelector('#hb-features .hb-card-mint')) return;
    card = true;
    import('./wn-landing-cards-20261212b.js?v=tour3').catch(() => { card = false; });
  };
  new MutationObserver(loadCard).observe(document.documentElement, { childList: true, subtree: true });
  loadCard();
  // Open the full card from the hero. Keep the diary URL as a fallback.
  document.addEventListener('click', event => {
    const link = event.target.closest?.('#homebeta a.hb-hero-demo-link');
    if (!link || event.defaultPrevented || event.button !== 0 ||
        event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const tour = document.getElementById('wn-tour-card');
    if (!tour?.dataset.tourReady) return;
    event.preventDefault();
    link.focus({ preventScroll: true });
    tour.dispatchEvent(new Event('wn-pain-tour'));
  });
  if (!document.querySelector(`script[src*="${JS}"]`)) {
    const script = document.createElement('script');
    script.src = url(JS);
    document.head.append(script);
  }
})();
