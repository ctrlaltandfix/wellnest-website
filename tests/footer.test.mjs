import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { formatFooter } from '../tools/footer.mjs';

const read = file => readFileSync(file, 'utf8');

test('WellNest footers retain the year, text and business details', () => {
  const home = formatFooter(read('index.html')).replaceAll('<!-- -->', '');
  assert.ok(home.includes('<span>2026 WellNest. Thoughtfully made for everyday life.</span>'));
  const terms = formatFooter(read('termsofservice.html')).replaceAll('<!-- -->', '');
  assert.ok(terms.includes('>2026 WellNest. A division of CTRL ALT and FIX. ABN: 54 632 545 705'));
  assert.ok(read('cloudflare/worker.js').includes('<p class="gp-copy">2026 WellNest. Built with care in Australia.</p>'));
  assert.equal(formatFooter('© 2026 Other company'), '© 2026 Other company');
});

test('sitemap pages and client-rendered footers omit the symbol', () => {
  const files = [...read('sitemap.xml').matchAll(/<loc>https:\/\/wellnest\.services\/([^<]*)<\/loc>/g)]
    .map(([, path]) => (path || 'index') + '.html');
  const app = 'assets/index-calendar-20261117-wn3.js';
  for (const file of [...files, '404.html', 'assets/wn-site-chrome-20261202e.js', app]) {
    const output = formatFooter(read(file));
    assert.ok(!/©.{0,65}WellNest/.test(output), file);
  }
  assert.ok(formatFooter(read(app)).includes('children:[new Date().getFullYear(),` WellNest. Thoughtfully made for everyday life.'));
});
