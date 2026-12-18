// Wording overrides for the For patients / For GPs cards on the landing page.
// The cards are added by the SEO platform's script (cdn.seoplatform.io), so
// their text lives there; this swaps in the agreed wording whenever the cards
// appear. If the text is later changed in the SEO platform itself, this file
// can be removed.
(() => {
  const SWAPS = {
    'Show your doctor what hurt and when.': 'Spend less time remembering and more time being understood.',
    'Log where it hurts and what helps. At your next visit, use your notes to show how you felt from day to day.':
      'Track what matters, understand your health patterns and share your journey with confidence at your next appointment.',
    'Review a patient’s shared pain scores and notes alongside their medicines and appointments. Download one report to guide the conversation.':
      'Better understand your patient’s health journey with a clear overview of their symptoms, medications and appointments. Bring it all together in one downloadable report to support more productive consultations and informed care decisions.',
  };
  // Link and button labels in the cards.
  const LABELS = {
    'Start my 30-day free trial': 'Start free',
  };
  const norm = (t) => t.replace(/\s+/g, ' ').replace(/'/g, '’').trim();
  const KEYS = new Map(Object.entries(SWAPS).map(([k, v]) => [norm(k), v]));
  const apply = () => {
    document.querySelectorAll('#wn-visit-offers h2, #wn-visit-offers article > p').forEach((el) => {
      const next = KEYS.get(norm(el.textContent));
      if (next) el.textContent = next;
    });
    document.querySelectorAll('#wn-visit-offers a').forEach((a) => {
      const next = LABELS[a.textContent.trim()];
      if (next) {
        a.textContent = next;
        a.href = '/pricing';
      }
    });
  };
  new MutationObserver(apply).observe(document.documentElement, { childList: true, subtree: true });
  apply();
})();

// "How it works" intro paragraph. The SEO script rewrites the first matching
// paragraph whenever the page changes, so the original is hidden and the new
// wording sits in its own paragraph straight after it.
(() => {
  const NEW_INTRO = 'When did the flare start? Did it happen again?';
  const NEW_INTRO_DETAIL = 'Explore the examples below to see how daily notes about pain, asthma, seizures and medication can help you answer those questions.';
  const place = () => {
    const intro = document.querySelector('#hb-features .hb-section-intro');
    if (!intro) return;
    const orig = intro.querySelector('p:not(.wn-intro-copy)');
    if (orig && !orig.hidden) orig.hidden = true;
    let p = intro.querySelector('.wn-intro-copy');
    if (!p) {
      p = document.createElement('p');
      p.className = orig ? orig.className + ' wn-intro-copy' : 'wn-intro-copy';
      if (orig) orig.after(p); else intro.append(p);
    }
    p.textContent = NEW_INTRO;
    let detail = intro.querySelector('.wn-intro-detail');
    if (!detail) {
      detail = document.createElement('p');
      detail.className = (orig ? orig.className + ' ' : '') + 'wn-intro-detail';
      detail.style.cssText = 'margin-top: 10px;';
      p.after(detail);
    }
    detail.textContent = NEW_INTRO_DETAIL;
  };
  new MutationObserver(place).observe(document.documentElement, { childList: true, subtree: true });
  place();
})();

// "How it works" heading, handled the same way as the intro paragraph above.
(() => {
  const NEW_HEADING = 'What changed <em>between visits?</em>';
  const place = () => {
    const intro = document.querySelector('#hb-features .hb-section-intro');
    if (!intro) return;
    const orig = intro.querySelector('h2:not(.wn-intro-heading)');
    if (!orig) return;
    if (!orig.hidden) orig.hidden = true;
    if (!intro.querySelector('.wn-intro-heading')) {
      const h = document.createElement('h2');
      h.className = (orig.className + ' wn-intro-heading').trim();
      if (orig.id) { h.id = orig.id; orig.removeAttribute('id'); }
      h.innerHTML = NEW_HEADING;
      orig.after(h);
    }
  };
  new MutationObserver(place).observe(document.documentElement, { childList: true, subtree: true });
  place();
})();

// Feature card wording (mint card), handled the same way: hide the SEO
// script's element and show the new wording in a copy placed straight after it.
(() => {
  const SWAPS = [
    ['#hb-how .hb-section-intro h2', 'Track. Understand.', 'Take Control.'],
    ['#hb-how .hb-section-intro p', 'Turn everyday health tracking into meaningful insights. Capture what matters, discover patterns in your health and feel more confident at every appointment.'],
    ['#hb-conditions .hb-section-intro h2', 'Living with Chronic Health Conditions,', 'Made Simpler.'],
    ['#hb-conditions .hb-section-intro p', 'Understand your symptoms, recognise patterns and build a clearer picture of your chronic health conditions, one day at a time.'],
  ];
  const place = () => {
    for (const [sel, text, emphasis] of SWAPS) {
      const orig = [...document.querySelectorAll(sel)].find((el) => !el.classList.contains('wn-swap'));
      if (!orig) continue;
      if (!orig.hidden) orig.hidden = true;
      const next = orig.nextElementSibling;
      if (next && next.classList.contains('wn-swap')) continue;
      const copy = document.createElement(orig.tagName);
      copy.className = (orig.className + ' wn-swap').trim();
      copy.textContent = text;
      if (emphasis) {
        const accent = document.createElement('em');
        accent.textContent = emphasis;
        copy.append(' ', accent);
      }
      orig.after(copy);
    }
  };
  new MutationObserver(place).observe(document.documentElement, { childList: true, subtree: true });
  place();
})();

// Preview on hover; native summaries remain usable by touch and keyboard.
(() => {
  const pinned = new WeakSet();
  const previewed = new WeakSet();
  const dismissed = new WeakSet();
  const cardFor = target => target instanceof Element
    ? target.closest('#hb-features .hb-feature-card') : null;
  document.addEventListener('pointerover', event => {
    if (event.pointerType !== 'mouse' || !matchMedia('(hover: hover)').matches) return;
    const card = cardFor(event.target);
    if (!card || card.contains(event.relatedTarget)) return;
    const details = card.querySelector('.wn-feature-details');
    if (!details || dismissed.has(details) || details.open) return;
    previewed.add(details);
    details.open = true;
  });
  document.addEventListener('pointerout', event => {
    const card = cardFor(event.target);
    if (!card || card.contains(event.relatedTarget)) return;
    const details = card.querySelector('.wn-feature-details');
    if (!details) return;
    dismissed.delete(details);
    if (previewed.has(details) && !pinned.has(details) && !details.contains(document.activeElement)) {
      details.open = false;
      previewed.delete(details);
    }
  });
  document.addEventListener('click', event => {
    const summary = event.target instanceof Element
      ? event.target.closest('.wn-feature-details > summary') : null;
    if (!summary) return;
    event.preventDefault();
    const details = summary.parentElement;
    const keepOpen = !details.open || (previewed.has(details) && !pinned.has(details));
    details.open = keepOpen;
    previewed.delete(details);
    if (keepOpen) pinned.add(details);
    else { pinned.delete(details); dismissed.add(details); }
  });
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    document.querySelectorAll('#hb-features .wn-feature-details[open]').forEach(details => {
      details.open = false;
      pinned.delete(details);
      previewed.delete(details);
      dismissed.add(details);
    });
  });
  document.addEventListener('focusout', event => {
    const card = cardFor(event.target);
    const details = card?.querySelector('.wn-feature-details');
    if (details && previewed.has(details) && !pinned.has(details) &&
        !card.contains(event.relatedTarget) && !card.matches(':hover')) {
      details.open = false;
      previewed.delete(details);
    }
  });
})();
