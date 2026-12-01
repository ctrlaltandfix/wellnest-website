// Cursor spotlight on landing page cards (see hb-spotlight-20261201.css).
// Cards are found under the pointer as it moves, so cards the app or other
// scripts render later are covered too. Only a glow layer, a data attribute
// and two CSS variables are added to each card.
(() => {
  const CARDS = [
    '.hb-hero article.hb-fc', '.hb-product-tour-card', '.hb-feature-card', '#wn-visit-offers article',
    '.hb-condition', '.hb-ember-card', '.cqx-card', '.hb-privacy-card', '.hb-final-card',
  ].join(', ');
  const pointerOk = window.matchMedia('(hover: hover) and (pointer: fine)');
  let current = null, pending = null, frame = 0, last = null;

  // Light text means a dark card: use a lime glow. Otherwise a white one.
  const tone = (card) => {
    const m = getComputedStyle(card).color.match(/[\d.]+/g);
    if (!m) return 'light';
    const [r, g, b] = m.map(Number);
    return 0.2126 * r + 0.7152 * g + 0.0722 * b > 150 ? 'dark' : 'light';
  };

  const glow = (card) => {
    let layer = card.querySelector(':scope > .hb-spot');
    if (!layer) {
      layer = document.createElement('span');
      layer.className = 'hb-spot';
      layer.setAttribute('aria-hidden', 'true');
      card.appendChild(layer);
    }
    if (!card.hasAttribute('data-hb-spot')) card.setAttribute('data-hb-spot', tone(card));
    return layer;
  };

  const off = (card) => card && card.removeAttribute('data-hb-spot-on');

  const update = () => {
    frame = 0;
    const event = pending;
    pending = null;
    const target = event && (event.target instanceof Element ? event.target : document.elementFromPoint(event.clientX, event.clientY));
    const card = target && pointerOk.matches ? target.closest(CARDS) : null;
    if (card !== current) { off(current); current = card; }
    if (!card) return;
    glow(card);
    const r = card.getBoundingClientRect();
    card.style.setProperty('--hb-sx', `${(event.clientX - r.left).toFixed(1)}px`);
    card.style.setProperty('--hb-sy', `${(event.clientY - r.top).toFixed(1)}px`);
    card.setAttribute('data-hb-spot-on', '');
  };

  const schedule = (event) => { pending = event; if (!frame) frame = requestAnimationFrame(update); };
  document.addEventListener('pointermove', (event) => {
    if (event.pointerType && event.pointerType !== 'mouse' && event.pointerType !== 'pen') return;
    last = { clientX: event.clientX, clientY: event.clientY };
    schedule(event);
  }, { passive: true });
  // Scrolling moves cards under a still pointer: look again at the same spot.
  window.addEventListener('scroll', () => { if (last) schedule(last); }, { passive: true });
  document.addEventListener('mouseout', (event) => { if (!event.relatedTarget) { last = null; schedule(null); } });
  window.addEventListener('blur', () => { last = null; schedule(null); });
})();
