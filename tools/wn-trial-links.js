// Free trial buttons open sign-up for new visitors (tools/trial-links.mjs).
// Someone already signed in keeps the button's earlier destination, the pricing
// page. Without this, sign-up would send them on to their dashboard.
(function () {
  function signedIn() {
    try { return !!(JSON.parse(localStorage.getItem('gotrue.user') || 'null') || {}).token; } catch (e) { return false; }
  }
  function choose(event) {
    var link = event.target && event.target.closest && event.target.closest('a[data-wn-trial]');
    if (!link) return;
    if (signedIn()) { link.setAttribute('href', link.getAttribute('data-wn-trial')); return; }
    // As on the pricing page: a free start drops any half-chosen paid plan.
    try { localStorage.removeItem('wn_pending_plan'); localStorage.removeItem('wn_pending_plan_at'); } catch (e) { /* storage off */ }
  }
  document.addEventListener('click', choose, true);
  document.addEventListener('auxclick', choose, true);
})();
