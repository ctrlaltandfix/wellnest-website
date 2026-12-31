import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { stripBase } from '../cloudflare/sitepaths.js';
import { discovery } from '../tools/discovery.mjs';
import { trackerComparison } from '../tools/tracker-comparison.mjs';
import { formatFooter } from '../tools/footer.mjs';
import { homepage } from '../tools/homepage.mjs';
import { trialLinks, SIGNUP } from '../tools/trial-links.mjs';
import { chartSignup } from '../tools/chart-signup.mjs';

const build = file => [trackerComparison, discovery, homepage, formatFooter, trialLinks, chartSignup]
  .reduce((s, change) => change(s, file), stripBase(readFileSync(file, 'utf8')));
const pages = [build('pain-scale-chart.html'), build('pain-scale-chart/index.html')];
const app = build('assets/index-calendar-20261117-wn3.js');
const print = '.wn-ps-actions button:first-child';
const files = ['/pain-scale-chart-0-10.pdf', '/seven-day-pain-diary.pdf'];
const selectors = [print, ...files.map(file => 'a[download][href="' + file + '"]')];

test('both chart pages and the React route keep free downloads, preview and print separate from the invitation', () => {
  for (const page of pages) {
    for (const file of files) assert.ok(page.includes('href="' + file + '" download'));
    assert.ok(page.includes('<div id="wn-chart-next"></div><div id="wn-ps-source"'));
    assert.ok(page.includes('href="/chronic-pain-diary#wd-workspace"'));
  }
  for (const file of files) assert.ok(app.includes('href:`' + file + '`,download:``'));
  assert.ok(app.includes('onClick:Hy,children:`Print or save as PDF`'));
  assert.ok(app.includes('id:`wn-chart-next`,ref:wnChartMount}),(0,R.jsx)(`div`,{id:`wn-ps-source`'));
  for (const text of [...pages, app]) assert.match(text, /@media print \{ #wn-chart-next, \.wn-ps-actions \{ display:none!important/);
  assert.equal(chartSignup('other','free-tools.html'),'other');
  assert.throws(() => chartSignup('missing','pain-scale-chart.html'), /missing chart control/);
});

function fixture(appRoute, session) {
  const make = tag => ({
    tag, dataset:{}, attrs:{}, children:[], handlers:[],
    setAttribute(key,value) { this.attrs[key] = value; },
    append(...nodes) { this.children.push(...nodes); },
    remove() { this.removed = true; },
    addEventListener(type, fn) { assert.equal(type,'click'); this.handlers.push(fn); },
    click() { this.handlers.forEach(fn => fn({currentTarget:this})); },
    focus() { this.focused = true; },
  });
  const controls = new Map(selectors.map(sel => [sel, make('control')]));
  const host = make('div');
  host.parentElement = { querySelector: sel => controls.get(sel) };
  let prints = 0;
  const sandbox = {
    document:{ createElement:make, getElementById:id => id === 'wn-chart-next' ? host : null },
    localStorage:{getItem(key) {
      assert.equal(key, 'gotrue.user');
      if (session === 'blocked') throw Error('Storage disabled');
      return session;
    }},
    window:{ print() { prints++; } },
  };
  if (appRoute) {
    const init = app.slice(app.indexOf('const wnChartMount = '),app.indexOf('function Uy(){'));
    const mount = runInNewContext(init + 'wnChartMount',sandbox);
    mount(host); mount(null); mount(host);
  } else {
    const script = pages[0].match(/<script id="wn-chart-static">([\s\S]+?)<\/script>/)[1];
    runInNewContext(script,sandbox);
  }
  return { host, controls, prints:() => prints };
}

for (const appRoute of [false, true]) {
  test((appRoute ? 'React' : 'static') + ' chart invites only after a free action and honours dismissal and sign-in', () => {
    for (const trigger of selectors) {
      const { host, controls, prints } = fixture(appRoute, 'blocked');
      const status = host.children[0];
      assert.equal(status.attrs.role, 'status');
      assert.equal(status.attrs['aria-live'], 'polite');
      assert.equal(host.children.length, 1);
      const button = controls.get(trigger);
      button.click();
      assert.equal(prints(), !appRoute && trigger === print ? 1 : 0);
      assert.match(status.textContent, /Optional/);
      const box = host.children[1];
      const [copy,link,close] = box.children;
      assert.match(copy.children[1], /30 days. No card needed/);
      assert.equal(link.href,SIGNUP);
      assert.equal(link.attrs['data-wn-trial'],'/pricing');
      assert.equal(close.type,'button');
      assert.match(close.attrs['aria-label'], /Dismiss/);
      assert.ok(!button.focused);
      close.click();
      assert.ok(box.removed && button.focused);
      assert.equal(status.textContent,'');
      for (const other of controls.values()) other.click();
      assert.equal(host.children.length,2);
    }
    const member = fixture(appRoute, JSON.stringify({ token: {} }));
    for (const button of member.controls.values()) button.click();
    assert.equal(member.host.children.length,1);
  });
}

test('every free printable includes one first-party link to the same no-card signup', () => {
  for (const name of ['pain-scale-chart-0-10', 'seven-day-pain-diary', 'peak-flow-chart',
    'seizure-log-template', 'symptom-diary-template']) {
    // pypdf escapes punctuation in the Link annotation as PDF octal literals.
    const pdf = readFileSync(name + '.pdf', 'latin1');
    const urls = Array.from(pdf.matchAll(/\/URI\s+\(([^)]+)\)/g), ([, value]) =>
      value.replace(/\\([0-7]{3})/g, (_, n) => String.fromCharCode(parseInt(n, 8))));
    assert.deepEqual(urls.filter(url => url.includes('/signup')), ['https://wellnest.services' + SIGNUP], name);
  }
});
