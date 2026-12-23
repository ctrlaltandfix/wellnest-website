import { trackerTour } from './tracker-tour.mjs';

// The homepage ships as prerendered HTML and a compiled React view. Replace
// only the homepage regions during the build, before either reaches a browser.
// These are fixed public fragments. Never interpolate user or request data.
// The Tuesday value matches the one entry in the public sample PDF.
const exampleWeek = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, i) => {
  const score = [7, 6, 4, 5, 3, 3, 2][i];
  return `<li style="--score:${score}"><span>${day}</span><b>${score}<small>/10</small></b></li>`;
}).join('');

// Keep the native disclosures readable before the interactive previews load.
function previewLabel(art, heading, description) {
  return `<img src="${art}" alt="" width="88" height="60">
    <span><strong>${heading}</strong> ${description}</span>
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>`;
}
const sampleLabel = previewLabel('/assets/wn-how-compass.svg', 'Explore sample records and reports', 'See how daily notes become a pain report.');
const prepLabel = previewLabel('/assets/wn-visit-diary.svg', 'Appointment prep', 'Review a pain summary and a checklist for your visit.');
const tourLabel = previewLabel('/assets/wn-tour-preview.svg', 'Take a look inside the app', 'Browse 11 screens without signing up.');
const privacyLabel = previewLabel('/assets/wn-privacy-ember-kit.svg', 'Privacy and backup', 'Read the privacy policy and see your backup options.');
const emberLabel = previewLabel('/landing/ember-mascot-cutout.webp', 'Meet Ember · Coming soon', 'See how Ember could help you review your diary.');
const kitLabel = previewLabel('/assets/wn-privacy-ember-kit.svg', 'Get the free appointment prep kit', 'Get a pain scale and visit checklist by email.');

const previewArrow = `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12h16m-7-7 7 7-7 7"/></svg>`;

// This is a fixed example, never a visitor’s medication record.
const medicationPreview = `
  <div class="hb-fc-top"><span class="hb-fc-badge"><span class="hb-fc-pulse" aria-hidden="true"></span>Daily care routine</span></div>
  <h2 class="hb-fc-title">Track doses and refills</h2>
  <div class="wn-dose-board">
    <div class="wn-dose-progress">
      <p><b>3 of 4</b> doses taken today</p>
      <div aria-hidden="true"><span></span><span></span><span></span><span></span></div>
    </div>
    <dl>
      <div>
        <dt>
          <svg aria-hidden="true" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>
          Next dose
        </dt>
        <dd>Gabapentin <time datetime="20:00">8 pm</time></dd>
      </div>
      <div>
        <dt>
          <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M18 9a6 6 0 0 0-12 0c0 6-3 6-3 8h18c0-2-3-2-3-8M10 20q2 3 4 0"/></svg>
          Refill reminder
        </dt>
        <dd>Catapres <span>In 5 days</span></dd>
      </div>
    </dl>
  </div>`;

