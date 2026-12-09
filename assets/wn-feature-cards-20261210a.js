// Landing page feature cards (#hb-features): lighter, sleeker copy.
// The cards are rendered by the app bundle (and their text can be rewritten by
// the SEO platform's script), so the long paragraphs are hidden and short tags
// are added after each heading. The "Explore ... details" disclosures become a
// small "More details" pill with one-line points. The hover/tap behaviour from
// wn-offers-copy keeps working because the <details> element is unchanged.
(() => {
  const CARDS = {
    'hb-card-mint': {
      tags: ['Pain & CRPS', 'Asthma', 'Epilepsy'],
      details: [
        ['Pain & CRPS', 'location, severity, swelling and colour changes for each flare.'],
        ['Asthma', 'dated peak flow, inhaler use and triggers.'],
        ['Seizures', 'type, duration and recovery notes.'],
      ],
    },
    'hb-card-lilac': {
      tags: ['Dated PDFs', 'Print or share', 'Doctor-ready'],
      details: [
        ['Save, print or share', 'a dated PDF of your entries.'],
        ['See the sample', 'made from fictional records.'],
        ['Plan your visit', 'with what happened between appointments.'],
      ],
    },
    'hb-card-peach': {
      tags: ['Daily routines', 'eScripts & refills', 'Exercise log'],
      details: [
        ['Medications', 'doses, times, prescribers and side effects.'],
        ['Pharmacy visits', 'refills and eScript QR codes in one place.'],
        ['Everything else', 'appointments, exercise and expenses alongside.'],
      ],
    },
  };

  const CSS = `
#hb-features .hb-feature-card > p,
#hb-features .hb-card-copy > p { display: none !important; }
#hb-features .wn-feature-tags {
  display: flex; flex-wrap: wrap; gap: 8px; margin: 18px 0 20px; padding: 0; list-style: none;
}
#hb-features .wn-feature-tags li {
  padding: 7px 14px; border-radius: 999px; font-size: 14px; font-weight: 600; line-height: 1.2;
  background: #ffffffb8; color: #1b3d2f; border: 1px solid #1b3d2f14;
}
#hb-features .hb-card-mint .wn-feature-tags li { background: #ffffff14; color: #eaf6ee; border-color: #ffffff26; }
#hb-features .hb-feature-card .wn-feature-details {
  margin: 4px 0 18px; padding: 0; border: 0; border-radius: 0; background: none; color: inherit;
}
#hb-features .hb-card-mint .wn-feature-details { background: none; border: 0; padding: 0; color: #eaf6ee; }
#hb-features .hb-feature-card .wn-feature-details > summary {
  display: inline-flex; align-items: center; gap: 8px; list-style: none;
  padding: 8px 14px; border-radius: 999px; font-size: 14px; font-weight: 700; line-height: 1.2;
  background: transparent; border: 1px solid currentColor; color: inherit; opacity: .82;
  transition: opacity .15s ease, background .15s ease;
}
#hb-features .hb-feature-card .wn-feature-details > summary::-webkit-details-marker { display: none; }
#hb-features .hb-feature-card .wn-feature-details > summary::after {
  content: ""; width: 7px; height: 7px; border-right: 2px solid currentColor; border-bottom: 2px solid currentColor;
  transform: translateY(-2px) rotate(45deg); transition: transform .18s ease;
}
#hb-features .hb-feature-card .wn-feature-details[open] > summary::after { transform: translateY(1px) rotate(-135deg); }
#hb-features .hb-feature-card .wn-feature-details > summary:hover { opacity: 1; }
#hb-features .hb-feature-card .wn-feature-details > ul:not(.wn-feature-points) { display: none !important; }
#hb-features .wn-feature-points {
  display: grid; gap: 8px; margin: 14px 0 0 !important; padding: 0 !important; list-style: none;
  font-size: 15px !important; line-height: 1.5 !important; max-width: 60ch;
}
#hb-features .wn-feature-points li { position: relative; padding-left: 18px; margin: 0 !important; opacity: .9; }
#hb-features .wn-feature-points li::before {
  content: ""; position: absolute; left: 2px; top: .62em; width: 6px; height: 6px; border-radius: 50%; background: currentColor; opacity: .55;
}
#hb-features .hb-card-mint .hb-card-copy .hb-text-link { margin-top: 2px; }
#hb-features .hb-card-lilac > .hb-text-link { display: inline-flex; width: fit-content; margin-bottom: 14px; }
@media (min-width: 900px) {
  #hb-features .hb-feature-card.hb-card-mint { grid-template-rows: auto auto; align-content: center; row-gap: 0; }
  #hb-features .hb-card-mint .hb-card-copy { grid-column: 1; grid-row: 1; align-self: end; }
  #hb-features .hb-card-mint .hb-chart-art { grid-column: 2; grid-row: 1 / span 2; align-self: center; }
  #hb-features .hb-card-mint .wn-feature-details { grid-column: 1; grid-row: 2; align-self: start; margin: 16px 0 0; }
}
`;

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
        const list = document.createElement('ul');
        list.className = 'wn-feature-tags';
        list.setAttribute('aria-label', 'Highlights');
        for (const tag of copy.tags) {
          const li = document.createElement('li');
          li.textContent = tag;
          list.append(li);
        }
        heading.after(list);
      }
      const details = card.querySelector('.wn-feature-details');
      if (!details) continue;
      const summary = details.querySelector(':scope > summary');
      if (summary && summary.textContent !== 'More details') summary.textContent = 'More details';
      if (!details.querySelector(':scope > .wn-feature-points')) {
        const points = document.createElement('ul');
        points.className = 'wn-feature-points';
        for (const [lead, rest] of copy.details) {
          const li = document.createElement('li');
          const strong = document.createElement('strong');
          strong.textContent = lead;
          li.append(strong, ' ' + (lead.endsWith('.') ? '' : '— ') + rest);
          points.append(li);
        }
        details.append(points);
      }
    }
  };

  let queued = false;
  const schedule = () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => { queued = false; place(); });
  };
  new MutationObserver(schedule).observe(document.documentElement, { childList: true, subtree: true, characterData: true });
  place();
})();
