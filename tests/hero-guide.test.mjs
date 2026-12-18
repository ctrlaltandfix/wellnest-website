import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { stripBase } from '../cloudflare/sitepaths.js';
import { trackerComparison } from '../tools/tracker-comparison.mjs';
import { discovery } from '../tools/discovery.mjs';

const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
const build = path => discovery(trackerComparison(stripBase(read(path)), path), path);
const href = 'https://wellnest.services/chronic-health-tracker-guide';
const label = 'Read the chronic health tracker guide';

test('homepage HTML has a normal guide anchor before the hero actions', () => {
  for (const html of [read('index.html'), build('index.html')]) {
    const lead = html.match(/<p class="hb-hero-lead">(.+?)<\/p><div class="hb-hero-ctas">/s)[1];
    assert.equal(lead.split(label).length, 2);
    assert.ok(lead.includes('<a href="' + href + '"'));
    assert.ok(lead.includes('">' + label + '</a>'));
    assert.ok(lead.includes('Track symptoms across conditions'));
  }
});

test('React renders the same visible anchor without a click handler or device gate', () => {
  const app = build('assets/index-calendar-20261117-wn3.js');
  const start = app.indexOf('(0,R.jsxs)(`p`,{className:`hb-hero-lead`');
  const end = app.indexOf(',(0,R.jsxs)(`div`,{className:`hb-hero-ctas`', start);
  assert.ok(start >= 0 && end > start);
  const jsx = (type, props) => ({type, ...props});
  const lead = runInNewContext(app.slice(start, end), {R:{jsx,jsxs:jsx}});
  const links = lead.children.filter(child => child.type === 'a');
  assert.equal(links.length, 2);
  assert.equal(links[0].href, '/chronic-illness-tracker');
  assert.equal(links[1].href, href);
  assert.equal(links[1].children, label);
  assert.equal(links[1].style.display, 'block');
  assert.equal(links[1].onClick, undefined);
});

const bundle = 'assets/index-calendar-20261117-wn3.js';
const upstream = trackerComparison(stripBase(read(bundle)), bundle);

test('compiled hero guide insertion preserves an already linked lead', () => {
  const once = discovery(upstream, bundle);
  const twice = discovery(once, bundle);
  const hero = text => text.slice(text.indexOf('className:`hb-hero-lead`'), text.indexOf('className:`hb-hero-ctas`'));
  assert.equal(hero(once).split(label).length - 1, 1);
  assert.equal(hero(twice), hero(once));
});

test('compiled hero guide rejects missing or changed upstream markup', () => {
  for (const token of ['hb-hero-lead', 'hb-hero-ctas', 'Track symptoms across conditions']) {
    assert.throws(() => discovery(upstream.replace(token, 'changed'), bundle),
      /index-calendar-.*\.js: expected exactly one compiled hero guide target, found 0/);
  }
});

test('compiled hero guide rejects duplicate targets, including mixed states', () => {
  const linked = discovery(upstream, bundle);
  for (const pair of [upstream + upstream, upstream + linked, linked + linked]) {
    assert.throws(() => discovery(pair, bundle), /expected exactly one compiled hero guide target, found 2/);
  }
});
