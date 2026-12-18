import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

const read = file => readFileSync(new URL(file, import.meta.url), 'utf8');
const pricing = '/wellnest-website/pricing';

test('homepage free CTAs open pricing and paid checkout remains available', () => {
  const bundle = read('../assets/index-calendar-20261117-wn3.js');
  for (const file of ['../index.html', '../404.html']) {
    const html = read(file);
    assert.ok(html.includes(`class="hb-nav-cta" href="${pricing}"`), `${file}: nav pricing route`);
    for (const style of ['lime', 'white', 'dark']) {
      assert.ok(html.includes(`href="${pricing}" class="hb-button hb-button-${style}"`), `${file}: ${style} free CTA`);
    }
    assert.ok(html.includes(`href="${pricing}" tabindex="-1">Sign up</a>`));
  }
  assert.equal((bundle.match(/className:`hb-nav-cta`,href:`\/pricing`/g) || []).length, 3);
  assert.match(bundle, /href:`\/pricing`,className:`hb-button hb-button-lime`/);
  assert.match(bundle, /href:`\/pricing`,className:`hb-button hb-button-dark`/);
  assert.ok(bundle.includes('/login?mode=signup&from_url=%2Fpricing'), 'paid checkout keeps its pricing return route');
  assert.ok(read('../assets/wn-pricing-section-20261212a.js').includes('class="wn-price-cta" href="${base}/pricing"'));
  assert.ok(read('../assets/wn-offers-cards-20261211a.js').includes("['Start free', '/pricing']"));
});

test('homepage and pricing use the requested free trial label', () => {
  const bundle = read('../assets/index-calendar-20261117-wn3.js');
  for (const page of ['../index.html', '../404.html']) {
    assert.ok(read(page).includes(' 30 day free trial</span>'));
  }
  for (const page of ['../pricing.html', '../pricing/index.html']) {
    assert.ok(read(page).includes('<strong>30 day free trial</strong>'));
  }
  assert.ok(bundle.includes('children:`30 day free trial`'));
  assert.ok(bundle.includes('` 30 day free trial`'));
});

test('paid-term period detection matches the rendered pricing plan names', () => {
  const names = [...read('../pricing.html').matchAll(/<[^>]*class="[^"]*\bplan-name\b[^"]*"[^>]*>([^<]+)/g)].map(match => match[1]);
  assert.deepEqual(names, ['Yearly', 'Monthly']);
  const source = read('../assets/wn-landing-boost-20261211.js');
  assert.ok(source.includes("?.textContent.trim().toLowerCase() === 'yearly'"));
  assert.deepEqual(names.map(name => name.trim().toLowerCase() === 'yearly' ? 'yearly' : 'monthly'), ['yearly', 'monthly']);
});

test('post-trial copy states Free-plan access without a blanket retention promise', () => {
  const pricing = read('../assets/wn-pricing-section-20261212a.js');
  const boost = read('../assets/wn-landing-boost-20261211.js');
  assert.doesNotMatch(pricing, /WellNest Free|class="wn-price-(copy|zero|preview)"/);
  assert.equal(pricing.split('class="wn-price-card"').length - 1, 1);
  assert.ok(pricing.includes('WellNest Premium'));
  assert.ok(pricing.includes('Your account stays Free unless you subscribe.'));
  assert.ok(pricing.includes('Keep logging symptoms with the Free plan.'));
  assert.ok(boost.includes('Keep logging symptoms with the Free plan.'));
  assert.doesNotMatch(`${pricing}\n${boost}`, /records are retained while your account is active|Keep existing records while your account is active/);
});

test('cloud backup is opt-in by default and account restore is the explicit enable path', () => {
  const dashboard = read('../assets/dashboardbeta-calendar-20261107-wn2.js');
  const signupPage = read('../assets/signin-a7102026-calendar-20261107-wn2.js');
  const worker = read('../cloudflare/worker.js');
  assert.ok(dashboard.includes("localStorage.getItem(`wn-cloud-sync-enabled`)===`1`"));
  assert.ok(dashboard.includes("localStorage.setItem(`wn-cloud-sync-enabled`,e?`1`:`0`)"));
  assert.ok(dashboard.includes("localStorage.setItem(`wn-cloud-sync-enabled`,`1`)"));
  assert.doesNotMatch(signupPage, /wn-cloud-sync-enabled/);
  assert.ok(worker.includes("if(storage.getItem('wn-cloud-sync-enabled')!=='1')throw Error('Enable cloud backup before syncing.')"));
});

