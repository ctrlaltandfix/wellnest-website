// Settings-only helper for refreshing WellNest browser-side website data.
(() => {
  const isSettings = () => /^\/settings\/?$/i.test(location.pathname.replace(/^\/wellnest-website/, ''));
  const id = 'wn-site-data-reset-card';
  function removeAccessibleCookies() {
    document.cookie.split(';').forEach((part) => {
      const name = part.split('=')[0].trim();
      if (!name || /^(nf_jwt|sb-|gotrue)/i.test(name)) return;
      document.cookie = `${name}=; Max-Age=0; path=/; SameSite=Lax`;
    });
  }
  async function clearWellNestData(status, button) {
    status.textContent = 'Clearing WellNest website data…'; button.disabled = true;
    try {
      Object.keys(localStorage).filter((key) => /^(wn-|hb-|homebeta|wellnest)/i.test(key)).forEach((key) => localStorage.removeItem(key));
      sessionStorage.clear(); removeAccessibleCookies();
      if ('caches' in window) await Promise.all((await caches.keys()).map((key) => caches.delete(key)));
      if ('serviceWorker' in navigator) await Promise.all((await navigator.serviceWorker.getRegistrations()).filter((r) => r.scope.includes(location.origin)).map((r) => r.unregister()));
      status.textContent = 'WellNest website data cleared. Reloading…';
      setTimeout(() => location.replace(`${location.pathname}?wn_reset=${Date.now()}`), 350);
    } catch (error) { console.error('WellNest website data reset failed', error); status.textContent = 'Some website data could not be cleared. Please try again.'; button.disabled = false; }
  }
  function mount() {
    if (!isSettings() || document.getElementById(id)) return;
    const main = document.querySelector('#dashboard-main'); if (!main) return;
    const card = document.createElement('section'); card.id = id; card.className = 'db-bento-card db-surface-white'; card.style.marginTop = '24px';
    card.innerHTML = `<div><span class="db-kicker">BROWSER DATA</span><h2 class="db-card-title" style="margin-top:10px">Refresh WellNest on this browser</h2><p class="db-card-desc">Clear WellNest’s cached website files and local display settings without quitting your browser. Your account and cloud records are kept.</p></div><div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap"><button id="wn-site-data-reset-button" type="button" class="db-btn-soft">Clear WellNest website data</button><span id="wn-site-data-reset-status" role="status" class="db-card-desc" style="margin:0"></span></div>`;
    main.append(card);
    const button = card.querySelector('#wn-site-data-reset-button'); button.addEventListener('click', () => { if (confirm('Clear WellNest website data on this browser and reload? Your account and cloud records will be kept.')) clearWellNestData(card.querySelector('#wn-site-data-reset-status'), button); });
  }
  new MutationObserver(mount).observe(document.documentElement, { childList: true, subtree: true }); mount();
})();
