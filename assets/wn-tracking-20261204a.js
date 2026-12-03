// Key events for Google Analytics: report_export (free appointment summary
// maker; the health report module sends its own), and purchase when someone
// comes back from Stripe checkout. purchase reuses the value and plan of the
// begin_checkout event sent just before the person left for Stripe.
(() => {
  const w = window;
  const KEY = 'wn_pending_checkout';
  const wrap = () => {
    if (typeof w.gtag !== 'function' || w.gtag.__wn) return;
    const original = w.gtag;
    const wrapped = function (...args) {
      try {
        const [kind, name, params] = args;
        if (kind === 'event' && name === 'begin_checkout' && params) {
          localStorage.setItem(KEY, JSON.stringify({ value: params.value, currency: params.currency || 'AUD', items: params.items || [], t: Date.now() }));
        }
        if (kind === 'event' && name === 'wellnest_summary_pdf_download') {
          original('event', 'report_export', { report: 'appointment_summary', page_path: w.location.pathname });
        }
      } catch {}
      return original.apply(this, args);
    };
    wrapped.__wn = true;
    w.gtag = wrapped;
  };
  const purchase = () => {
    const params = new URLSearchParams(w.location.search);
    if (params.get('from_checkout') !== '1' || typeof w.gtag !== 'function') return;
    let pending = null;
    try { pending = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch {}
    const fresh = pending && Date.now() - pending.t < 2 * 864e5;
    const id = 'wn_' + (fresh ? pending.t : Date.now());
    try { if (localStorage.getItem('wn_purchase_sent_' + id)) return; localStorage.setItem('wn_purchase_sent_' + id, '1'); localStorage.removeItem(KEY); } catch {}
    w.gtag('event', 'purchase', fresh
      ? { transaction_id: id, value: pending.value, currency: pending.currency, items: pending.items }
      : { transaction_id: id, currency: 'AUD' });
  };
  wrap();
  purchase();
})();
