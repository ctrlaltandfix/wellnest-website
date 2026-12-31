import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { stripBase } from '../cloudflare/sitepaths.js';
import { trackerComparison } from '../tools/tracker-comparison.mjs';
import { discovery } from '../tools/discovery.mjs';
import { homepage } from '../tools/homepage.mjs';
import { formatFooter } from '../tools/footer.mjs';
import { trialLinks, SIGNUP } from '../tools/trial-links.mjs';
import { clinicHandout } from '../tools/clinic-handout.mjs';

const read = file => readFileSync(new URL('../' + file, import.meta.url), 'utf8');
function build(file) {
  const text = homepage(discovery(trackerComparison(stripBase(read(file)), file), file), file);
  return clinicHandout(trialLinks(formatFooter(text), file), file);
}
const bundle = 'assets/index-calendar-20261117-wn3.js';
const app = build(bundle);
const handout = '/for-clinicians#clinic-handout';
const sample = '/wellnest-sample-pain-report.pdf';

test('both public page variants point directly to the handout and show the same Premium sample', () => {
  assert.ok(read(sample.slice(1)).startsWith('%PDF-'));
  for (const suffix of ['.html', '/index.html']) {
    const contact = build('contact' + suffix);
    const guide = build('for-clinicians' + suffix);
    assert.ok(contact.includes('href="' + handout + '"'));
    assert.doesNotMatch(contact, /Clinic flyers|post them out/i);
    assert.match(guide, /<article[^>]*><section[^>]*><h2[^>]*>Free clinic handout<\/h2><div id="clinic-handout"/);
    assert.equal(guide.match(/id="wn-clinic-preview-qr"/g)?.length, 1);
    assert.ok(guide.includes('href="' + sample + '"'));
    assert.ok(guide.includes(SIGNUP.replace('&', '&amp;')));
    assert.match(guide, /five fictional entries.*free preview covers one entry.*With Premium/);
    assert.doesNotMatch(guide, /Many email it/);
  }
});

test('the interactive guides keep both links and print the existing QR with working PDF links', () => {
  const jsx = (tag, props) => ({ tag, ...props });
  let pdf, copied;
  const qr = { id: 'wn-clinic-preview-qr' };
  const popup = { focus() {}, document: {
    write(html) { pdf = html; }, close() {}, importNode: node => node,
    getElementById: id => id === 'clinic-print-qr'
      ? { appendChild(node) { copied = node; } } : { addEventListener() {} },
  } };
  const outreach = app.slice(app.indexOf('var _v=`first10pilot`'), app.indexOf('var bv={CrpsTracker:'));
  const guides = app.slice(app.indexOf('function vb()'), app.indexOf('function xb()'));
  const [clinic, contact] = runInNewContext(outreach + guides + ';[yb(),bb()]', {
    R: { jsx, jsxs: jsx }, Uv: 'Guide', _b: 'QR', hv: 'mail', URLSearchParams,
    document: { getElementById: id => id === qr.id ? qr : null },
    window: { open: () => popup }, setTimeout() {},
  });
  assert.ok(JSON.stringify(contact).includes(handout));
  assert.ok(JSON.stringify(clinic.sections[1]).includes(sample));
  assert.doesNotMatch(JSON.stringify([clinic, contact]), /Many email it|post them out/);
  const panel = clinic.sections[0].content;
  assert.equal(panel.id, 'clinic-handout');
  const [link, controls] = panel.children[1].children;
  assert.equal(link.href, link.children.value);
  assert.equal(link.children.id, qr.id);
  assert.match(link.href, /^https:\/\/wellnest\.services\/chronic-pain-diary(?:\.html)?\?utm_source=clinic_handout&/);
  controls.children[1].onClick();
  assert.equal(copied, qr);
  assert.ok(pdf.includes('href="' + link.href + '"'));
  for (const slug of ['free-symptom-summary-maker', 'free-medication-list', 'pain-scale-chart', 'free-tools', 'pricing']) {
    assert.ok(pdf.includes('href="https://wellnest.services/' + slug + '"'));
    assert.ok(read(slug + '.html').length > 0);
  }
  assert.match(pdf, /30 days of Premium free.*Keep logging free afterwards.*A\$4\.99\/month.*A\$44\.99\/year/);
});

test('unrelated pages are untouched and moved or duplicated templates fail the build', () => {
  assert.equal(clinicHandout('unchanged', 'index.html'), 'unchanged');
  assert.throws(() => clinicHandout('unknown', bundle), /Clinic template changed/);
  assert.throws(() => clinicHandout(read('contact.html').repeat(2), 'contact.html'), /Clinic template changed/);
  assert.throws(() => clinicHandout(read('for-clinicians.html').replace('Instant printable clinic handout', 'new heading'), 'for-clinicians.html'), /clinic handout section/);
});
