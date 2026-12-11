// Landing footer: "Guides & trackers" as a collapsed list under the Free resources
// column. The original list stays in the page (hidden) for search engines; a copy
// goes into a <details> so it is closed by default. Loaded by
// wn-landing-boost-loader-20261212a.js; styles in wn-footer-20261212a.css.
(() => {
  if (window.__wnFooter) return;
  window.__wnFooter = true;
  const place = () => {
    const footer = document.querySelector('#homebeta .hb-footer');
    if (!footer || footer.querySelector('.wn-guides')) return;
    const more = footer.querySelector('.hb-footer-more');
    const column = [...footer.querySelectorAll('.hb-footer-links > div')]
      .find((d) => /free resources/i.test(d.querySelector('span')?.textContent || ''));
    if (!more || !column) return;
    const box = document.createElement('details');
    box.className = 'wn-guides';
    const summary = document.createElement('summary');
    summary.innerHTML = 'Guides &amp; trackers <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>';
    const list = document.createElement('div');
    list.className = 'wn-guides-list';
    more.querySelectorAll('a').forEach((a) => list.append(a.cloneNode(true)));
    box.append(summary, list);
    column.append(box);
    footer.classList.add('wn-has-guides');
  };
  // Hero: the scrolling banner sits inside the hero card (wn-hero-20261212a.css).
  const ticker = () => {
    const main = document.querySelector('#homebeta #hb-main');
    const bar = document.querySelector('#homebeta > .hb-ticker');
    if (main && bar && main.querySelector('.hb-hero')) main.append(bar);
  };
  const run = () => { ticker(); place(); };
  let queued = false;
  new MutationObserver(() => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => { queued = false; run(); });
  }).observe(document.documentElement, { childList: true, subtree: true });
  run();
})();
