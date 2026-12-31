// Exercise the shipped account component with native form entries, deliberately
// skipping change events to model a password manager that fills fields silently.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { stripBase } from '../cloudflare/sitepaths.js';

const js = readFileSync(new URL('../assets/signin-a7102026-calendar-20261107-wn2.js', import.meta.url), 'utf8');
const component = js.slice(js.indexOf('function f()'), js.indexOf('export{f as default}'));
const app = stripBase(readFileSync(new URL('../assets/index-calendar-20261117-wn3.js', import.meta.url), 'utf8'));
const safeReturn = app.match(/function Bo\(e,t\)\{try\{let n=new URL\(e\|\|`\/dashboard`,t\)[\s\S]*?(?=function Vo\()/)?.[0];
const provider = app.match(/loginWithProvider:(\(e,t\)=>\{let n=Go\(e,window.location.origin\)[^]*?\}),loginViaEmailPassword:/)?.[1];
const signup = '/signup?free=1&from_url=%2Fdashboard';
const paid = '/login?mode=signup&from_url=%2Fpricing';
const entries = { email:'  filled@example.test ', password:'  private input  ' };

function nodes(tree) {
  if (Array.isArray(tree)) return tree.flatMap(nodes);
  return tree?.type ? [tree, ...nodes(tree.children)] : [];
}
const find = (tree, type) => nodes(tree).find(el => el.type === type);
const field = (tree, name) => nodes(tree).find(el => el.name === name);
const button = (tree, text) => nodes(tree).find(el => el.type === 'button' && el.children === text);
const submit = (tree, values) => find(tree, 'form').onSubmit({ preventDefault() {}, currentTarget:values });

async function page(path, overrides = {}) {
  const calls = [], state = [], effects = [], listeners = {}, session = overrides.session || new Map();
  const requests = [], focused = [], rewrites = [];
  let index, mounted = false;
  const hooks = {
    useState(initial) {
      const i = index++;
      if (!mounted) state[i] = typeof initial === 'function' ? initial() : initial;
      return [state[i], value => { state[i] = value; }];
    },
    useRef(initial) { return hooks.useState({ current:initial })[0]; },
    useEffect(fn, deps) {
      const i = index++;
      if (!mounted || deps.some((item,j) => !Object.is(item,state[i][j]))) effects.push(fn);
      state[i] = deps;
    },
  };
  const jsx = (tag, props, key) => {
    if (props.ref) props.ref.current = { focus:() => focused.push(props.id || props.role) };
    return { ...props, type:tag, inputType:props.type, key };
  };
  const location = new URL(path, 'https://wellnest.services');
  location.replace = url => calls.push(['redirect',url]);
  location.assign = url => calls.push(['navigate',url]);
  const history = { state:{}, replaceState(_state,_title,url) {
    rewrites.push(url);
    location.href = new URL(url,location).href;
  } };
  const sessionStorage = {
    getItem:key => session.get(key) ?? null, setItem:(k,v) => session.set(k,v), removeItem:key => session.delete(key)
  };
  const auth = {
    register: async ({email,password}) => calls.push(['register',email,password]),
    loginViaEmailPassword: async (...args) => calls.push(['login',...args]),
    resetPasswordRequest: async email => calls.push(['reset',email]),
    loginWithProvider: (...args) => calls.push(['provider',...args]),
    ...overrides.auth,
  };
  // Exercise the actual URL validator and current-tab account handoff while
  // substituting an inert provider URL and recording navigation in memory.
  let validate = from => from || '/dashboard';
  if (overrides.provider) {
    assert.ok(safeReturn && provider);
    validate = runInNewContext(safeReturn + ';Bo', {URL});
    auth.loginWithProvider = runInNewContext('(' + provider + ')', {
      Bo:validate, Wo:'wn_oauth_attempt', sessionStorage, window:{ location }, Go:() => 'https://example.test/google'
    });
  }
  const render = runInNewContext(component + '; f', {
    u:hooks, d:{ jsx, jsxs:jsx }, s:{ auth }, URLSearchParams, AbortSignal,
    i:() => ({ authCallback:overrides.callback, authError:overrides.authError, clearAuthCallback:() => calls.push(['clear']) }),
    a:validate, c:async () => ({ providers:{google:true}, autoconfirm:false }),
    l:async ({password}) => calls.push(['save',password]), r:async (...args) => calls.push(['invite',...args]),
    o:'wn_oauth_attempt', clearTimeout() {}, setTimeout() {},
    document:{ visibilityState:'visible', addEventListener:(name,fn) => { listeners[name] = fn; } },
    window:{ location, history, addEventListener:(name,fn) => { listeners[name] = fn; } },
    sessionStorage,
    localStorage:{ removeItem() {} },
    FormData:class extends Map { constructor(form) { super(Object.entries(form)); } },
    fetch:async (url, options) => {
      calls.push(['resend',url,JSON.parse(options.body).email]);
      requests.push({ url, method:options.method, body:JSON.parse(options.body) });
      if (overrides.resend) return overrides.resend();
      return Response.json({message:'Check your inbox.'});
    },
  });
  const draw = () => {
    index = 0;
    const tree = render();
    mounted = true;
    for (const effect of effects.splice(0)) effect();
    return tree;
  };
  draw();
  await Promise.resolve();
  return { draw, calls, session, listeners, requests, focused, rewrites };
}

test('signup exposes named inputs, password guidance and visibility before the submit button', async () => {
  const { draw } = await page(signup);
  const view = draw(), form = find(view,'form');
  const email = field(form,'email'), password = field(form,'password');
  assert.equal(form.method,'post');
  assert.equal(email.autoComplete,'email');
  assert.equal(email.inputMode,'email');
  assert.equal(email.enterKeyHint,'next');
  assert.equal(password.autoComplete,'new-password');
  assert.equal(password.minLength,8);
  assert.equal(password.inputType,'password');
  for (const input of [email,password]) {
    assert.equal(input.required,true);
    assert.ok(nodes(form).some(node => node.htmlFor === input.id));
    assert.equal(input.value,undefined, 'provider settings and rerenders must not overwrite native autofill');
  }
  const children = nodes(form), show = button(form,'Show password');
  const hint = children.find(el => el.id === password['aria-describedby']);
  assert.match(hint.children,/8 characters/);
  const submitAt = children.findIndex(el => el.inputType === 'submit');
  assert.ok(submitAt > children.indexOf(show) && submitAt > children.indexOf(hint));
  assert.equal(show.inputType,'button');
  assert.equal(show['aria-controls'],password.id);
  show.onClick();
  assert.equal(field(draw(),'password').inputType,'text');
  button(draw(),'Back to sign in').onClick();
  assert.equal(field(draw(),'password').inputType,'password');
  assert.notEqual(field(draw(),'password').key,password.key,'mode switch remounts the password input');
});

test('autofilled signups keep the email for confirmation and the intended dashboard or pricing return', async () => {
  for (const [path, expected] of [[signup,'/dashboard'],[paid,'/pricing']]) {
    const { draw, calls, session } = await page(path);
    await submit(draw(),entries);
    assert.deepEqual(calls,[['register','filled@example.test',entries.password]]);
    assert.equal(session.get('wn_auth_return'),expected);
    assert.equal(find(draw(),'h1').children,'Check your email');
    assert.equal(find(draw(),'form'),undefined);
    await button(draw(),'Resend confirmation email').onClick();
    assert.deepEqual(calls.at(-1),['resend','/api/_identity/resend','filled@example.test']);
    button(draw(),'Change email address').onClick();
    assert.equal(field(draw(),'email').defaultValue,'filled@example.test');
  }
});

test('a second tap or returning to the tab cannot repeat a pending signup, and errors permit retry', async () => {
  const pending = Promise.withResolvers();
  let count = 0;
  const { draw, listeners } = await page(signup,{ auth:{ register:() => { count++; return pending.promise; } } });
  const view = draw(), first = submit(view,entries);
  listeners.focus(); listeners.visibilitychange();
  await submit(view,entries);
  assert.equal(count,1);
  assert.equal(find(draw(),'form')['aria-busy'],true);
  assert.equal(field(draw(),'email').disabled,true);
  pending.reject(new Error('Please try again shortly.'));
  await first;
  const form = find(draw(),'form');
  const error = nodes(form).find(el => el.role === 'alert');
  assert.equal(error.id,form['aria-describedby']);
  assert.equal(error.tabIndex,-1);
  assert.equal(error.children,'Please try again shortly.');
  assert.equal(form['aria-busy'],false);
  assert.equal(field(form,'password').disabled,false);
});

test('login, reset, recovery and invite use the current form values and preserve password spaces', async () => {
  const { draw, calls } = await page('/login?from_url=%2Fpricing');
  assert.equal(field(draw(),'password').autoComplete,'current-password');
  assert.equal(field(draw(),'password').minLength,undefined);
  await submit(draw(),entries);
  assert.deepEqual(calls,[['login','filled@example.test',entries.password],['redirect','/pricing']]);
  button(draw(),'Forgot password?').onClick();
  assert.equal(field(draw(),'password'),undefined);
  await submit(draw(),{ email:entries.email });
  assert.deepEqual(calls.at(-1),['reset','filled@example.test']);
  for (const type of ['invite','recovery']) {
    const flow = await page('/login',{ callback:{ type,token:'mock' } });
    assert.equal(field(flow.draw(),'email'),undefined);
    assert.equal(field(flow.draw(),'password').minLength,8);
    await submit(flow.draw(),{ password:entries.password });
    assert.deepEqual(flow.calls,[type==='invite' ? ['invite','mock',entries.password] : ['save',entries.password],['clear'],['redirect','/dashboard']]);
  }
});

test('unconfirmed login offers resend without sending anything until requested', async () => {
  const auth = { loginViaEmailPassword:async () => { throw new Error('invalid_grant: Email not confirmed'); } };
  const { draw, calls } = await page('/login',{ auth });
  await submit(draw(),entries);
  assert.equal(calls.length,0);
  assert.equal(find(draw(),'h1').children,'Check your email');
  await button(draw(),'Resend confirmation email').onClick();
  assert.deepEqual(calls,[['resend','/api/_identity/resend','filled@example.test']]);
});

test('expired and previously used confirmation links offer email-only recovery without re-registering', async () => {
  for (const message of [
    'This confirmation link is invalid or has expired. Please sign up again to get a new one.',
    'This confirmation link has expired or was already used. Request a new email or sign in if you’ve already confirmed.'
  ]) {
    const { draw, calls, focused, requests } = await page('/login#confirmation_token=fictional', { authError:{ message } });
    const view = draw(), form = find(view,'form'), email = field(form,'email');
    assert.equal(find(view,'h1').children,'Get a new link');
    assert.equal(email.defaultValue,'');
    assert.equal(email.required,true);
    assert.equal(email.inputType,'email');
    assert.equal(email.enterKeyHint,'go');
    assert.equal(field(form,'password'),undefined);
    assert.equal(button(view,'Show password'),undefined);
    assert.ok(nodes(form).some(item => item.children === 'Send confirmation email'));
    const alert = nodes(form).find(item => item.role === 'alert');
    assert.match(alert.children,/expired or was already used/);
    assert.equal(form['aria-describedby'],alert.id);
    assert.equal(focused.at(-1),alert.id);
    assert.deepEqual(calls,[]);
    // Even a password manager filling extra fields cannot add them to this request.
    await submit(view,entries);
    assert.deepEqual(requests,[{url:'/api/_identity/resend',method:'POST',body:{email:'filled@example.test'}}]);
    assert.deepEqual(calls,[['resend','/api/_identity/resend','filled@example.test']]);
    const done = draw(), status = nodes(done).find(item => item.role === 'status');
    assert.equal(status.children,'Check your inbox.');
    assert.equal(status.tabIndex,-1);
    assert.equal(focused.at(-1),'status');
    assert.ok(!nodes(done).some(item => item.role === 'alert'));
    button(done,'Back to sign in').onClick();
    assert.equal(field(draw(),'email').defaultValue,'filled@example.test');
    assert.equal(field(draw(),'password').autoComplete,'current-password');
  }
});

test('a lost email can be requested from either account tab, with no automatic send', async () => {
  for (const path of ['/login',signup,paid]) {
    const { draw, calls, focused } = await page(path);
    const start = button(draw(),'Need a new confirmation email?');
    assert.equal(start.inputType,'button');
    start.onClick();
    const view = draw();
    assert.equal(focused.at(-1),'si-email');
    assert.equal(field(view,'password'),undefined);
    await submit(view,{ email:'   ' });
    assert.ok(nodes(draw()).some(item => item.role === 'alert'));
    button(draw(),'Back to sign in').onClick();
    assert.equal(find(draw(),'h1').children,'Welcome back');
    assert.deepEqual(calls,[]);
  }
});

test('resend is single-flight, explains throttling and allows retry after an error', async () => {
  const pending = Promise.withResolvers();
  let attempts = 0;
  const { draw, requests, listeners } = await page('/login', { resend:() => {
    if (!attempts++) return pending.promise;
    return Response.json({message:'If this email has an unconfirmed account, look for a new link.'});
  } });
  button(draw(),'Need a new confirmation email?').onClick();
  const view = draw(), first = submit(view,entries);
  listeners.focus(); listeners.visibilitychange();
  await submit(view,entries);
  assert.equal(requests.length,1);
  assert.equal(find(draw(),'form')['aria-busy'],true);
  assert.equal(button(draw(),'Back to sign in').disabled,true);
  pending.resolve(Response.json({msg:'Please wait a few minutes.'},{status:429}));
  await first;
  const retry = draw();
  assert.equal(field(retry,'email').disabled,false);
  assert.equal(nodes(retry).find(el => el.role === 'alert').children,'Please wait a few minutes.');
  await submit(retry,entries);
  assert.equal(requests.length,2);
  assert.match(nodes(draw()).find(el => el.role === 'status').children,/If this email/);
});

test('unrelated authentication errors never trigger confirmation recovery', async () => {
  for (const message of ['This recovery link has expired.', 'Google sign-in was cancelled.', 'Unable to sign in.']) {
    const { draw, calls } = await page('/login',{authError:{message}});
    assert.equal(find(draw(),'h1').children,'Welcome back');
    assert.equal(field(draw(),'password').autoComplete,'current-password');
    assert.equal(nodes(draw()).find(el => el.role === 'alert').children,message);
    assert.deepEqual(calls,[]);
  }
});

test('Google continues to the original plan return without submitting email fields', async () => {
  const { draw, calls } = await page(paid);
  const google = nodes(draw()).find(el => el.type === 'button' && el.children.includes('Google'));
  google.onClick();
  assert.deepEqual(calls,[['provider','google','/pricing']]);
});

const googleButton = view => nodes(view).find(el => el.type === 'button' && el.children.includes('Google'));
const failure = (reason='Google sign-in was cancelled.',code='access_denied') =>
  '/login#' + new URLSearchParams({error:code,error_description:reason});
const attempt = (changes={},target='https://wellnest.services/dashboard') => new Map([
  ['wn_oauth_attempt',JSON.stringify({provider:'google',signupMode:'free',startedAt:Date.now(),...changes})],
  ['wn_auth_return',target],
]);

test('Google signup failures offer a manual retry or email and retain the original plan destination', async () => {
  for (const [path, mode, target] of [[signup,'free','/dashboard'],[paid,'paid','/pricing']]) {
    for (const callback of [
      failure(), failure('Sign-in expired. Please try again.'),
      failure("Google sign-in didn't work. Please try again.",'server_error')
    ]) {
      const start = await page(path,{provider:true});
      googleButton(start.draw()).onClick();
      const { session } = start;
      const record = JSON.parse(session.get('wn_oauth_attempt'));
      assert.deepEqual(record,{provider:'google',startedAt:record.startedAt,signupMode:mode});
      assert.equal(session.size,2);
      const expected = 'https://wellnest.services' + target;
      assert.equal(session.get('wn_auth_return'),expected);
      const retry = await page(callback,{session,provider:true});
      retry.listeners.focus();
      const view = retry.draw(), status = nodes(view).find(item => item.role === 'status');
      assert.equal(find(view,'h1').children,'Create your account');
      assert.equal(field(view,'email').defaultValue,'');
      assert.equal(field(view,'password').autoComplete,'new-password');
      assert.match(status.children,/Google sign-up didn’t finish.*email/);
      assert.ok(nodes(view).indexOf(status) < nodes(view).indexOf(googleButton(view)));
      assert.deepEqual(retry.calls,[]);
      assert.deepEqual(retry.rewrites,[mode==='paid' ? paid : '/login?mode=signup&from_url=%2Fdashboard&free=1']);
      assert.equal(session.size,0,'consume the failed attempt');
      const replay = await page(callback,{session,provider:true});
      assert.equal(find(replay.draw(),'h1').children,'Welcome back');
      if (callback === failure()) {
        await submit(view,entries);
        assert.deepEqual(retry.calls,[['register','filled@example.test',entries.password]]);
        assert.equal(session.get('wn_auth_return'),expected);
      } else {
        googleButton(view).onClick();
        assert.deepEqual(retry.calls,[['navigate','https://example.test/google']]);
        assert.equal(JSON.parse(session.get('wn_oauth_attempt')).signupMode,mode);
        assert.equal(session.get('wn_auth_return'),expected);
      }
    }
  }
});

test('Google retry requires a fresh matching signup and an exact failure callback', async () => {
  for (const [path,session] of [
    [failure(),new Map()], [failure(),attempt({signupMode:undefined})],
    [failure(),attempt({provider:'github'})], [failure(),attempt({startedAt:Date.now()-300000})],
    [failure(),attempt({startedAt:Date.now()+60000})], [failure(),attempt({startedAt:String(Date.now())})],
    [failure(),attempt({},'https://wellnest.services/pricing')],
    [failure(),attempt({},'https://example.test/dashboard')],
    [failure(),new Map([['wn_oauth_attempt','malformed']])],
    [failure('Unexpected user input'),attempt()], [failure('Google sign-in was cancelled.','server_error'),attempt()],
    [failure()+'&extra=unexpected',attempt()], [failure()+'&access_token=fictional',attempt()],
    [failure().replace('/login','/login?from_url=%2Fpricing'),attempt()],
    ['/login#recovery_token=fictional',attempt()], ['/login',attempt()]
  ]) {
    const { draw, calls, rewrites } = await page(path,{session,provider:true});
    const view = draw();
    assert.equal(find(view,'h1').children,'Welcome back');
    assert.equal(field(view,'password').autoComplete,'current-password');
    assert.ok(!nodes(view).some(item => ['status','alert'].includes(item.role)));
    assert.deepEqual(calls,[]);
    assert.deepEqual(rewrites,[]);
  }
});

test('ordinary Google login and unrelated return paths cannot create signup recovery state', async () => {
  for (const path of ['/login','/signup?from_url=%2Fappointments']) {
    const start = await page(path,{provider:true});
    googleButton(start.draw()).onClick();
    const record = JSON.parse(start.session.get('wn_oauth_attempt'));
    assert.deepEqual(record,{provider:'google',startedAt:record.startedAt});
    const back = await page(failure(),{provider:true,session:start.session});
    assert.equal(find(back.draw(),'h1').children,'Welcome back');
    assert.deepEqual(back.rewrites,[]);
  }
  const recovery = await page(failure(),{provider:true,session:attempt(),callback:{type:'recovery'}});
  assert.equal(find(recovery.draw(),'h1').children,'Set your password');
  assert.deepEqual(recovery.rewrites,[]);
});
