import { test } from 'node:test';
import assert from 'node:assert/strict';
import { runInNewContext } from 'node:vm';
import { readFileSync } from 'node:fs';
import { stripBase } from '../cloudflare/sitepaths.js';
import { homepage } from '../tools/homepage.mjs';
import { discovery } from '../tools/discovery.mjs';
import { trackerComparison } from '../tools/tracker-comparison.mjs';
import { formatFooter } from '../tools/footer.mjs';
import { trialLinks, SIGNUP } from '../tools/trial-links.mjs';
import { signupCallback } from '../tools/signup-callback.mjs';
import { accountLoading, planDetails } from '../tools/plan-details.mjs';
import { clinicHandout } from '../tools/clinic-handout.mjs';
import { shareKit } from '../tools/share-kit.mjs';
import { kitActions } from '../tools/kit-actions.mjs';

const read = file => stripBase(readFileSync(new URL('../' + file, import.meta.url), 'utf8'));
const built = file => [trackerComparison, discovery, homepage, formatFooter, trialLinks, signupCallback,
  clinicHandout, planDetails, accountLoading, shareKit, kitActions].reduce((text, transform) => transform(text, file), read(file));
const app = built('assets/index-calendar-20261117-wn3.js');

test('the referred homepage offers the same 30 days as direct signup and uses updated sign-in assets', () => {
  assert.ok(!app.includes('60 days of Premium free'));
  assert.ok(app.includes(' 30 days of Premium free'));
  assert.equal(app.split('signin-a7102026-calendar-20261107-wn2.js?v=account-recovery').length, 3);
  for (const file of ['index.html','404.html']) {
    const text = built(file);
    assert.ok(text.includes('wn-trial-banner-20261202e.js?v=plan-recovery'));
    for (const type of ['js','css']) assert.ok(text.includes('wn-login-20261202a.' + type + '?v=shorter-signup'));
  }
  for (const file of ['assets/wn-landing-boost-loader-20261212a.js','chronic-illness-tracker.html','chronic-illness-tracker/index.html']) {
    assert.ok(built(file).includes('wn-landing-cards-20261212b.js?v=trial-from-tour'), file);
  }
});

test('a requested kit leads directly to the tools even if email fails, with optional signup on success', () => {
  const source = built('assets/wn-landing-boost-20261211.js');
  const start = source.indexOf('const kitResult =');
  const end = source.indexOf("form.addEventListener('submit'", start);
  assert.ok(start > 0 && end > start);
  for (const accepted of [true, false]) {
    const element = () => ({
      children: [], append(node) { this.children.push(node); }, setAttribute(k,v) { this[k] = v; },
    });
    const msg = element();
    const say = (label, state) => { msg.state = state; };
    runInNewContext(source.slice(start, end) + 'kitResult(accepted)', { document:{ createElement:element }, msg, accepted, say, SIGNUP });
    assert.equal(msg.state, accepted ? 'success' : 'error');
    const actions = msg.children[0].children;
    assert.deepEqual(actions.map(a => a.href), accepted ? ['/free-tools', SIGNUP] : ['/free-tools']);
    if (accepted) assert.equal(actions[1]['data-wn-trial'], '/pricing');
  }
});

test('guide results preserve the status announcement, free kit and signed-in destination', () => {
  const start = app.indexOf('(0,R.jsxs)(`p`,{className:`fk-msg');
  const end = app.indexOf(']})}function Iv()', start);
  assert.ok(start > 0 && end > start);
  const jsx = (type, props) => ({type,...props});
  for (const s of ['success','error']) {
    const label = 'Placeholder message';
    const result = runInNewContext(app.slice(start,end), { R:{ jsx, jsxs:jsx }, s, l:label });
    assert.equal(result.role,'status');
    const [message, links] = result.children;
    assert.equal(message,label);
    const [kit, signup] = links.children;
    assert.equal(kit.href, '/free-tools');
    assert.equal(!!signup, s === 'success');
    if (signup) {
      assert.equal(signup.href,SIGNUP);
      assert.equal(signup['data-wn-trial'],'/pricing');
    }
  }
});
