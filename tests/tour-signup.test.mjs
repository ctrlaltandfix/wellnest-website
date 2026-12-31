import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync, mkdtempSync, rmSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { execFile } from 'node:child_process';
import { createServer } from 'node:http';
import { once } from 'node:events';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { promisify } from 'node:util';
import { homepage } from '../tools/homepage.mjs';
import { trialLinks, SIGNUP } from '../tools/trial-links.mjs';
import { stripBase } from '../cloudflare/sitepaths.js';

const file = 'assets/wn-landing-cards-20261212b.js';
const bundle = trialLinks(homepage(stripBase(readFileSync(file, 'utf8')), file), file);

test('both product tour dialog modes include the free action and keep the inline preview compact', () => {
  assert.equal(bundle.match(/p\.jsx\(fg, \{[^\n]+inDialog: true/g)?.length, 2);
  assert.ok(bundle.includes('inDialog && p.jsx(tourAction, {})'));
  assert.ok(bundle.includes('p.jsx(fg,{active:n,setActive:r,onExpand:()=>a(true)})'));
});

test('the tour guards its own shadow-root link, including a session change while open', () => {
  const state = new Map([['wn_pending_plan','yearly'],['wn_pending_plan_at','1']]);
  const storage = { getItem: key => state.get(key), removeItem: key => state.delete(key) };
  const jsx = (type, props) => ({ type, ...props });
  const component = bundle.slice(bundle.indexOf('function tourSignedIn()'), bundle.indexOf('const tourActionStyles'));
  const link = (localStorage = storage) => runInNewContext(component + '\ntourAction().children[0]', {
    p: { jsx, jsxs: jsx }, localStorage, pg: ''
  });
  const visitor = link();
  assert.equal(visitor.href, SIGNUP);
  const currentTarget = { setAttribute(key, value) { this[key] = value; } };
  state.set('gotrue.user', JSON.stringify({token:{access_token:'example'}}));
  assert.equal(link().href, '/pricing');
  visitor.onClick({currentTarget});
  assert.equal(currentTarget.href, '/pricing');
  assert.equal(state.get('wn_pending_plan'), 'yearly');
  state.set('gotrue.user', '{bad');
  visitor.onAuxClick({currentTarget});
  assert.equal(currentTarget.href, SIGNUP);
  assert.deepEqual([...state.keys()], ['gotrue.user']);
  const blocked = link({});
  blocked.onClick({currentTarget});
  assert.equal(currentTarget.href, SIGNUP);
});

// The Linux browser runner uses the same local-only fixture as home-artwork.
const chrome = ['/usr/bin/google-chrome', '/usr/bin/chromium-browser'].find(existsSync);

// Render the deployed player in its real shadow root using isolated test sessions.
async function checkTour() {
  const tick = () => new Promise(resolve => setTimeout(resolve, 35));
  try {
    for (const width of [320, 390, 851, 1024, 1440]) {
      const frame = document.createElement('iframe');
      frame.width = width;
      frame.height = width < 390 ? 568 : 840;
      const loaded = new Promise(resolve => frame.onload = resolve);
      frame.src = '/tour';
      document.body.append(frame);
      await loaded;
      const doc = frame.contentDocument;
      const host = doc.querySelector('#wn-tour-card');
      for (let i = 0; i < 40 && !host?.dataset.tourReady; i++) await tick();
      host.dispatchEvent(new CustomEvent('wn-pain-tour'));
      const get = query => host.shadowRoot.querySelector(query);
      const verify = mode => {
        const link = get('.tour-start a');
        const rect = link.getBoundingClientRect();
        const controls = get('.tour-controls').getBoundingClientRect();
        if (link.pathname !== '/signup' || new URL(link.href).searchParams.get('free') !== '1' ||
          rect.left < 0 || rect.right > width || rect.height < 44 || rect.top < controls.bottom ||
          rect.bottom > frame.clientHeight || link.scrollWidth > link.clientWidth + 1) {
          throw Error(mode + ' at ' + width + ' ' + JSON.stringify(rect) + ' controls end ' + controls.bottom);
        }
      };
      await tick();
      verify('overview');
      get('[role=tablist] button:last-child').click();
      await tick();
      verify('last screen');
      get('.tour-expand').click();
      await tick();
      verify('expanded');
      get('[aria-label="Next screenshot"]').click();
      await tick();
      verify('expanded next');
      localStorage.setItem('wn_pending_plan', 'yearly');
      const link = get('.tour-start a');
      link.addEventListener('click', event => event.preventDefault());
      link.click();
      if (localStorage.getItem('wn_pending_plan')) throw Error('Pending checkout survived a free start');
      frame.remove();
    }
    document.body.textContent = 'tour passed';
  } catch (error) { document.body.textContent = error.message + ' ' + error.stack; }
}

test('tour signup fits phone and desktop widths alongside playback and zoom controls', {skip: !chrome}, async () => {
  const server = createServer((req, res) => {
    if (req.url === '/bundle.js') return res.writeHead(200, {'Content-Type':'text/javascript'}).end(bundle);
    if (req.url === '/tour') return res.writeHead(200, {'Content-Type':'text/html'}).end(
      '<!doctype html><div id="homebeta"><section class="hb-product-tour"><div class="wn-tour"></div></section></div>' +
      '<script type="module" src="/bundle.js"></script>');
    if (req.url !== '/') return res.writeHead(404).end();
    res.writeHead(200, {'Content-Type':'text/html'}).end('<!doctype html><body><script>(' + checkTour.toString() + ')()</script>');
  });
  const profile = mkdtempSync(join(tmpdir(), 'wn-tour-'));
  try {
    server.listen(0, '127.0.0.1');
    await once(server, 'listening');
    const { stdout } = await promisify(execFile)(chrome, ['--headless', '--disable-gpu', '--no-first-run',
      '--disable-background-networking', '--hide-scrollbars', '--user-data-dir=' + profile,
      '--virtual-time-budget=12000', '--dump-dom', 'http://127.0.0.1:' + server.address().port + '/'],
      { timeout: 30000 });
    assert.equal(stdout.match(/<body>([\s\S]*?)<\/body>/)?.[1].slice(0, 700), 'tour passed');
  } finally {
    server.close();
    server.closeAllConnections();
    rmSync(profile, { recursive: true, force: true, maxRetries: 3 });
  }
});
