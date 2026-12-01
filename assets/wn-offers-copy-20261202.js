// Wording overrides for the For patients / For GPs cards on the landing page.
// The cards are added by the SEO platform's script (cdn.seoplatform.io), so
// their text lives there; this swaps in the agreed wording whenever the cards
// appear. If the text is later changed in the SEO platform itself, this file
// can be removed.
(() => {
  const HEADINGS = {
    'Show your doctor what hurt and when.': 'Spend less time remembering and more time being understood.',
  };
  const apply = () => {
    document.querySelectorAll('#wn-visit-offers h2').forEach((h) => {
      const next = HEADINGS[h.textContent.trim()];
      if (next) h.textContent = next;
    });
  };
  new MutationObserver(apply).observe(document.documentElement, { childList: true, subtree: true });
  apply();
})();