const example = `
  <div class="wn-spread" id="hb-how">
    <div class="wn-explanation">
      <h2>What you can <em>track</em></h2>
      <p class="wn-diary-intro">Track <a href="/chronic-pain-diary" aria-label="Chronic pain tracker">chronic pain</a>, CRPS, asthma and epilepsy in <strong>one account</strong>.</p>
      <ul class="wn-feature-list">
        <li><a href="/landing/product-tour/chronic-pain.webp" data-screen="chronic-pain">
          <svg viewBox="0 0 32 32" aria-hidden="true">
            <path d="M16 27C9 22 3 17 3 10.8a7 7 0 0 1 13-3.5 7 7 0 0 1 13 3.5C29 17 23 22 16 27Z"/>
            <path d="M3 16h7l3-5 4 10 3-5h8"/>
          </svg>
          <strong>Pain &amp; flares</strong>
          <span class="wn-feature-detail">Log pain levels (0–10), triggers and how long flares last.</span>
          <span class="wn-feature-preview">Preview ${previewArrow}</span>
        </a></li>
        <li><a href="/landing/product-tour/medications.webp" data-screen="medications">
          <svg viewBox="0 0 32 32" aria-hidden="true">
            <path d="M16 6a7.07 7.07 0 0 1 10 10L16 26A7.07 7.07 0 0 1 6 16Z"/>
            <path d="M11 11l10 10M19 9q3-3 5 0"/>
          </svg>
          <strong>Medications</strong>
          <span class="wn-feature-detail">Check off doses, track refills and review past treatments.</span>
          <span class="wn-feature-preview">Preview ${previewArrow}</span>
        </a></li>
        <li><a href="/landing/product-tour/appointments.webp" data-screen="appointments">
          <svg viewBox="0 0 32 32" aria-hidden="true">
            <rect x="4" y="6" width="24" height="22" rx="4"/>
            <path d="M10 3v6m12-6v6M4 13h24m-17 7 3 3 7-7"/>
          </svg>
          <strong>Appointments</strong>
          <span class="wn-feature-detail">Save questions and review changes since your last visit.</span>
          <span class="wn-feature-preview">Preview ${previewArrow}</span>
        </a></li>
        <li><a href="/landing/product-tour/expenses.webp" data-screen="expenses">
          <svg viewBox="0 0 32 32" aria-hidden="true">
            <path d="M6 29V4l5 2 5-2 5 2 5-2v25l-5-2-5 2-5-2Z"/>
            <path d="M11 12h10m-10 5h10m-10 5h5"/>
          </svg>
          <strong>Medical expenses</strong>
          <span class="wn-feature-detail">Record costs, save receipts and track claims.</span>
          <span class="wn-feature-preview">Preview ${previewArrow}</span>
        </a></li>
      </ul>
    </div>
    <div class="wn-entry" role="group" aria-label="Wrist pain example">
      <div class="wn-diary-story">
        <div>
          <h3>From diary to report</h3>
          <p>See how pain trends relate to daily life.</p>
        </div>
        <button hidden type="button" class="wn-rotation">
          <svg width="18" height="18" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path/></svg>
        </button>
      </div>
      <div class="wn-steps">
        <input type="radio" name="wn-example" id="wn-show-diary" aria-controls="wn-diary" checked>
        <label for="wn-show-diary">Diary</label>
        <input type="radio" name="wn-example" id="wn-show-patterns" aria-controls="wn-patterns">
        <label for="wn-show-patterns">Patterns</label>
        <input type="radio" name="wn-example" id="wn-show-report" aria-controls="wn-report">
        <label for="wn-show-report">Report</label>
        <div class="wn-scenes" aria-live="polite" aria-atomic="true">
          <figure id="wn-diary">
            <figcaption><span>Example · Tue 8 Dec</span><strong>Left wrist pain</strong></figcaption>
            <div class="wn-reading">
              <div class="wn-score">
                <svg viewBox="0 0 120 120" aria-hidden="true" fill="none" stroke-width="10">
                  <circle cx="60" cy="60" r="53" stroke="#d7eee0"/>
                  <circle cx="60" cy="60" r="53" stroke="#16805a" stroke-linecap="round" pathLength="10" stroke-dasharray="6 4" transform="rotate(-90 60 60)"/>
                </svg>
                <strong>6<small>/10</small></strong>
              </div>
              <blockquote>“I stopped chopping vegetables after five minutes.”</blockquote>
            </div>
          </figure>
          <figure id="wn-patterns">
            <figcaption><span>Example · 7–13 Dec</span><strong>Pain eased from 7 to 2</strong></figcaption>
            <ol class="wn-week" aria-label="Daily pain scores out of ten">${exampleWeek}</ol>
          </figure>
          <figure id="wn-report">
            <figcaption><span>Example · Tue 8 Dec</span><strong>For your specialist</strong></figcaption>
            <dl class="wn-summary">
              <dt>Symptom</dt><dd>Left wrist pain</dd>
              <dt>Severity</dt><dd>6/10</dd>
              <dt>Impact</dt><dd>Stopped chopping vegetables after 5 minutes.</dd>
            </dl>
          </figure>
        </div>
      </div>
      <a class="wn-sample" href="/wellnest-sample-pain-report.pdf">View sample report (PDF)
        <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12h16m-7-7 7 7-7 7"/></svg>
      </a>
      <p class="wn-export-note">With <strong>Premium</strong>, export a dated PDF of your pain scores and notes for your specialist.</p>
    </div>
  </div>
  <nav id="hb-conditions" aria-label="Condition trackers">
    <div>
      <h2>Track by condition</h2>
      <p>Choose a condition to see what you can record in WellNest.</p>
    </div>
    <a href="/chronic-pain-diary">
      <span>Chronic pain</span>
      <ul>
        <li>Pain location and severity</li>
        <li>Flare triggers and relief</li>
        <li>Impact on sleep and work</li>
      </ul>
      ${previewArrow}
    </a>
    <a href="/crps-tracker">
      <span>CRPS</span>
      <ul>
        <li>Affected limb and swelling</li>
        <li>Skin colour and temperature</li>
        <li>Sensitivity to light touch</li>
      </ul>
      ${previewArrow}
    </a>
    <a href="/asthma-tracker">
      <span>Asthma</span>
      <ul>
        <li>Peak flow and symptoms</li>
        <li>Triggers and inhaler use</li>
        <li>Your asthma action plan</li>
      </ul>
      ${previewArrow}
    </a>
    <a href="/seizure-diary">
      <span>Epilepsy</span>
      <ul>
        <li>Warning signs and auras</li>
        <li>Seizure type and duration</li>
        <li>Witness notes and recovery</li>
      </ul>
      ${previewArrow}
    </a>
  </nav>`;

