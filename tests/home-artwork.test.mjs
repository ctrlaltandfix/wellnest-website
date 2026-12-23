import test from 'node:test';
import assert from 'node:assert/strict';
import { execFile } from 'node:child_process';
import { once } from 'node:events';
import { existsSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { createServer } from 'node:http';
import { tmpdir } from 'node:os';
import { extname, join } from 'node:path';
import { promisify } from 'node:util';
import { stripBase } from '../cloudflare/sitepaths.js';
import { discovery } from '../tools/discovery.mjs';
import { homepage } from '../tools/homepage.mjs';
import { trackerComparison } from '../tools/tracker-comparison.mjs';

const chrome = ['/usr/bin/google-chrome', '/usr/bin/chromium-browser'].find(existsSync);
const mime = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css',
  '.webp': 'image/webp', '.svg': 'image/svg+xml', '.png': 'image/png', '.woff2': 'font/woff2' };

// Run the same transformations as the deployment without rebuilding dist
// during concurrent tests. Serve only the public page and its local assets.
function serve(req, res) {
  const path = new URL(req.url, 'http://127.0.0.1').pathname;
  const policy = "default-src 'none'; frame-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; base-uri 'none'; form-action 'none'";
  res.setHeader('Content-Security-Policy', policy);
  if (path === '/tracker-test') {
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    return res.end('<!doctype html><body><div class="cp-page" data-tracker><div class="tracker-preview"></div></div>' +
      '<script type="module" src="/assets/wn-landing-cards-20261212b.js"></script>');
  }
  if (path === '/test') {
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    return res.end('<!doctype html><body><script>(' + run.toString() + ')()</script>');
  }
  const file = path === '/' ? 'index.html' : path.slice(1);
  const ext = extname(file);
  if (!mime[ext] || (file !== 'index.html' && !/^(assets|landing)\/(?:[\w-]+\/)*[\w.-]+$/.test(file)) || !existsSync(file)) {
    return res.writeHead(404).end();
  }
  res.setHeader('Content-Type', mime[ext] + (['.html','.js','.css'].includes(ext) ? '; charset=utf-8' : ''));
  const data = readFileSync(file);
  if (!['.html', '.js', '.css'].includes(ext)) return res.end(data);
  const root = trackerComparison(stripBase(data.toString()), file);
  res.end(homepage(discovery(root, file), file));
}

