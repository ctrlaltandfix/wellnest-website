// Magnetic hero buttons (see hb-magnetic-20261201.css). The hero is rendered by
// the app, which can replace these elements at any time, so they are looked up
// on every pointer frame and only CSS variables and a data attribute are set.
(() => {
  const motion = window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
  const TARGETS = [
    // selector, extra reach around the button (px), pull, max x/y shift (px), icon pull
    ['.hb-hero .hb-hero-ctas .hb-button', 36, 0.3, 12, 8, 0.18],
    ['.hb-hero .hb-hero-chip', 16, 0.24, 6, 4, 0],
  ];
  const clamp = (v, max) => Math.max(-max, Math.min(max, v));
  let pointer = null, frame = 0, active = new Set();

  const release = (el) => {
    el.removeAttribute('data-hb-magnet');
    for (const name of ['--hb-mx', '--hb-my', '--hb-ix', '--hb-iy']) el.style.removeProperty(name);
  };

  const update = () => {
    frame = 0;
    const next = new Set();
    if (pointer && motion.matches) {
      for (const [selector, reach, pull, maxX, maxY, iconPull] of TARGETS) {
        // Only the nearest button in each group follows, so neighbours don't both lean in.
        let best = null;
        for (const el of document.querySelectorAll(selector)) {
          const r = el.getBoundingClientRect();
          if (!r.width) continue;
          // Measure from the resting position, not the shifted one.
          const left = r.left - (parseFloat(el.style.getPropertyValue('--hb-mx')) || 0);
          const top = r.top - (parseFloat(el.style.getPropertyValue('--hb-my')) || 0);
          const gapX = Math.max(left - pointer.x, 0, pointer.x - (left + r.width));
          const gapY = Math.max(top - pointer.y, 0, pointer.y - (top + r.height));
          if (gapX > reach || gapY > reach) continue;
          const distance = Math.hypot(gapX, gapY);
          if (!best || distance < best.distance) best = { el, left, top, width: r.width, height: r.height, distance };
        }
        if (!best) continue;
        const { el } = best;
        const dx = pointer.x - (best.left + best.width / 2), dy = pointer.y - (best.top + best.height / 2);
        el.setAttribute('data-hb-magnet', 'on');
        el.style.setProperty('--hb-mx', `${clamp(dx * pull, maxX).toFixed(2)}px`);
        el.style.setProperty('--hb-my', `${clamp(dy * pull, maxY).toFixed(2)}px`);
        if (iconPull) {
          el.style.setProperty('--hb-ix', `${clamp(dx * iconPull, maxX / 2).toFixed(2)}px`);
          el.style.setProperty('--hb-iy', `${clamp(dy * iconPull, maxY / 2).toFixed(2)}px`);
        }
        next.add(el);
      }
    }
    for (const el of active) if (!next.has(el)) release(el);
    active = next;
  };

  const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
  document.addEventListener('pointermove', (event) => {
    if (event.pointerType && event.pointerType !== 'mouse' && event.pointerType !== 'pen') return;
    pointer = { x: event.clientX, y: event.clientY };
    schedule();
  }, { passive: true });
  const leave = () => { pointer = null; schedule(); };
  document.addEventListener('mouseout', (event) => { if (!event.relatedTarget) leave(); });
  window.addEventListener('blur', leave);
  window.addEventListener('scroll', () => { if (active.size) schedule(); }, { passive: true });
  motion.addEventListener?.('change', schedule);
})();
