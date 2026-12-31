import { SIGNIN_ASSET } from './signup-callback.mjs';

// /signup and /login used to boot inside a complete copy of the homepage.
// Keep the same auth client, route handling, consent, support and header.
// No second form or alternate way to create an account.
export function accountPage(fallback) {
  const [head, body] = fallback.split('<div id="root"><div id="homebeta"');
  if (!body || !head.includes('id="wn-account-start"') || !head.includes('class="wn-account-start"')
      || !head.includes('id="gh-pages-base"') || !head.includes('var ok = null;')
      || !head.includes('wn-login-20261202a.js') || !head.includes('type="module" crossorigin src="/assets/index-calendar-')) {
    throw Error('Review account shell before publishing a changed fallback');
  }

  // On the actual site, the cross-domain GitHub Pages bridge is already
  // pointing at this origin. Probing it hid the form and sent people right
  // back to this URL on a timeout. The form owns its settings request/retry.
  let page = head.replace('var ok = null;', 'var ok = location.origin === L ? true : null;');
  page = page.replace(/<title>[^<]*<\/title>/, '<title>Your account | WellNest</title>')
    .replace(/<meta (?:name="(?:description|twitter:[^"]+|geo\.region)"|property="og:[^"]+")[^>]*>/g, '')
    .replace(/<meta name="robots"[^>]*>/, '<meta name="robots" content="noindex, follow" />')
    .replace(/<link rel="canonical"[^>]*>/, '')
    .replace(/<script id="wn-(?:static-page-identity|seo-extra|seo-dedupe)"[^>]*>[\s\S]*?<\/script>/g, '');

  // Leave shared layout, billing and account assets alone. Remove only
  // resources for the hidden landing cards, public tools and other screens.
  const unused = /^(?:hb-(?:magnetic|cardfx|reveal)-|wellnest-(?:product-tour|landing-mobile)\.|wn-(?:offers-|home-|hero-|landing-|track-bold-|audience\.|how\.|conditions\.|colour-quest-|cp-landing-|card-spacing\.|privacy-ember-kit\.|app-theme-|app-modern-|chat-))/;
  page = page.replace(/<link [^>]*href="\/assets\/([^"]+)"[^>]*>|<script defer src="\/assets\/([^"]+)"><\/script>/g,
    (tag, css, js) => unused.test(css || js) ? '' : tag);
  const preload = '<link rel="modulepreload" crossorigin href="/assets/' + SIGNIN_ASSET + '">';
  page = page.replace('<script type="module" crossorigin', preload + '\n    <script type="module" crossorigin');
  if (!page.includes('content="noindex, follow"') || !page.includes(preload)) throw Error('Missing account page metadata');
  // Preserve the existing loading indicator until React replaces this root.
  return page + '<div id="root"><div id="homebeta" hidden></div></div>' +
    '<noscript>Enable JavaScript to sign up or sign in.</noscript></body></html>\n';
}
