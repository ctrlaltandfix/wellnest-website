// Free pain diary: a one-sentence intro, like the pricing page. The page's own
// paragraph is hidden (not removed) and the short version shown after it.
(() => {
  const TEXT = 'Create a clear, downloadable chronic pain and health report for your next appointment.';
  const HEADING = 'Free health diary.<br><em>Downloadable PDF reports.</em>';
  const place = () => {
    const copy = document.querySelector('.wd-hero-copy');
    if (!copy) return;
    const h1 = copy.querySelector('h1');
    if (h1 && h1.innerHTML !== HEADING) h1.innerHTML = HEADING;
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