const samples = `
    <!-- The original interactive cards replace these fallbacks when their module loads. -->
    <div class="wn-gallery">
      <div class="hb-card-lilac"><a href="/wellnest-sample-pain-report.pdf">Sample report (PDF)</a></div>
      <div class="hb-card-peach"><a href="/free-medication-list">Medication list</a></div>
      <div class="hb-card-mint"><a href="/chronic-pain-diary">Pain diary</a></div>
    </div>`;

const prep = `
    <div class="hb-night-section wn-report">
      <a class="hb-night-layout" href="/wellnest-sample-pain-report.pdf">
        <img src="/landing/pain-report-preview.webp" alt="Sample pain report with dated entries" width="1440" height="1361" loading="lazy">
      </a>
    </div>
    <div class="wn-audience-links">
      <a href="/appointment-prep-checklist">Appointment checklist</a>
      <a href="/for-clinicians">For clinicians</a>
    </div>`;

const phones = `
  <picture class="wn-phones">
    <source media="(max-width: 700px)" srcset="/landing/app-banner-mobile-20261210.webp" width="390" height="920">
    <img src="/landing/app-banner-20261210.webp" width="3024" height="1104" loading="lazy"
      alt="WellNest on iPhone showing chronic pain, medications, asthma and the emergency plan">
  </picture>`;

