// Keep the landing page header at the top while scrolling, with a glass bar
// behind it once the page has scrolled (see hb-header-20261201.css).
//
// The header sits inside containers that clip overflow, so position: sticky
// cannot work there; it is pinned with position: fixed instead, and the same
// height is added to its container's top padding so the page does not jump.
// The app can re-render the header, so it is looked up again when the page
// changes. Only data attributes and inline padding / scroll padding are set.
(() => {
  const GLASS_AFTER = 8;               // px scrolled before the glass appears
  let header = null, holder = null, basePad = 0, sizer = null;

  const measure = () => {
    if (!header || !holder) return;
    const h = header.offsetHeight;
    holder.style.paddingTop = `${basePad + h}px`;
    // Anchor links (#hb-features …) stop below the bar instead of under it.
    document.documentElement.style.scrollPaddingTop = `${h}px`;
  };

  const glass = () => {
    if (header) header.toggleAttribute('data-hb-glass', window.scrollY > GLASS_AFTER);
  };

  const attach = () => {
    const found = document.querySelector('.hb-site .hb-dark-surface > .hb-header');
    if (found === header && header?.isConnected) return;
    if (holder && holder !== found?.parentElement) { holder.style.removeProperty('padding-top'); holder.removeAttribute('data-hb-header-holder'); }
    sizer?.disconnect();
    header = found;
    holder = found ? found.parentElement : null;
    if (!header) { document.documentElement.style.removeProperty('scroll-padding-top'); return; }
    if (!holder.hasAttribute('data-hb-base-pad')) holder.setAttribute('data-hb-base-pad', String(parseFloat(getComputedStyle(holder).paddingTop) || 0));
    basePad = Number(holder.getAttribute('data-hb-base-pad')) || 0;
    holder.setAttribute('data-hb-header-holder', '');
    header.setAttribute('data-hb-fixed', '');
    measure();
    glass();
    sizer = new ResizeObserver(measure);
    sizer.observe(header);
  };

  window.addEventListener('scroll', glass, { passive: true });
  window.addEventListener('resize', measure);
  let queued = false;
  new MutationObserver(() => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => { queued = false; attach(); });
  }).observe(document.documentElement, { subtree: true, childList: true });
  attach();
})();
