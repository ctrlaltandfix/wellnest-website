import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, mkdtempSync, writeFileSync, rmSync, existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { pathToFileURL } from 'node:url';

import { homepage } from '../tools/homepage.mjs';

const home = readFileSync('index.html', 'utf8');
const pricing = readFileSync('assets/wn-pricing-section-20261212a.js', 'utf8');
const css = 'wn-home-phone-20261216.css';
test('phone rules stay on the homepage and are limited to small screens', () => {
  assert.ok(home.includes(css));
  const rules = readFileSync('assets/' + css, 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
  let depth = 0;
  for (const line of rules.split('\n').map(s => s.trim()).filter(Boolean)) {
    if (!depth) {
      const query = line.match(/^@media screen and \(max-width: (\d+)px\) \{$/);
      assert.ok(query && Number(query[1]) <= 700, line);
    }
    depth += line.split('{').length - line.split('}').length;
  }
  assert.equal(depth, 0);
});

test('home signup and first menu sign-in are present in HTML and React', () => {
  for (const path of ['index.html', '404.html']) {
    const html = readFileSync(path, 'utf8');
    const nav = html.match(/id="hb-primary-navigation"[^>]*>(.*?)<\/nav>/s)?.[1];
    assert.match(nav, /^<a[^>]*href="[^"]*\/dashboard"[^>]*class="hb-mobile-signin">Sign in<\/a>/);
    assert.match(html, /class="hb-nav-cta" href="[^"]*\/pricing"><span class="hb-nav-desktop-label">Start free <\/span><span class="hb-nav-phone-label" hidden>Sign up<\/span>/);
  }
  const bundle = readFileSync('assets/index-calendar-20261117-wn3.js', 'utf8');
  const nav = bundle.slice(bundle.indexOf('id:`hb-primary-navigation`'), bundle.indexOf('return e?u:', bundle.indexOf('id:`hb-primary-navigation`')));
  assert.ok(nav.indexOf('className:`hb-mobile-signin`') < nav.indexOf('children:`Why WellNest`'));
  assert.ok(nav.includes('className:`hb-nav-phone-label`,hidden:!0,children:`Sign up`'));
  assert.ok(nav.includes('className:`hb-nav-cta`,href:`/pricing`'));
});

// Render the checked-in hero and the actual plan table without loading app
// scripts, analytics or account data. The Ubuntu CI image includes Chrome.
const browser = ['/usr/bin/google-chrome', '/usr/bin/chromium-browser',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'].find(p => existsSync(p));
test('mobile homepage fits narrow phones and leaves desktop navigation intact', { skip: !browser }, () => {
  const dir = mkdtempSync(join(tmpdir(), 'wn-layout-'));
  try {
    const links = Array.from(home.matchAll(/<link rel="stylesheet"[^>]*href="\/wellnest-website\/(assets\/[^"?]+\.css)/g),
      ([,path]) => '<link rel="stylesheet" href="' + pathToFileURL(path).href + '">').join('');
    const built = homepage(home, 'index.html');
    const hero = built.slice(built.indexOf('<div class="hb-dark-surface">'), built.indexOf('</main></div>') + 13);
    const example = built.slice(built.indexOf('<section id="hb-features"'), built.indexOf('<section id="wn-story"'));
    const story = built.slice(built.indexOf('<section id="wn-story"'), built.indexOf('<footer class="hb-footer"'));
    const table = pricing.match(/<section class="wn-plan-comparison"[\s\S]*?<\/section>/)[0];
    const pricingCSS = pricing.match(/const CSS = `([\s\S]*?)`;/)[1].replaceAll('${base}/assets/', pathToFileURL('assets/').href);
    const fixture = '<!doctype html><meta charset="utf-8">' + links + '<style>' + pricingCSS + '</style>' +
      '<div id="root"><div id="homebeta" class="hb-site">' + hero + example + story +
      '<section id="wn-pricing"><div class="hb-container wn-price-container wn-plan-panel">' + pricing.match(/<div class="wn-plan-intro">[\s\S]*?<\/div>/)[0] +
      '<div class="wn-price-card"><div class="wn-price-head"><h3>WellNest Premium</h3><p>Free for 30 days</p></div></div>' + table + '</div></section></div></div>';
    const file = join(dir, 'test.html');
    writeFileSync(file, `<!doctype html><meta charset="utf-8"><body><script>
      const results = [];
      for (const width of [320, 375, 390, 430, 441, 560, 700, 1280]) {
        const frame = document.createElement('iframe');
        frame.width = width;
        frame.height = 3500;
        frame.srcdoc = ${JSON.stringify(fixture).replaceAll('<', '\\u003c')};
        document.body.append(frame);
      }
      window.onload = async () => {
        for (const frame of document.querySelectorAll('iframe')) {
          const doc = frame.contentDocument, width = Number(frame.width);
          await doc.fonts.ready;
          const get = sel => doc.querySelector(sel);
          const check = (ok, name) => { if (!ok) results.push(width + ' ' + name); };
          const menu = get('.hb-menu-toggle');
          const trial = get('.hb-hero-primary-actions .hb-button');
          const demo = get('.hb-hero-demo-link');
          check(trial.textContent.trim() === 'Start my free trial' && demo.textContent.trim() === 'See how it works', 'hero actions');
          const a = trial.getBoundingClientRect(), b = demo.getBoundingClientRect();
          check(Math.abs(a.width - b.width) < 1 && Math.abs(a.height - b.height) < 1, 'equal hero buttons');
          check(a.height <= 56 && b.height <= 56, 'single-line buttons ' + [a.height, b.height]);
          const perks = [...get('.hb-hero-risk').children];
          check(perks.map(el => el.textContent.trim()).join(' / ') === '30 days of Premium / No credit card required', 'trial terms');
          const [offer, noCard] = perks.map(el => el.getBoundingClientRect());
          if (width >= 390) {
            check(Math.abs(a.top - b.top) < 1 && a.right < b.left, 'aligned hero actions');
            check(Math.abs(offer.top - noCard.top) < 1 && offer.right < noCard.left && offer.top > b.bottom, 'trial terms below buttons');
          } else {
            check(a.bottom < b.top && b.bottom < offer.top && offer.bottom < noCard.top, 'stacked actions and terms');
          }
          const heading = get('#hb-main h1');
          check(heading.textContent.trim() === 'Multiple conditions. One clear picture.', 'hero headline');
          for (const line of heading.querySelectorAll('.hb-hero-headline-line')) {
            const range = doc.createRange();
            range.selectNodeContents(line);
            check(range.getClientRects().length === 1 && range.getBoundingClientRect().right <= heading.getBoundingClientRect().right + 1,
              line.textContent + ' fits');
          }
          const entry = get('.wn-entry'), explanation = get('.wn-explanation');
          const sameStyle = (a, b, props) => props.every(prop =>
            frame.contentWindow.getComputedStyle(a)[prop] === frame.contentWindow.getComputedStyle(b)[prop]);
          check(sameStyle(entry, explanation, ['backgroundImage','borderRadius','borderTop','boxShadow','padding']), 'paired cards');
          for (const prop of ['backgroundColor','backgroundImage','borderRadius','borderTop','boxShadow','padding']) {
            check(sameStyle(entry, get('#hb-conditions'), [prop]), 'condition ' + prop + ' ' +
              frame.contentWindow.getComputedStyle(get('#hb-conditions'))[prop] + ' vs ' +
              frame.contentWindow.getComputedStyle(entry)[prop]);
          }
          const type = ['fontSize','fontWeight','lineHeight','letterSpacing','color'];
          check(sameStyle(get('.wn-explanation h2'), get('.wn-diary-story h3'), type), 'paired headings');
          check(sameStyle(get('.wn-diary-intro'), get('.wn-diary-story p'), type), 'paired subtitles');
          // The tracking cards share a softer lime than the hero, not the paler frame used further down.
          check(frame.contentWindow.getComputedStyle(entry).backgroundColor === 'rgb(227, 249, 176)' &&
            frame.contentWindow.getComputedStyle(explanation).backgroundColor === 'rgb(227, 249, 176)', 'cards use the softer lime');
          check(entry.offsetWidth > 0 && entry.scrollWidth <= entry.clientWidth + 1, 'example fits');
          const resources = get('#wn-resources');
          check(sameStyle(get('#hb-conditions h2'), get('#wn-pricing-title'), type), 'pricing heading');
          check(sameStyle(get('#hb-conditions p'), get('.wn-plan-intro p'), type), 'pricing subtitle');
          const gapAbove = resources.getBoundingClientRect().top - get('#hb-how').getBoundingClientRect().bottom;
          const gapBelow = parseFloat(frame.contentWindow.getComputedStyle(resources).marginBottom);
          check(gapBelow > 0 && Math.abs(gapAbove - gapBelow) < 1, 'balanced resource spacing');
          check(get('#hb-conditions').scrollWidth <= get('#hb-conditions').clientWidth + 1, 'conditions fit');
          check(width > 700 ? explanation.getBoundingClientRect().right <= entry.getBoundingClientRect().left
            : explanation.getBoundingClientRect().bottom <= entry.getBoundingClientRect().top, 'example position');
          const features = [...doc.querySelectorAll('.wn-feature-list a')];
          check(features.length === 4, 'four feature shortcuts');
          for (const target of [...features, get('.wn-iphone'), get('.hb-hero-demo-link'), get('.hb-hero-trust a')]) {
            const rect = target.getBoundingClientRect();
            check(rect.width > 0 && rect.left >= -1 && rect.right <= width + 1 &&
              target.scrollWidth <= target.clientWidth + 1, target.textContent.trim() + ' fits');
          }
          for (const target of features) {
            check(target.offsetHeight >= 44, 'feature touch target');
            const title = target.querySelector('strong').getBoundingClientRect();
            const cue = target.querySelector('.wn-feature-preview').getBoundingClientRect();
            const detail = target.querySelector('.wn-feature-detail').getBoundingClientRect();
            check(cue.height > 0 && title.bottom <= detail.top &&
              (cue.top >= detail.bottom || (cue.left >= title.right &&
                (cue.bottom <= detail.top || cue.left >= detail.right))), 'clear preview layout');
          }
          const style = (sel, pseudo) => frame.contentWindow.getComputedStyle(get(sel), pseudo);
          const bounds = sel => get(sel).getBoundingClientRect();
          for (const sel of ['.wn-founder-portrait img', '.wn-founder-orbits', '.wn-founder-heart', '.wn-founder-quote svg', '.wn-ribbon-art']) {
            const rect = bounds(sel);
            check(rect.width > 0 && rect.height > 0 && rect.left >= 0 && rect.right <= width, sel + ' visible');
          }
          check(bounds('.wn-founder-portrait img').right <= bounds('.wn-founder-heading').left, 'portrait beside heading');
          check(style('.wn-founder-card').backgroundColor === 'rgb(227, 249, 176)' && style('.wn-ribbon-card').backgroundColor === 'rgb(227, 249, 176)', 'founder and ribbon card background');
          check(style('.wn-ribbon-art').backgroundImage.includes('wn-audience-art.svg'), 'ribbon graphic');
          const art = style('.wn-price-head', '::after');
          check(art.content !== 'none' && art.backgroundImage.includes('wn-plan-art.svg') && parseFloat(art.width) > 0, 'Premium artwork');
          const card = get('.wn-price-card').getBoundingClientRect();
          check(Math.abs(card.left + card.right - doc.documentElement.clientWidth) <= 2, 'Premium card centred ' + [card.left, card.right, doc.documentElement.clientWidth]);
          for (const sel of ['#hb-conditions a', '.wn-sample']) {
            check(style(sel, '::before').backgroundImage.includes('.svg'), sel + ' illustration');
          }
          const panels = [...entry.querySelectorAll('figure')];
          // Measure within the card, because choosing an example can scroll the page.
          const sampleOffset = () => bounds('.wn-sample').top - bounds('.wn-entry').top;
          const sampleTop = sampleOffset(), cardHeight = bounds('.wn-entry').height;
          check(get('#wn-show-diary').checked && panels.length === 3, 'diary is the default example');
          for (const id of ['diary', 'patterns', 'report']) {
            const label = get('label[for="wn-show-' + id + '"]');
            check(label.offsetHeight >= 44 && label.scrollWidth <= label.clientWidth + 1, id + ' touch target');
            label.click();
            const visible = panels.filter(panel => frame.contentWindow.getComputedStyle(panel).visibility === 'visible');
            check(visible.length === 1 && visible[0].id === 'wn-' + id, id + ' selected');
            const art = style('#wn-' + id + ' figcaption', '::after');
            check(art.backgroundImage.includes('wn-how-steps.svg') && parseFloat(art.width) > 50, id + ' art');
            check(Math.abs(sampleOffset() - sampleTop) < .1 && Math.abs(bounds('.wn-entry').height - cardHeight) < .1, id + ' stable card height');
            for (const node of get('#wn-' + id).querySelectorAll('strong, blockquote, li, dd, svg')) {
              const rect = node.getBoundingClientRect();
              check(rect.width > 0 && rect.left >= bounds('.wn-entry').left && rect.right <= bounds('.wn-entry').right,
                id + ' content in bounds');
            }
          }
          for (const sel of ['.wn-founder-card', '#wn-ribbon', '.wn-steps', '.wn-price-head']) {
            check(get(sel).scrollWidth <= get(sel).clientWidth + 1, sel + ' fits');
          }
          get('.wn-extras').open = true;
          const mascot = bounds('.wn-ember img');
          check(mascot.width > 0 && mascot.right <= width && mascot.left >= 0, 'Ember mascot fits the screen');
          get('.wn-extras').open = false;
          get('.wn-plan-comparison details').open = true;
          if (width > 700) {
            check(!menu.offsetWidth && get('.hb-nav-links').offsetWidth, 'desktop navigation');
            const signIn = get('.hb-nav-signin');
            check(signIn.innerText.trim() === 'Sign In' && signIn.pathname.endsWith('/dashboard'), 'desktop Sign In label and destination');
            check(signIn.offsetWidth && get('.hb-nav-desktop-label').offsetWidth && get('.hb-nav-desktop-label').innerText.trim() === 'Sign Up' && !get('.hb-nav-phone-label').offsetWidth, 'desktop account links unchanged');
            check(get('.hb-hero-copy').getBoundingClientRect().right <= get('.hb-fc-stage').getBoundingClientRect().left, 'desktop hero');
            continue;
          }
          check(get('.hb-hero-demo-link').offsetHeight >= 44, 'preview link');
          check(menu.offsetWidth >= 44 && !get('.hb-nav-links').offsetWidth, 'collapsed menu');
          get('.hb-nav-links').classList.add('hb-nav-open');
          check(get('.hb-nav-links').offsetHeight > 0, 'expanded menu');
          check(!get('.hb-nav-signin').offsetWidth && get('.hb-nav-cta').offsetHeight >= 44, 'mobile sign up target');
          check(get('.hb-nav-phone-label').innerText === 'Sign Up' && !get('.hb-nav-desktop-label').offsetWidth && get('.hb-nav-cta').href.endsWith('/pricing'), 'mobile sign up label and destination');
          const signin = get('.hb-mobile-signin');
          check(signin === get('.hb-nav-links').firstElementChild && signin.offsetHeight >= 44 && signin.href.endsWith('/dashboard'), 'sign in first in mobile menu');
          for (const sel of ['.hb-nav', '.hb-hero-copy', '.hb-fc-tabs', '.hb-fc-panels', '.wn-plan-comparison-scroll', '.hb-hero-primary-actions']) {
            const node = get(sel);
            check(node.scrollWidth <= node.clientWidth + 1, sel + ' overflow ' + node.scrollWidth + '/' + node.clientWidth);
          }
          for (const el of doc.querySelectorAll('.hb-hero-primary-actions a,.hb-fc-tab')) {
            check(el.offsetHeight >= 44 && el.scrollWidth <= el.clientWidth + 1, el.textContent.trim() + ' target');
          }
          check(get('.hb-fc-stage').getBoundingClientRect().top >= get('.hb-hero-copy').getBoundingClientRect().bottom, 'stacked preview');
        }
        document.body.textContent = results.length ? results.join(' | ') : 'layout passed';
      };
    </script>`);
    const result = execFileSync(browser, ['--headless', '--disable-gpu', '--no-first-run',
      '--user-data-dir=' + join(dir, 'profile'), '--virtual-time-budget=5000', '--dump-dom',
      pathToFileURL(file).href], { encoding: 'utf8', timeout: 30000, stdio: ['ignore', 'pipe', 'pipe'] });
    assert.equal(result.match(/<body>([\s\S]*?)<\/body>/)?.[1]?.slice(0, 1000), 'layout passed');
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});
