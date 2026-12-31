// Sign-up improvements for the landing page and pricing page (Dec 2026).
//
// Each numbered part can be switched off on its own. Easiest: on GitHub, open
// Actions > "Landing page changes" > Run workflow, pick the change and "undo".
// By hand: change its number below from true to false (or run
// node tools/landing-changes.mjs undo <number>). The full list of changes is in
// tools/landing-changes.json.
//
//   2  Pricing page: a free account card above the paid plans.
//   9  Landing page: "Get the free appointment-prep kit" email box.
(() => {
  const ON = {
    2: true,
    9: true,
  };

  const SIGNUP = '/wellnest-website/signup?from_url=%2Fdashboard&free=1';
  const clean = (p) => (p.replace(/^\/wellnest-website(?=\/|$)/, '').replace(/(\/index)?\.html$/, '').replace(/\/+$/, '') || '/');
  const path = () => clean(location.pathname);

  // 2. Free plan card on the pricing page.
  const freePlan = () => {
    const page = document.querySelector('.wp-pricing');
    const grid = page?.querySelector('.pricing-grid');
    const faq = page?.querySelector('section.faq-section[aria-labelledby="wp-faq-title"]');
    if (!grid || !faq || page.querySelector('.wn-free-plan')) return;
    const box = document.createElement('section');
    box.className = 'wn-free-plan';
    box.setAttribute('aria-labelledby', 'wn-free-plan-title');
    // Existing members already have an account. Never send them to sign up again.
    let signedIn = false;
    try { signedIn = !!JSON.parse(localStorage.getItem('gotrue.user') || 'null')?.token; } catch {}
    const words = signedIn
      ? { kicker: 'Your account', title: 'Manage your plan', text: 'You can keep logging symptoms for free. Check your subscription or manage billing in Settings.', action: 'View my settings' }
      : { kicker: 'Free trial · A$0', title: 'Try Premium free for 30 days', text: 'No card needed. Unless you subscribe, you’ll move to Free after 30 days and pay nothing.', action: 'Start my free trial' };
    box.innerHTML = `<div class="wn-free-plan-copy">
<p class="wn-free-plan-kicker">${words.kicker}</p>
<h2 id="wn-free-plan-title">${words.title}</h2>
    <p>${words.text}</p>
</div>
<a class="wn-free-plan-cta" href="${signedIn ? '/wellnest-website/settings' : SIGNUP}" data-wn-action="free_plan">${words.action} <span aria-hidden="true">→</span></a>`;
    if (!signedIn) box.querySelector('a').addEventListener('click', () => {
      try { localStorage.removeItem('wn_pending_plan'); localStorage.removeItem('wn_pending_plan_at'); } catch {}
      if (typeof window.gtag === 'function') window.gtag('event', 'free_plan_click', { placement: 'pricing' });
    });
    grid.before(box);

    const comparison = document.createElement('section');
    comparison.className = 'wn-plan-comparison';
    comparison.setAttribute('aria-labelledby', 'wn-plan-comparison-title');
    comparison.innerHTML = `<h2 id="wn-plan-comparison-title">Free vs Premium after your first 30 days</h2>
<div class="wn-plan-comparison-scroll" role="region" aria-label="Free and Premium plan comparison" tabindex="0">
<table><thead><tr><th scope="col">Plan detail</th><th scope="col">Free</th><th scope="col">Premium</th></tr></thead>
<tbody>
<tr><th scope="row">After day 30</th><td>Your account stays Free unless you subscribe.</td><td>Keep Premium with an active subscription.</td></tr>
<tr><th scope="row">Symptom diary</th><td>Keep logging symptoms with the Free plan.</td><td>Keep logging symptoms and prepare reports from your diary.</td></tr>
<tr><th scope="row">Appointment reports</th><td>Make a one-entry PDF in the free preview.</td><td>Choose a date range for a PDF of saved pain entries.</td></tr>
<tr><th scope="row">Documents</th><td>Open documents you already saved.</td><td>Open saved documents and upload new ones.</td></tr>
<tr><th scope="row">Payment</th><td>A$0. No card needed.</td><td>A$4.99 a month or A$44.99 a year. Renews until cancelled.</td></tr>
</tbody></table></div>`;
    faq.before(comparison);
  };

  const paidTerms = () => {
    const page = document.querySelector('.wp-pricing');
    if (!page) return;
    for (const card of page.querySelectorAll('.plan-card')) {
      const note = card.querySelector('.plan-fine-print');
      if (!note) continue;
      const yearly = card.querySelector('.plan-name')?.textContent.trim().toLowerCase() === 'yearly';
      const period = yearly ? 'yearly' : 'monthly';
      const renewal = card.querySelector('.price-trial-note');
      const label = `Renews ${period} until cancelled.`;
      if (renewal && renewal.textContent !== label) renewal.textContent = label;
      const terms = `Stripe requires a card. With more than 48 hours and 1 minute left in your trial, you pay when it ends. Otherwise you pay at checkout. Cancel in Settings under Manage billing.`;
      if (note.textContent !== terms) note.textContent = terms;
    }
    const note = page.querySelector('.pricing-note');
    const terms = 'Both paid plans include the same Premium features. The free trial needs no card. Paid plans do.';
    if (note && note.textContent !== terms) note.textContent = terms;
  };

  // 9. Free kit email box on the landing page, for visitors who aren't ready.
  const kitBox = () => {
    if (document.getElementById('wn-kit')) return;
    const anchor = document.querySelector('#wn-kit-mount') || document.querySelector('#root .hb-privacy');
    if (!anchor) return;
    const section = document.createElement('section');
    section.id = 'wn-kit';
    section.className = 'wn-kit-section';
    section.setAttribute('aria-labelledby', 'wn-kit-title');
    section.innerHTML = `<div class="hb-container"><div class="wn-kit-card">
<div class="wn-kit-copy">
<p class="wn-kit-kicker">Not ready to sign up?</p>
<h2 id="wn-kit-title">Get the free appointment-prep kit.</h2>
<p>Sent straight to your inbox. No account needed.</p>
<ul class="wn-kit-list"><li>Printable 0–10 pain scale chart</li><li>Words that help you describe pain</li><li>Specialist appointment checklist</li><li>One-page symptom summary maker</li></ul>
</div>
<form class="wn-kit-form" novalidate>
<label class="wn-kit-label" for="wn-kit-email">Your email address</label>
<div class="wn-kit-row"><input id="wn-kit-email" type="email" required maxlength="254" autocomplete="email" placeholder="you@example.com"><button type="submit">Email me the kit</button></div>
<label class="wn-kit-consent"><input type="checkbox" required><span>Email me the kit and occasional WellNest tips. Unsubscribe anytime. No health information is asked for. See our <a href="/wellnest-website/privacypolicy">Privacy Policy</a>.</span></label>
<div class="wn-kit-honey" aria-hidden="true"><label>Website<input type="text" tabindex="-1" autocomplete="off"></label></div>
<p class="wn-kit-msg" role="status" aria-live="polite"></p>
</form>
</div></div>`;
    if (anchor.id === 'wn-kit-mount') {
      section.querySelector('.wn-kit-consent span').firstChild.textContent = 'Send me the kit and occasional WellNest tips. Unsubscribe anytime. ';
      section.querySelector('.wn-kit-copy').innerHTML = `
        <h2 id="wn-kit-title">Free appointment prep kit</h2>
        <p class="wn-kit-tools"><span>Pain scale</span><span>Pain descriptors</span><span>Specialist checklist</span><span>Symptom summary</span><small>No account needed</small></p>`;
    }
    const form = section.querySelector('form');
    const email = form.querySelector('input[type=email]');
    const consent = form.querySelector('input[type=checkbox]');
    const honey = form.querySelector('.wn-kit-honey input');
    const button = form.querySelector('button');
    const msg = form.querySelector('.wn-kit-msg');
    const say = (text, kind) => { msg.textContent = text; msg.className = 'wn-kit-msg' + (kind ? ' is-' + kind : ''); };
    // Only offer signup after the requested kit is available. Open the kit
    // directly even if the email service is temporarily unavailable.
    const kitResult = accepted => {
      say(accepted ? 'Check your inbox for the kit, or open it now.' : 'We couldn’t confirm email delivery. You can still open the kit here.', accepted ? 'success' : 'error');
      const links = document.createElement('span');
      links.className = 'wn-kit-next';
      const open = document.createElement('a');
      open.href = '/wellnest-website/free-tools';
      open.textContent = 'Open free kit';
      links.append(open);
      if (accepted) {
        const diary = document.createElement('a');
        diary.href = SIGNUP;
        diary.setAttribute('data-wn-trial', '/pricing');
        diary.textContent = 'Start a free health diary';
        links.append(diary);
      }
      msg.append(links);
    };
    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      if (button.disabled) return;
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) { say('Please enter a valid email address.', 'error'); email.focus(); return; }
      if (!consent.checked) { say('Tick the box so we can email you the kit.', 'error'); consent.focus(); return; }
      button.disabled = true;
      say('Sending…');
      try {
        const res = await fetch('/api/functions/freeKit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email: email.value.trim(), consent: true, source: '/', website: honey.value }),
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok || data.success !== true) throw new Error(data.error || 'Something went wrong. Please try again.');
        kitResult(true);
        form.reset();
        try {
          if (typeof window.gtag === 'function') window.gtag('event', 'generate_lead', { lead_source: 'free_kit', page_path: '/' });
        } catch { /* Optional analytics must not change a successful result. */ }
      } catch {
        kitResult(false);
      } finally {
        button.disabled = false;
      }
    });
    anchor.before(section);
  };

  const place = () => {
    const p = path();
    if (ON[2] && p === '/pricing') freePlan();
    if (ON[2] && p === '/pricing') paidTerms();
    if (ON[9] && p === '/') kitBox();
  };
  new MutationObserver(place).observe(document.documentElement, { childList: true, subtree: true });
  place();
})();
