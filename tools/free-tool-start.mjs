// Replace only the two existing post-action invitations. No form state or
// personal records enter this component or either new-tab destination.
import { PLANS, TRIAL_DAYS } from '../cloudflare/billing.js';
import { SIGNUP } from './trial-links.mjs';

const price = plan => 'A$' + (plan.amount / 100).toFixed(2) + '/' + plan.interval;
const terms = 'Try Premium free for ' + TRIAL_DAYS + ' days. No card needed. Then keep logging for free or choose Premium for '
  + price(PLANS.fullaccess) + ' or ' + price(PLANS.yearly) + '.';

// Compiled into the same React page as the existing success state. All
// arguments other than the JSX runtime are constants supplied at build time.
function invitation({ jsx, jsxs }, signup, terms, medication) {
  try {
    if (JSON.parse(localStorage.getItem('gotrue.user') || 'null')?.token) return null;
  } catch { /* As with the trial guard, allow visitors with storage disabled. */ }
  const newTab = { target: '_blank', rel: 'noopener noreferrer', referrerPolicy: 'no-referrer' };
  const detail = medication
    ? 'Track refills and medication changes between appointments.'
    : 'Log symptoms as they happen and make a dated PDF for your next appointment.';
  return jsxs('div', {
    className: (medication ? 'wn-tool-next' : 'wm-cta') + ' wn-tool-invite',
    children: [
      jsx('h2', { children: medication ? 'Keep your list up to date' : 'Keep a diary between visits' }),
      jsx('p', { children: detail + ' ' + terms }),
      jsx('a', {
        ...newTab, href: signup, 'data-wn-trial': '/pricing',
        className: medication ? 'wn-tool-primary' : 'wm-btn',
        children: 'Start my free trial',
      }),
      jsxs('p', { children: [
        'Signup opens in a new tab. ' + (medication ? 'Your list stays' : 'Your notes stay') + ' here and won’t be copied into your account.',
        medication && jsx('br', {}),
        medication && jsx('a', { ...newTab, href: '/pricing', children: 'See plans and renewal terms' }),
        medication && ' · ',
        medication && jsx('a', { ...newTab, href: '/medication-tracker', children: 'Explore medication features' }),
      ] }),
    ],
  });
}

const style = `
#root#root .gp-page .wm-cta.wn-tool-invite { margin-top:16px }
#root#root .gp-page .wm-cta.wn-tool-invite p { font-size:16px; line-height:1.45 }
#root#root .gp-page .wm-cta.wn-tool-invite p:last-child { margin:14px 0 0 }
#root#root .gp-page .wn-tool-invite a { text-align:center; white-space:normal }
#root#root .gp-page .wn-tool-invite a:focus-visible { outline:3px solid white; outline-offset:3px }
@media print { .wn-tool-invite { display:none!important } }
`;

export function freeToolStart(text, file) {
  if (!/^assets\/index-calendar-[^/]+\.js$/.test(file)) return text;
  function locate(token) {
    const at = text.indexOf(token);
    if (at < 0 || text.lastIndexOf(token) !== at) throw Error(file + ': check free tool markup near ' + token.slice(0, 48));
    return at;
  }
  function replaceOffer(condition, start, end, medication) {
    const from = locate(condition + start) + condition.length;
    const to = locate(end);
    const previous = text.slice(from, to);
    if (previous.length > 1100 || !previous.includes(SIGNUP) || !previous.includes('"data-wn-trial":`/pricing`')) {
      throw Error(file + ': expected existing free trial link after a successful action');
    }
    const args = [SIGNUP, terms, medication].map(value => JSON.stringify(value)).join(',');
    text = text.slice(0, from) + '(' + invitation.toString() + ')(R,' + args + ')' + text.slice(to);
  }
  // Keep the separate pricing link and its event. The old direct signup
  // incorrectly fired that same pricing event.
  replaceOffer('o&&', '(0,R.jsxs)(`p`,{className:`wm-status`',
    ']})]}),(0,R.jsxs)(`aside`,{className:`wm-aside`', false);
  replaceOffer('s&&', '(0,R.jsxs)(`div`,{className:`wn-tool-next`',
    ',(0,R.jsx)(Yv,{path:`/free-medication-list.html`', true);
  const css = locate('.gp-page .gp-guide-choice{');
  return text.slice(0, css) + style + text.slice(css);
}
