// Exercise the shipped account component with native form entries, deliberately
// skipping change events to model a password manager that fills fields silently.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

const js = readFileSync(new URL('../assets/signin-a7102026-calendar-20261107-wn2.js', import.meta.url), 'utf8');
const component = js.slice(js.indexOf('function f()'), js.indexOf('export{f as default}'));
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
  const calls = [], state = [], effects = [], listeners = {}, session = new Map();
  let index, mounted = false;
  const hooks = {
    useState(initial) {
      const i = index++;
      if (!mounted) state[i] = typeof initial === 'function' ? initial() : initial;
      return [state[i], value => { state[i] = value; }];
    },
    useRef(initial) { return hooks.useState({ current:initial })[0]; },
    useEffect(fn) { if (!mounted) effects.push(fn); },
  };
  const jsx = (tag, props, key) => ({ ...props, type:tag, inputType:props.type, key });
  const location = new URL(path, 'https://wellnest.services');
  location.replace = url => calls.push(['redirect',url]);
  const auth = {
    register: async ({email,password}) => calls.push(['register',email,password]),
    loginViaEmailPassword: async (...args) => calls.push(['login',...args]),
    resetPasswordRequest: async email => calls.push(['reset',email]),
    loginWithProvider: (...args) => calls.push(['provider',...args]),
    ...overrides.auth,
  };
  const render = runInNewContext(component + '; f', {
    u:hooks, d:{ jsx, jsxs:jsx }, s:{ auth }, URLSearchParams, AbortSignal,
    i:() => ({ authCallback:overrides.callback, clearAuthCallback:() => calls.push(['clear']) }),
    a:from => from || '/dashboard', c:async () => ({ providers:{google:true}, autoconfirm:false }),
    l:async ({password}) => calls.push(['save',password]), r:async (...args) => calls.push(['invite',...args]),
    o:'wn_oauth_attempt', clearTimeout() {}, setTimeout() {},
    document:{ visibilityState:'visible', addEventListener:(name,fn) => { listeners[name] = fn; } },
    window:{ location, addEventListener:(name,fn) => { listeners[name] = fn; } },
    sessionStorage:{ getItem:key => session.get(key), setItem:(k,v) => session.set(k,v), removeItem:key => session.delete(key) },
    localStorage:{ removeItem() {} },
    FormData:class extends Map { constructor(form) { super(Object.entries(form)); } },
    fetch:async (url, options) => {
      calls.push(['resend',url,JSON.parse(options.body).email]);
      return Response.json({message:'Check your inbox.'});
    },
  });
  const draw = () => { index = 0; return render(); };
  draw(); mounted = true;
  for (const effect of effects) effect();
  await Promise.resolve();
  return { draw, calls, session, listeners };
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

test('Google continues to the original plan return without submitting email fields', async () => {
  const { draw, calls } = await page(paid);
  const google = nodes(draw()).find(el => el.type === 'button' && el.children.includes('Google'));
  google.onClick();
  assert.deepEqual(calls,[['provider','google','/pricing']]);
});
