// "Ask us a question" chat bubble on public pages. The question and the
// visitor's email go to /api/site-question, which emails the WellNest inbox
// (the address is kept server-side). Hidden inside the signed-in app.
(() => {
  const APP = /^\/(?:[\w-]+\/)?(?:dashboard|login|start|startfree|signin|signup|register|admin|account|settings|onboarding|medications|appointments|care-circle|journal|reports?|chronic-pain|asthma|epilepsy|exercises|practiceportal|scribblesphere|colourquest|cosmocritters|emergency-plan-shared)(?:\/|$)/i;
  if (APP.test(location.pathname) || document.querySelector('.wn-chat')) return;
  const ICON = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20.5l1.4-4.8A8 8 0 1 1 21 12z"/><path d="M8.5 11.5h.01M12 11.5h.01M15.5 11.5h.01"/></svg>';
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

  // Sit above the homepage's sticky "Start your free trial" bar on phones.
  const lift = () => {
    const bar = document.querySelector('.hb-sticky-cta.is-on');
    const style = bar && getComputedStyle(bar);
    const on = bar && style.display !== 'none' && style.visibility !== 'hidden' && bar.offsetHeight;
    root.style.setProperty('--wn-chat-bottom', on ? `${Math.round(bar.offsetHeight + (parseFloat(style.bottom) || 0) + 12)}px` : '');
  };
  new MutationObserver(lift).observe(document.body, { subtree: true, attributes: true, attributeFilter: ['class'] });
  addEventListener('resize', lift); addEventListener('scroll', lift, { passive: true });
  lift();
})();
