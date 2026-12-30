// Sends new visitors' free trial buttons straight to sign-up (Chris's choice,
// 31 Dec 2026; from 14 Dec they had opened the pricing page). Runs last in
// tools/build-cloudflare.mjs. Links named Pricing, plans or prices are untouched.
//
// To go back: remove trialLinks() and TRIAL_TAG from tools/build-cloudflare.mjs.
//
// Each changed link carries data-wn-trial, holding where it used to go.
// tools/wn-trial-links.js uses that for people who are already signed in.
export const SIGNUP = '/signup?from_url=%2Fdashboard&free=1';
export const TRIAL_TAG = '<script defer src="/wn-trial-links.js"></script>';
const LABEL = /^(?:start (?:a )?free|start wellnest free|sign up|track medications free|try the medication tracker)\b/i;
const HTML_SIGNUP = SIGNUP.replace('&', '&amp;');

// Replace `from` exactly `count` times, so a changed bundle fails the build loudly.
function swap(text, file, from, to, count = 1) {
  const found = text.split(from).length - 1;
  if (found !== count) throw new Error(`${file}: expected ${count} of ${JSON.stringify(from.slice(0, 90))}, found ${found}. See tools/trial-links.mjs.`);
  return text.replaceAll(from, () => to);
}

function pages(html) {
  return html.replace(/<a\b[^>]*\bhref="(?:https:\/\/wellnest\.services)?\/pricing"[^>]*>(?=([\s\S]*?)<\/a>)/g, (tag, body) => {
    const label = body.replace(/<svg[\s\S]*?<\/svg>/g, '').replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
    if (!LABEL.test(label)) return tag;
    return tag.replace(/href="[^"]*"/, `href="${HTML_SIGNUP}" data-wn-trial="/pricing"`);
  });
}

function app(text, file) {
  const to = 'href:`' + SIGNUP + '`,"data-wn-trial":`/pricing`';
  const from = 'href:`/pricing`';
  const change = (pattern, count = 1) => { text = swap(text, file, pattern, pattern.replace(from, to), count); };
  change('className:`hb-nav-cta`,href:`/pricing`', 3);
  // The guide (S) and tracker (d) page templates keep their address in a variable.
  for (const [link, count] of [
    ['href:S,className:`gp-nav-cta`', 1], ['href:S,className:`btn-primary`', 1],
    ['href:d,className:`cp-nav-cta`', 1], ['href:d,className:`cp-hero-trial`', 1], ['href:d,className:`btn-primary`', 1],
  ]) text = swap(text, file, link, link.replace(/href:[Sd]/, to), count);
  text = swap(text, file, '{className:"hb-fc-btn",href:"/pricing"', '{className:"hb-fc-btn",' + to);
  change('href:`/pricing`,onClick:()=>qv(`wellnest_summary_to_pricing`),style');
  change('href:`/pricing`,className:`wn-tool-primary`,children:[`Start free for 30 days `');
  change('className:`wn-tool-primary`,href:`/pricing`,children:[`Try the medication tracker `');
  change('href:`/pricing`,onClick:()=>{typeof window.gtag==`function`&&window.gtag(`event`,`wellnest_acquisition_click`,{destination:`pricing`,placement:`pain_scale_chart`})}');
  text = swap(text, file, 'destination:`pricing`,placement:`pain_scale_chart`', 'destination:`signup`,placement:`pain_scale_chart`');
  // Pricing page's last button. `i` is true when signed in: keep their plan link.
  return swap(text, file, '{href:`#wp-plans`,className:`wp-bottom-button`,children:[`Choose your plan `',
    '{href:i?`#wp-plans`:`' + SIGNUP + '`,className:`wp-bottom-button`,children:[i?`Choose your plan `:`Start my free trial `');
}

export function trialLinks(text, file) {
  if (file.endsWith('.html') && !file.startsWith('admin/')) {
    text = pages(text);
    if (/^pricing(?:\/index)?\.html$/.test(file)) {
      text = swap(text, file, '<a href="#wp-plans" class="wp-bottom-button">Choose your plan', '<a href="' + HTML_SIGNUP + '" class="wp-bottom-button">Start my free trial');
    }
    return text.includes('</head>') && !text.includes(TRIAL_TAG) ? text.replace('</head>', TRIAL_TAG + '\n</head>') : text;
  }
  if (/^assets\/index-calendar-[^/]+\.js$/.test(file)) return app(text, file);
  if (/^assets\/wn-site-chrome-[^/]+\.js$/.test(file)) {
    text = swap(text, file, '<a class="hb-nav-cta" href="/pricing">Start free', '<a class="hb-nav-cta" href="' + HTML_SIGNUP + '" data-wn-trial="/pricing">Start free');
    return swap(text, file, "querySelector('.hb-nav-cta').href = '/pricing'", "querySelector('.hb-nav-cta').href = '" + SIGNUP + "'");
  }
  if (/^assets\/wn-offers-cards-[^/]+\.js$/.test(file)) {
    text = swap(text, file, "['Start free', '/pricing']", "['Start free', '" + SIGNUP + "']");
    return swap(text, file, 'a.href = href;\n        a.textContent = text;', "a.href = href;\n        if (text === 'Start free') a.dataset.wnTrial = '/pricing';\n        a.textContent = text;");
  }
  if (/^assets\/wn-offers-copy-[^/]+\.js$/.test(file)) {
    return swap(text, file, "a.href = '/pricing';", "a.href = '" + SIGNUP + "';\n        a.dataset.wnTrial = '/pricing';");
  }
  if (/^assets\/wn-landing-cards-[^/]+\.js$/.test(file)) {
    return swap(text, file, 'className: "trial", href: n + "/pricing"', 'className: "trial", href: n + "' + SIGNUP + '", "data-wn-trial": "/pricing"');
  }
  return text;
}