test('landing backup copy links to the privacy policy without promising disable or deletion behavior', () => {
  const source = read('../assets/wn-pricing-section-20261212a.js');
  const copies = [
    source,
    read('../index.html'),
    read('../404.html'),
    read('../assets/index-calendar-20261117-wn3.js'),
  ].join('\n');
  assert.match(source, /Optional cloud backup in Settings can sync supported records to your WellNest account when enabled\./);
  assert.match(copies, /Privacy Policy/);
  assert.doesNotMatch(copies, /Turning it off stops syncing|previously synced account backups are not deleted/);
});

test('changing the landing price toggle keeps the CTA on pricing without plan analytics', () => {
  const events = [];
  const handlers = new Map();
  const element = () => ({
    textContent: '',
    setAttribute() {},
    addEventListener(type, callback) { handlers.set(type, callback); },
  });
  const buttons = ['monthly', 'yearly'].map(plan => ({
    dataset: { plan },
    setAttribute() {},
    addEventListener(type, callback) { this.onClick = callback; },
  }));
  const controls = new Map([
    ['.wn-price-amount strong', element()],
    ['.wn-price-amount span', element()],
    ['.wn-price-amount', element()],
    ['.wn-price-note', element()],
    ['.wn-price-cta', { href: '', addEventListener(type, callback) { handlers.set(type, callback); } }],
  ]);
  const section = {
    setAttribute() {},
    querySelector(selector) { return controls.get(selector) || null; },
    querySelectorAll(selector) { return selector === '.wn-price-toggle button' ? buttons : []; },
  };
  const anchor = { before(node) { document.pricing = node; } };
  const heroActions = { after() {} };
  const document = {
    documentElement: {},
    head: { append() {} },
    pricing: null,
    getElementById(id) {
      if (id === 'homebeta') return {};
      if (id === 'wn-pricing') return this.pricing;
      return null;
    },
    createElement(tag) {
      if (tag === 'details') {
        const children = new Map(['summary', '.wn-start-body'].map(key =>
          [key, { addEventListener() {} }]));
        return { querySelector: key => children.get(key) };
      }
      return tag === 'section' ? section : element();
    },
    querySelector(selector) {
      if (selector === '#homebeta .hb-hero-ctas') return heroActions;
      if (selector === '#homebeta #hb-ember') return anchor;
      return null;
    },
    querySelectorAll() { return []; },
  };
  class FakeMutationObserver {
    constructor(callback) { this.callback = callback; }
    observe() {}
  }
  const window = { gtag: (...args) => events.push(args) };
  runInNewContext(read('../assets/wn-pricing-section-20261212a.js'), {
    document,
    location: { pathname: '/', hash: '' },
    window,
    MutationObserver: FakeMutationObserver,
  });

  const cta = controls.get('.wn-price-cta');
  assert.equal(cta.href, '/pricing');
  buttons.find(button => button.dataset.plan === 'yearly').onClick();
  assert.equal(cta.href, '/pricing');
  assert.doesNotMatch(cta.href, /plan=/);
  handlers.get('click')?.();
  assert.deepEqual(events, []);
});

class FakeNode {
  constructor(document, textContent) {
    this.document = document;
    this.value = textContent;
  }

  get textContent() { return this.value; }
  set textContent(value) {
    this.value = value;
    this.document.mutations.push({ type: 'childList', target: this });
  }
}

function makePricingPage(document) {
  const cards = ['Yearly', 'Monthly'].map(nameText => {
    const note = new FakeNode(document, 'Old plan terms');
    const name = { textContent: nameText };
    return {
      note,
      querySelector(selector) {
        if (selector === '.plan-fine-print') return note;
        if (selector === '.plan-name') return name;
        return null;
      },
    };
  });
  const pricingNote = new FakeNode(document, 'Old pricing terms');
  return {
    pricingNote,
    cards,
    querySelector(selector) {
      if (selector === '.pricing-grid') return null;
      if (selector === '.pricing-note') return pricingNote;
      return null;
    },
    querySelectorAll(selector) { return selector === '.plan-card' ? cards : []; },
  };
}

