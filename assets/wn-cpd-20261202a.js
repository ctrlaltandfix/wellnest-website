// Free pain diary: a one-sentence intro, like the pricing page. The page's own
// paragraph is hidden (not removed) and the short version shown after it.
(() => {
  const TEXT = 'Write today’s pain entry and turn it into a PDF summary for your next appointment.';
  const place = () => {
    const copy = document.querySelector('.wd-hero-copy');
    if (!copy) return;
    const orig = copy.querySelector(':scope > p:not(.wn-cpd-lede)');
    if (!orig) return;
    if (!orig.hidden) orig.hidden = true;
    if (!copy.querySelector('.wn-cpd-lede')) {
      const p = document.createElement('p');
      p.className = 'wn-cpd-lede';
      p.textContent = TEXT;
      orig.after(p);
    }
  };
  new MutationObserver(place).observe(document.documentElement, { childList: true, subtree: true });
  place();
})();
