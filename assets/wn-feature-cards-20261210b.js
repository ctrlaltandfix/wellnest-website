// Landing page feature cards (#hb-features): lighter, sleeker copy.
// The cards are rendered by the app bundle (and their text can be rewritten by
// the SEO platform's script), so the long paragraphs are hidden and three short
// tags are added after each heading. The original "Explore ... details"
// disclosure is hidden and replaced by a small "What's included" pill: hovering
// or focusing the pill (or tapping it) shows a compact floating panel with three
// one-line points. The panel never pushes the page around and closes when the
// pointer leaves, on Escape, or on a tap elsewhere.
// Loaded from the app's entry bundle, so it also runs when the landing page is
// reached from another page without a full reload.
(() => {
  if (window.__wnFeatureCards) return;
  window.__wnFeatureCards = true;

  const CARDS = {
    'hb-card-mint': {
      tags: ['Pain & CRPS', 'Asthma', 'Epilepsy'],
      points: [
        ['Pain & CRPS', 'Severity, location and colour changes'],
        ['Asthma', 'Peak flow, inhaler use and triggers'],
        ['Seizures', 'Type, duration and recovery'],
      ],
    },
    'hb-card-lilac': {
      tags: ['Dated PDFs', 'Print or share', 'Doctor-ready'],
      points: [
        ['Dated PDF', 'Save, print or share it'],
        ['Sample report', 'Made from fictional records'],
        ['Visit-ready', 'What happened between appointments'],
      ],
    },
    'hb-card-peach': {
      tags: ['Daily routines', 'eScripts & refills', 'Exercise log'],
      points: [
        ['Medications', 'Doses, times and side effects'],
        ['Pharmacy', 'Refills and eScript QR codes'],
        ['Everyday care', 'Appointments, exercise and expenses'],
      ],
    },
  };

  const CSS = `
#hb-features .hb-feature-card > p,
#hb-features .hb-card-copy > p,
#hb-features .hb-feature-card .wn-feature-details { display: none !important; }
#hb-features .wn-feature-tags {
  display: flex; flex-wrap: wrap; gap: 8px; margin: 18px 0 20px; padding: 0; list-style: none;
}
#hb-features .wn-feature-tags li {
  padding: 7px 14px; border-radius: 999px; font-size: 14px; font-weight: 600; line-height: 1.2;
  background: #ffffffb8; color: #1b3d2f; border: 1px solid #1b3d2f14;
}
#hb-features .hb-card-mint .wn-feature-tags li { background: #ffffff14; color: #eaf6ee; border-color: #ffffff26; }
#hb-features .hb-card-lilac > .hb-text-link { display: inline-flex; width: fit-content; margin-bottom: 14px; }

#hb-features .wn-peek { position: relative; display: inline-block; margin: 4px 0 18px; z-index: 3; }
#hb-features .wn-peek-btn {
  display: inline-flex; align-items: center; gap: 8px; margin: 0; cursor: pointer; appearance: none;
  padding: 8px 14px 8px 12px; border-radius: 999px; border: 1px solid #1b3d2f2e; background: #ffffffa6;
  color: #1b3d2f; font: 700 14px/1.2 Geist, Inter, system-ui, sans-serif;
  transition: background-color .15s ease, border-color .15s ease, box-shadow .15s ease;
}
#hb-features .hb-card-mint .wn-peek-btn { background: #ffffff12; border-color: #ffffff33; color: #eaf6ee; }
#hb-features .wn-peek-btn:hover, #hb-features .wn-peek.is-open .wn-peek-btn { background: #ffffff; border-color: #1b3d2f40; box-shadow: 0 4px 14px #07211914; }
#hb-features .hb-card-mint .wn-peek-btn:hover, #hb-features .hb-card-mint .wn-peek.is-open .wn-peek-btn { background: #ffffff24; border-color: #ffffff59; box-shadow: none; }
#hb-features .wn-peek-btn:focus-visible { outline: 2px solid #4a7a14; outline-offset: 3px; }
#hb-features .hb-card-mint .wn-peek-btn:focus-visible { outline-color: #d8fa8d; }
#hb-features .wn-peek-btn svg { flex: none; transition: transform .18s ease; }
#hb-features .wn-peek.is-open .wn-peek-btn svg { transform: rotate(45deg); }

#hb-features .wn-peek-pop {
  position: absolute; left: 0; top: calc(100% + 10px);
  width: min(330px, calc(100vw - 72px)); margin: 0; padding: 12px; box-sizing: border-box;
  border-radius: 16px; background: #ffffff; color: #12352b; border: 1px solid #1b3d2f17;
  box-shadow: 0 18px 44px #07211933, 0 2px 6px #0721190f;
  opacity: 0; visibility: hidden; transform: translateY(-4px);
  transition: opacity .16s ease, transform .16s ease, visibility 0s linear .16s;
}
#hb-features .wn-peek.is-up .wn-peek-pop { top: auto; bottom: calc(100% + 10px); transform: translateY(4px); }
#hb-features .wn-peek.is-open .wn-peek-pop { opacity: 1; visibility: visible; transform: none; transition-delay: 0s; }
#hb-features .wn-peek-pop::before {
  content: ""; position: absolute; left: 22px; top: -6px; width: 10px; height: 10px; background: #ffffff;
  border-left: 1px solid #1b3d2f17; border-top: 1px solid #1b3d2f17; transform: rotate(45deg); border-top-left-radius: 2px;
}
#hb-features .wn-peek.is-up .wn-peek-pop::before { top: auto; bottom: -6px; transform: rotate(225deg); }
#hb-features .wn-peek-pop::after { content: ""; position: absolute; left: 0; right: 0; top: -12px; height: 12px; }
#hb-features .wn-peek.is-up .wn-peek-pop::after { top: auto; bottom: -12px; }
#hb-features .wn-peek.is-right .wn-peek-pop { top: var(--wn-pop-top, 0px); bottom: auto; left: calc(100% + 14px); transform: translateX(-4px); }
#hb-features .wn-peek.is-right.is-open .wn-peek-pop { transform: none; }
#hb-features .wn-peek.is-right .wn-peek-pop::before { left: -6px; top: var(--wn-arrow-top, 50%); bottom: auto; transform: translateY(-50%) rotate(-45deg); }
#hb-features .wn-peek.is-right .wn-peek-pop::after { top: 0; bottom: 0; left: -16px; right: auto; width: 16px; height: auto; }
#hb-features .wn-peek-list { display: grid; gap: 2px; margin: 0; padding: 0; list-style: none; }
#hb-features .wn-peek-list li {
  display: grid; grid-template-columns: 22px minmax(0, 1fr); gap: 10px; align-items: start;
  padding: 8px 8px; border-radius: 10px; font-size: 14px; line-height: 1.35;
}
#hb-features .wn-peek-list li:hover { background: #f1f7ee; }
#hb-features .wn-peek-check {
  display: grid; place-items: center; width: 22px; height: 22px; border-radius: 50%;
  background: #defba0; color: #2f5a10;
}
#hb-features .wn-peek-list strong { display: block; color: #12352b; font-weight: 700; }
#hb-features .wn-peek-list span:last-child { display: block; color: #4b675c; }

@media (min-width: 900px) {
  #hb-features .hb-feature-card.hb-card-mint { grid-template-rows: auto auto; align-content: center; row-gap: 0; }
  #hb-features .hb-card-mint .hb-card-copy { grid-column: 1; grid-row: 1; align-self: end; }
  #hb-features .hb-card-mint .hb-chart-art { grid-column: 2; grid-row: 1 / span 2; align-self: center; }
  #hb-features .hb-card-mint .wn-peek { grid-column: 1; grid-row: 2; align-self: start; justify-self: start; margin: 16px 0 0; }
}
@media (prefers-reduced-motion: reduce) {
  #hb-features .wn-peek-pop, #hb-features .wn-peek-btn svg { transition: none; }
}
`;

  const PLUS = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>';
  const CHECK = '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>';
  const canHover = () => matchMedia('(hover: hover) and (pointer: fine)').matches;
  let openPeek = null;

  const setOpen = (peek, open) => {
    const btn = peek.querySelector('.wn-peek-btn');
    const pop = peek.querySelector('.wn-peek-pop');
    if (open) {
      if (openPeek && openPeek !== peek) setOpen(openPeek, false);
      const card = peek.closest('.hb-feature-card');
      peek.classList.remove('is-up', 'is-right');
      pop.style.removeProperty('--wn-pop-top');
      pop.style.removeProperty('--wn-arrow-top');
      let placed = false;
      if (card && peek.dataset.side === 'right') {
        // Beside the pill, vertically centred on it and kept inside the card.
        const c = card.getBoundingClientRect();
        const b = btn.getBoundingClientRect();
        const box = peek.getBoundingClientRect();
        if (c.right - b.right >= pop.offsetWidth + 30) {
          const h = pop.offsetHeight;
          const top = Math.max(c.top + 12 - box.top, Math.min((b.height - h) / 2, c.bottom - 12 - h - box.top));
          pop.style.setProperty('--wn-pop-top', top + 'px');
          pop.style.setProperty('--wn-arrow-top', (b.height / 2 - top) + 'px');
          peek.classList.add('is-right');
          placed = true;
        }
      }
      // Otherwise below the pill, or above it when the card would clip it.
      if (card && !placed) {
        const room = card.getBoundingClientRect().bottom - btn.getBoundingClientRect().bottom;
        if (room < pop.offsetHeight + 18) peek.classList.add('is-up');
      }
      openPeek = peek;
    } else if (openPeek === peek) {
      openPeek = null;
      peek.pinned = false;
    }
    peek.classList.toggle('is-open', open);
    btn.setAttribute('aria-expanded', String(open));
  };

  const buildPeek = (cls, points) => {
    const peek = document.createElement('div');
    peek.className = 'wn-peek';
    if (cls === 'hb-card-mint') peek.dataset.side = 'right';
    const id = 'wn-peek-' + cls.replace('hb-card-', '');
    peek.innerHTML = `<button type="button" class="wn-peek-btn" aria-expanded="false" aria-controls="${id}">${PLUS}<span>What’s included</span></button>`
      + `<div class="wn-peek-pop" id="${id}" role="region" aria-label="What’s included"><ul class="wn-peek-list"></ul></div>`;
    const list = peek.querySelector('ul');
    for (const [lead, text] of points) {
      const li = document.createElement('li');
      li.innerHTML = `<span class="wn-peek-check">${CHECK}</span><span><strong></strong><span></span></span>`;
      li.querySelector('strong').textContent = lead;
      li.querySelector('span > span').textContent = text;
      list.append(li);
    }
    const btn = peek.querySelector('.wn-peek-btn');
    let timer;
    peek.addEventListener('pointerenter', (event) => {
      if (event.pointerType !== 'mouse' || !canHover()) return;
      clearTimeout(timer);
      timer = setTimeout(() => setOpen(peek, true), 60);
    });
    peek.addEventListener('pointerleave', (event) => {
      if (event.pointerType !== 'mouse') return;
      clearTimeout(timer);
      if (!peek.pinned) timer = setTimeout(() => setOpen(peek, false), 160);
    });
    btn.addEventListener('click', () => {
      clearTimeout(timer);
      const isOpen = peek.classList.contains('is-open');
      if (isOpen && peek.pinned) { setOpen(peek, false); return; }
      setOpen(peek, true);
      peek.pinned = true;
    });
    btn.addEventListener('focus', () => { if (btn.matches(':focus-visible')) setOpen(peek, true); });
    peek.addEventListener('focusout', (event) => {
      if (!peek.contains(event.relatedTarget) && !peek.pinned) setOpen(peek, false);
    });
    return peek;
  };

  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape' || !openPeek) return;
    const btn = openPeek.querySelector('.wn-peek-btn');
    setOpen(openPeek, false);
    btn.focus({ preventScroll: true });
  });
  document.addEventListener('pointerdown', (event) => {
    if (openPeek && !openPeek.contains(event.target)) setOpen(openPeek, false);
  });

  const place = () => {
    const section = document.getElementById('hb-features');
    if (!section) return;
    if (!document.getElementById('wn-feature-cards-style')) {
      const style = document.createElement('style');
      style.id = 'wn-feature-cards-style';
      style.textContent = CSS;
      document.head.append(style);
    }
    for (const [cls, copy] of Object.entries(CARDS)) {
      const card = section.querySelector(`.hb-feature-card.${cls}`);
      if (!card) continue;
      const heading = card.querySelector('h3');
      if (heading && !(heading.nextElementSibling?.classList.contains('wn-feature-tags'))) {
        card.querySelector('.wn-feature-tags')?.remove();
        const tags = document.createElement('ul');
        tags.className = 'wn-feature-tags';
        tags.setAttribute('aria-label', 'Highlights');
        for (const tag of copy.tags) {
          const li = document.createElement('li');
          li.textContent = tag;
          tags.append(li);
        }
        heading.after(tags);
      }
      const details = card.querySelector('.wn-feature-details');
      if (details && !(details.nextElementSibling?.classList.contains('wn-peek'))) {
        card.querySelector('.wn-peek')?.remove();
        details.after(buildPeek(cls, copy.points));
      }
    }
  };

  let queued = false;
  const schedule = () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => { queued = false; place(); });
  };
  new MutationObserver(schedule).observe(document.documentElement, { childList: true, subtree: true });
  place();
})();
