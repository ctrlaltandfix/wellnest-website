// Keep the two buyer guides' initial HTML and shared React offer in sync.
// Read prices and the trial length at build time from the billing policy.
import { PLANS, TRIAL_DAYS } from '../cloudflare/billing.js';
import { SIGNUP } from './trial-links.mjs';

const rate = plan => 'A$' + (plan.amount / 100).toFixed(2) + '/' + plan.interval;
const cost = 'New accounts get ' + TRIAL_DAYS + ' days of Premium free, including PDF reports for appointments. No card needed. '
  + 'After that, keep logging symptoms for free or choose Premium for ' + rate(PLANS.fullaccess) + ' or ' + rate(PLANS.yearly)
  + '. Paid plans renew until cancelled.';
const preview = 'Try a pain, asthma or seizure diary and download a sample PDF without an account. The sample is not a medical report or a clinical recommendation.';
const label = 'Start my free trial';

export function guideSignup(text, file) {
  const app = /^assets\/index-calendar-[^/]+\.js$/.test(file);
  if (!app && !/^(?:best-chronic-illness-tracker-apps|chronic-health-tracker-guide)(?:\/index)?\.html$/.test(file)) return text;
  if (app && text.split('buyerGuideCta:!0').length !== 3) throw Error(file + ': expected two buyer guides');

  function change(from, to) {
    let count = 0;
    text = text.replaceAll(from, () => { count++; return to; });
    if (count !== 1) throw Error(file + ': expected a single guide offer near ' + String(from).slice(0, 48));
  }

  change('Try a health report before choosing an app', 'What does WellNest cost?');
  change('Our free, no-signup interactive preview lets you create one dated entry for pain, asthma or seizure records and download a sample PDF. It is not a medical report or a clinical recommendation.', cost);
  // One static guide had price literals and the other referred to the price page.
  change(/No account or payment card for the preview\. The full app is free for 30 days with no card needed; after that, logging stays free and Premium is [^<`]{1,90}\./g, preview);

  // Existing first-link styling and trial guard apply to the new action. Leave
  // both secondary links and their click handlers in place.
  const links = app ? '(0,R.jsxs)(`div`,{className:`gp-guide-choice-links`,children:[' : '<div class="gp-guide-choice-links">';
  const trial = app
    ? '(0,R.jsx)(`a`,' + JSON.stringify({ href: SIGNUP, 'data-wn-trial': '/pricing', children: label }) + '),'
    : '<a href="' + SIGNUP.replace('&', '&amp;') + '" data-wn-trial="/pricing">' + label + '</a>';
  const diary = app ? '(0,R.jsx)(`a`,{href:`/chronic-pain-diary`' : '<a href="/chronic-pain-diary"';
  change(links + diary, links + trial + diary.replace('/chronic-pain-diary', '/chronic-pain-diary#wd-workspace'));
  change('Try the free report preview →', 'Try a free PDF');
  change('See trial and prices', 'See plans');
  // The Worker used to prepend this link, displacing the primary action.
  const product = { href: '/chronic-illness-tracker', children: 'Explore the WellNest chronic health tracker' };
  const end = app ? preview + '`})' : preview + '</p>';
  change(end, end + (app
    ? ',(0,R.jsx)("a",' + JSON.stringify(product) + ')'
    : '<a href="' + product.href + '">' + product.children + '</a>'));
  return text;
}
