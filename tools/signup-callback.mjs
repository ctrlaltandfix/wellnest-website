// The confirmation or OAuth callback navigates to a fresh app instance.
// Check the session and keep the existing signup event here. Let the destination
// load entitlements once, so Stripe latency cannot hold up the redirect itself.
export const SIGNIN_MODULE = 'signin-a7102026-calendar-20261107-wn2.js';
export const SIGNIN_ASSET = SIGNIN_MODULE + '?v=account-recovery';
export function signupCallback(text, file) {
  if (file === "index.html" || file === "404.html") {
    return text.replace(/(wn-login-20261202a\.(?:css|js))\?v=marketing-choice/g, "$1?v=shorter-signup")
      .replace("wn-trial-banner-20261202e.js?v=owner", "wn-trial-banner-20261202e.js?v=plan-recovery")
      .replace('wn-landing-boost-20261211.js"', 'wn-landing-boost-20261211.js?v=kit-actions"');
  }
  if (!/^assets\/index-calendar-[^/]+\.js$/.test(file)) return text;
  function replaceOnce(from, to) {
    const start = text.indexOf(from);
    if (start < 0 || start !== text.lastIndexOf(from)) {
      throw new Error(file + ': expected one signup callback match for ' + from.slice(0, 68));
    }
    text = text.replace(from, () => to);
  }
  const redirect = 'if(await _())window.location.replace(Bo(e,window.location.origin));else u(!1);return}';
  const check = '_=async()=>{try{c(!0);let e=await Y.auth.me();if(e?.created_date)';
  const signup = 'await Y.functions.invoke(`onNewUserSignup`,{ref:ts()}).catch(()=>{})';
  const load = 'let t=as().catch(()=>null),r=e;if(!e?.subscription_tier';
  replaceOnce(redirect, redirect.replace('await _()', 'await _(!0)'));
  replaceOnce(check, check.replace('async()', 'async(wnRedirectOnly=false)'));
  replaceOnce(signup + '}}' + load, 'if(!wnRedirectOnly)' + signup + '}}if(wnRedirectOnly)return !0;' + load);
  // Version the dependency list and lazy import together for returning visitors.
  return text.replaceAll(SIGNIN_MODULE, SIGNIN_ASSET);
}
