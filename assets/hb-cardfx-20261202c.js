// Landing and condition page card effects (see hb-cardfx-20261201.css): a cursor spotlight
// and a subtle tilt toward the pointer. Cards are found under the pointer as it
// moves, so cards the app or other scripts render later are covered too. Each
// card only gets a glow layer, data attributes, CSS variables and `rotate`.
(() => {
  const CARDS = [
    // Keep the rotating hero preview flat so its SVG artwork stays painted on hover.
    '.hb-product-tour-card', '.hb-feature-card', '#wn-visit-offers article',
    '.hb-condition', '.hb-ember-card', '.cqx-card', '#hb-colour-quest .cqx-banner', '.hb-privacy-card', '.hb-final-card',
    // Condition and product pages (.cp-page template).
    '.cp-page .cp-content:not(.cp-kit) > .cp-content-inner', '.cp-page .fk-box', '.cp-page .cp-cta',
  ].join(', ');
  const pointerOk = window.matchMedia('(hover: hover) and (pointer: fine)');
  const motionOk = window.matchMedia('(prefers-reduced-motion: no-preference)');

  // Tilt: each card eases toward its target angles; on leave the target is 0.
  // Bigger cards tilt less, so the movement stays subtle (1 to 2.5 degrees per axis).
  const tilts = new Map();
  let tiltFrame = 0;
  const tiltStep = () => {
    tiltFrame = 0;
    for (const [card, t] of tilts) {
      t.x += (t.tx - t.x) * 0.16;
      t.y += (t.ty - t.y) * 0.16;
      const angle = Math.hypot(t.x, t.y);
      if (!card.isConnected || (t.tx === 0 && t.ty === 0 && angle < 0.02)) {
        card.style.removeProperty('rotate');
        tilts.delete(card);
        continue;
      }
      card.style.setProperty('rotate', `${t.x.toFixed(4)} ${t.y.toFixed(4)} 0 ${angle.toFixed(3)}deg`);
    }
    if (tilts.size) tiltFrame = requestAnimationFrame(tiltStep);
  };
  const tiltTo = (card, x, y) => {
    const t = tilts.get(card) || { x: 0, y: 0, tx: 0, ty: 0 };
    t.tx = x; t.ty = y;
    tilts.set(card, t);
    if (!tiltFrame) tiltFrame = requestAnimationFrame(tiltStep);
  };
  const release = (card) => { if (card && tilts.has(card)) tiltTo(card, 0, 0); };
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

  const off = (card) => { if (card) { card.removeAttribute('data-hb-spot-on'); release(card); } };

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
    if (motionOk.matches) {
      // Pointer position from -1 to 1 across the card's resting box.
      const w = card.offsetWidth || r.width, h = card.offsetHeight || r.height;
      const px = Math.max(-1, Math.min(1, ((event.clientX - r.left) / r.width) * 2 - 1));
      const py = Math.max(-1, Math.min(1, ((event.clientY - r.top) / r.height) * 2 - 1));
      const max = Math.max(1, Math.min(2.5, 900 / Math.max(w, h)));
      // The side under the pointer dips away: rotateX from py, rotateY from px.
      tiltTo(card, -py * max, px * max);
    }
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