test('paid terms observer settles and updates pricing after SPA route remounts', () => {
  const document = {
    documentElement: {},
    mutations: [],
    observers: [],
    page: null,
    querySelector(selector) { return selector === '.wp-pricing' ? this.page : null; },
    drain(limit = 100) {
      let delivered = 0;
      while (this.mutations.length && delivered < limit) {
        const mutation = this.mutations.shift();
        for (const observer of this.observers) observer.callback([mutation]);
        delivered++;
      }
      return { delivered, pending: this.mutations.length };
    },
    notify() { this.mutations.push({ type: 'childList', target: this.documentElement }); },
  };
  class FakeMutationObserver {
    constructor(callback) {
      this.callback = callback;
      document.observers.push(this);
    }
    observe() {}
  }
  const location = { pathname: '/pricing' };
  document.page = makePricingPage(document);
  runInNewContext(read('../assets/wn-landing-boost-20261211.js'), {
    document,
    location,
    MutationObserver: FakeMutationObserver,
    window: {},
  });

  const assertSettled = () => {
    const result = document.drain();
    assert.equal(result.pending, 0, 'MutationObserver should stop scheduling text changes');
    assert.ok(result.delivered < 100, 'observer should settle within the callback limit');
  };
  assertSettled();
  assert.match(document.page.cards[0].note.textContent, /Renews yearly until cancelled/);
  assert.match(document.page.cards[1].note.textContent, /Renews monthly until cancelled/);

  location.pathname = '/dashboard';
  document.page = null;
  document.notify();
  assertSettled();

  location.pathname = '/pricing';
  document.page = makePricingPage(document);
  document.notify();
  assertSettled();
  assert.match(document.page.cards[0].note.textContent, /more than 2 days and 60 seconds remain/);
  assert.match(document.page.pricingNote.textContent, /check Stripe checkout for the price/);
});

test('pricing comparison precedes the FAQ without duplicate cards', () => {
  const selector = 'section.faq-section[aria-labelledby="wp-faq-title"]';
  const html = read('../pricing.html');
  const bundle = read('../assets/index-calendar-20261117-wn3.js');
  assert.ok(html.includes('class="faq-section hb-container" aria-labelledby="wp-faq-title"'));
  assert.ok(bundle.includes('className:`faq-section hb-container`,"aria-labelledby":`wp-faq-title`'));
  const children = [];
  const node = (className = '') => ({
    className,
    setAttribute() {},
    querySelector() { return { addEventListener() {} }; },
    before(item) { children.splice(children.indexOf(this), 0, item); },
    after(item) { children.splice(children.indexOf(this) + 1, 0, item); },
  });
  const grid = node('pricing-grid');
  const faq = node('faq-section');
  const bottom = node('wp-bottom-cta');
  children.push(grid, faq, bottom);
  const page = {
    querySelector(s) {
      if (s === selector) return children.includes(faq) ? faq : null;
      return children.find(item => '.' + item.className === s) || null;
    },
    querySelectorAll() { return []; },
  };
  let notify;
  const document = {
    documentElement: {},
    querySelector(s) { return s === '.wp-pricing' ? page : null; },
    createElement() { return node(); },
  };
  class FakeMutationObserver {
    constructor(callback) { notify = callback; }
    observe() {}
  }
  runInNewContext(read('../assets/wn-landing-boost-20261211.js'), {
    document, location: { pathname: '/pricing' }, MutationObserver: FakeMutationObserver, window: {},
  });
  const expected = ['wn-free-plan', 'pricing-grid', 'wn-plan-comparison', 'faq-section', 'wp-bottom-cta'];
  assert.deepEqual(children.map(item => item.className), expected);
  notify();
  assert.deepEqual(children.map(item => item.className), expected);
  children.splice(0, children.length, grid, bottom);
  notify();
  assert.deepEqual(children.map(item => item.className), ['pricing-grid', 'wp-bottom-cta']);
  children.splice(1, 0, faq);
  notify();
  assert.deepEqual(children.map(item => item.className), expected);
});

test('shared header Start free opens pricing from every route', () => {
  const location = { pathname: '/login', search: '?from_url=%2Fdashboard' };
  const link = { href: '' };
  const control = { addEventListener() {} };
  const root = { before(node) { node.nextElementSibling = this; }, after(node) { node.previousElementSibling = this; } };
  const document = {
    readyState: 'complete',
    documentElement: { setAttribute() {}, removeAttribute() {}, style: { setProperty() {} } },
    getElementById(id) { return id === 'root' ? root : null; },
    addEventListener() {},
    createElement() {
      return {
        offsetHeight: 60,
        toggleAttribute() {},
        remove() {},
        querySelector(selector) { return selector === '.hb-nav-cta' ? link : control; },
      };
    },
  };
  const history = {
    pushState(_state, _title, url) { location.pathname = url.split('?')[0]; },
    replaceState(_state, _title, url) { location.pathname = url.split('?')[0]; },
  };
  runInNewContext(read('../assets/wn-site-chrome-20261202e.js'), {
    document, location, history, window: { scrollY: 0, addEventListener() {} },
    setTimeout(fn) { fn(); },
  });
  assert.equal(link.href, '/pricing');
  history.pushState(null, '', '/pricing');
  assert.equal(link.href, '/pricing');
  history.pushState(null, '', '/signup');
  assert.equal(link.href, '/pricing');
  history.pushState(null, '', '/login?mode=login');
  assert.equal(link.href, '/pricing');
  history.replaceState(null, '', '/wellnest-website/login/');
  assert.equal(link.href, '/pricing');
  history.pushState(null, '', '/about');
  assert.equal(link.href, '/pricing');
});