const story = `
  <div id="wn-founder" aria-labelledby="wn-founder-title">
    <article class="wn-founder-card">
      <div class="wn-founder-portrait">
        <svg class="wn-founder-orbits" viewBox="0 0 380 310" aria-hidden="true" focusable="false">
          <g transform="rotate(-23 190 155)" stroke="#278358" stroke-opacity=".32" stroke-width="1.5" fill="none">
            <ellipse cx="190" cy="155" rx="192" ry="112"/>
            <ellipse cx="190" cy="155" rx="175" ry="99"/>
          </g>
          <path fill="#237558" d="M55 55q2 19 20 20-18 2-20 20-2-18-20-20 18-1 20-20ZM324 138q1 12 13 13-12 1-13 13-1-12-13-13 12-1 13-13Z"/>
          <path fill="#79bc57" d="M75 239q2 14 15 15-13 1-15 15-1-14-15-15 14-1 15-15ZM305 29q1 10 11 11-10 1-11 11-1-10-11-11 10-1 11-11Z"/>
        </svg>
        <img src="/landing/founder-cg.webp" alt="Chris, founder of WellNest" width="480" height="480" loading="lazy" decoding="async">
        <svg class="wn-founder-heart" viewBox="0 0 80 80" aria-hidden="true" focusable="false">
          <circle cx="40" cy="40" r="37" fill="#dcfa97" stroke="white" stroke-width="5"/>
          <path fill="#15563e" d="M40 61C34 56 17 45 17 33a13 13 0 0 1 23-8 13 13 0 0 1 23 8C63 45 46 56 40 61Z"/>
          <path d="M22 39h10l4-9 7 17 4-8h11" fill="none" stroke="#dcfa97" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </div>
      <div class="wn-founder-heading">
        <h2 id="wn-founder-title">My <em>story</em></h2>
        <span class="wn-founder-byline">Chris · Founder, WellNest</span>
      </div>
      <div class="wn-founder-text">
        <p>WellNest began as CRPSense (created in 2023), a small app for keeping track of CRPS (Chronic Pain &amp; Complex Regional Pain Syndrome). CRPSense grew into a place to record pain and flares, asthma, seizures, medications and appointments.</p>
        <p>I then created WellNest as I found myself finding it hard to remember what happened with my chronic illnesses (Asthma, Chronic Pain and Epilepsy) in between appointments, when it started and what helped.</p>
      </div>
      <blockquote class="wn-founder-quote">
        <svg viewBox="0 0 44 32" aria-hidden="true" focusable="false">
          <path d="M0 21C0 10 6 3 17 0l2 6c-6 2-9 5-10 9h2a8 8 0 1 1-2 16c-6 0-9-4-9-10Zm24 0C24 10 30 3 41 0l2 6c-6 2-9 5-10 9h2a8 8 0 1 1-2 16c-6 0-9-4-9-10Z"/>
        </svg>
        <span><strong>I created WellNest to be a calm, private place to keep track of my multiple chronic health conditions more easily, so I could spend <span>less time remembering what happened in between my medical appointments, and more time being understood by my medical care team.</span></strong></span>
      </blockquote>
    </article>
  </div>
  <aside id="wn-ribbon" aria-labelledby="wn-ribbon-title">
    <div class="wn-ribbon-card">
      <div class="wn-ribbon-art" aria-hidden="true"></div>
      <div class="wn-ribbon-copy">
        <h2 id="wn-ribbon-title">A small ribbon for <em>an ongoing story.</em></h2>
        <p>The light blue ribbon on our logo represents chronic illness, including conditions others can’t see.</p>
        <ul class="wn-ribbon-points">
          <li>Ongoing, not one-off</li>
          <li>Often invisible</li>
          <li>You’re not on your own</li>
        </ul>
      </div>
    </div>
  </aside>`;

const privacy = `
    <div>
      <a href="/privacypolicy">Privacy Policy</a>
      <span>Download a backup for your device.</span>
      <span>Optional cloud backup is in Settings.</span>
    </div>`;

