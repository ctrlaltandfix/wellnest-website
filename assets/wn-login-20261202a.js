// Sign in / sign up page (/login and /signup): a clear Sign up | Sign in switch at the top
// of the card and a short benefits list on the left. The switch drives the
// page's own "Create an account" / "Back to sign in" buttons, which it hides.
(() => {
  if (!/^\/(?:login|signup)\/?$/.test(location.pathname)) return;
  const BENEFITS = [
    'Every Premium feature free for 30 days',
    'No card needed to start',
    'Your health records stay private',
  ];
  // Mirror the pricing return window for display only. The app owns the
  // pending selection and clears it when a visitor chooses the free trial.
  const signupOffer = () => {
    const params = new URLSearchParams(location.search);
    if (params.get('free') === '1' || params.get('from_url') !== '/pricing') {
      return { note: 'Try Premium free for 30 days. No card needed. Keep logging for free after your trial.' };
    }
    try {
      const key = localStorage.getItem('wn_pending_plan');
      const age = Date.now() - Number(localStorage.getItem('wn_pending_plan_at'));
      const rate = key === 'yearly' ? 'A$44.99 a year' : key === 'fullaccess' ? 'A$4.99 a month' : '';
      if (rate && age >= 0 && age < 86400000) {
        return { paid: true, note: `You chose Premium at ${rate}. After sign-up, review your subscription in Stripe Checkout.` };
      }
    } catch { /* Storage may be unavailable. Avoid guessing which plan was chosen. */ }
    return { note: 'New accounts include 30 days of Premium. Review your options on the pricing page after sign-up.' };
  };
  // Optional marketing choice (cloudflare/marketing-choice.js keeps the same wording). Neither
  // answer is picked for anyone, and skipping it means no marketing. Email sign-up carries the
  // answer in the request; Google sign-up is a page visit, so it goes in a one-hour cookie.
  const MARKETING = [
    ['yes', 'Email me tips for getting started and reminders about my free trial and Premium. I can unsubscribe at any time.'],
    ['no', "Don't send me marketing emails."],
  ];
  let marketing = '';
  const marketingCookie = (value) => {
    document.cookie = 'wn_marketing=' + (value ? value + '; Max-Age=3600' : '; Max-Age=0') + '; Path=/api; SameSite=Lax; Secure';
  };
  const pageFetch = window.fetch;
  if (pageFetch) window.fetch = function (input, init) {
    if (marketing && typeof input === 'string' && /\/_identity\/signup$/.test(input) && typeof init?.body === 'string') {
      try { init = { ...init, body: JSON.stringify({ ...JSON.parse(init.body), marketing_emails: marketing }) }; } catch {}
    }
    return pageFetch.call(this, input, init);
  };
  const placeMarketing = (body, signup) => {
    const old = body.querySelector('.wn-login-marketing');
    if (!signup) {
      if (old) { old.remove(); marketing = ''; marketingCookie(''); }
      return;
    }
    const before = body.querySelector('.si-providers') || body.querySelector('.si-form');
    if (old || !before) return;
    // Keep the optional choice available to both Google and email users.
    // A closed, unanswered disclosure never counts as consent.
    const details = document.createElement('details');
    details.className = 'wn-login-marketing';
    const summary = document.createElement('summary');
    const describe = () => {
      summary.textContent = marketing === 'yes' ? 'Marketing emails · Yes'
        : marketing === 'no' ? 'Marketing emails · No' : 'Marketing emails (optional)';
    };
    describe();
    details.open = !!marketing;
    const set = document.createElement('fieldset');
    const legend = document.createElement('legend');
    legend.textContent = 'Would you like emails about WellNest?';
    set.append(legend);
    for (const [value, words] of MARKETING) {
      const label = document.createElement('label');
      const input = document.createElement('input');
      input.type = 'radio';
      input.name = 'wn-marketing';
      input.value = value;
      input.checked = marketing === value;
      input.addEventListener('change', () => {
        marketing = value;
        marketingCookie(value);
        describe();
      });
      const text = document.createElement('span');
      text.textContent = words;
      label.append(input, text);
      set.append(label);
    }
    details.append(summary, set);
    before.before(details);
    marketingCookie(marketing);
  };
  const toggleButton = (body) => [...body.querySelectorAll('.si-links .si-link')]
    .find((b) => /create an account|back to sign in/i.test(b.textContent));

  const place = () => {
    const page = document.querySelector('.si-page');
    if (!page) {
      document.documentElement.removeAttribute('data-wn-login');
      return;
    }
    document.documentElement.setAttribute('data-wn-login', '');
    const body = page.querySelector('.si-card-body');
    const title = body && body.querySelector('.si-title');
    const offer = title?.textContent === 'Create your account' ? signupOffer() : null;
    if (body && title) {
      const signup = !!offer;
      // On mobile the benefits panel is hidden. Keep billing details next
      // to the title, leaving the form's separate password hint untouched.
      const subtitle = body.querySelector('.si-title + .si-sub');
      if (signup && subtitle && subtitle.textContent !== offer.note) subtitle.textContent = offer.note;
      placeMarketing(body, signup);
      let tabs = body.querySelector('.wn-login-tabs');
      const toggle = toggleButton(body);
      // Keep the app’s own return link in recovery and confirmation views.
      const canSwitch = toggle && (signup || title.textContent === 'Welcome back');
      if (!canSwitch) {
        tabs?.remove();
        toggle?.classList.remove('wn-login-hidden-toggle');
      } else {
        if (!tabs) {
          tabs = document.createElement('div');
          tabs.className = 'wn-login-tabs';
          tabs.setAttribute('role', 'tablist');
          tabs.setAttribute('aria-label', 'Choose sign up or sign in');
          for (const [mode, label] of [['signup', 'Sign up'], ['login', 'Sign in']]) {
            const b = document.createElement('button');
            b.type = 'button';
            b.setAttribute('role', 'tab');
            b.dataset.mode = mode;
            b.textContent = label;
            b.addEventListener('click', () => {
              const isSignup = /create/i.test((body.querySelector('.si-title') || {}).textContent || '');
              if ((mode === 'signup') !== isSignup) {
                const t = toggleButton(body);
                if (t) t.click();
              }
            });
            tabs.append(b);
          }
          body.prepend(tabs);
        }
        for (const b of tabs.children) {
          const on = (b.dataset.mode === 'signup') === signup;
          if (b.getAttribute('aria-selected') !== String(on)) b.setAttribute('aria-selected', String(on));
        }
        toggle.classList.add('wn-login-hidden-toggle');
      }
    }

    const intro = page.querySelector('.si-intro');
    if (intro && !intro.querySelector('.wn-login-benefits')) {
      const ul = document.createElement('ul');
      ul.className = 'wn-login-benefits';
      for (const text of BENEFITS) {
        const li = document.createElement('li');
        li.textContent = text;
        ul.append(li);
      }
      const lead = intro.querySelector('.si-lead');
      (lead || intro.lastElementChild).after(ul);
    }
    const cardNote = intro?.querySelector('.wn-login-benefits li:nth-child(2)');
    const cardText = offer?.paid ? 'Card needed at Stripe Checkout' : BENEFITS[1];
    if (cardNote && cardNote.textContent !== cardText) cardNote.textContent = cardText;
  };
  // Start clean, so one person's answer can't carry over to the next on a shared computer.
  marketingCookie('');
  new MutationObserver(place).observe(document.documentElement, { childList: true, subtree: true });
  place();
})();
