// Pricing page: a calmer layout. Shows the shared feature list once (instead of
// inside both plan cards), links to the sample report and drops the FAQ
// that repeats the plan difference. Styles live in wn-pricing-*.css.
(() => {
  const DUP_FAQ = /difference between Monthly and Yearly/i;
  document.documentElement.setAttribute('data-wn-pricing', '');

  const place = () => {
    const page = document.querySelector('.wp-pricing');
    if (!page) return;

    const intro = page.querySelector('.pricing-intro');
    if (intro) {
      const orig = intro.querySelector('p:not(.wn-pricing-lede)');
      if (orig && !orig.hidden) orig.hidden = true;
      if (orig && !intro.querySelector('.wn-pricing-lede')) {
        const p = document.createElement('p');
        p.className = 'wn-pricing-lede';
        p.textContent = orig.textContent + ' ';
        const example = document.createElement('a');
        example.href = '/wellnest-website/wellnest-sample-pain-report.pdf';
        example.textContent = 'See a sample report (PDF)';
        example.style.cssText = 'display:inline-block;color:inherit;text-decoration:underline;text-underline-offset:3px;font-weight:700';
        p.append(example);
        orig.after(p);
      }
    }

    const grid = page.querySelector('.pricing-grid');
    const list = page.querySelector('.plan-card .plan-features');
    if (grid && list && !page.querySelector('.wn-plan-includes')) {
      const box = document.createElement('section');
      box.className = 'wn-plan-includes';
      box.setAttribute('aria-labelledby', 'wn-plan-includes-title');
      const h = document.createElement('h2');
      h.id = 'wn-plan-includes-title';
      h.textContent = 'Both plans include';
      const ul = list.cloneNode(true);
      ul.className = 'wn-plan-includes-list';
      box.append(h, ul);
      grid.after(box);
    }

    for (const item of page.querySelectorAll('.faq-item')) {
      if (!item.hidden && DUP_FAQ.test(item.textContent)) item.hidden = true;
    }
  };

  new MutationObserver(place).observe(document.documentElement, { childList: true, subtree: true });
  place();
})();
