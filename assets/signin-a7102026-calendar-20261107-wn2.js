import{o as e}from"./rolldown-runtime-BCiCTKAo-wn2.js";import{n as t,t as n}from"./jsx-runtime-Cl3nUQcN-wn2.js";import{_ as r,f as i,g as a,h as o,m as s,v as c,y as l}from"./index-calendar-20261117-wn3.js";var u=e(t(),1),d=n();var wnSigninCss=`
.si-page{--si-night:#081e1b;--si-ink:#16372f;--si-ink-soft:#4e665c;--si-border:#dce5dc;--si-border-strong:#bfd0c3;--si-lime:#d8fb96;position:relative;isolation:isolate;overflow:hidden;min-height:100vh;min-height:100svh;background:var(--si-night);color:#f6fbf4;font-family:Geist,Inter,system-ui,-apple-system,sans-serif;font-size:15px;line-height:1.55;display:flex;flex-direction:column}
.si-ambient{pointer-events:none;position:absolute;z-index:-1;border-radius:50%;filter:blur(85px);opacity:.6}
.si-ambient-one{background:radial-gradient(circle,#2b9b8c61,#0000 70%);width:620px;height:520px;top:-60px;right:-140px}
.si-ambient-two{background:radial-gradient(circle,#bbd88129,#0000 70%);width:420px;height:420px;bottom:-160px;left:12%}
.si-grain{pointer-events:none;position:absolute;inset:0;z-index:-1;opacity:.16;background-image:url("data:image/svg+xml,%3Csvg viewBox='0 0 170 170' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.77' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' opacity='.13' filter='url(%23n)'/%3E%3C/svg%3E")}
.si-container{width:100%;max-width:1180px;margin:0 auto;padding:0 28px;box-sizing:border-box}
.si-nav{display:flex;align-items:center;justify-content:space-between;gap:16px;min-height:74px;border-bottom:1px solid #ddf7e31f}
.si-brand{display:inline-flex;align-items:center;gap:9px;color:#f5fcf4;text-decoration:none;white-space:nowrap;font-family:"Bricolage Grotesque",Geist,sans-serif;font-size:29px;font-weight:800;letter-spacing:-.073em}
.si-brand img{width:34px;height:34px;object-fit:contain;transform:translateY(3px)}
.si-nav-link{color:#e3f5e6;text-decoration:none;font-size:13px;font-weight:750;padding:10px 18px;border-radius:100px;border:1px solid #e5fbdf47;background:#ffffff0b;transition:background .2s,border-color .2s}
.si-nav-link:hover{background:#ffffff17;border-color:#e5fbdf80}
.si-main{flex:1;display:grid;grid-template-columns:minmax(0,1.05fr) minmax(0,.95fr);align-items:center;gap:56px;padding-block:48px 56px}
.si-eyebrow{display:inline-flex;align-items:center;gap:10px;margin:0 0 22px;padding:9px 15px;border-radius:99px;border:1px solid #d0facc24;background:#deffd10f;color:#b5d8c7;font-size:10.5px;font-weight:800;letter-spacing:.17em;text-transform:uppercase}
.si-eyebrow-dot{width:7px;height:7px;border-radius:50%;background:var(--si-lime);box-shadow:0 0 0 4px #d8fb9626}
.si-display{margin:0 0 20px;color:#f6fbf4;font-family:"Bricolage Grotesque",Geist,sans-serif;font-size:clamp(2.2rem,5vw,4.4rem);font-weight:800;line-height:1.06;letter-spacing:-.03em}
.si-display em{font-family:"Instrument Serif",Georgia,serif;font-weight:400;letter-spacing:-.01em;color:#d8fb96}
.si-lead{max-width:500px;margin:0 0 28px;color:#bbd0c5;font-size:15.5px;line-height:1.8}
.si-chips{display:flex;flex-wrap:wrap;gap:8px;margin:0;padding:0;list-style:none}
.si-chips li{padding:8px 14px;border-radius:99px;background:#ffffff0b;border:1px solid #e5fbdf2e;color:#d6e9dc;font-size:12.5px;font-weight:650}
.si-card{width:100%;max-width:460px;justify-self:end;box-sizing:border-box;color:var(--si-ink);background:#f3faf0f5;border:1px solid #ffffffa6;border-radius:26px;padding:10px;box-shadow:0 40px 80px #010d0f6b,0 0 0 8px #ffffff0d}
.si-card-top{display:flex;align-items:center;justify-content:space-between;height:30px;padding:0 12px;color:#587064;font-size:10.5px;font-weight:750;letter-spacing:.04em;text-transform:uppercase}
.si-dots{display:flex;gap:6px}.si-dots span{width:8px;height:8px;border-radius:50%;background:#c9d9cd}
.si-card-body{background:#fff;border:1px solid var(--si-border);border-radius:20px;padding:30px 28px 26px}
.si-title{margin:0;font-family:"Bricolage Grotesque",Geist,sans-serif;font-size:30px;font-weight:800;line-height:1.15;letter-spacing:-.03em;color:var(--si-ink)}
.si-sub{margin:8px 0 0;color:var(--si-ink-soft);font-size:14.5px}
.si-providers{display:grid;gap:10px;margin-top:24px}
.si-btn-outline{display:inline-flex;align-items:center;justify-content:center;gap:10px;width:100%;min-height:50px;padding:10px 18px;border-radius:100px;border:1px solid var(--si-border-strong);background:#fff;color:var(--si-ink);font:inherit;font-size:14px;font-weight:700;cursor:pointer;transition:background .18s,border-color .18s,transform .18s}
.si-btn-outline:hover:not(:disabled){background:#f3f8f2;border-color:#9fb8a8}
.si-divider{display:flex;align-items:center;gap:12px;margin:6px 0 0;color:#6e8278;font-size:11px;font-weight:750;letter-spacing:.12em;text-transform:uppercase}
.si-divider:before,.si-divider:after{content:"";flex:1;height:1px;background:var(--si-border)}
.si-form{display:grid;gap:16px;margin-top:20px}
.si-field{display:grid;gap:7px;color:var(--si-ink);font-size:13px;font-weight:700}
.si-input{width:100%;box-sizing:border-box;min-height:50px;padding:12px 16px;border-radius:14px;border:1px solid var(--si-border-strong);background:#fcfcf8;color:var(--si-ink);font:inherit;font-size:15px;font-weight:500;transition:border-color .18s,box-shadow .18s,background .18s}
.si-input:hover:not(:disabled){border-color:#9fb8a8}
.si-input:focus{outline:none;background:#fff;border-color:#26785a;box-shadow:0 0 0 4px #26785a24}
.si-input:disabled{opacity:.6}
.si-btn-primary{display:inline-flex;align-items:center;justify-content:space-between;gap:14px;width:100%;min-height:54px;margin-top:4px;padding:9px 10px 9px 24px;border:none;border-radius:100px;background:#12372b;color:#f4fff5;font:inherit;font-size:14.5px;font-weight:800;cursor:pointer;transition:transform .2s,background .2s;box-shadow:0 14px 28px #12372b26}
.si-btn-primary:hover:not(:disabled){background:#0d2b21;transform:translateY(-1px)}
.si-btn-circle{display:grid;place-items:center;width:36px;height:36px;border-radius:50%;background:var(--si-lime);color:#102720;flex:none}
.si-btn-primary:disabled,.si-btn-outline:disabled{opacity:.55;cursor:not-allowed;transform:none}
.si-alert{margin:16px 0 0;padding:12px 14px;border-radius:14px;background:#fde4dc;border:1px solid #efb8a8;color:#7a2716;font-size:13.5px;line-height:1.5}
.si-status{margin:16px 0 0;padding:12px 14px;border-radius:14px;background:#e2f2e4;border:1px solid #bddbc4;color:#234c36;font-size:13.5px;line-height:1.5}
.si-links{display:flex;flex-wrap:wrap;justify-content:space-between;gap:10px;margin-top:18px}
.si-link{padding:0;border:none;background:none;color:#26785a;font:inherit;font-size:13.5px;font-weight:700;cursor:pointer;text-decoration:underline;text-decoration-color:#26785a59;text-underline-offset:3px}
.si-link:hover:not(:disabled){color:var(--si-ink);text-decoration-color:currentColor}
.si-legal{display:flex;align-items:center;justify-content:center;gap:8px;margin:12px 0 4px;color:#587064;font-size:12px}
.si-legal a{color:inherit;text-underline-offset:3px}
.si-page :is(a,button,input):focus-visible{outline:2px solid #26785a;outline-offset:2px}
.si-page .si-nav :is(a):focus-visible{outline-color:#d8fb96}
@media (max-width:900px){.si-main{grid-template-columns:1fr;gap:28px;padding-block:28px 40px}.si-card{justify-self:center}.si-intro{text-align:center}.si-lead,.si-chips{display:none}.si-display{font-size:clamp(2rem,8vw,2.8rem);margin-bottom:0}.si-eyebrow{margin-bottom:14px}}
@media (max-width:520px){.si-container{padding:0 16px}.si-nav{min-height:64px}.si-brand{font-size:25px}.si-card-body{padding:24px 18px 20px}.si-title{font-size:26px}.si-display{font-size:1.85rem}}
@media (prefers-reduced-motion:reduce){.si-page *{transition:none!important}}
`;if(typeof document<`u`&&!document.getElementById(`wn-signin-styles`)){let e=document.createElement(`style`);e.id=`wn-signin-styles`,e.textContent=wnSigninCss,document.head.appendChild(e)}function f(){let{authCallback:e,clearAuthCallback:t,authError:wnAuthError,isAuthenticated:wnAuthenticated}=i(),[n,f]=(0,u.useState)(()=>{const params=new URLSearchParams(window.location.search);const wantsSignup=/\/signup\/?$/i.test(window.location.pathname)||params.get(`mode`)===`signup`;if(wantsSignup&&params.get(`free`)===`1`)try{localStorage.removeItem(`wn_pending_plan`),localStorage.removeItem(`wn_pending_plan_at`)}catch{}return wantsSignup?`signup`:`login`}),[p,m]=(0,u.useState)(``),[_,v]=(0,u.useState)(!1),[y,b]=(0,u.useState)(``),[x,S]=(0,u.useState)(``),[C,w]=(0,u.useState)(null),[wnShowPassword,wnSetShowPassword]=(0,u.useState)(false),T=(0,u.useRef)(null),wnPending=(0,u.useRef)(``),wnError=(0,u.useRef)(null);
// The provider callback always returns to /login. Only recover a recent
// signup on this tab, with the same validated destination and a known failure.
const [wnGoogle]=(0,u.useState)(()=>{
  const {pathname,search,hash,origin}=window.location;
  if(e||wnAuthenticated||wnAuthError||pathname!==`/login`||search||!hash)return null;
  const failure=new URLSearchParams(hash.slice(1));
  if(!failure.has(`error`))return null;
  try{
    const attempt=JSON.parse(sessionStorage.getItem(o));
    if(attempt?.provider!==`google`||![`free`,`paid`].includes(attempt.signupMode))return null;
    const paid=attempt.signupMode===`paid`;
    const target=a(paid?`/pricing`:`/dashboard`,origin);
    const age=Date.now()-attempt.startedAt;
    const code=failure.get(`error`),reason=failure.get(`error_description`);
    const known=[...failure].length===2&&(
      (code===`access_denied`&&[`Google sign-in was cancelled.`,`Sign-in expired. Please try again.`].includes(reason))||
      (code===`server_error`&&reason===`Google sign-in didn't work. Please try again.`)
    );
    const retry=known&&Number.isSafeInteger(attempt.startedAt)&&age>=0&&age<300000&&sessionStorage.getItem(`wn_auth_return`)===target;
    return {paid,target,retry};
  }catch{return null}
});
const E=wnGoogle?.retry?wnGoogle.target:a(new URLSearchParams(window.location.search).get(`from_url`),window.location.origin);
(0,u.useEffect)(()=>{
  if(!wnGoogle)return;
  try{
    sessionStorage.removeItem(o);
    if(sessionStorage.getItem(`wn_auth_return`)===wnGoogle.target)sessionStorage.removeItem(`wn_auth_return`);
  }catch{}
  if(!wnGoogle.retry)return;
  // Keep the existing plan disclosure and refresh behaviour. No callback
  // values enter the URL, and the visitor chooses whether to try again.
  try{
    window.history.replaceState(window.history.state,``,wnGoogle.paid
      ?`/login?mode=signup&from_url=%2Fpricing`:`/login?mode=signup&from_url=%2Fdashboard&free=1`);
  }catch{}
  f(`signup`);
  S(`Google sign-up didn’t finish. Try Google again or sign up with your email below.`);
},[wnGoogle]);
(0,u.useEffect)(()=>{wnAuthenticated&&window.location.replace(E)},[wnAuthenticated,E]),
(0,u.useEffect)(()=>{
  if(!wnAuthError)return;
  // Accept the previous and current verification responses. Never use the
  // link itself to identify an account or send an email automatically.
  if(/^This confirmation link (?:is invalid or has expired|has expired or was already used)\b/i.test(wnAuthError.message)){
    f(`resend`);
    b(`This confirmation link has expired or was already used.`);
  }else b(wnAuthError.message||`Unable to complete sign-in. Please try again.`);
},[wnAuthError]),
(0,u.useEffect)(()=>{let e=!0;return c().then(t=>{e&&w(t)}).catch(()=>{e&&b(`Account sign-in is temporarily unavailable. Please try again later.`)}),()=>{e=!1}},[]),(0,u.useEffect)(()=>{e&&[`recovery`,`invite`].includes(e.type)&&f(`set-password`)},[e]),(0,u.useEffect)(()=>{let e=()=>{if(document.visibilityState===`visible`&&(!wnPending.current||wnPending.current===`provider`)){clearTimeout(T.current),wnPending.current=``,v(!1);try{let e=JSON.parse(sessionStorage.getItem(`wn_oauth_attempt`)||`null`);e&&Number.isFinite(e.startedAt)&&(S(Date.now()-e.startedAt>=3e5?`The sign-in request expired. Tap Continue with Google to start a new sign-in.`:`If sign-in did not finish, tap Continue with Google to try again.`),sessionStorage.removeItem(o))}catch{}}};return window.addEventListener(`pageshow`,e),window.addEventListener(`focus`,e),document.addEventListener(`visibilitychange`,e),()=>{clearTimeout(T.current),window.removeEventListener(`pageshow`,e),window.removeEventListener(`focus`,e),document.removeEventListener(`visibilitychange`,e)}},[]);
const wnEmail=(0,u.useRef)(null),wnStatus=(0,u.useRef)(null);
const wnEmailOnly=n===`reset`||n===`resend`;
(0,u.useEffect)(()=>{if(n===`resend`)wnEmail.current?.focus()},[n]);
(0,u.useEffect)(()=>{if(y)wnError.current?.focus()},[y]);
(0,u.useEffect)(()=>{if(n===`resend`&&x)wnStatus.current?.focus()},[n,x]);
const wnStart=kind=>{
  if(wnPending.current)return false;
  wnPending.current=kind;
  v(true);b(``);S(``);
  return true;
};
const wnFinish=()=>{wnPending.current=``;v(false)};
const wnResend=async email=>{
  if(!email){b(`Enter the email address you used to sign up.`);return}
  if(!wnStart(`resend`))return;
  try{
    const response=await fetch(`/api/_identity/resend`,{method:`POST`,headers:{"Content-Type":`application/json`},body:JSON.stringify({email}),signal:AbortSignal.timeout(20000)});
    const result=await response.json();
    if(!response.ok){b(result.msg||result.error||`Please try again shortly.`);return}
    m(email);
    S(result.message||`If your email still needs confirmation, check your inbox and spam folder for a new link.`);
  }catch(err){b(err.name===`TimeoutError`?`The request timed out. Please try again.`:`We couldn’t request a new link. Check your connection and try again.`)}
  finally{wnFinish()}
};
const wnRetrySettings=async()=>{
  if(!wnStart(`settings`))return;
  try{w(await c())}catch{b(`Could not load sign-up options. Check your connection and try again.`)}
  finally{wnFinish()}
};
const D=mode=>{if(wnPending.current)return;f(mode);b(``);S(``);wnSetShowPassword(false)};
const O=async event=>{
  event.preventDefault();
  if(!C||wnPending.current)return;
  // Read before disabling fields. Password managers may fill the native inputs
  // without firing a change event, even while provider settings are loading.
  const fields=new FormData(event.currentTarget);
  const email=String(fields.get(`email`)??``).trim();
  if(n===`resend`)return wnResend(email);
  const password=String(fields.get(`password`)??``);
  if(!wnStart(`email`))return;
  if(n!==`set-password`)m(email);
  try{
    if(n===`signup`){
      try{sessionStorage.setItem(`wn_auth_return`,E)}catch{}
      const result=await s.auth.register({email,password});
      if(C.autoconfirm&&result){window.location.replace(E);return}
      wnSetShowPassword(false);
      f(`confirm-email`);
      S(`We sent a confirmation link to ${email}. Open it within 24 hours to finish signing up. Check your spam folder if it hasn’t arrived.`);
    }else if(n===`reset`){
      await s.auth.resetPasswordRequest(email);
      S(`If an account exists for this email, reset instructions will arrive shortly.`);
    }else if(n===`set-password`){
      if(e?.type===`invite`)await r(e.token,password);
      else if(e?.type===`recovery`)await l({password});
      else throw Error(`Open the password-reset or invitation link from your email first.`);
      t();window.location.replace(E);
    }else{
      await s.auth.loginViaEmailPassword(email,password);
      window.location.replace(E);
    }
  }catch(err){
    const message=err?.message||`Unable to continue. Please try again.`;
    if(n===`login`&&/email not confirmed/i.test(message)){
      wnSetShowPassword(false);
      f(`confirm-email`);
      S(`Confirm ${email} to finish signing in. Look for the WellNest email or request a new link.`);
    }else if(n===`signup`&&/already been registered/i.test(message)){
      b(`This email is already registered. Choose Sign in to continue or reset your password.`);
    }else b(message);
  }finally{wnFinish()}
};
const k=provider=>{
  if(!wnStart(`provider`))return;
  try{
    const started=Date.now();
    s.auth.loginWithProvider(provider,E);
    // The provider writes its attempt synchronously before navigation. Add
    // only a mode to that same record, which successful callbacks also clear.
    if(n===`signup`&&provider===`google`)try{
      const attempt=JSON.parse(sessionStorage.getItem(o));
      const mode=E===a(`/pricing`,window.location.origin)?`paid`:E===a(`/dashboard`,window.location.origin)?`free`:null;
      if(mode&&attempt?.provider===provider&&Number.isSafeInteger(attempt.startedAt)&&
          attempt.startedAt>=started&&attempt.startedAt<=Date.now()&&sessionStorage.getItem(`wn_auth_return`)===E){
        sessionStorage.setItem(o,JSON.stringify({provider,startedAt:attempt.startedAt,signupMode:mode}));
      }
    }catch{}
    clearTimeout(T.current);
    T.current=setTimeout(wnFinish,8000);
  }catch{wnFinish();b(`Unable to start sign-in. Please try again.`)}
};
const wnSubmitText=wnPending.current===`provider`?`Opening sign-in…`
  :!C&&!y?`Loading…`
  :n===`signup`?(_?`Creating account…`:`Create account`)
  :n===`resend`?(_?`Sending…`:`Send confirmation email`)
  :n===`reset`?(_?`Requesting reset…`:`Send reset instructions`)
  :n===`set-password`?(_?`Saving password…`:`Save password`)
  :_?`Signing in…`:`Sign in`;
const wnAlert=y&&(0,d.jsx)(`p`,{id:`si-form-error`,ref:wnError,tabIndex:-1,role:`alert`,className:`si-alert`,children:y});
const wnFeedback=x&&(0,d.jsx)(`p`,{role:`status`,ref:wnStatus,tabIndex:-1,className:`si-status`,children:x});
let A=Object.entries(C?.providers||{}).filter(([e,t])=>t&&e!==`email`),j=C&&!C.disableSignup;let P=n===`signup`?`Create your account`:n===`confirm-email`?`Check your email`:n===`resend`?`Get a new link`:n===`reset`?`Reset your password`:n===`set-password`?`Set your password`:`Welcome back`,M=n===`signup`?`Start tracking in a calm, private space.`:n===`confirm-email`?`One more step and you're in.`:n===`resend`?`Enter the email you used to sign up. Already confirmed? Go back to sign in.`:n===`reset`?`We'll email you a link to choose a new one.`:n===`set-password`?`Choose a password to secure your account.`:`Sign in to your WellNest dashboard.`,N=(0,d.jsx)(`svg`,{width:16,height:16,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:2.2,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:(0,d.jsx)(`path`,{d:`M5 12h14M13 6l6 6-6 6`})}),G=(0,d.jsxs)(`svg`,{width:18,height:18,viewBox:`0 0 48 48`,"aria-hidden":`true`,children:[(0,d.jsx)(`path`,{fill:`#FFC107`,d:`M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z`}),(0,d.jsx)(`path`,{fill:`#FF3D00`,d:`M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z`}),(0,d.jsx)(`path`,{fill:`#4CAF50`,d:`M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z`}),(0,d.jsx)(`path`,{fill:`#1976D2`,d:`M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z`})]});return(0,d.jsxs)(`main`,{className:`si-page`,children:[(0,d.jsx)(`div`,{className:`si-ambient si-ambient-one`,"aria-hidden":`true`}),(0,d.jsx)(`div`,{className:`si-ambient si-ambient-two`,"aria-hidden":`true`}),(0,d.jsx)(`div`,{className:`si-grain`,"aria-hidden":`true`}),(0,d.jsxs)(`header`,{className:`si-container si-nav`,children:[(0,d.jsxs)(`a`,{href:`/`,className:`si-brand`,"aria-label":`WellNest home`,children:[(0,d.jsx)(`img`,{src:`/wellnest-website/landing/homebeta-header-mark.webp`,alt:``,width:`34`,height:`34`}),(0,d.jsx)(`span`,{children:`wellnest`})]}),(0,d.jsx)(`a`,{href:`/`,className:`si-nav-link`,children:`Back to home`})]}),(0,d.jsxs)(`div`,{className:`si-container si-main`,children:[(0,d.jsxs)(`i`,{className:`si-waves`,hidden:!0,"aria-hidden":`true`,children:[(0,d.jsx)(`i`,{}),(0,d.jsx)(`i`,{}),(0,d.jsx)(`i`,{})]}),(0,d.jsxs)(`section`,{className:`si-intro`,children:[(0,d.jsxs)(`p`,{className:`si-eyebrow`,children:[(0,d.jsx)(`span`,{className:`si-eyebrow-dot`,"aria-hidden":`true`}),`Your WellNest account`]}),(0,d.jsxs)(`p`,{className:`si-display`,children:[`Your health, `,(0,d.jsx)(`em`,{children:`in one calm place.`})]}),(0,d.jsx)(`p`,{className:`si-lead`,children:`Keep your symptoms, flares, daily medications, appointments and medical costs organised — wherever you feel at home, and ready for your next specialist visit.`}),(0,d.jsxs)(`ul`,{className:`si-chips`,"aria-label":`What you can track`,children:[(0,d.jsx)(`li`,{children:`Symptoms & flares`}),(0,d.jsx)(`li`,{children:`Medications`}),(0,d.jsx)(`li`,{children:`Appointments`}),(0,d.jsx)(`li`,{children:`Reports`})]})]}),(0,d.jsxs)(`div`,{className:`si-card`,children:[(0,d.jsxs)(`div`,{className:`si-card-top`,"aria-hidden":`true`,children:[(0,d.jsxs)(`span`,{className:`si-dots`,children:[(0,d.jsx)(`span`,{}),(0,d.jsx)(`span`,{}),(0,d.jsx)(`span`,{})]}),(0,d.jsx)(`span`,{children:`Private & secure`})]}),(0,d.jsxs)(`div`,{className:`si-card-body`,children:[(0,d.jsx)(`h1`,{className:`si-title`,children:P}),(0,d.jsx)(`p`,{className:`si-sub`,children:M}),n===`signup`&&wnFeedback,[`login`,`signup`].includes(n)&&A.length>0&&(0,d.jsxs)(`div`,{className:`si-providers`,children:[A.map(([e])=>(0,d.jsxs)(`button`,{type:`button`,disabled:_,onClick:()=>k(e),className:`si-btn-outline`,children:[e===`google`&&G,`Continue with `,e===`github`?`GitHub`:e[0].toUpperCase()+e.slice(1)]},e)),(0,d.jsx)(`p`,{className:`si-divider`,children:`Or use your email`})]}),
n!==`confirm-email`&&(0,d.jsxs)(`form`,{
  method:`post`,autoComplete:`on`,onSubmit:O,className:`si-form`,"aria-busy":_,"aria-describedby":y?`si-form-error`:undefined,children:[
  n!==`set-password`&&(0,d.jsxs)(`label`,{className:`si-field`,htmlFor:`si-email`,children:[
    `Email`,(0,d.jsx)(`input`,{
      id:`si-email`,name:`email`,type:`email`,required:true,autoComplete:`email`,inputMode:`email`,
      ref:wnEmail,enterKeyHint:wnEmailOnly?`go`:`next`,autoCapitalize:`none`,autoCorrect:`off`,spellCheck:false,
      defaultValue:p,disabled:_,className:`si-input`,placeholder:`you@example.com`
    })
  ]}),
  !wnEmailOnly&&(0,d.jsxs)(`label`,{className:`si-field`,htmlFor:`si-password`,children:[
    n===`set-password`?`New password`:`Password`,(0,d.jsx)(`input`,{
      id:`si-password`,name:`password`,type:wnShowPassword?`text`:`password`,
      minLength:n===`login`?undefined:8,required:true,autoComplete:n===`login`?`current-password`:`new-password`,
      "aria-describedby":n===`login`?undefined:`si-password-hint`,enterKeyHint:`go`,
      autoCapitalize:`none`,autoCorrect:`off`,spellCheck:false,disabled:_,className:`si-input`
    },n)
  ]}),
  !wnEmailOnly&&(0,d.jsxs)(`div`,{className:`si-password-tools`,children:[
    n!==`login`&&(0,d.jsx)(`span`,{id:`si-password-hint`,className:`si-password-hint`,children:`Use at least 8 characters for your password.`}),
    (0,d.jsx)(`button`,{type:`button`,disabled:_,className:`si-link si-password-toggle`,"aria-controls":`si-password`,
      onClick:()=>wnSetShowPassword(!wnShowPassword),children:wnShowPassword?`Hide password`:`Show password`})
  ]}),
  wnAlert,
  (0,d.jsxs)(`button`,{type:`submit`,disabled:_||!C,className:`si-btn-primary`,children:[
    (0,d.jsx)(`span`,{"aria-live":`polite`,children:wnSubmitText}),
    (0,d.jsx)(`span`,{className:`si-btn-circle`,"aria-hidden":`true`,children:N})
  ]})
]}),
n===`confirm-email`&&(0,d.jsxs)(`div`,{className:`si-links`,children:[(0,d.jsx)(`button`,{type:`button`,className:`si-link`,disabled:_,onClick:()=>wnResend(p),children:_?`Sending…`:`Resend confirmation email`}),(0,d.jsx)(`button`,{type:`button`,className:`si-link`,disabled:_,onClick:()=>D(`signup`),children:`Change email address`})]}),!C&&y&&(0,d.jsx)(`button`,{type:`button`,className:`si-btn-outline`,disabled:_,onClick:wnRetrySettings,children:`Retry loading sign-up options`}),n===`confirm-email`&&wnAlert,n!==`signup`&&wnFeedback,(0,d.jsxs)(`div`,{className:`si-links`,children:[(n!==`login`||j)&&(0,d.jsx)(`button`,{type:`button`,disabled:_,onClick:()=>D(n===`login`?`signup`:`login`),className:`si-link`,children:n===`login`?`Create an account`:`Back to sign in`}),n===`login`&&(0,d.jsx)(`button`,{type:`button`,disabled:_,onClick:()=>D(`reset`),className:`si-link`,children:`Forgot password?`}),
(n===`login`||n===`signup`)&&(0,d.jsx)(`button`,{
  type:`button`,disabled:_||!C,onClick:()=>D(`resend`),className:`si-link`,children:`Need a new confirmation email?`
})]})]}),(0,d.jsxs)(`p`,{className:`si-legal`,children:[(0,d.jsx)(`a`,{href:`/PrivacyPolicy`,children:`Privacy`}),(0,d.jsx)(`span`,{"aria-hidden":`true`,children:`·`}),(0,d.jsx)(`a`,{href:`/TermsOfService`,children:`Terms`})]})]})]})]})}export{f as default};
