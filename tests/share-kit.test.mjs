import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { stripBase } from '../cloudflare/sitepaths.js';
import { trackerComparison } from '../tools/tracker-comparison.mjs';
import { discovery } from '../tools/discovery.mjs';
import { homepage } from '../tools/homepage.mjs';
import { formatFooter } from '../tools/footer.mjs';
import { trialLinks, SIGNUP } from '../tools/trial-links.mjs';
import { shareKit } from '../tools/share-kit.mjs';

function built(file) {
  const raw = stripBase(readFileSync(new URL('../' + file, import.meta.url), 'utf8'));
  const page = homepage(discovery(trackerComparison(raw, file), file), file);
  return shareKit(trialLinks(formatFooter(page), file), file);
}
const bundle = 'assets/index-calendar-20261117-wn3.js';
const app = built(bundle);
const url = 'https://wellnest.services/free-tools';

function render(navigator) {
  const source = app.match(/function WellNestKitShare\(\)[\s\S]*?(?=function Zv\()/)[0];
  assert.doesNotMatch(source, /location|document|storage|fetch\(|gtag/i);
  const jsx = (tag, props) => ({ tag, ...props });
  let state = {};
  const Share = runInNewContext(source + ';WellNestKitShare', {
    navigator, Pe: 'icon', R: { jsx, jsxs: jsx },
    p: { useState: () => [state, value => { state = value; }] },
  });
  return () => Share().children;
}

test('one free tools share action next to the signup offer on static and interactive pages', () => {
  for (const file of ['free-tools.html', 'free-tools/index.html']) {
    const html = built(file);
    assert.equal(html.match(/Share free tools<\/button>/g)?.length, 1);
    assert.match(html, /wn-tool-next[\s\S]*wn-tool-primary[\s\S]*wn-resource-share[\s\S]*Share free tools<\/button><span role="status">/);
    assert.ok(html.includes(SIGNUP.replace('&', '&amp;')));
  }
  assert.equal(app.match(/\(0,R.jsx\)\(WellNestKitShare,\{\}\)/g)?.length, 1);
  assert.ok(app.includes('(0,R.jsx)(Yv,{path:`/free-medication-list.html`'));
  assert.equal(shareKit('unrelated', 'index.html'), 'unrelated');
  assert.throws(() => shareKit('stale', bundle), /template changed/);
});

test('native sharing waits for a click and offers only the public kit and a generic invitation', async () => {
  const shares = [];
  const ui = render({ share: async data => shares.push(data) });
  const [button, status] = ui();
  assert.equal(button.type, 'button');
  assert.equal(button.children[1], 'Share free tools');
  assert.equal(status.role, 'status');
  assert.equal(shares.length, 0);
  await button.onClick();
  assert.deepEqual({ ...shares[0] }, {
    title: 'WellNest free tools',
    text: 'Try these free tools and printable templates from WellNest. No account needed.',
    url,
  });
  assert.equal(ui()[0].disabled, false);
  assert.match(ui()[1].children, /options opened/);
});

test('cancelling native sharing never overwrites the clipboard or reports success', async () => {
  let copied = false;
  const ui = render({ share: async () => { throw new DOMException('Cancelled', 'AbortError'); },
    clipboard: { writeText: async () => { copied = true; } } });
  await ui()[0].onClick();
  assert.equal(copied, false);
  assert.equal(ui()[0].disabled, false);
  assert.equal(ui()[1].children, undefined);
  assert.equal(ui()[2], undefined);
});

test('clipboard and a selectable read-only field work when sharing is unsupported or blocked', async () => {
  let copied;
  const ui = render({ clipboard: { writeText: async value => { copied = value; } } });
  assert.equal(copied, undefined);
  await ui()[0].onClick();
  assert.equal(copied, url);
  assert.match(ui()[1].children, /Link copied/);
  const denied = async () => { throw new Error('Denied'); };
  for (const nav of [{}, { share: denied }, { clipboard: { writeText: denied } }]) {
    const fallback = render(nav);
    await fallback()[0].onClick();
    const [, status, input] = fallback();
    assert.match(status.children, /Select and copy/);
    assert.ok(input.readOnly && input['aria-label']);
    assert.equal(input.value, url);
    let selected = false;
    input.onFocus({ currentTarget: { select: () => { selected = true; } } });
    assert.ok(selected);
  }
});
