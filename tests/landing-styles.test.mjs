import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
const styles = page => Array.from(
  read(page).matchAll(/<link rel="stylesheet" href="\/wellnest-website\/assets\/([^"]+\.css(?:\?[^"]+)?)"/g),
  match => match[1]
);

test('the signed-out dashboard fallback loads the same styles in the same order as home', () => {
  const direct = styles('index.html');
  assert.deepEqual(styles('404.html'), direct);
  for (const name of ['wn-how.css', 'wn-conditions.css', 'wn-privacy-ember-kit.css', 'wn-audience.css', 'wn-card-spacing.css']) {
    assert.equal(direct.filter(href => href.split('?')[0] === name).length, 1, name);
  }
});

test('in-app returns to home include every redesigned section with matching asset versions', () => {
  const direct = styles('index.html');
  const start = direct.findIndex(name => name.startsWith('wn-hero-'));
  const end = direct.findIndex(name => name.startsWith('wn-footer-'));
  assert.ok(start >= 0 && end > start);
  const loader = read('assets/wn-landing-boost-loader-20261212a.js');
  const list = loader.match(/const homeStyles = \[([^\]]+)\]/)[1];
  assert.deepEqual(Array.from(list.matchAll(/'([^']+)'/g), m => m[1]), direct.slice(start, end));
});
