import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { PAGES } from '../tools/printable-pages.mjs';

const read = f => readFileSync(new URL('../' + f, import.meta.url), 'utf8');
const app = read('assets/index-calendar-20261117-wn3.js');

test('each printable has its own complete, indexable page', () => {
  for (const p of PAGES) {
    const html = read(p.slug + '.html');
    assert.equal(html, read(p.slug + '/index.html'), p.slug);
    assert.ok(html.includes(`<link rel="canonical" href="https://wellnest.services/${p.slug}"`), p.slug);
    assert.match(html, /<meta name="robots" content="index, follow/);
    assert.equal(html.match(/<h1/g).length, 1);
    assert.ok(p.title.length <= 60 && p.description.length <= 165, p.slug + ' title or description too long');
    assert.ok(html.includes(`href="/wellnest-website/${p.pdf}" download`) && existsSync(new URL('../' + p.pdf, import.meta.url)));
    // The app has no route for these pages and would replace them with "not found".
    assert.doesNotMatch(html, /index-calendar-|modulepreload/, p.slug);
    // Nothing left over from the page used as the template.
    assert.doesNotMatch(html.slice(0, html.indexOf('<nav')), /pain-scale-chart|Pain Scale/, p.slug);
    assert.doesNotMatch(html, /class="[^"]*\breveal\b/, p.slug + ' would stay hidden without the app');
    for (const [css] of html.matchAll(/<style>[\s\S]*?<\/style>/g)) assert.doesNotMatch(css, /&#x27;|&quot;/, p.slug + ' has escaped CSS');
    assert.ok(html.includes('000') && html.includes('<h2 class="gp-h2">Sources</h2>'), p.slug);
    const faq = [...html.matchAll(/<script[^>]*ld\+json[^>]*>([\s\S]*?)<\/script>/g)].flatMap(m => JSON.parse(m[1])['@graph']).find(n => n['@type'] === 'FAQPage');
    for (const q of faq.mainEntity) assert.ok(html.includes(`<p class="faq-a">${q.acceptedAnswer.text}</p>`), q.name);
  }
});

test('printables are linked from the footers, hubs, sitemap and llms.txt, in the pages and the app', () => {
  for (const { slug } of PAGES) {
    for (const f of ['index.html', 'pricing.html', 'chronic-illness-tracker.html', 'pain-scale-chart.html', 'free-tools.html', 'guides.html'])
      assert.ok(read(f).includes(`href="/wellnest-website/${slug}"`), `${f} -> ${slug}`);
    assert.equal(app.split('href:`/' + slug + '`').length - 1, 7, slug + ': 3 landing footers, 2 page footers, 2 hubs');
    assert.ok(read('assets/wn-site-chrome-20261202e.js').includes(`'/${slug}': 'light'`), slug + ' has the landing page header and footer');
    assert.ok(read('assets/wn-site-chrome-20261202e.js').includes(`['/${slug}', `), slug + ' in the shared footer');
    assert.ok(read('sitemap.xml').includes(`<loc>https://wellnest.services/${slug}</loc>`));
    assert.ok(read('llms.txt').includes(`https://wellnest.services/${slug}\n`));
  }
});

test('the tracker page names what it is in its heading, before and after the app loads', () => {
  assert.ok(read('chronic-illness-tracker.html').includes('<h1 class="cp-h1">Chronic illness tracker. <span>One clear record.</span></h1>'));
  assert.ok(app.includes('["Chronic illness tracker. ",(0,R.jsx)("span",{children:"One clear record."})]'));
});