// Use actual React output and decoded images. An empty box with the correct
// dimensions must not pass when an image is missing from the build.
async function run() {
  const failures = [];
  // Only one iframe can own focus while the dialog opens and closes.
  let focusChecks = Promise.resolve();
  await Promise.all([320, 390, 900, 1024, 1366, 1920].map(async width => {
    const frame = document.createElement('iframe');
    frame.width = width;
    frame.height = 900;
    frame.src = '/';
    const loaded = new Promise(resolve => frame.onload = resolve);
    document.body.append(frame);
    await loaded;
    const doc = frame.contentDocument;
    const get = selector => doc.querySelector(selector);
    const check = (ok, label) => { if (!ok) failures.push(width + ' ' + label); };
    const tick = () => new Promise(resolve => setTimeout(resolve, 50));
    try {
      for (let i = 0; i < 60 && !get('#wn-appointment-card'); i++) await tick();
      const meds = get('#hb-fc-p2');
      const preview = meds.querySelector('.wn-dose-board');
      const tips = [...preview.querySelectorAll('dd')];
      const action = meds.querySelector('.hb-fc-btn');
      check(preview.scrollWidth <= preview.clientWidth + 1 && tips.length === 2 &&
        tips.every(row => row.scrollWidth <= row.clientWidth + 1), 'medication preview fits');
      check(preview.getBoundingClientRect().bottom <= action.getBoundingClientRect().top &&
        action.pathname === '/pricing', 'medication action below preview');
      const storyLink = get('.hb-nav-links a[href$="#wn-founder"]');
      check(storyLink?.textContent === 'My Story' && storyLink.previousElementSibling?.textContent === 'Pricing',
        'Pricing immediately before My Story');
      const link = get('.hb-hero-demo-link');
      check(link.textContent.trim() === 'See how it works', 'hero tour label');
      const overflow = doc.body.style.overflow;
      for (let i = 0; i < 60 && !get('#wn-tour-card')?.dataset.tourReady; i++) await tick();
      focusChecks = focusChecks.then(async () => {
        link.click();
        await tick();
        const dialog = get('#wn-tour-card')?.shadowRoot?.querySelector('dialog[open]');
        check(dialog?.getAttribute('aria-label') === 'WellNest product tour' && dialog.offsetWidth > 0, 'hero opens product tour');
        check(!get('.wn-tour-fold').open, 'inline tour remains collapsed');
        dialog.querySelector('.tour-dismiss').click();
        await tick();
        check(!dialog.isConnected && doc.body.style.overflow === overflow, 'tour closes and restores scrolling');
        check(doc.activeElement === link, 'tour returns focus');
        const guide = get('.hb-hero-trust a');
        check(guide?.offsetWidth > 0 && guide.href === 'https://wellnest.services/chronic-health-tracker-guide', 'visible hero guide');
        const trial = get('.hb-hero-primary-actions a');
        check(trial.textContent.trim() === 'Start my free trial', 'hero trial label');
        const terms = [...get('.hb-hero-risk').children].map(el => el.textContent.trim());
        check(terms[0] === '30 days of Premium' && terms[1] === 'No credit card required', 'trial offer first');
        check(Math.abs(trial.offsetWidth - link.offsetWidth) <= 1, 'matching hero button widths');
        for (const button of [trial, get('.hb-sticky-cta a')]) {
          const target = new URL(button.href);
          check(target.pathname === '/signup' && target.searchParams.get('from_url') === '/dashboard' &&
            target.searchParams.get('free') === '1', 'direct free signup');
        }
        check(get('.wn-hero-tools .wn-iphone').hostname === 'apps.apple.com', 'app store');
        check(get('.wn-hero-tools #wn-start-clarity summary')?.offsetHeight > 0, 'privacy disclosure');
        const heroTools = get('.wn-hero-tools');
        for (const control of heroTools.querySelectorAll('.wn-iphone, summary')) {
          check(control.offsetHeight >= 44 && control.scrollWidth <= control.clientWidth + 1,
            'secondary hero action fits');
        }
        check(heroTools.scrollWidth <= heroTools.clientWidth + 1, 'hero tools fit');
        const info = heroTools.querySelector('details');
        const trialToggle = info.querySelector('summary');
        trialToggle.scrollIntoView({ block: 'center' });
        trialToggle.click();
        const popover = info.querySelector('.wn-start-body').getBoundingClientRect();
        check(info.open && popover.width > 0 && popover.left >= 0 && popover.right <= width + 1, 'trial details open within viewport');
        trialToggle.click();
        check(!info.open, 'trial details close');
        const fold = get('.wn-tour-fold');
        const samples = get('.wn-examples');
        const prep = get('.wn-prep-fold');
        const card = get('#wn-appointment-card');
        check(samples.nextElementSibling === prep && prep.contains(card), 'separate appointment prep row');
        const previews = [
          [samples, 'Explore sample records and reports'],
          [prep, 'Appointment prep'],
          [fold, 'Take a look inside the app'],
          [get('.wn-kit-slot'), 'Get the free appointment prep kit'],
          [get('.wn-extras'), 'Meet Ember · Coming soon'],
          [get('.wn-storage'), 'Privacy and backup'],
        ];
        const group = get('#wn-resources');
        check(group.children.length === previews.length &&
          previews.every(([row], i) => group.children[i] === row), 'six previews in order');
        const backgrounds = previews.map(([row]) =>
          frame.contentWindow.getComputedStyle(row.querySelector('summary')).backgroundImage);
        check(backgrounds.slice(0, 5).every(background => background === backgrounds[4]) &&
          backgrounds[5] !== backgrounds[4], 'only Privacy and backup has a different gradient');
        const boxes = previews.map(([row]) => row.getBoundingClientRect());
        check(boxes.slice(1).every((box, i) => Math.abs(box.top - boxes[i].bottom - 12) < 1 &&
          Math.abs(box.left - boxes[0].left) < 1 && Math.abs(box.right - boxes[0].right) < 1),
          'collapsed previews align with equal spacing');
        for (const [details, heading] of previews) {
          const summary = details.querySelector('summary.wn-preview');
          check(!details.open && summary.querySelector('strong').textContent === heading, heading + ' collapsed');
          const icon = summary.querySelector('img');
          await icon.decode();
          const copy = summary.querySelector('span');
          const arrow = summary.querySelector('svg');
          check(icon.offsetWidth > 0 && summary.offsetHeight >= 44 &&
            icon.getBoundingClientRect().right <= copy.getBoundingClientRect().left &&
            copy.getBoundingClientRect().right <= arrow.getBoundingClientRect().left &&
            copy.scrollWidth <= copy.clientWidth + 1 && summary.scrollWidth <= summary.clientWidth + 1,
            heading + ' artwork, text and arrow fit');
          summary.click();
          check(previews.every(([row]) => row.open === (row === details)), heading + ' opens independently');
          if (details === prep) {
            const gap = details.querySelector('.wn-audience-links a').getBoundingClientRect().top - card.getBoundingClientRect().bottom;
            check(gap >= 0 && gap <= 16, 'appointment links gap ' + gap);
          }
          if (details.matches('.wn-storage')) {
            check(details.querySelector('a[href="/privacypolicy"]')?.offsetWidth > 0, 'privacy policy link');
          } else if (details.matches('.wn-extras')) {
            const panel = details.querySelector('.hb-ember-card');
            const features = panel.querySelectorAll('.hb-ember-feature');
            check(panel.offsetHeight > 0 && features.length === 4 &&
              [...features].every(el => el.offsetHeight > 0 && el.scrollWidth <= el.clientWidth + 1) &&
              panel.querySelector('.hb-ember-disclaimer').offsetHeight > 0, 'full Ember panel fits');
          } else if (details.matches('.wn-kit-slot')) {
            const form = details.querySelector('.wn-kit-form');
            check(form.querySelector('input[type=email]')?.offsetWidth > 0 &&
              form.querySelector('input[type=checkbox]')?.offsetWidth > 0, 'kit email and consent');
            // Exercise validation without entering an address or requesting an email.
            form.querySelector('button[type=submit]').click();
            check(form.querySelector('[role=status]').textContent.includes('valid email'), 'kit email validation');
          }
          if (details === prep) {
            check(card.offsetHeight > 0 && prep.offsetHeight >= summary.offsetHeight + card.offsetHeight,
              'appointment prep expands to fit the report');
            card.shadowRoot.querySelector('.expand').click();
            check(card.shadowRoot.querySelector('dialog[open]'), 'full appointment report opens');
            card.shadowRoot.querySelector('[aria-label="Close report"]').click();
          }
          summary.click();
          // A closed details can still lay out its descendants. Measure the row itself.
          check(!details.open && Math.abs(details.offsetHeight - summary.offsetHeight) <= 1, heading + ' closes to its summary');
        }
        const tour = get('#hb-product-tour').shadowRoot;
        for (const id of ['chronic-pain', 'medications', 'appointments', 'expenses']) {
          const feature = get('.wn-feature-list a[data-screen="' + id + '"]');
          check(feature.pathname === '/landing/product-tour/' + id + '.webp', id + ' screenshot fallback');
          feature.click();
          await tick();
          const active = tour.querySelector('[data-active=true] img');
          check(fold.open && active.src === feature.href && tour.querySelector('.tour-play').textContent === 'Play tour', id + ' preview');
          check(tour.activeElement === tour.querySelector('[aria-selected=true]'), id + ' tour focus');
          fold.open = false;
        }
        // Expanded dialogs also claim focus. Keep them in the same iframe queue.
        fold.open = true;
        tour.querySelector('.tour-expand').click();
        await tick();
        check(tour.querySelector('dialog[open]'), 'expanded player');
        tour.querySelector('dialog [aria-label="Close product tour"]').click();
        await tick();
        check(!tour.querySelector('dialog[open]'), 'inline player restored');
        fold.open = false;
        // Activating a label also moves focus, so keep these in the same queue.
        const toggle = get('.wn-rotation');
        const intro = get('.wn-diary-story');
        const title = intro.querySelector('h3').getBoundingClientRect();
        check(intro.contains(toggle) && toggle.offsetHeight >= 44 &&
          title.right <= toggle.getBoundingClientRect().left, 'playback control clears the heading');
        const initial = toggle.getAttribute('aria-label');
        toggle.click();
        check(toggle.offsetWidth >= 44 && toggle.getAttribute('aria-label') !== initial, 'rotation control');
        toggle.click();
        check(toggle.getAttribute('aria-label') === initial, 'rotation restored');
        const slides = get('.wn-scenes');
        const linkTop = get('.wn-sample').offsetTop;
        for (const id of ['patterns', 'report', 'diary']) {
          get('label[for="wn-show-' + id + '"]').click();
          const panel = get('#wn-' + id);
          check(frame.contentWindow.getComputedStyle(panel).visibility === 'visible' &&
            slides.scrollWidth <= slides.clientWidth + 1, id + ' after startup');
          check(get('.wn-sample').offsetTop === linkTop, id + ' keeps sample link in place');
        }
        check(get('.wn-sample').getAttribute('href') === '/wellnest-sample-pain-report.pdf', 'sample PDF');
      });
      await focusChecks;
      for (const sel of ['.wn-tour-fold', '.wn-examples', '.wn-prep-fold', '.wn-extras', '.wn-storage', '.wn-kit-slot']) get(sel).open = true;
      await doc.fonts.ready;
      await tick();
      check(get('#hb-features').lastElementChild === get('#wn-resources') &&
        get('#hb-features').nextElementSibling === get('#wn-pricing') &&
        get('#wn-pricing').nextElementSibling === get('#wn-story') &&
        get('#wn-founder').nextElementSibling === get('#wn-ribbon') &&
        get('#wn-story').nextElementSibling === get('.hb-questions'), 'previews, pricing, story, ribbon, FAQ order');
      const pricing = get('.wn-price-card');
      const ribbon = get('#wn-ribbon');
      check(get('.wn-ribbon-card').getBoundingClientRect().top - ribbon.getBoundingClientRect().top >= 20,
        'space above the ribbon card');
      const [first, second, last] = [...ribbon.querySelectorAll('li')].map(el => el.getBoundingClientRect());
      check(second.right < last.left && second.top === last.top && ribbon.scrollWidth <= ribbon.clientWidth + 1,
        'last two ribbon badges stay side by side');
      if (width > 540) check(first.top === last.top, 'all ribbon badges share one row');
      const priceBounds = pricing.getBoundingClientRect();
      const panelBounds = get('.wn-plan-panel').getBoundingClientRect();
      const ribbonBounds = get('.wn-ribbon-card').getBoundingClientRect();
      check(Math.abs(ribbonBounds.left - panelBounds.left) < 1 &&
        Math.abs(ribbonBounds.right - panelBounds.right) < 1, 'ribbon matches pricing edges');
      if (width >= 1024) check(Math.abs(ribbonBounds.height - priceBounds.height) < 1, 'ribbon matches pricing height');
      for (const summary of doc.querySelectorAll('summary.wn-preview')) {
        const rect = summary.getBoundingClientRect();
        check(Math.abs(panelBounds.left - rect.left) < 1 && Math.abs(panelBounds.right - rect.right) < 1,
          'open preview aligns with pricing');
      }
      const tourBounds = get('.wn-tour-fold').getBoundingClientRect();
      check(Math.abs(panelBounds.left - tourBounds.left) < 1 && Math.abs(panelBounds.right - tourBounds.right) < 1,
        'pricing aligns with app tour');
      const prices = [...pricing.querySelectorAll('.wn-rates dd')];
      check(prices.map(el => el.textContent).join(' ') === 'A$4.99 A$44.99', 'both rates visible');
      for (const el of [pricing, ...prices, ...pricing.querySelectorAll('.wn-price-trial, .wn-price-cta, .wn-price-saving')]) {
        const rect = el.getBoundingClientRect();
        check(rect.width > 0 && rect.height > 0 && rect.left >= priceBounds.left - 1 &&
          rect.right <= priceBounds.right + 1 && el.scrollWidth <= el.clientWidth + 1, 'pricing fits ' + el.className);
      }
      const benefits = get('.wn-price-benefits').getBoundingClientRect();
      const billing = get('.wn-price-billing').getBoundingClientRect();
      check(priceBounds.width > 740 ? benefits.right < billing.left : benefits.bottom < billing.top, 'responsive pricing columns');
      check(get('.wn-price-cta').getAttribute('href') === '/pricing', 'subscription options link');
      const faq = get('.hb-questions-layout').getBoundingClientRect();
      const story = get('.wn-founder-card').getBoundingClientRect();
      check(story.width > 0 && Math.abs(story.left - faq.left) < 1 && Math.abs(story.right - faq.right) < 1,
        'founder and FAQ edges ' + [story.left, story.right, faq.left, faq.right]);
      const heading = get('#hb-main h1');
      check(heading.textContent.trim() === 'Multiple conditions. One clear picture.', 'hero after startup');
      for (const line of heading.querySelectorAll('.hb-hero-headline-line')) {
        const range = doc.createRange();
        range.selectNodeContents(line);
        check(range.getClientRects().length === 1 && range.getBoundingClientRect().right <= heading.getBoundingClientRect().right + 1,
          line.textContent + ' fits after startup');
      }
      check(get('.hb-hero-lead').textContent.trim() === 'Keep your symptoms, flare-ups and medications together across multiple conditions. Spot patterns, understand how your health affects daily life and turn your notes into clear reports for your doctor.', 'hero lead');
      check(get('.wn-diary-intro a').pathname === '/chronic-pain-diary', 'ongoing pain tracker link');
      const shortcuts = [...doc.querySelectorAll('.wn-feature-list a')];
      check(shortcuts.map(el => el.querySelector('strong').textContent).join('|') ===
        'Pain & flares|Medications|Appointments|Medical expenses', 'tracking categories');
      check(shortcuts.every(el => el.querySelector('.wn-feature-preview')?.innerText.trim() === 'Preview'),
        'visible preview cues');
      check(get('[data-screen="medications"] .wn-feature-detail').textContent.includes('past treatments'), 'visible treatment history');
      if (width >= 1440) {
        const rects = shortcuts.map(a => a.getBoundingClientRect());
        check(rects[0].top === rects[1].top && rects[0].left === rects[2].left &&
          rects[0].right < rects[1].left && rects[0].bottom < rects[2].top, 'two by two shortcuts');
        check(get('.wn-score').offsetWidth <= 145 && get('.wn-entry').offsetHeight < 680, 'compact example');
      }
      const conditions = get('#hb-conditions');
      const hero = get('.hb-hero.hb-container');
      const frameWidth = parseFloat(frame.contentWindow.getComputedStyle(hero, '::before').width);
      const left = hero.getBoundingClientRect().left + (hero.offsetWidth - frameWidth) / 2;
      for (const selector of ['#hb-how', '#hb-conditions', '#wn-resources']) {
        const rect = get(selector).getBoundingClientRect();
        check(Math.abs(rect.left - left) < 1 && Math.abs(rect.right - left - frameWidth) < 1, selector + ' matches hero edges');
      }
      const links = [...conditions.querySelectorAll('a')];
      const paths = ['/chronic-pain-diary', '/crps-tracker', '/asthma-tracker', '/seizure-diary'];
      check(links.length === paths.length && conditions.scrollWidth <= conditions.clientWidth + 1, 'condition cards fit');
      links.forEach((link, i) => {
        const items = [...link.querySelectorAll('li')];
        check(link.pathname === paths[i] && items.length === 3 &&
          items.every(item => item.offsetHeight > 0 && item.scrollWidth <= item.clientWidth + 1) &&
          link.scrollWidth <= link.clientWidth + 1,
          'condition link and summary ' + paths[i]);
      });
      for (const sel of ['.wn-diary-intro', '.wn-diary-story', '.wn-export-note']) {
        const copy = get('#hb-how ' + sel);
        check(copy?.offsetHeight > 0 && copy.scrollWidth <= copy.clientWidth + 1, sel + ' visible and fits');
      }
      check(get('.wn-export-note').textContent.includes('Premium'), 'PDF export plan disclosed');
      const tour = get('#hb-product-tour').shadowRoot;
      const tabs = [...tour.querySelectorAll('[role=tab]')];
      const shots = [];
      for (const tab of tabs) {
        tab.click();
        await tick();
        const img = tour.querySelector('[data-active=true] img');
        check(tab.getAttribute('aria-selected') === 'true' && img.alt.includes(tab.textContent), 'matching slide');
        shots.push(img);
      }
      check(shots.length === 11, 'all tour screens');
      const banner = get('.wn-phones img');
      await Promise.all([...shots, banner, get('.wn-founder-portrait img'), get('.hb-ember-mascot img')].map(async img => {
        img.loading = 'eager';
        try { await img.decode(); } catch { check(false, 'missing ' + img.src.split('/').pop()); }
      }));
      check(banner.currentSrc.includes('banner-mobile') === (width <= 700), 'responsive banner');
      for (const img of shots) {
        const rect = img.getBoundingClientRect();
        check(rect.width > 0 && Math.abs(rect.height - rect.width * img.naturalHeight / img.naturalWidth) < 1 &&
          frame.contentWindow.getComputedStyle(img).objectFit === 'contain', 'uncropped ' + img.src.split('/').pop());
      }
      for (const sel of ['.wn-founder-portrait img', '.wn-founder-heart', '.wn-ribbon-art', '.wn-phones img',
        '#wn-records-card', '#wn-care-card', '#wn-condition-card', '#wn-appointment-card', '.wn-kit-card']) {
        const rect = get(sel)?.getBoundingClientRect();
        check(rect?.width > 0 && rect.height > 0 && rect.left >= -1 && rect.right <= width + 1, sel + ' visible and in bounds');
      }
      const player = tour.querySelector('.tour').getBoundingClientRect();
      check(player.width > 0 && player.left >= -1 && player.right <= width + 1, 'inline player in bounds');
      tour.querySelector('[aria-label="Next screenshot"]').click();
      await tick();
      check(tabs[0].getAttribute('aria-selected') === 'true', 'tour wraps');
    } catch (error) {
      check(false, error.message);
    }
  }));
  // Even a wide desktop can have a sub-480px tracker card at browser zoom.
  const frame = document.createElement('iframe');
  frame.width = 1440;
  frame.height = 800;
  frame.src = '/tracker-test';
  const loaded = new Promise(resolve => frame.onload = resolve);
  document.body.append(frame);
  await loaded;
  const host = frame.contentDocument.querySelector('#wn-tracker-tour');
  const root = host.shadowRoot;
  const tick = () => new Promise(resolve => setTimeout(resolve, 40));
  for (let i = 0; i < 30 && !root.querySelector('.tour'); i++) await tick();
  const tabs = [...root.querySelectorAll('[role=tab]')];
  if (tabs.length !== 11) failures.push('tracker screen count');
  const list = root.querySelector('.tour-tabs');
  const stage = root.querySelector('.tour-stage');
  const controls = [...root.querySelectorAll('.tour-controls button')];
  for (const width of [242, 318, 360, 369, 370, 382, 410, 455, 468, 479, 480, 511, 540, 560, 620, 650, 760]) {
    host.style.width = width + 'px';
    const strip = width < 370;
    const maxHeight = strip ? 630 : width <= 480 ? 535 : width > 620 ? 740 : 615;
    if (host.offsetHeight > maxHeight || Math.abs(stage.clientHeight - stage.clientWidth * 1335 / 1440) > 2) {
      failures.push('tracker dimensions ' + width + 'x' + host.offsetHeight + ' stage ' + stage.clientWidth + 'x' + stage.clientHeight);
    }
    if (strip ? !tabs.every(tab => tab.offsetTop === tabs[0].offsetTop)
              : list.getBoundingClientRect().right > stage.getBoundingClientRect().left) {
      failures.push('tracker screen list at ' + width);
    }
    if (stage.clientWidth < width * .55 || controls.length !== 4 ||
      !controls.every(el => el.offsetTop === controls[0].offsetTop) ||
      [...tabs, ...controls, root.querySelector('.tour')].some(el => el.scrollWidth > el.clientWidth + 1)) {
      failures.push('tracker controls or screenshot at ' + width);
    }
    tabs[0].dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true }));
    await tick();
    if (tabs[1].getAttribute('aria-selected') !== 'true') failures.push('tracker arrow at ' + width);
    if (width === 318) {
      list.style.scrollBehavior = 'auto';
      tabs[1].dispatchEvent(new KeyboardEvent('keydown', { key: 'End', bubbles: true }));
      await tick();
      const last = tabs.at(-1).getBoundingClientRect();
      if (last.right > list.getBoundingClientRect().right + 1 || tabs.at(-1).getAttribute('aria-selected') !== 'true') {
        failures.push('tracker scrolls to active screen');
      }
    }
  }
  for (const tab of tabs) {
    tab.click();
    await tick();
    const title = root.querySelector('.tour-title');
    if (!title.textContent.includes(tab.textContent) || title.scrollWidth > title.clientWidth + 1) failures.push('tracker ' + tab.textContent);
  }
  root.querySelector('.tour-expand').click();
  await tick();
  if (!root.querySelector('dialog[open]')) failures.push('tracker expand');
  document.body.textContent = failures.join(' | ') || 'artwork passed';
}

test('homepage graphics render after startup and the tour shows full screens', { skip: !chrome }, async () => {
  const server = createServer(serve);
  const profile = mkdtempSync(join(tmpdir(), 'wn-art-'));
  try {
    server.listen(0, '127.0.0.1');
    await once(server, 'listening');
    const { stdout } = await promisify(execFile)(chrome, ['--headless', '--disable-gpu', '--no-first-run',
      '--disable-background-networking', '--hide-scrollbars', '--user-data-dir=' + profile,
      '--virtual-time-budget=18000', '--dump-dom', 'http://127.0.0.1:' + server.address().port + '/test'],
      { timeout: 45000 });
    assert.equal(stdout.match(/<body>([\s\S]*?)<\/body>/)?.[1].slice(0, 1200), 'artwork passed');
  } finally {
    server.close();
    server.closeAllConnections();
    rmSync(profile, { recursive: true, force: true });
  }
});
