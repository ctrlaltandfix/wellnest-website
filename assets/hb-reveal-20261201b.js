// Scroll reveal for the landing page (see hb-reveal-20261201.css).
//
// The page already fades some blocks in as they scroll into view (the app's
// [data-hb-reveal] → .hb-revealed). This script
//   1. staggers those reveals within a row, so cards in a grid arrive one
//      after another instead of all at once, and
//   2. adds the same kind of reveal to blocks that had none: the For patients /
//      For GPs cards, the product tour, the Colour Quest card and the footer.
// The app and other scripts render parts of the page later, so new elements are
// picked up as they appear. Nothing happens with reduced motion.
(() => {
  // Phones show everything straight away: a fast flick outruns a fade-in and
  // leaves blank gaps on screen.
  const motion = window.matchMedia('(prefers-reduced-motion: no-preference) and (min-width: 701px)');
  if (!motion.matches || !('IntersectionObserver' in window) || !Element.prototype.animate) return;

  const STEP = 90, MAX = 360;            // stagger between neighbours (ms)
  const NEW = [
    // The For patients / For GPs cards are added by an outside script and sit
    // just under the hero, so they are never hidden: they always show.
    '.hb-product-tour-card', '#hb-colour-quest .cqx-card',
    '.hb-footer .hb-footer-top', '.hb-footer .hb-footer-more', '.hb-footer .hb-footer-bottom',
  ].join(', ');
  const seen = new WeakSet();

  // 1. Stagger the existing reveals. The delay must be in place before the app
  // marks the element revealed, and is removed afterwards so hover effects on
  // the same element are not delayed.
  const staggerExisting = (el) => {
    if (seen.has(el)) return;
    seen.add(el);
    if (el.classList.contains('hb-revealed') || !el.parentElement) return;
    const row = [...el.parentElement.children].filter((c) => c.hasAttribute('data-hb-reveal'));
    const index = row.indexOf(el);
    if (index > 0) el.style.transitionDelay = `${Math.min(index * STEP, MAX)}ms`;
  };
  new MutationObserver((changes) => {
    for (const change of changes) {
      const el = change.target;
      if (change.type === 'attributes' && el.classList.contains('hb-revealed') && el.style.transitionDelay) {
        setTimeout(() => el.style.removeProperty('transition-delay'), 1400);
      }
    }
  }).observe(document.documentElement, { subtree: true, attributes: true, attributeFilter: ['class'] });

  // 2. Reveal blocks that had no reveal of their own.
  const io = new IntersectionObserver((entries) => {
    const arriving = entries.filter((e) => e.isIntersecting).map((e) => e.target)
      .sort((a, b) => (a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1));
    const perParent = new Map();
    for (const el of arriving) {
      io.unobserve(el);
      const index = perParent.get(el.parentElement) || 0;
      perParent.set(el.parentElement, index + 1);
      el.removeAttribute('data-hb-sr');
      try {
        el.animate([{ opacity: 0, translate: '0 28px' }, { opacity: 1, translate: '0 0' }], {
        duration: 850, delay: Math.min(index * STEP, MAX), easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'backwards',
        });
      } catch { /* no animation support: the block is already visible */ }
    }
  }, { threshold: 0 });  // start as soon as any of it shows, so blocks at the very bottom still arrive

  const prepareNew = (el) => {
    if (seen.has(el)) return;
    seen.add(el);
    if (el.hasAttribute('data-hb-reveal') || el.closest('[data-hb-reveal]')) return;
    // Only blocks that start below the visible screen are hidden and revealed.
    if (el.getBoundingClientRect().top < window.innerHeight * 0.92) return;
    el.setAttribute('data-hb-sr', 'wait');
    io.observe(el);
  };

  const scan = (root) => {
    if (!(root instanceof Element) && root !== document) return;
    const base = root === document ? document.documentElement : root;
    if (base.matches?.('[data-hb-reveal]')) staggerExisting(base);
    if (base.matches?.(NEW)) prepareNew(base);
    base.querySelectorAll('[data-hb-reveal]').forEach(staggerExisting);
    base.querySelectorAll(NEW).forEach(prepareNew);
  };
  let pending = false;
  const added = [];
  new MutationObserver((changes) => {
    for (const change of changes) for (const node of change.addedNodes) if (node.nodeType === 1) added.push(node);
    if (!pending && added.length) {
      pending = true;
      requestAnimationFrame(() => { pending = false; added.splice(0).forEach(scan); });
    }
  }).observe(document.documentElement, { subtree: true, childList: true });
  scan(document);
  // Safety net: never leave a block hidden. Anything still waiting that is on
  // screen or above it after a moment is shown straight away.
  setInterval(() => {
    document.querySelectorAll('[data-hb-sr]').forEach((el) => {
      if (el.getBoundingClientRect().top < window.innerHeight) { io.unobserve(el); el.removeAttribute('data-hb-sr'); }
    });
  }, 1500);
  window.addEventListener('beforeprint', () => document.querySelectorAll('[data-hb-sr]').forEach((el) => el.removeAttribute('data-hb-sr')));
})();
