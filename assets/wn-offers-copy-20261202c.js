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