export function homepage(text, file) {
  if (file === 'chronic-illness-tracker.html' || file === 'chronic-illness-tracker/index.html') {
    return text.replace('wn-landing-cards-20261212b.js?v=tracker-tour-tabs-20261216', 'wn-landing-cards-20261212b.js?v=roomier-tracker-tour');
  }
  // Share the hero player, dialog and their own React runtime with the inline tour.
  if (file === 'assets/wn-landing-cards-20261212b.js') {
    if (text.includes('export { fg as Player')) return text;
    for (const token of ['function fg({ active:', 'function e2({ onClose:', 'const Lt = gi.length',
      'xv.createRoot(f)', 'a2.forEach(l2)', 'id: "wn-tour-card", css:', 'R.useLayoutEffect(', 'p.jsx(fg,']) {
      if (!text.includes(token)) throw Error('Check homepage tour bindings in ' + file + ' for ' + token);
    }
    return trackerTour(text) + '\nexport { fg as Player, e2 as Expanded, R as React, p as runtime, xv as dom, gi as slides, a2 as cards };\n';
  }
  if (file === 'index.html' || file === '404.html' || file === 'assets/wn-landing-boost-loader-20261212a.js') {
    text = text.replace('wn-audience.css?v=20261216', 'wn-audience.css?v=founder')
      .replace('wn-home-phone-20261216.css', 'wn-home-phone-20261216.css?v=trial-actions')
      .replace('wn-hero-20261212a.css?v=20261218-features', 'wn-hero-20261212a.css?v=feature-previews');
  }
  const app = /^assets\/index-calendar-[^/]+\.js$/.test(file);
  if (!app && file !== 'index.html' && file !== '404.html') return text;
  function once(token) {
    const i = text.indexOf(token);
    if (i < 0 || i !== text.lastIndexOf(token)) throw Error(file + ': check homepage boundary ' + token);
    return i;
  }
  function swap(from, to) {
    once(from);
    text = text.replace(from, () => to);
  }
  function region(start, end, content) {
    const i = once(start), j = text.indexOf(end, i + start.length);
    if (j <= i || j - i > 35000) throw Error(file + ': unexpected homepage section order');
    text = text.slice(0, i) + content + text.slice(j);
  }
  function preview(name, label, body) {
    const html = '<summary class="wn-preview">' + label + '</summary>' + body;
    return app
      ? '(0,R.jsx)(`details`,{className:`' + name + '`,dangerouslySetInnerHTML:{__html:' + JSON.stringify(html) + '}})'
      : '<details class="' + name + '">' + html + '</details>';
  }
  // Replace just the body of the Meds tab. Keep the live tab state, action
  // and click handler in the original component.
  const medsStart = app
    ? 'id:"hb-fc-p2","aria-labelledby":"hb-fc-t2","aria-hidden":e!==2,children:['
    : 'id="hb-fc-p2" aria-labelledby="hb-fc-t2" aria-hidden="true">';
  const medsActions = app ? '(0,R.jsxs)("div",{className:"hb-fc-actions"' : '<div class="hb-fc-actions">';
  const medsBody = fragment(medsStart, medsActions, 6000);
  if (!medsBody.includes('3 of 4 doses taken today') || medsBody.includes('hb-fc-p3')) {
    throw Error(file + ': check medication preview boundaries');
  }
  region(medsStart, medsActions, medsStart + (app
    ? '(0,R.jsx)("div",{className:"wn-med-preview",dangerouslySetInnerHTML:{__html:' + JSON.stringify(medicationPreview) + '}}),'
    : '<div class="wn-med-preview">' + medicationPreview + '</div>'));

  const title = 'Multiple conditions. ';
  const accent = 'One clear picture.';
  const intro = 'Keep your symptoms, flare-ups and medications together across ';
  const lead = '. Spot patterns, understand how your health affects daily life and turn your notes into clear reports for your doctor.';
  const leadStart = app ? 'className:`hb-hero-lead`,children:[' : '<p class="hb-hero-lead">';
  swap(leadStart, leadStart + (app ? JSON.stringify(intro) + ',' : intro));
  swap('Track symptoms across conditions', 'multiple conditions');
  swap(', log medications and bring a clear PDF summary to your next doctor’s visit.', lead);

  // Move complete anchors so their existing handlers, destinations and icons
  // survive the layout change. Reject ambiguous or unexpectedly long matches.
  function fragment(start, end, limit) {
    const i = once(start), j = text.indexOf(end, i + start.length);
    if (j < 0 || j - i > limit) throw Error(file + ': check hero link ' + start);
    return text.slice(i, j + end.length);
  }
  // Keep the guide visible in the hero's file-icon row, including the 404 shell.
  const guideUrl = 'https://wellnest.services/chronic-health-tracker-guide';
  const guideLabel = 'Read the chronic health tracker guide';
  if (app) {
    const guide = fragment('(0,R.jsx)(`a`,{href:`' + guideUrl + '`,style:', 'children:`' + guideLabel + '`})', 390);
    swap(',' + guide, '');
    swap('` Doctor-ready reports`', guide);
  } else {
    const open = '<a href="' + guideUrl + '"';
    const guide = file === '404.html' && !text.includes(open)
      ? open + '>' + guideLabel + '</a>'
      : fragment(open, '>' + guideLabel + '</a>', 380);
    if (text.includes(open)) swap(guide, '');
    swap(' Doctor-ready reports</li>', guide + '</li>');
  }
  swap('Why people trust WellNest', 'About WellNest');
  swap('Made in Australia with lived experience', 'Made in Australia');

  // The hero and sticky trial buttons both clear any pending paid checkout.
  // Keep the header's pricing link and the invitation-specific offer intact.
  const signup = '/signup?from_url=%2Fdashboard&free=1';
  // The two check icons match. Put the offer first in both render paths.
  const trial = '30 days of Premium';
  const action = 'Start my free trial';
  const noCard = 'No credit card required';
  if (app) {
    const hero = 'href:`/pricing`,className:`hb-button hb-button-lime`,onClick:()=>q_(`hero_cta_click`,{placement:`hero`}),children:[`Start free`';
    swap(hero, hero.replace('/pricing', signup).replace('Start free', action));
    swap('` No credit card needed at sign-up`]}),(0,R.jsxs)(`span`', '` ' + trial + '`]}),(0,R.jsxs)(`span`');
    const sticky = 'href:`/pricing`,tabIndex:r?0:-1,onClick:()=>q_(`sticky_cta_click`';
    swap(sticky, sticky.replace('/pricing', signup));
    swap('` 30 day free trial`', '` ' + noCard + '`');
  } else {
    const prefix = text.includes('href="/wellnest-website/pricing"') ? '/wellnest-website' : '';
    const hero = '<a href="' + prefix + '/pricing" class="hb-button hb-button-lime">Start free';
    swap(hero, hero.replace('/pricing', signup.replace('&', '&amp;')).replace('Start free', action));
    swap(' No credit card needed at sign-up</span>', ' ' + trial + '</span>');
    const sticky = '<a href="' + prefix + '/pricing" tabindex="-1">Sign up</a>';
    swap(sticky, sticky.replace('/pricing', signup.replace('&', '&amp;')));
    swap(' 30 day free trial</span>', ' ' + noCard + '</span>');
  }

  // The trial and the no-account tour are the main choices. Keep the
  // App Store destination and privacy disclosure together underneath.
  const store = app
    ? fragment('(0,R.jsxs)(`a`,{href:G_,target:`_blank`,rel:`noopener noreferrer`,className:`hb-button hb-button-appstore`', '` Get the iPhone app`]})', 1800)
    : fragment('<a href="https://apps.apple.com/au/app/wellnest/id6759418128" target="_blank" rel="noopener noreferrer" class="hb-button hb-button-appstore"', ' Get the iPhone app</a>', 1800);
  const tourLink = app
    ? fragment('(0,R.jsxs)(`a`,{href:`/chronic-pain-diary`,className:`hb-hero-demo-link`', '(0,R.jsx)(j,{size:14})]})', 620)
    : fragment('<a href="' + (text.includes('/wellnest-website/chronic-pain-diary" class="hb-hero-demo-link"') ? '/wellnest-website' : '') +
        '/chronic-pain-diary" class="hb-hero-demo-link"', '</a>', 1400);
  const tourAction = app
    ? '(0,R.jsxs)(`a`,{href:`#hb-product-tour`,className:`hb-hero-demo-link`,"aria-haspopup":"dialog",onClick:()=>q_(`hero_demo_click`),children:[(0,R.jsx)(Ae,{size:15,fill:`currentColor`}),`See how it works`]})'
    : '<a href="#hb-product-tour" class="hb-hero-demo-link" aria-haspopup="dialog"><svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M5 3v18l16-9Z"/></svg>See how it works</a>';
  swap(store, tourAction);
  const iphone = store.replace('hb-button hb-button-appstore', 'wn-iphone');
  swap(tourLink, app
    ? '(0,R.jsx)(`div`,{className:`wn-hero-tools`,children:' + iphone + '})'
    : '<div class="wn-hero-tools">' + iphone + '</div>');
  // The card loader mounts the dialog beside this slot and hides the slot.
  // Keep it separate from the independently usable inline tour.
  const modalSlot = app
    ? '(0,R.jsx)(`section`,{className:`hb-product-tour`,hidden:true,children:(0,R.jsx)(`div`,{className:`wn-tour`})}),'
    : '<section class="hb-product-tour" hidden><div class="wn-tour"></div></section>';
  // Both render paths share the same six disclosures. Keep the tour and Ember as React children.
  const tour = app
    ? '(0,R.jsxs)(`details`,{className:`wn-tour-fold`,children:[' +
      '(0,R.jsx)(`summary`,{className:`wn-preview`,dangerouslySetInnerHTML:{__html:' + JSON.stringify(tourLabel) + '}}),' +
      '(0,R.jsx)(WellNestProductTour,{inline:true}),' +
      '(0,R.jsx)(`div`,{dangerouslySetInnerHTML:{__html:' + JSON.stringify(phones) + '}})]})'
    : preview('wn-tour-fold', tourLabel, '<div id="hb-product-tour">' + phones + '</div>');
  // Reuse the original card in each build. A collapsed panel cannot rely on scroll reveal.
  const ember = app
    ? fragment('(0,R.jsx)(`section`,{className:`hb-ember-section`', '`})]})})})', 8000)
        .replace('"data-hb-reveal":!0,', '')
    : fragment('<section class="hb-ember-section"', '</section>', 8000)
        .replace(' data-hb-reveal="true"', '');
  const previews = [
    preview('wn-examples', sampleLabel, samples),
    preview('wn-prep-fold', prepLabel, prep),
    tour,
    preview('wn-kit-slot', kitLabel, '<div id="wn-kit-mount"></div>'),
    app
      ? '(0,R.jsxs)(`details`,{className:`wn-extras`,children:[' +
        '(0,R.jsx)(`summary`,{className:`wn-preview`,dangerouslySetInnerHTML:{__html:' + JSON.stringify(emberLabel) + '}}),' + ember + ']})'
      : preview('wn-extras', emberLabel, ember),
    preview('wn-storage', privacyLabel, privacy),
  ];
  const features = app
    ? '(0,R.jsxs)(`section`,{id:`hb-features`,className:`wn-brief`,children:[' +
      '(0,R.jsx)(`div`,{dangerouslySetInnerHTML:{__html:' + JSON.stringify(example) + '}}),' +
      '(0,R.jsxs)(`div`,{id:`wn-resources`,role:`group`,"aria-label":"WellNest previews and resources",children:[' + previews.join(',') + ']})]}),'
    : '<section id="hb-features" class="wn-brief"><div>' + example + '</div>' +
      '<div id="wn-resources" role="group" aria-label="WellNest previews and resources">' + previews.join('') + '</div></section>';
  const storySection = app
    ? '(0,R.jsx)(`section`,{id:`wn-story`,className:`wn-brief`,dangerouslySetInnerHTML:{__html:' + JSON.stringify(story) + '}}),'
    : '<section id="wn-story" class="wn-brief">' + story + '</section>';
  // Keep the prerendered FAQ, its structured data and the React answers in sync.
  const answers = [
    ['What can I track with WellNest?',
      'Can I track more than one condition?'],
    ['Keep dated records of pain, symptoms, medications, appointments, exercises and medical expenses. Dedicated trackers support chronic pain, CRPS, asthma and epilepsy.',
      'Yes. You can log pain and flares alongside asthma readings and seizure events. Each tracker has its own fields, such as peak flow for asthma or recovery time after a seizure.'],
    ['Can I try WellNest before subscribing?',
      'What can I try without an account?'],
    ['Yes. Try the interactive preview without an account, or create an account for 30 days of Premium with no card needed. After the trial you can keep logging on the free plan, or choose Premium.',
      'Open the tour to explore sample screens, or try a pain diary entry and download a sample PDF. Create an account to keep a diary over time.'],
    ['What does Premium cost after the free trial?',
      'What can I show my doctor?'],
    ['Premium is A$4.99 per month or A$44.99 per year, billed yearly. You choose whether to subscribe. If you subscribe during your free trial, billing starts when it ends. Plans renew until cancelled; cancel anytime.',
      'You can review dated diary entries at your appointment. With Premium, you can also export PDF reports to share with your doctor.'],
  ];
  for (const [original, revised] of answers) {
    if (text.split(original).length - 1 !== (app ? 1 : 2)) throw Error(file + ': check homepage FAQ ' + original);
    text = text.replaceAll(original, revised);
  }
  swap('Curious how it works? Here are a few things worth knowing before you begin.', 'Cloud backup is optional. You can enable it in Settings.');
  swap('How we think about privacy ', 'Read the Privacy Policy ');
  if (app) {
    swap('import("./wn-pricing-section-20261212a.js")', 'import("./wn-pricing-section-20261212a.js?v=plan-panel")');
    swap('import("./wn-landing-boost-loader-20261212a.js")', 'import("./wn-landing-boost-loader-20261212a.js?v=ribbon-frame")');
    swap('from "./wellnest-product-tour.js"', 'from "./inline-product-tour.js"');
    region('children:`A chronic health tracker, `', '(0,R.jsx)(`span`,{className:`hb-hero-headline-line hb-hero-headline-live`',
      'children:`' + title + '`}),');
    swap('hb-hero-headline-live`,children:`appointment.`', 'hb-hero-headline-live`,children:`' + accent + '`');
    swap('children:[`Questions?`,(0,R.jsx)(`br`,{}),(0,R.jsx)(`em`,{children:`We\'ve got you.`})]', 'children:[`Common questions`]');
    swap('className:`hb-nav-signin`,href:`/dashboard`,onClick:c,children:`Sign in`', 'className:`hb-nav-signin`,href:`/dashboard`,onClick:c,children:`Sign In`');
    swap('className:`hb-nav-desktop-label`,children:`Start free `', 'className:`hb-nav-desktop-label`,children:`Sign Up `');
    swap('className:`hb-nav-phone-label`,hidden:!0,children:`Sign up`', 'className:`hb-nav-phone-label`,hidden:!0,children:`Sign Up`');
    const nav = (id, label) => '(0,R.jsx)(`a`,{href:l+`#' + id + '`,onClick:s,children:`' + label + '`})';
    const pricing = '(0,R.jsx)(`a`,{href:`/pricing`,onClick:s,children:`Pricing`})';
    swap([nav('hb-features', 'Why WellNest'), nav('hb-how', 'How it works'), nav('hb-conditions', 'Made for you')].join(','),
      [nav('hb-how', 'Features'), nav('hb-conditions', 'Conditions')].join(','));
    swap(pricing, pricing + ',' + nav('wn-founder', 'My Story'));
    once('(0,R.jsx)(WellNestProductTour,{})');
    region('(0,R.jsx)(`section`,{className:`hb-features hb-section`', '(0,R.jsx)(`section`,{className:`hb-questions hb-section`',
      modalSlot + features + storySection);
    region('(0,R.jsx)(`section`,{className:`hb-final-section`', '(0,R.jsx)(`footer`,{className:`hb-footer`', '');
  } else {
    region('>A chronic health tracker, </span>', '<span class="hb-hero-headline-line hb-hero-headline-live">', '>' + title + '</span>');
    swap('hb-hero-headline-live">appointment.', 'hb-hero-headline-live">' + accent);
    swap('Questions?<br/><em>We&#x27;ve got you.</em>', 'Common questions');
    swap('<a href="#hb-features">Why WellNest</a><a href="#hb-how">How it works</a><a href="#hb-conditions">Made for you</a>',
      '<a href="#hb-how">Features</a><a href="#hb-conditions">Conditions</a>');
    swap('/dashboard">Sign in</a><a class="hb-nav-cta"', '/dashboard">Sign In</a><a class="hb-nav-cta"');
    swap('<span class="hb-nav-desktop-label">Start free </span>', '<span class="hb-nav-desktop-label">Sign Up </span>');
    swap('<span class="hb-nav-phone-label" hidden>Sign up</span>', '<span class="hb-nav-phone-label" hidden>Sign Up</span>');
    const pricing = text.includes('<a href="/wellnest-website/pricing">Pricing</a></nav>')
      ? '<a href="/wellnest-website/pricing">Pricing</a>' : '<a href="/pricing">Pricing</a>';
    swap(pricing + '</nav>', pricing + '<a href="#wn-founder">My Story</a></nav>');
    region('<section class="hb-features hb-section"', '<section class="hb-questions hb-section"', modalSlot + features + storySection);
    region('<section class="hb-final-section"', '<footer class="hb-footer"', '');
  }
  return text;
}
