// Pricing is prerendered, then replaced by the compiled app. Keep the two
// versions in sync without editing the minified account or checkout code.
const intro = 'Keep logging symptoms for free. With Premium, turn saved diary entries into a dated PDF for your next appointment and upload new documents.';
const trial = 'Yes. New accounts get 30 days of Premium without a card. If you do nothing, symptom logging stays free and you pay nothing. If you subscribe with more than 48 hours and 1 minute left, your first charge is due when the trial ends. Otherwise billing starts at checkout.';
const privacy = 'WellNest does not sell your personal or health information. Service providers help run the app and process payments. Our Privacy Policy explains what we share, when and why.';
const manage = 'Open Settings and select Manage billing to see the options for your subscription in Stripe. Check the price and effective date before confirming a change.';
const note = 'Both paid plans include the same Premium features. The free trial needs no card. Paid plans do.';
const terms = 'A card is required. With more than 48 hours and 1 minute left in your trial, your first charge is due when it ends. Otherwise billing starts at checkout. Cancel in Settings under Manage billing.';

function change(text, from, to, count = 1) {
  let found = 0;
  const out = text.replaceAll(from, () => { found++; return to; });
  if (found !== count) throw Error('Pricing copy changed near ' + String(from).slice(0, 60));
  return out;
}

// Match the billing period chosen at checkout in the public Terms and
// the React view. Keep the revision date fixed across future builds.
function subscriptionTerms(text) {
  text = change(text, 'Subscription fees are billed on a recurring monthly basis through our payment processor, Stripe.',
    'Stripe bills your subscription monthly or yearly, depending on the plan you choose at checkout.');
  return change(text, 'Last updated: 6 March 2025', 'Last updated: 31 December 2026');
}

export function planDetails(text, file) {
  const app = /^assets\/index-calendar-[^/]+\.js$/.test(file);
  if (/^termsofservice(?:\/index)?\.html$/.test(file)) return subscriptionTerms(text);
  if (app) text = subscriptionTerms(text);
  if (!app && !/^pricing(?:\/index)?\.html$/.test(file)) return text;

  text = change(text, 'Both options include every WellNest Premium feature. Choose monthly flexibility or save with yearly billing.', intro);
  text = change(text, /Yes\. Every new account gets 30[^<`]{0,450}billing starts at checkout\./g, trial);
  text = change(text, /Your health data belongs to you\.[^<`]{0,350}from your account settings\./g, privacy);
  text = change(text, 'Can I switch between Monthly and Yearly?', 'How do I change or cancel my subscription?');
  text = change(text, /Absolutely\. You can switch or cancel[^<`]{0,240}Your data is always kept safe\./g, manage);
  if (file === 'pricing/index.html') {
    text = change(text, /Premium plans include the same features · Card required[^<]{0,260}Cancel anytime\./g, note);
    text = change(text, 'Create or sign in to your account, then secure Stripe checkout. Billing starts after your free 30 days.', terms, 2);
  } else {
    text = change(text, /Premium plans include the same features · No card to create[^<`]{0,500}billing portal\./g, note);
    text = change(text, /Card details are required at Stripe checkout\.[^<`]{0,450}billing portal\./g, terms, app ? 1 : 2);
  }
  text = change(text, 'Just AU$3.75/month, billed yearly', 'Save A$14.89 compared with 12 monthly payments');
  text = change(text, 'All premium features billed monthly', 'One month at a time, with the same features');

  if (app) {
    text = change(text, 'Secure Stripe checkout. If you are still in your free 30 days, billing starts when they end. Cancel anytime.', terms);
    return change(text, '[`First 30 days free, then AU$`,e.amount,` /`,e.productKey===`yearly`?`year`:`month`]',
      '[`Renews `,e.productKey===`yearly`?`yearly`:`monthly`,` until cancelled.`]');
  }
  for (const [amount, period] of [['44.99', 'year'], ['4.99', 'month']]) {
    text = change(text, 'First 30 days free, then AU$<!-- -->' + amount + '<!-- -->/<!-- -->' + period, 'Renews ' + period + 'ly until cancelled.');
  }
  return text;
}

// The Worker uses the prerendered homepage as its fallback for app routes.
// While React loads, don't show a second Sign up button in place of the form.
// Keep support reachable even when the app bundle fails to load.
export function accountLoading(text, file) {
  if (file !== '404.html' && file !== 'index.html') return text;
  const guard = `<script id="wn-account-start">
if (/^\\/(signup|login)\\/?$/.test(location.pathname)) {
  document.documentElement.setAttribute('data-wn-account-start', '');
  document.title = 'Your account | WellNest';
}
</script>
<style>
.wn-account-start {display:none}
html[data-wn-account-start] #root > #homebeta {display:none!important}
html[data-wn-account-start] .wn-account-start:has(+ #root > #homebeta) {
  display:block;margin:12vh auto;padding:24px;max-width:32rem;text-align:center;
  font:500 17px/1.5 system-ui,sans-serif;color:#0f2d26;background:#e3f9b0;border-radius:22px
}
.wn-account-start a {color:inherit;text-decoration:underline}
</style>`;
  const message = '<div class="wn-account-start" role="status"><strong>Opening your WellNest account page…</strong><br>If the form doesn’t appear, <a href="/contact">contact support</a>.</div>';
  text = change(text, '</head>', guard + '</head>');
  return change(text, '<div id="root"><div id="homebeta"', message + '<div id="root"><div id="homebeta"');
}
