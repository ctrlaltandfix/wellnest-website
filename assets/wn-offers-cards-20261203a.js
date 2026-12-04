// "For patients" / "For GPs" cards on the landing page. These used to be added
// by the SEO platform's script; they now live here. The cards sit just above
// the features section and are styled by wn-offers-cards and hb-plain CSS.
(() => {
  const CARDS = [
    {
      audience: 'For patients',
      heading: 'Spend less time remembering and more time being understood.',
      text: 'Track what matters, understand your health patterns and share your journey with confidence at your next appointment.',
      links: [['Start a 30-day free trial', '/login?mode=signup'], ['Try the free diary', '/chronic-pain-diary']],
    },
    {
      audience: 'For GPs',
      heading: 'See the whole picture in one report.',
      text: 'Better understand your patient’s health journey with a clear overview of their symptoms, medications and appointments. Bring it all together in one downloadable report to support more productive consultations and informed care decisions.',
      links: [['How it works for clinicians', '/for-clinicians'], ['Contact us', '/contact']],
    },
  ];
  const build = () => {
    const section = document.createElement('section');
    section.id = 'wn-visit-offers';
    section.className = 'wn-visit-offers';
    section.setAttribute('aria-label', 'Who WellNest is for');
    for (const card of CARDS) {
      const article = document.createElement('article');
      const label = document.createElement('span');
      label.className = 'audience';
      label.textContent = card.audience;
      const h2 = document.createElement('h2');
      h2.textContent = card.heading;
      const p = document.createElement('p');
      p.textContent = card.text;
      const actions = document.createElement('div');
      actions.className = 'actions';
      for (const [text, href] of card.links) {
        const a = document.createElement('a');
        a.href = href;
        a.textContent = text;
        actions.append(a);
      }
      article.append(label, h2, p, actions);
      section.append(article);
    }
    return section;
  };
  const place = () => {
    const existing = document.getElementById('wn-visit-offers');
    const ticker = document.querySelector('.hb-ticker');
    const features = document.getElementById('hb-features');
    const anchor = ticker || features;
    if (!anchor) return;
    // The ticker is the end of the hero. Always keep the audience cards after
    // it, even when either script arrives first or an SEO injector inserted
    // the cards before the ticker.
    if (existing) {
      if (existing.previousElementSibling !== anchor) anchor.after(existing);
      return;
    }
    anchor.after(build());
  };
  new MutationObserver(place).observe(document.documentElement, { childList: true, subtree: true });
  place();
})();
