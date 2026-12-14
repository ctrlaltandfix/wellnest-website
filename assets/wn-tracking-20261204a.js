// Key events for Google Analytics: report_export (free appointment summary
// maker; the health report module sends its own), and checkout_return.
// Browser navigation is not proof of payment. Use verified server-side payment
// records for purchases and revenue.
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
          localStorage.setItem(KEY, JSON.stringify({ t: Date.now() }));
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
  const checkoutReturn = () => {
    const params = new URLSearchParams(w.location.search);
    if (params.get('from_checkout') !== '1' || typeof w.gtag !== 'function') return;
    try {
      const pending = JSON.parse(localStorage.getItem(KEY) || 'null');
      if (!pending) return;
      localStorage.removeItem(KEY);
      const age = Date.now() - pending.t;
      if (!Number.isFinite(age) || age < 0 || age >= 2 * 864e5) return;
    } catch { return; }
    w.gtag('event', 'checkout_return');
  };
  wrap();
  checkoutReturn();
})();
