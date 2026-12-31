// Google Analytics, Google Ads and seoplatform.io load on public pages only,
// and not on the free tools where people type health details.
//
// Private pages (and sign-in) have addresses such as /epilepsy that can hint at
// a health condition, so no outside script may load there or be told about them.
// Used by tools/build-cloudflare.mjs for every page, and by worker.js for /press.
//
// A new private page must be added here. tests/outside-scripts.test.mjs checks
// this list against the app's own routes.
export const PRIVATE = ['admin', 'appointments', 'asthma', 'achievements', 'auth', 'care-circle', 'chronic-pain',
  'confirm-free-kit', 'dashboard', 'dashboard-beta', 'email-preferences', 'emergency-plan', 'emergency-plan-shared',
  'epilepsy', 'exercises', 'expenses', 'growth', 'ios-auth', 'login', 'medications', 'meeting-note-shared',
  'reflection', 'settings', 'signin'];

// Public pages where people type health details without an account.
export const TYPED = ['chronic-pain-diary', 'demo', 'free-medication-list', 'free-symptom-summary-maker'];

// Kept as text, not a function, so the deploy tool's bundler can't change it.
const LOAD = String.raw`function (pattern) {
  var list = new RegExp(pattern, 'i');
  // Sign-up links can carry the private page someone wanted: /signup?from_url=/epilepsy
  // The dashboard is fine there: every trial button uses it and it says nothing about health.
  var hidden = function (url) {
    var wanted = url.searchParams.get('from_url') || '';
    try { wanted = new URL(wanted, url).pathname; } catch (e) { return true; }
    return list.test(url.pathname) || (list.test(wanted) && !/^\/dashboard\/?$/i.test(wanted));
  };
  window.dataLayer = window.dataLayer || [];
  if (hidden(new URL(location.href))) {
    window.__gads_loaded = true; // the app checks this before loading Google Ads
    window.gtag = function () {};
    // Pages opened from here see only the site address, not this page's.
    var meta = document.createElement('meta');
    meta.name = 'referrer';
    meta.content = 'strict-origin';
    document.head.appendChild(meta);
    return;
  }
  window.gtag = function () { window.dataLayer.push(arguments); };
  window.gtag('js', new Date());
  window.gtag('config', 'G-LCBB6YZSNL');
  // Moving to a private page without a reload would keep the scripts running.
  ['pushState', 'replaceState'].forEach(function (name) {
    var original = history[name];
    history[name] = function (state, title, url) {
      if (url != null) {
        var next = new URL(url, location.href);
        if (next.origin === location.origin && hidden(next)) {
          location[name === 'pushState' ? 'assign' : 'replace'](next.href);
          return;
        }
      }
      return original.apply(this, arguments);
    };
  });
  ['https://www.googletagmanager.com/gtag/js?id=G-LCBB6YZSNL', 'https://cdn.seoplatform.io/injector.js?websiteId=28120'].forEach(function (address) {
    var script = document.createElement('script');
    script.async = true;
    script.src = address;
    document.head.appendChild(script);
  });
}`;

export const LOADER = '<script>(' + LOAD + ')(' + JSON.stringify('^/(?:' + [...PRIVATE, ...TYPED].join('|') + ')(?:[.]html)?(?:/|$)') + ')</script>';
const TAGS = /<!-- Google tag \(gtag\.js\) -->[\s\S]*?<script[^>]*src="https:\/\/cdn\.seoplatform\.io\/injector\.js[^"]*"[^>]*><\/script>/;

export function publicOnlyScripts(html) {
  const out = html.replace(TAGS, () => LOADER);
  if (/<script[^>]*src="https:\/\/(?:www\.googletagmanager\.com|cdn\.seoplatform\.io)/.test(out)) {
    throw new Error('An outside script would load on every page. See cloudflare/outside-scripts.js.');
  }
  return out;
}
