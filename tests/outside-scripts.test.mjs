// Google and seoplatform.io scripts load on public pages only.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { LOADER, PRIVATE, TYPED, publicOnlyScripts } from '../cloudflare/outside-scripts.js';

const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
const code = LOADER.replace(/^<script>|<\/script>$/g, '');

function open(path) {
  const added = [], moves = [];
  const location = { href: 'https://wellnest.services' + path, origin: 'https://wellnest.services', assign: u => moves.push(['assign', u]), replace: u => moves.push(['replace', u]) };
  const history = { pushState: (s, t, u) => moves.push(['push', u]), replaceState: (s, t, u) => moves.push(['swap', u]) };
  const window = {};
  runInNewContext(code, { window, location, history, URL, Date, document: { createElement: tag => ({ tag }), head: { appendChild: e => added.push(e) } } });
  return { window, history, moves, scripts: added.filter(e => e.tag === 'script').map(e => new URL(e.src).host), meta: added.find(e => e.tag === 'meta') };
}

test('private pages load no outside script and turn Google Ads off', () => {
  for (const path of [...PRIVATE.map(p => '/' + p), '/Epilepsy', '/dashboard/', '/admin/analytics', '/login?from_url=%2Fepilepsy', '/signup?from_url=%2Fepilepsy', '/signup?from_url=https%3A%2F%2Fwellnest.services%2Fmedications']) {
    const page = open(path);
    assert.deepEqual(page.scripts, [], path);
    assert.equal(page.window.__gads_loaded, true, path);
    page.window.gtag('event', 'sign_up');
    assert.equal(page.window.dataLayer.length, 0, path);
    assert.equal(page.meta.content, 'strict-origin', path);
  }
});

test('pages where people type health details load no outside script', () => {
  for (const path of ['/free-medication-list', '/free-symptom-summary-maker', '/demo', '/chronic-pain-diary']) {
    assert.ok(TYPED.includes(path.slice(1)), path);
    for (const address of [path, path + '.html', path + '/', path + '?utm_source=x']) assert.deepEqual(open(address).scripts, [], address);
  }
});

test('public pages keep the scripts, including names that start like a private page', () => {
  for (const path of ['/', '/pricing', '/signup?from_url=%2Fdashboard&free=1', '/asthma-tracker', '/free-tools', '/free-symptom-diary-template', '/medication-tracker', '/asthma-action-plan-guide', '/press']) {
    const page = open(path);
    assert.deepEqual(page.scripts, ['www.googletagmanager.com', 'cdn.seoplatform.io'], path);
    assert.equal(page.window.__gads_loaded, undefined, path);
  }
});

test('going from a public page to a private one reloads, so the scripts stop', () => {
  const page = open('/pricing');
  page.history.pushState(null, '', '/epilepsy');
  page.history.replaceState(null, '', '/login?from_url=%2Fdashboard');
  page.history.pushState(null, '', '/guides');
  assert.deepEqual(page.moves, [['assign', 'https://wellnest.services/epilepsy'], ['replace', 'https://wellnest.services/login?from_url=%2Fdashboard'], ['push', '/guides']]);
});

test("every private page in the app's own menu is on the list", () => {
  const app = read('assets/index-calendar-20261117-wn3.js');
  const start = app.indexOf('F_=[{id:`dashboard`');
  const paths = [...app.slice(start, app.indexOf(']', start)).matchAll(/path:`\/([^`]+)`/g)].map(m => m[1]);
  assert.ok(paths.length >= 13, `found ${paths.length}`);
  for (const path of paths) assert.ok(PRIVATE.includes(path), path + ' is missing from PRIVATE');
});

test('no built page has a script tag that loads them everywhere', () => {
  const pages = readdirSync(new URL('../', import.meta.url)).filter(name => name.endsWith('.html'));
  const tagged = pages.filter(name => read(name).includes('googletagmanager.com'));
  assert.ok(tagged.length > 20, `found ${tagged.length}`);
  for (const name of tagged) assert.ok(publicOnlyScripts(read(name)).includes(LOADER), name);
  assert.throws(() => publicOnlyScripts('<script async src="https://www.googletagmanager.com/gtag/js?id=new"></script>'));
  assert.match(read('cloudflare/worker.js'), /publicOnlyScripts\(WELLNEST_PRODUCT_FACTS_HTML\)/);
});

test("the Google Ads sign-up count carries no account ID", () => {
  const app = read('assets/index-calendar-20261117-wn3.js');
  assert.match(app, /`conversion`,\{send_to:`AW-18478020580\/lLomCMeP1YcdEOTvgOtE`\}/);
  assert.doesNotMatch(app, /transaction_id:c\.id/);
});
