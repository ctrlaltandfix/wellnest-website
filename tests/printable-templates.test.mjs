import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { templates } from '../tools/printable-templates.mjs';

const html = Object.fromEntries(templates);

test('every free template has its published PDF and matches the report design', () => {
  assert.equal(templates.length, 5);
  for (const [name, page] of templates) {
    assert.ok(readFileSync(name + '.pdf').subarray(0, 5).toString() === '%PDF-', name);
    assert.ok(page.includes('/landing/report-wordmark.png') && page.includes('class="cover"'), name);
  }
});

test('safety and scale wording stays on the templates', () => {
  assert.match(html['seizure-log-template'], /Call an ambulance \(000 in Australia\)<\/b> if a seizure lasts longer than 5 minutes/);
  assert.match(html['peak-flow-chart'], /fill in from your written asthma action plan/);
  assert.match(html['pain-scale-chart-0-10'], /not a diagnosis\. <b>In an emergency in Australia call 000/);
  assert.equal((html['pain-scale-chart-0-10'].match(/<li>/g) || []).length, 11);
  assert.equal((html['peak-flow-chart'].match(/Day \d+/g) || []).length, 14);
  assert.equal((html['seven-day-pain-diary'].match(/<td>Day \d<\/td>/g) || []).length, 7);
});
