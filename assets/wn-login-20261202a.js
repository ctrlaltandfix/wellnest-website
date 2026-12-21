// Sign in / sign up page (/login and /signup): a clear Sign up | Sign in switch at the top
// of the card and a short benefits list on the left. The switch drives the
// page's own "Create an account" / "Back to sign in" buttons, which it hides.
(() => {
  if (!/^\/(?:wellnest-website\/)?(?:login|signup)\/?$/.test(location.pathname)) return;
  const BENEFITS = [
    'Every Premium feature free for 30 days',
    'No card needed to start',
    'Your health records stay private',
  ];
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
    if (body && title) {
      const signup = title.textContent === 'Create your account';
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
  };
  new MutationObserver(place).observe(document.documentElement, { childList: true, subtree: true });
  place();
})();
