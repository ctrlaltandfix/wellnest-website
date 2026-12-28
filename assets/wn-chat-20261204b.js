// "Ask us a question" chat bubble on public pages. The question and the
// visitor's email go to /api/site-question, which emails the WellNest inbox
// (the address is kept server-side). Hidden inside the signed-in app.
(() => {
  const APP = /^\/(?:[\w-]+\/)?(?:dashboard|login|start|startfree|signin|signup|register|admin|account|settings|onboarding|medications|appointments|care-circle|journal|reports?|chronic-pain|asthma|epilepsy|exercises|practiceportal|scribblesphere|colourquest|cosmocritters|emergency-plan-shared)(?:\/|$)/i;
  if (APP.test(location.pathname) || document.querySelector('.wn-chat')) return;
  const ICON = `<svg width="36" height="36" viewBox="0 0 36 36" fill="none" aria-hidden="true">
    <path fill="currentColor" d="M11 5.5h14a8 8 0 0 1 8 8v6a8 8 0 0 1-8 8h-7.2l-6.6 5.1c-.9.7-2.2.1-2.2-1.1v-4.4a8 8 0 0 1-6-7.6v-6a8 8 0 0 1 8-8Z"/>
    <g fill="#0f2d26"><circle cx="11.4" cy="16.5" r="2"/><circle cx="18" cy="16.5" r="2"/><circle cx="24.6" cy="16.5" r="2"/></g>
  </svg>`;
  const root = document.createElement('div');
  root.className = 'wn-chat';
  root.innerHTML = `
    <div class="wn-chat-panel" id="wn-chat-panel" role="dialog" aria-modal="false" aria-labelledby="wn-chat-title" hidden>
      <div class="wn-chat-head"><div><h2 id="wn-chat-title">Ask the WellNest team</h2><p>We usually reply by email within one or two business days.</p></div><button type="button" class="wn-chat-close" aria-label="Close">×</button></div>
      <div class="wn-chat-body">
        <div class="wn-chat-msg them">Hi! What would you like to know about WellNest?</div>
        <form class="wn-chat-form" novalidate>
          <label>Your question<textarea name="message" maxlength="2000" required placeholder="Type your question…"></textarea></label>
          <label>Your email<input name="email" type="email" autocomplete="email" required placeholder="you@example.com"></label>
          <label>Your name (optional)<input name="name" autocomplete="name" maxlength="80"></label>
          <label class="wn-chat-hp" aria-hidden="true">Website<input name="website" tabindex="-1" autocomplete="off"></label>
          <p class="wn-chat-note">Please don't include medical details. We only use your email to reply.</p>
          <p class="wn-chat-error" role="alert" hidden></p>
          <button type="submit" class="wn-chat-send">Send</button>
        </form>
      </div>
    </div>
    <button type="button" class="wn-chat-toggle" aria-expanded="false" aria-controls="wn-chat-panel" aria-label="Ask the WellNest team a question" title="Ask us a question">${ICON}</button>`;
  document.body.append(root);

  const panel = root.querySelector('.wn-chat-panel');
  const toggle = root.querySelector('.wn-chat-toggle');
  const form = root.querySelector('form');
  const body = root.querySelector('.wn-chat-body');
  const error = root.querySelector('.wn-chat-error');
  const send = root.querySelector('.wn-chat-send');
  const track = (name, extra) => { try { typeof window.gtag === 'function' && window.gtag('event', name, extra || {}); } catch {} };

  const setOpen = (open) => {
    panel.hidden = !open;
    toggle.setAttribute('aria-expanded', String(open));
    if (open) { (form.isConnected ? form.message : panel.querySelector('.wn-chat-close')).focus(); track('chat_open'); }
  };
  toggle.addEventListener('click', () => setOpen(panel.hidden));
  root.querySelector('.wn-chat-close').addEventListener('click', () => { setOpen(false); toggle.focus(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !panel.hidden) { setOpen(false); toggle.focus(); } });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form));
    const message = String(data.message || '').trim();
    const email = String(data.email || '').trim();
    error.hidden = true;
    if (!message) { error.textContent = 'Type your question first.'; error.hidden = false; form.message.focus(); return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) { error.textContent = 'Enter your email so we can reply.'; error.hidden = false; form.email.focus(); return; }
    send.disabled = true; send.textContent = 'Sending…';
    try {
      const res = await fetch('/api/site-question', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...data, page: location.pathname }) });
      const out = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(out.error || 'Your question could not be sent. Please try again.');
      const me = document.createElement('div'); me.className = 'wn-chat-msg me'; me.textContent = message;
      const reply = document.createElement('div'); reply.className = 'wn-chat-msg them';
      reply.textContent = `Thanks${data.name ? ', ' + String(data.name).trim().split(/\s+/)[0] : ''}! Your message has been sent. Someone from the WellNest team will get back to you at ${email}.`;
      form.replaceWith(me, reply);
      track('chat_question_sent', { page_path: location.pathname });
    } catch (err) {
      error.textContent = err.message; error.hidden = false;
      send.disabled = false; send.textContent = 'Send';
    }
  });

  // On phones the bubble moves above the homepage's trial bar with CSS alone
  // (wn-landing-phone), so nothing has to be measured while scrolling.
})();
