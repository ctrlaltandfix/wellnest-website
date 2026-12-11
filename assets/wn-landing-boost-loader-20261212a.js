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
  if (!document.querySelector(`link[href*="${CSS}"]`)) {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = url(CSS);
    document.head.append(link);
  }
  if (!document.querySelector('link[href*="wn-footer-20261212a.css"]')) {
    const footer = document.createElement('link');
    footer.rel = 'stylesheet';
    footer.href = url('wn-footer-20261212a.css');
    document.head.append(footer);
  }
  if (!document.querySelector('link[href*="wn-hero-20261212a.css"]')) {
    const hero = document.createElement('link');
    hero.rel = 'stylesheet';
    hero.href = url('wn-hero-20261212a.css');
    document.head.append(hero);
  }
  if (!document.querySelector('script[src*="wn-footer-20261212a.js"]')) {
    const footerJs = document.createElement('script');
    footerJs.src = url('wn-footer-20261212a.js');
    document.head.append(footerJs);
  }
  // Condition-tracking card (React, in a shadow root), landing page only.
  const onLanding = () => /^\/(index\.html)?$/.test(location.pathname.replace('/wellnest-website/', '/'));
  let card = false;
  const loadCard = () => {
    if (card || !onLanding() || !document.querySelector('#hb-features .hb-card-mint')) return;
    card = true;
    import('./wn-condition-card-20261212a.js').catch(() => { card = false; });
  };
  new MutationObserver(loadCard).observe(document.documentElement, { childList: true, subtree: true });
  loadCard();
  if (!document.querySelector(`script[src*="${JS}"]`)) {
    const script = document.createElement('script');
    script.src = url(JS);
    document.head.append(script);
  }
})();
