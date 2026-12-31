import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {dashboardLabelsSource} from '../cloudflare/dashboard-cards.js';

const root = new URL('../', import.meta.url), read = p => fs.readFileSync(new URL(p, root), 'utf8');

test('the modern app styles load after the app theme and only touch the signed-in app', () => {
  for (const page of ['index.html', '404.html']) {
    const html = read(page), theme = html.indexOf('wn-app-theme-20261208a.css'), modern = html.indexOf('wn-app-modern-20261231.css');
    assert.ok(theme > 0 && modern > theme, page);
  }
  const css = read('assets/wn-app-modern-20261231.css').replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/@keyframes wn-app-[\w-]+ \{(?:[^{}]*\{[^{}]*\})+\s*\}/g, '');
  for (const [, selector] of css.matchAll(/([^{}]+)\{[^{}]*\}/g))
    if (!selector.trim().startsWith('@')) assert.match(selector, /#root#root \.db-beta/, selector.trim());
});

test('overview labels are in sentence case and the bundle still holds them', () => {
  const bundle = read('assets/dashboardbeta-calendar-20261107-wn2.js'), out = dashboardLabelsSource(bundle);
  for (const old of ['RECENT PAIN TRENDS', 'DAILY CARE ROUTINE', ' NEXT APPOINTMENT', 'DAILY INSPIRATION']) {
    assert.ok(bundle.includes(old), old); assert.ok(!out.includes('` ' + old.trim()), old);
  }
});

test('the overview goes from the greeting straight to its buttons', () => {
  const bundle = read('assets/dashboardbeta-calendar-20261107-wn2.js');
  assert.ok(!/db-hero-lead|in one calm place/.test(bundle));
  assert.match(bundle, /children:\[E,`\.`\]\}\)\]\}\),\(0,\$\.jsxs\)\(`div`,\{className:`db-hero-actions`/);
});
