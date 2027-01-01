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
import { chartSignup } from '../tools/chart-signup.mjs';
import { guideSignup } from '../tools/guide-signup.mjs';

const chrome = ['/usr/bin/google-chrome', '/usr/bin/chromium-browser',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'].find(existsSync);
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
  if (path === '/test' || path === '/comparison-test' || path === '/print-trial-test') {
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    const check = path === '/test' ? run : path === '/comparison-test' ? comparisonFlow : printTrialFlow;
    return res.end('<!doctype html><body><script>(' + check.toString() + ')()</script>');
  }
  const guides = ['/wellnest-vs-bearable', '/best-chronic-illness-tracker-apps', '/chronic-pain-diary', '/seizure-diary', '/asthma-tracker'];
  guides.push('/pain-scale-chart', '/chronic-health-tracker-guide');
  const file = path === '/' ? 'index.html' : path.slice(1) + (guides.includes(path) ? '.html' : '');
  const ext = extname(file);
  if (!mime[ext] || (file !== 'index.html' && !guides.includes(path) && !/^(assets|landing)\/(?:[\w-]+\/)*[\w.-]+$/.test(file)) || !existsSync(file)) {
    return res.writeHead(404).end();
  }
  res.setHeader('Content-Type', mime[ext] + (['.html','.js','.css'].includes(ext) ? '; charset=utf-8' : ''));
  const data = readFileSync(file);
  if (!['.html', '.js', '.css'].includes(ext)) return res.end(data);
  const root = trackerComparison(stripBase(data.toString()), file);
  const page = homepage(discovery(root, file), file);
  res.end(guideSignup(chartSignup(page, file), file));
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
      // The kit and pricing load separately, so wait for both.
      for (let i = 0; i < 60 && !(get('.wn-kit-card') && get('.wn-plan-panel')); i++) await tick();
      for (const [index, kind] of [[1, 'pain'], [3, 'seizure'], [4, 'asthma']]) {
        const link = get('#hb-fc-p' + index + ' .hb-fc-btn');
        check(link?.getAttribute('href') === '/chronic-pain-diary?tracker=' + kind + '#wd-workspace',
          kind + ' preview destination');
      }
      const start = get('#hb-fc-p0 .hb-fc-btn');
      check(start?.getAttribute('href') === '/chronic-pain-diary#wd-workspace' &&
        start.textContent.trim() === 'Try one entry free', 'Summary starts one free entry');
      check(get('.wn-sample-tile')?.pathname === '/wellnest-sample-pain-report.pdf', 'hero sample retained');
      const calm = !!get('link[href*="wn-home-calm.css"]');
      // Compare the same rendered page with and without the optional finish.
      // Do this synchronously so the rotating examples cannot change mid-check.
      const finish = get('link[href*="wn-home-polish.css"]');
      if (finish) {
        await doc.fonts.ready;
        const sheet = finish.sheet;
        const heading = get('.hb-hero-headline-live');
        const colour = () => frame.contentWindow.getComputedStyle(heading).color;
        const elements = [...doc.querySelectorAll('#homebeta *:not(.wn-waves, .wn-waves *)')].filter(el => el instanceof frame.contentWindow.HTMLElement);
        const box = el => [el.offsetLeft, el.offsetTop, el.offsetWidth, el.offsetHeight, el.scrollWidth, el.scrollHeight].join(',');
        const styled = elements.map(box);
        const accent = colour();
        try {
          sheet.disabled = true;
          check(colour() !== accent, 'homepage finish is applied');
          const moved = elements.findIndex((el, i) => box(el) !== styled[i]);
          if (moved !== -1) {
            const el = elements[moved];
            check(false, 'homepage finish changed layout of ' + (el.id || el.className || el.tagName) +
              ' from ' + box(el) + ' to ' + styled[moved]);
          }
        } finally {
          sheet.disabled = false;
        }
        // The moving waves must slide by transform. Animating their background
        // redraws them every frame, even off screen, and made the page sluggish.
        const waves = doc.getAnimations().filter(a => a.effect.target?.closest?.('.wn-waves'));
        check(waves.length === 6 && waves.every(a => a.effect.getKeyframes().every(k => 'transform' in k)), 'six wave strips slide');
        // Keep artwork intact when applying a background to the action arrows.
        const style = (el, pseudo) => frame.contentWindow.getComputedStyle(el, pseudo);
        for (const selector of ['.wn-iphone', '.wn-hero-tools summary', '.wn-sample-tile']) {
          check(style(get(selector), '::after').backgroundImage.includes('svg'), selector + ' arrow');
        }
        check(style(get('.hb-fc-glow')).backgroundImage.includes('hero-ranges'), 'original landscape');
        for (const group of [get('.wn-plan-comparison details'), ...doc.querySelectorAll('.hb-faq')]) {
          const summary = group.querySelector('summary');
          const panel = summary.nextElementSibling;
          summary.click();
          check(group.open && panel.offsetHeight > 0 && group.scrollWidth <= group.clientWidth + 1,
            summary.textContent.trim() + ' opens in bounds');
          const expanded = box(panel);
          try {
            sheet.disabled = true;
            check(box(panel) === expanded, summary.textContent.trim() + ' keeps its expanded layout');
          } finally {
            sheet.disabled = false;
            summary.click();
          }
          check(!group.open, summary.textContent.trim() + ' closes');
        }
      }
      const why = get('.hb-hero-trust .wn-story-link');
      check(why?.hash === '#wn-founder' && why.offsetWidth > 0 && why.scrollWidth <= why.clientWidth + 1 &&
        frame.contentWindow.getComputedStyle(why).color === (calm ? 'rgb(18, 100, 80)' :
          get('link[href*="wn-home-flow.css"]') ? 'rgb(15, 45, 38)' : 'rgb(239, 251, 217)'), 'founder link contrast and fit');
      for (const selector of ['.wn-create-pdf', '.wn-sample']) {
        const cta = get('.wn-report-actions ' + selector);
        check(cta?.offsetHeight >= 44 && cta.scrollWidth <= cta.clientWidth + 1 &&
          cta.getBoundingClientRect().right <= width + 1, selector + ' usable touch target');
      }
      check(get('.wn-create-pdf')?.href === start?.href && get('.wn-export-note a')?.pathname === '/pricing',
        'report demo, creation and saved diary pricing');
      const meds = get('#hb-fc-p2');
      const preview = meds.querySelector('.wn-dose-board');
      const tips = [...preview.querySelectorAll('dd')];
      const action = meds.querySelector('.hb-fc-btn');
      check(preview.scrollWidth <= preview.clientWidth + 1 && tips.length === 2 &&
        tips.every(row => row.scrollWidth <= row.clientWidth + 1), 'medication preview fits');
      // Layout offsets, because the phone that holds the card is tilted.
      check(preview.offsetTop + preview.offsetHeight <= action.parentElement.offsetTop &&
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
        check(!get('.wn-tour-fold, .wn-prep-fold, .wn-storage, #wn-appointment-card, .wn-phones'), 'removed resources absent');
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
        check(!frame.contentDocument.querySelector('.wn-examples, .wn-gallery, #wn-records-card, #wn-care-card, #wn-condition-card'), 'sample disclosure removed');
        const group = get('#wn-resources');
        const kit = get('.wn-kit-slot');
        const ember = get('.wn-extras');
        check(group.children.length === 2 && group.firstElementChild === kit && group.lastElementChild === ember,
          'kit followed by Ember');
        check(!group.querySelector('details, summary, .wn-preview'), 'no resource dropdowns');
        const first = kit.getBoundingClientRect(), second = ember.getBoundingClientRect();
        check(Math.abs(second.top - first.bottom - (first.top - get('#hb-how').getBoundingClientRect().bottom)) < 1 && Math.abs(first.left - second.left) < 1 &&
          Math.abs(first.right - second.right) < 1, 'resource cards align');
        {
          const panel = ember.querySelector('.wn-ember');
          const features = panel.querySelectorAll('li');
          const style = el => frame.contentWindow.getComputedStyle(el);
          const colours = new Set([...features].map(item => style(item).backgroundColor));
          // With the flowing sections on, Ember is a dark green card with light words.
          const dark = !!get('link[href*="wn-home-flow.css"]');
          check(dark
            ? style(panel).backgroundImage.includes('rgb(23, 76, 59)') &&
              [...panel.querySelectorAll('h2, h2 em, .wn-ember-intro p')].every(el => style(el).color === 'rgb(245, 255, 227)')
            : style(panel).backgroundColor === style(get('.wn-plan-panel')).backgroundColor &&
              style(panel.querySelector('h2')).color === style(get('#wn-pricing-title')).color, 'Ember card colours');
          check([...features].every(item => style(item).color === 'rgb(15, 45, 38)') && colours.size === (calm ? 1 : 3), 'readable Ember features');
          check(panel.offsetHeight > 0 && panel.offsetHeight < (width >= 1024 ? 320 : 560) &&
            features.length === 3 && [...features].every(el => el.offsetHeight > 0 && el.scrollWidth <= el.clientWidth + 1) &&
            panel.querySelector('p').offsetHeight > 0, 'compact Ember panel fits');
          const form = kit.querySelector('.wn-kit-form');
          check(kit.querySelector('h2').textContent === 'Free appointment prep kit' &&
            style(kit.querySelector('.wn-kit-card')).backgroundColor === style(calm ? get('.wn-entry') : panel).backgroundColor &&
            (width < 1024 || kit.offsetHeight < 310), 'compact kit matches Ember');
          check(form.querySelector('input[type=email]')?.offsetWidth > 0 &&
            form.querySelector('input[type=checkbox]')?.offsetWidth > 0, 'kit email and consent');
          // Exercise validation without entering an address or requesting an email.
          form.querySelector('button[type=submit]').click();
          check(form.querySelector('[role=status]').textContent.includes('valid email'), 'kit email validation');
        }
      const tour = get('#wn-tour-card').shadowRoot;
        const destinations = {"chronic-pain":"chronic-pain-diary","medications":"medication-tracker","appointments":"appointment-prep-checklist","expenses":"medical-expense-tracker"};
        for (const [id, slug] of Object.entries(destinations)) {
          const feature = get('.wn-feature-list a[data-screen="' + id + '"]');
          check(feature.pathname === '/' + slug, id + ' public page fallback');
          feature.click();
          await tick();
          const active = tour.querySelector('[data-active=true] img');
          check(active?.src.endsWith('/landing/product-tour/' + id + '.webp') && tour.querySelector('.tour-play').textContent === 'Play tour', id + ' preview');
          tour.querySelector('.tour-dismiss').click();
          await tick();
          check(doc.activeElement === feature, id + ' preview returns focus');
        }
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
      await doc.fonts.ready;
      await tick();
      check(get('#hb-features').lastElementChild === get('#wn-resources') &&
        get('#hb-features').nextElementSibling === get('#wn-pricing') &&
        get('#wn-pricing').nextElementSibling === get('#wn-story') &&
        get('#wn-founder').nextElementSibling === get('#wn-ribbon') &&
        get('#wn-story').nextElementSibling === get('.hb-questions'), 'previews, pricing, story, ribbon, FAQ order');
      const pricing = get('.wn-price-card');
      const ribbon = get('#wn-ribbon');
      const ribbonCard = get('.wn-ribbon-card').getBoundingClientRect();
      const resourceGap = parseFloat(frame.contentWindow.getComputedStyle(get('#wn-resources')).rowGap);
      const founderBounds = get('.wn-founder-card').getBoundingClientRect();
      const founderTopGap = founderBounds.top - get('#wn-pricing').getBoundingClientRect().bottom;
      const founderBottomGap = ribbonCard.top - founderBounds.bottom;
      check(Math.abs(founderTopGap - founderBottomGap) < 1 && Math.abs(founderTopGap - resourceGap) < 1, 'equal visible gaps above and below My Story: ' + [founderTopGap, founderBottomGap, resourceGap]);
      check(Math.abs(founderBottomGap - resourceGap) < 1 && Math.abs(get('.hb-questions-layout').getBoundingClientRect().top - ribbonCard.bottom - resourceGap) < 1, 'ribbon gaps match resource cards');
      const [first, second, last] = [...ribbon.querySelectorAll('li')].map(el => el.getBoundingClientRect());
      check(second.right < last.left && second.top === last.top && ribbon.scrollWidth <= ribbon.clientWidth + 1,
        'last two ribbon badges stay side by side');
      if (width > 540) check(first.top === last.top, 'all ribbon badges share one row');
      const priceBounds = pricing.getBoundingClientRect();
      const panelBounds = get('.wn-plan-panel').getBoundingClientRect();
      const ribbonBounds = get('.wn-ribbon-card').getBoundingClientRect();
      check(Math.abs(ribbonBounds.left - panelBounds.left) < 1 &&
        Math.abs(ribbonBounds.right - panelBounds.right) < 1, 'ribbon matches pricing edges');
      if (width >= 1024) check(ribbonBounds.height < priceBounds.height, 'ribbon stays compact');
      for (const resource of doc.querySelectorAll('#wn-resources > div')) {
        const rect = resource.getBoundingClientRect();
        check(Math.abs(panelBounds.left - rect.left) < 1 && Math.abs(panelBounds.right - rect.right) < 1,
          'resources align with pricing');
      }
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
      const expectedLead = calm
        ? 'Track symptoms and medication across multiple conditions. Bring a clear record of your flare-ups to your next appointment.'
        : 'Keep your symptoms, flare-ups and medications together across multiple conditions. Spot patterns, understand how your health affects daily life and turn your notes into clear reports for your doctor.';
      check(get('.hb-hero-lead').textContent.trim() === expectedLead, 'hero lead');
      check(get('.wn-diary-intro')?.textContent.trim() === 'Track chronic pain, CRPS, asthma and epilepsy in one account.', 'diary introduction after startup');
      check(get('.wn-diary-intro a')?.pathname === '/chronic-pain-diary', 'ongoing pain tracker link');
      const premiumLink = get('.wn-export-note a');
      check(premiumLink?.getClientRects().length === 1 && premiumLink.getBoundingClientRect().right <= width + 1,
        'Premium link stays on one line and fits the screen');
      const shortcuts = [...doc.querySelectorAll('.wn-feature-list a')];
      check(shortcuts.map(el => el.querySelector('strong').textContent).join('|') ===
        'Pain & flares|Medications|Appointments|Medical expenses', 'tracking categories');
      check(shortcuts.every(el => el.querySelector('.wn-feature-preview')?.innerText.trim() === 'Preview'),
        'visible preview cues');
      check(get('[data-screen="medications"] .wn-feature-detail').textContent.includes('past treatments'), 'visible treatment history');
      if (width >= 1440) {
        const rects = shortcuts.map(a => a.getBoundingClientRect());
        check(rects.every((row, i) => row.left === rects[0].left && row.right === rects[0].right &&
          row.height >= 44 && (!i || row.top >= rects[i - 1].bottom)), 'four stacked feature rows');
        check(get('.wn-score').offsetWidth <= 145 && get('.wn-entry').offsetHeight < 680, 'compact example');
      }
      const conditions = get('#hb-conditions');
      const kitRect = get('.wn-kit-card').getBoundingClientRect();
      const spread = get('#hb-how').getBoundingClientRect();
      const beforeKit = kitRect.top - spread.bottom;
      check(conditions.nextElementSibling === get('#hb-how') &&
        Math.abs(spread.top - conditions.getBoundingClientRect().bottom - beforeKit) < 1, 'conditions first, with the same gap below');
      const beforeEmber = get('#hb-ember').getBoundingClientRect().top - kitRect.bottom;
      check(beforeKit > 0 && Math.abs(beforeKit - beforeEmber) < 1, 'matching kit and Ember gaps');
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
      await Promise.all([get('.wn-founder-portrait img'), get('.wn-ember img')].map(async img => {
        img.loading = 'eager';
        try { await img.decode(); } catch { check(false, 'missing ' + img.src.split('/').pop()); }
      }));
      if (calm) check(!get('.wn-founder-heart').getBoundingClientRect().width, 'no portrait sticker');
      for (const sel of ['.wn-founder-portrait img', ...(calm ? [] : ['.wn-founder-heart']), '.wn-ribbon-art',
        '.wn-kit-card']) {
        const rect = get(sel)?.getBoundingClientRect();
        check(rect?.width > 0 && rect.height > 0 && rect.left >= -1 && rect.right <= width + 1, sel + ' visible and in bounds');
      }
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
    if (host.offsetHeight > maxHeight || Math.abs(stage.clientHeight - stage.clientWidth * 1164 / 1440) > 2) {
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

test('public guide preview links lead to the same diary on both prerendered routes', () => {
  for (const [slug, kind] of Object.entries({
    'asthma-tracker':'asthma', 'asthma-action-plan-guide':'asthma',
    'seizure-diary':'seizure', 'seizure-first-aid-and-diary':'seizure',
    'crps-tracker':'pain', 'fibromyalgia-tracker':'pain',
    'symptom-tracker-app':'', 'chronic-illness-tracker':'', 'free-tools':''
  })) {
    for (const file of [slug + '.html', slug + '/index.html']) {
      const page = discovery(stripBase(readFileSync(file, 'utf8')), file);
      const dest = '/chronic-pain-diary' + (kind ? '?tracker=' + kind : '') + '#wd-workspace';
      assert.ok(page.includes('href="' + dest + '"'), file + ' missing ' + dest);
      assert.ok(!page.includes('href="/chronic-pain-diary">Try the interactive preview'), file + ' has a stale preview');
    }
  }
});

// Exercise the generated client with local assets and fictional input only.
async function comparisonFlow() {
  const tick = () => new Promise(resolve => setTimeout(resolve, 60));
  const checkDiaryAction = (doc, width, expected) => {
    const panels = doc.querySelectorAll('.wn-preview-diary');
    if (panels.length !== Number(expected)) throw Error('Unexpected diary action count at ' + width);
    if (!expected) return;
    const panel = panels[0];
    const link = panel.querySelector('a');
    if (!link || link.getAttribute('href') !== '/signup?from_url=%2Fdashboard&free=1' ||
        link.dataset.wnTrial !== '/pricing' || link.target !== '_blank' || link.referrerPolicy !== 'no-referrer' ||
        !link.relList.contains('noopener') || !link.relList.contains('noreferrer') ||
        link.offsetHeight < 44 || panel.scrollWidth > panel.clientWidth + 1 ||
        panel.getBoundingClientRect().right > width + 1 || !panel.textContent.includes('entry stays in this tab')) {
      throw Error('Diary action layout, destination or privacy at ' + width);
    }
  };
  const screen = async (path, width) => {
    const frame = document.createElement('iframe');
    frame.width = width;
    frame.height = 900;
    frame.src = path;
    const loaded = new Promise(resolve => frame.onload = resolve);
    document.body.append(frame);
    await loaded;
    await tick();
    const doc = frame.contentDocument;
    if (path.includes('#')) {
      const target = doc.getElementById(path.split('#')[1]);
      for (let i = 0; i < 15 && Math.abs(target.getBoundingClientRect().top - 100) > 40; i++) await tick();
      const top = target.getBoundingClientRect().top;
      if (top < 76 || top > 160) throw Error('Deep link at ' + top + ' for ' + path + ' at ' + width);
    }
    return doc;
  };
  try {
    for (const width of [360, 1366]) {
      for (const [route, kind, prompt] of [
        ['/asthma-tracker', 'asthma', 'Sleep disruption'],
        ['/seizure-diary', 'seizure', 'Witness notes']
      ]) {
        const page = await screen(route, width);
        const target = page.querySelector('.cp-hero-demo')?.getAttribute('href');
        if (target !== '/chronic-pain-diary?tracker=' + kind + '#wd-workspace') throw Error('Guide ' + route + ' gave ' + target);
        const form = await screen(target, width);
        const win = form.defaultView;
        const get = selector => form.querySelector(selector);
        for (let i = 0; i < 40 && !get('.wn-prompt-options button:enabled'); i++) await tick();
        if (!get('.demo-tab-' + kind + '[aria-pressed=true]')) throw Error('Wrong tab ' + kind);
        const title = kind === 'asthma' ? 'Asthma diary' : 'Seizure diary';
        if (!form.title.startsWith(title) || !get('#wd-title').textContent.startsWith(title) ||
            get('.wn-pain-overview') || get('.wd-hero-copy p').textContent.includes('chronic pain')) {
          throw Error('Wrong introduction ' + form.title + ' at ' + width);
        }
        get('.wn-example summary').click();
        const sheet = get('.wn-example[open] .wn-example-sheet');
        if (!sheet?.offsetWidth || !sheet.textContent.includes('Fictional example')) throw Error('Missing ' + kind + ' example');
        for (const box of [sheet, get('.demo-card'), get('.demo-tabs'), get('.wn-prompt-options')]) {
          if (!box?.offsetWidth || box.scrollWidth > box.clientWidth + 1 || box.getBoundingClientRect().right > width + 1) {
            throw Error(kind + ' layout ' + box?.className + ' at ' + width);
          }
        }
        const pick = [...form.querySelectorAll('.wn-prompt-options button')].find(el => el.textContent === prompt);
        pick.click();
        await tick();
        const input = get('#demo-' + kind + '-customValue');
        if (!get('.demo-outline').disabled || get('.demo-log-info') || input.value) throw Error('Example or prompt counted as data');
        checkDiaryAction(form, width, false);
        const set = Object.getOwnPropertyDescriptor(win.HTMLInputElement.prototype, 'value').set;
        const note = 'Fictional test <b>only</b>';
        set.call(input, note);
        input.dispatchEvent(new win.Event('input', {bubbles:true}));
        await tick();
        const log = get('.demo-log-info')?.textContent || '';
        if (get('.demo-outline').disabled || !log.includes(prompt) || !log.includes(note) || log.includes(sheet.querySelector('dd').textContent)) {
          throw Error('Unexpected ' + kind + ' report contents');
        }
        checkDiaryAction(form, width, true);
        if (kind === 'asthma') {
          const symptoms = get('#demo-asthma-symptoms');
          set.call(symptoms, 'Fictional symptom');
          symptoms.dispatchEvent(new win.Event('input', {bubbles:true}));
          await tick();
          if (get('.demo-log-info').textContent.split('Fictional symptom').length !== 2) throw Error('Repeated symptom');
          set.call(symptoms, '');
          symptoms.dispatchEvent(new win.Event('input', {bubbles:true}));
          await tick();
        }
        const help = get('.wn-preview-help');
        help.querySelector('summary').click();
        await tick();
        const topics = ['Adding an entry', 'Saving the PDF', 'Page layout', 'Other idea'];
        const links = [...help.querySelectorAll('a')];
        if (!help.open || help.scrollWidth > help.clientWidth + 1 || links.length !== topics.length ||
            !help.textContent.includes('leave out names') || links.some((link,i) =>
              link.offsetHeight < 44 || link.getBoundingClientRect().right > width + 1 ||
              link.getAttribute('href') !== 'mailto:admin@wellnest.services?subject=' +
                encodeURIComponent('WellNest preview - ' + topics[i]))) {
          throw Error('Feedback layout or unexpected email fields at ' + width);
        }
        help.querySelector('summary').click();
        if (input.value !== note || get('.demo-outline').disabled) throw Error('Feedback changed the report');
        let shared;
        Object.defineProperty(win.navigator, 'share', {configurable:true, value:async data => { shared = data; }});
        get('.demo-share-public button').click();
        await tick();
        if (shared?.url !== 'https://wellnest.services/chronic-pain-diary?utm_source=demo_share&utm_medium=referral&utm_campaign=first10pilot#wd-workspace' ||
            JSON.stringify(shared).includes('Fictional test') || JSON.stringify(shared).includes(prompt)) throw Error('Share payload ' + kind);
        get('.demo-tab-pain').click();
        await tick();
        if (!get('.demo-outline').disabled || get('.demo-log-info') || get('.wn-prompt-options [aria-pressed=true]')) throw Error('Cross-diary entry');
        checkDiaryAction(form, width, false);
        get('.demo-tab-' + kind).click();
        await tick();
        const restored = get('#demo-' + kind + '-customValue');
        if (restored.value !== note) throw Error('Lost entry');
        checkDiaryAction(form, width, true);
        set.call(restored, '');
        restored.dispatchEvent(new win.Event('input', {bubbles:true}));
        await tick();
        if (!get('.demo-outline').disabled || get('.wn-prompt-options button:disabled')) throw Error('Clearing ' + kind + ' detail');
        checkDiaryAction(form, width, false);
        [...form.querySelectorAll('.wn-prompt-options button')].find(el => el.textContent === 'Other').click();
        await tick();
        if (!get('#demo-' + kind + '-customLabel')) throw Error('Missing custom field');
      }
      const guide = await screen('/best-chronic-illness-tracker-apps#compare-by-task', width);
      const choices = guide.querySelectorAll('#compare-by-task details');
      if (choices.length !== 5) throw Error('Missing task comparisons');
      for (const choice of choices) choice.open = true;
      const pair = await screen('/wellnest-vs-bearable', width);
      for (const box of [guide.querySelector('#compare-by-task'), pair.querySelector('.compare-decision')]) {
        if (!box?.offsetWidth || box.scrollWidth > box.clientWidth + 1 || box.getBoundingClientRect().right > width + 1) {
          throw Error('Comparison layout at ' + width);
        }
      }
      const path = pair.querySelector('.compare-try').getAttribute('href');
      if (path !== '/chronic-pain-diary#wd-workspace') throw Error('Wrong preview link');
      const diary = await screen(path, width);
      if (!diary.title.includes('Chronic Pain Tracker') || !diary.querySelector('.wn-pain-overview')) {
        throw Error('Missing default pain overview');
      }
      const input = diary.querySelector('#demo-pain-notes');
      const download = diary.querySelector('button.demo-outline');
      if (!download.disabled || input.value) throw Error('Expected an empty preview');
      const win = diary.defaultView;
      const setValue = Object.getOwnPropertyDescriptor(win.HTMLTextAreaElement.prototype, 'value').set;
      setValue.call(input, 'Fictional test note');
      input.dispatchEvent(new win.Event('input', { bubbles:true }));
      await tick();
      if (download.disabled) throw Error('PDF button disabled after input');
      checkDiaryAction(diary, width, true);
      // Exercise PDF generation without saving a file on the runner.
      let pdf;
      const makeURL = win.URL.createObjectURL.bind(win.URL);
      win.URL.createObjectURL = blob => {
        if (blob.type === 'application/pdf') pdf = blob;
        return makeURL(blob);
      };
      diary.addEventListener('click', e => {
        if (e.target.closest('a[download]')) e.preventDefault();
      }, true);
      download.click();
      for (let i = 0; i < 70 && !diary.querySelector('.demo-report-ready'); i++) await tick();
      const body = await pdf?.text();
      if (!body?.startsWith('%PDF-') || !body.includes('Fictional test note') ||
          !body.includes('Questions for my visit') || body.includes('FREE SAMPLE') ||
          body.includes('Pain severity') || body.includes('Left wrist')) {
        throw Error('Expected only the entered note in the appointment PDF at ' + width);
      }
      if (diary.querySelector('.wn-preview-help')) throw Error('Duplicate feedback after a download');
      checkDiaryAction(diary, width, false);
      for (const [selector, href] of [
        ['.demo-report-ready a', '/signup?from_url=%2Fdashboard&free=1'],
        ['.demo-actions a', '/pricing'],
        ['.demo-feedback-inline a', 'mailto:admin@wellnest.services?subject=WellNest%20report%20feedback']
      ]) {
        if (diary.querySelector(selector)?.getAttribute('href') !== href) throw Error('Wrong destination for ' + selector + ' at ' + width);
      }
    }
    document.body.textContent = 'comparisons passed';
  } catch (error) {
    document.body.textContent = error.message;
  }
}

async function printTrialFlow() {
  try {
    for (const width of [340, 1366]) {
      for (const route of ['/pain-scale-chart', '/best-chronic-illness-tracker-apps', '/chronic-health-tracker-guide']) {
        const frame = document.createElement('iframe');
        frame.width = width;
        frame.height = 900;
        frame.src = route;
        const loaded = new Promise(resolve => frame.onload = resolve);
        document.body.append(frame);
        await loaded;
        await new Promise(resolve => setTimeout(resolve, 180));
        const doc = frame.contentDocument;
        const chart = route === '/pain-scale-chart';
        if (chart) {
          if (doc.querySelector('.wn-chart-offer')) throw Error('Early offer');
          // Stop native navigation only after the chart's listener has run.
          const pdf = doc.querySelector('a[download][href="/seven-day-pain-diary.pdf"]');
          let available = false;
          doc.addEventListener('click', e => {
            available = !e.defaultPrevented;
            e.preventDefault();
          }, { once: true });
          pdf.click();
          if (!available) throw Error('Blocked download');
        }
        const box = doc.querySelector(chart ? '.wn-chart-offer' : '.gp-guide-choice-links');
        if (!box || !box.offsetWidth || box.scrollWidth > box.clientWidth + 1 ||
            box.getBoundingClientRect().right > width + 1 ||
            box.querySelector('a')?.getAttribute('href') !== '/signup?from_url=%2Fdashboard&free=1') {
          throw Error('Trial link or layout for ' + route + ' at ' + width);
        }
        if (chart) {
          box.querySelector('button').click();
          if (doc.querySelector('.wn-chart-offer')) throw Error('Could not dismiss offer');
        }
        frame.remove();
      }
    }
    document.body.textContent = 'trial links passed';
  } catch (error) {
    document.body.textContent = error.message;
  }
}

test('print and guide trial links fit on phones and desktop without blocking downloads', { skip: !chrome }, async () => {
  await runChrome('/print-trial-test', 'trial links passed');
});

test('comparison pages fit and lead to a blank preview, PDF and sign-up', { skip: !chrome }, async () => {
  await runChrome('/comparison-test', 'comparisons passed');
});

test('homepage graphics render after startup and the tour shows full screens', { skip: !chrome }, async () => {
  await runChrome('/test', 'artwork passed');
});

async function runChrome(path, expected) {
  const server = createServer(serve);
  const profile = mkdtempSync(join(tmpdir(), 'wn-art-'));
  try {
    server.listen(0, '127.0.0.1');
    await once(server, 'listening');
    const { stdout } = await promisify(execFile)(chrome, ['--headless', '--disable-gpu', '--no-first-run',
      '--disable-background-networking', '--hide-scrollbars', '--user-data-dir=' + profile,
      '--virtual-time-budget=28000', '--dump-dom', 'http://127.0.0.1:' + server.address().port + path],
      { timeout: 90000 });
    assert.equal(stdout.match(/<body>([\s\S]*?)<\/body>/)?.[1].slice(0, 1200), expected);
  } finally {
    server.close();
    server.closeAllConnections();
    rmSync(profile, { recursive: true, force: true });
  }
}

test('the homepage finish changes only style references and leaves the alternative design independent', () => {
  const style = 'wn-home-polish.css?v=4';
  const loader = 'assets/wn-landing-boost-loader-20261212a.js';
  const app = 'assets/index-calendar-20261117-wn3.js';
  for (const file of ['index.html', '404.html', loader, app]) {
    const src = discovery(trackerComparison(stripBase(readFileSync(file, 'utf8')), file), file);
    const build = (calm, polish) => homepage(src, file, calm, polish, false);
    const original = build(false, false);
    const polished = build(false, true);
    const marker = file === app ? 'wn-landing-boost-loader-20261212a.js?v=home-polish-4'
      : file === loader ? ",\n    '" + style + "'" : '<link rel="stylesheet" href="/assets/' + style + '">';
    assert.equal(polished.split(marker).length, 2, file);
    assert.ok(polished.replace(marker, file === app ? 'wn-landing-boost-loader-20261212a.js?v=trial-from-tour' : '') === original, file);
    assert.ok(build(true, true) === build(true, false), file);
  }
});

test('the flowing sections change only style references and can be undone on their own', () => {
  const style = 'wn-home-flow.css?v=12';
  const loader = 'assets/wn-landing-boost-loader-20261212a.js';
  const app = 'assets/index-calendar-20261117-wn3.js';
  for (const file of ['index.html', '404.html', loader, app]) {
    const src = discovery(trackerComparison(stripBase(readFileSync(file, 'utf8')), file), file);
    const build = (calm, polish, flow) => homepage(src, file, calm, polish, flow);
    for (const polish of [false, true]) {
      const before = build(false, polish, false);
      const after = build(false, polish, true);
      const marker = file === app ? '?v=home-flow-12-window' + (polish ? '-polish-4' : '')
        : file === loader ? ",\n    '" + style + "'" : '<link rel="stylesheet" href="/assets/' + style + '">';
      assert.equal(after.split(marker).length, 2, file);
      assert.ok(after.replace(marker, file === app ? (polish ? '?v=home-polish-4' : '?v=trial-from-tour') : '') === before, file);
      // An earlier cascade layer wins, so the flowing sections must load first.
      if (polish && file !== app) assert.ok(after.indexOf(style) < after.indexOf('wn-home-polish.css'), file);
    }
    assert.ok(build(true, true, true) === build(true, true, false), file);
  }
});
