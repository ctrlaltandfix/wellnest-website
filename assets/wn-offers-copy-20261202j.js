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
    'Start my 30-day free trial': 'Start a 30-day free trial',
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
      if (next) a.textContent = next;
    });
  };
  new MutationObserver(apply).observe(document.documentElement, { childList: true, subtree: true });
  apply();
})();

// "How it works" intro paragraph. The SEO script rewrites the first matching
// paragraph whenever the page changes, so the original is hidden and the new
// wording sits in its own paragraph straight after it.
(() => {
  const NEW_INTRO = 'Keep a clear record of your symptoms, medications and daily wellbeing. Build a meaningful health history that helps you better understand your health and feel more prepared for your next appointment.';
  const place = () => {
    const intro = document.querySelector('#hb-features .hb-section-intro');
    if (!intro) return;
    const orig = intro.querySelector('p:not(.wn-intro-copy)');
    if (orig && !orig.hidden) orig.hidden = true;
    if (!intro.querySelector('.wn-intro-copy')) {
      const p = document.createElement('p');
      p.className = orig ? orig.className + ' wn-intro-copy' : 'wn-intro-copy';
      p.textContent = NEW_INTRO;
      if (orig) orig.after(p); else intro.append(p);
    }
  };
  new MutationObserver(place).observe(document.documentElement, { childList: true, subtree: true });
  place();
})();

// "How it works" heading, handled the same way as the intro paragraph above.
(() => {
  const NEW_HEADING = 'Everything that matters to your health, <em>in one place.</em>';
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
    ['#hb-features .hb-card-mint h3', 'How are you feeling today?'],
    ['#hb-how .hb-section-intro h2', 'Track. Understand. Take Control.'],
    ['#hb-how .hb-section-intro p', 'Turn everyday health tracking into meaningful insights. Capture what matters, discover patterns in your health and feel more confident at every appointment.'],
    ['#hb-conditions .hb-section-intro h2', 'Living with Chronic Health Conditions, Made Simpler.'],
    ['#hb-conditions .hb-section-intro p', 'Understand your symptoms, recognise patterns and build a clearer picture of your chronic health conditions, one day at a time.'],
    ['#hb-features .hb-card-mint .hb-card-copy p', 'Track your symptoms, manage your medications, record your daily care and keep upcoming appointments organised - all in one place.'],
  ];
  const place = () => {
    for (const [sel, text] of SWAPS) {
      const orig = [...document.querySelectorAll(sel)].find((el) => !el.classList.contains('wn-swap'));
      if (!orig) continue;
      if (!orig.hidden) orig.hidden = true;
      const next = orig.nextElementSibling;
      if (next && next.classList.contains('wn-swap')) continue;
      const copy = document.createElement(orig.tagName);
      copy.className = (orig.className + ' wn-swap').trim();
      copy.textContent = text;
      orig.after(copy);
    }
  };
  new MutationObserver(place).observe(document.documentElement, { childList: true, subtree: true });
  place();
})();
