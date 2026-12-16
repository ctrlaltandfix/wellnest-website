import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

test('pain chart Article retains its descriptive image', () => {
  for (const file of ['pain-scale-chart.html', 'pain-scale-chart/index.html']) {
    const html = readFileSync(file, 'utf8');
    const match = html.match(/<script id="wn-seo-extra" type="application\/ld\+json">([\s\S]*?)<\/script>/);
    assert.ok(match, `${file}: JSON-LD script missing`);
    const graph = JSON.parse(match[1])['@graph'];
    const article = graph.find(item => item['@type'] === 'Article');
    assert.equal(article?.image?.['@type'], 'ImageObject', file);
    assert.equal(article.image.url, 'https://wellnest.services/pain-scale-chart-0-10.png', file);
  }
});
