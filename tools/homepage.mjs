// The homepage ships as prerendered HTML and a compiled React view. Replace
// only the homepage regions during the build, before either reaches a browser.
// These are fixed public fragments. Never interpolate user or request data.
// The Tuesday value matches the one entry in the public sample PDF.
const exampleWeek = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, i) => {
  const score = [7, 6, 4, 5, 3, 3, 2][i];
  return `<li style="--score:${score}"><span>${day}</span><b>${score}<small>/10</small></b></li>`;
}).join('');

const example = `
  <div class="wn-spread" id="hb-how">
    <div class="wn-explanation">
      <h2>Track your symptoms <em>over time</em></h2>
      <p>Use WellNest to record when symptoms start, how severe they are and how they affect your day.</p>
      <p>Look back through your diary to see how often symptoms flare up. With Premium, you can share a PDF summary with your doctor.</p>
      <a href="/chronic-pain-diary">Try a diary entry</a>
    </div>
    <div class="wn-entry" role="group" aria-label="Wrist pain example">
      <div class="wn-steps">
        <input type="radio" name="wn-example" id="wn-show-diary" aria-controls="wn-diary" checked>
        <label for="wn-show-diary">Diary</label>
        <input type="radio" name="wn-example" id="wn-show-patterns" aria-controls="wn-patterns">
        <label for="wn-show-patterns">Patterns</label>
        <input type="radio" name="wn-example" id="wn-show-report" aria-controls="wn-report">
        <label for="wn-show-report">Report</label>
        <div class="wn-scenes" aria-live="polite" aria-atomic="true">
          <figure id="wn-diary">
            <figcaption><span>Example · 8 Dec 2026</span><strong>Left wrist pain</strong></figcaption>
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
            <figcaption><span>Example · 7–13 Dec</span><strong>Wrist pain eased</strong></figcaption>
            <ol class="wn-week" aria-label="Daily pain scores out of ten">${exampleWeek}</ol>
          </figure>
          <figure id="wn-report">
            <figcaption><span>Example · 8 Dec 2026</span><strong>For your doctor</strong></figcaption>
            <dl class="wn-summary">
              <dt>Symptom</dt><dd>Left wrist pain</dd>
              <dt>Severity</dt><dd>6/10</dd>
              <dt>Impact</dt><dd>Stopped chopping vegetables after 5 minutes.</dd>
            </dl>
          </figure>
        </div>
      </div>
      <div style="display:flex;align-items:center">
      <a style="flex:1" class="wn-sample" href="/wellnest-sample-pain-report.pdf">View sample report (PDF)
        <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12h16m-7-7 7 7-7 7"/></svg>
      </a>
      <button hidden type="button" class="wn-rotation" style="margin-top:10px;width:44px;height:44px;flex:none;border:1px solid #cbded3;border-radius:50%;cursor:pointer;color:#103a2d;background:#eff8ef">
        <svg width="18" height="18" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path/></svg>
      </button>
      </div>
    </div>
  </div>
  <nav id="hb-conditions" aria-label="Condition trackers">
    <strong>Track by condition</strong>
    <a href="/chronic-pain-diary">Chronic pain</a>
    <a href="/crps-tracker">CRPS</a>
    <a href="/asthma-tracker">Asthma</a>
    <a href="/seizure-diary">Epilepsy</a>
    <a href="/best-chronic-illness-tracker-apps">Compare apps</a>
  </nav>
  <details class="wn-examples">
    <summary>Explore diary, report and care examples</summary>
    <!-- The original interactive cards replace these fallbacks when their module loads. -->
    <div class="wn-gallery">
      <div class="hb-card-lilac"><a href="/wellnest-sample-pain-report.pdf">Sample report (PDF)</a></div>
      <div class="hb-card-peach"><a href="/free-medication-list">Medication list</a></div>
      <div class="hb-card-mint"><a href="/chronic-pain-diary">Pain diary</a></div>
    </div>
    <div class="hb-night-section wn-report">
      <a class="hb-night-layout" href="/wellnest-sample-pain-report.pdf">
        <img src="/landing/pain-report-preview.webp" alt="Sample pain report with dated entries" width="1440" height="1361" loading="lazy">
      </a>
    </div>
    <div class="wn-audience-links">
      <a href="/appointment-prep-checklist">For patients</a>
      <a href="/for-clinicians">For clinicians</a>
    </div>
  </details>`;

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
        <h2 id="wn-founder-title">Why I built <em>WellNest</em></h2>
        <span class="wn-founder-byline">Chris · Founder, WellNest</span>
      </div>
      <div class="wn-founder-text">
        <p>I live with asthma, chronic pain and epilepsy. By the time I saw my doctor, I’d often forgotten when a flare started or what helped.</p>
        <a href="/about">About WellNest</a>
      </div>
      <blockquote class="wn-founder-quote">
        <svg viewBox="0 0 44 32" aria-hidden="true" focusable="false">
          <path d="M0 21C0 10 6 3 17 0l2 6c-6 2-9 5-10 9h2a8 8 0 1 1-2 16c-6 0-9-4-9-10Zm24 0C24 10 30 3 41 0l2 6c-6 2-9 5-10 9h2a8 8 0 1 1-2 16c-6 0-9-4-9-10Z"/>
        </svg>
        <strong>I built WellNest so I could <span>bring those details with me.</span></strong>
      </blockquote>
    </article>
  </div>
  <aside id="wn-ribbon" aria-label="The light blue ribbon">
    <div class="wn-ribbon-card">
      <div class="wn-ribbon-art" aria-hidden="true"></div>
      <p>The light blue ribbon on our logo represents chronic illness, including conditions others can’t see.</p>
    </div>
  </aside>
  <details class="wn-storage">
    <summary>Privacy and backup</summary>
    <div>
      <a href="/privacypolicy">Privacy Policy</a>
      <span>Download a backup for your device.</span>
      <span>Optional cloud backup is in Settings.</span>
    </div>
  </details>
  <details class="wn-extras">
    <summary>Meet Ember · Coming soon</summary>
    <figure>
      <span class="wn-ember-art"><img src="/landing/ember-mascot-cutout.webp" alt="Ember, the green WellNest mascot" width="310" height="258" loading="lazy"></span>
      <figcaption>Ember is a planned assistant for reviewing your diary entries before an appointment.</figcaption>
    </figure>
  </details>
  <details class="wn-kit-slot"><summary>Get the free appointment prep kit</summary><div id="wn-kit-mount"></div></details>`;

export function homepage(text, file) {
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
  function section(id, html) {
    return app
      ? '(0,R.jsx)(`section`,{id:`' + id + '`,className:`wn-brief`,dangerouslySetInnerHTML:{__html:' + JSON.stringify(html) + '}}),'
      : '<section id="' + id + '" class="wn-brief">' + html + '</section>';
  }
  const title = 'Your health diary ';
  const accent = 'between appointments';
  const lead = ', record medications and keep appointments in one place. With WellNest Premium, share a PDF summary with your doctor.';
  swap(', log medications and bring a clear PDF summary to your next doctor’s visit.', lead);
  // The card loader mounts the dialog beside this slot and hides the slot.
  // Keep it separate from the independently usable inline tour.
  const modalSlot = app
    ? '(0,R.jsx)(`section`,{className:`hb-product-tour`,hidden:true,children:(0,R.jsx)(`div`,{className:`wn-tour`})}),'
    : '<section class="hb-product-tour" hidden><div class="wn-tour"></div></section>';
  if (app) {
    swap('href:`/chronic-pain-diary`,className:`hb-hero-demo-link`', 'href:`#hb-product-tour`,className:`hb-hero-demo-link`,"aria-haspopup":"dialog"');
  } else {
    const demo = '/chronic-pain-diary" class="hb-hero-demo-link"';
    const base = text.includes('href="/wellnest-website' + demo) ? '/wellnest-website' : '';
    swap('href="' + base + demo, 'href="#hb-product-tour" class="hb-hero-demo-link" aria-haspopup="dialog"');
  }
  swap('Curious how it works? Here are a few things worth knowing before you begin.', 'Cloud backup is optional. You can enable it in Settings.');
  swap('How we think about privacy ', 'Read the Privacy Policy ');
  if (app) {
    swap('import("./wn-landing-boost-loader-20261212a.js")', 'import("./wn-landing-boost-loader-20261212a.js?v=rotate1")');
    swap('from "./wellnest-product-tour.js"', 'from "./wellnest-product-tour.js?v=inline1"');
    region('children:`A chronic health tracker, `', '(0,R.jsx)(`span`,{className:`hb-hero-headline-line hb-hero-headline-live`',
      'children:`' + title + '`}),');
    swap('hb-hero-headline-live`,children:`appointment.`', 'hb-hero-headline-live`,children:`' + accent + '`');
    swap('children:[`Questions?`,(0,R.jsx)(`br`,{}),(0,R.jsx)(`em`,{children:`We\'ve got you.`})]', 'children:[`Common questions`]');
    const nav = (id, label) => '(0,R.jsx)(`a`,{href:l+`#' + id + '`,onClick:s,children:`' + label + '`})';
    swap([nav('hb-features', 'Why WellNest'), nav('hb-how', 'How it works'), nav('hb-conditions', 'Made for you')].join(','),
      [nav('hb-how', 'How it works'), nav('hb-conditions', 'Conditions'), nav('wn-founder', 'Our story')].join(','));
    once('(0,R.jsx)(WellNestProductTour,{})');
    const tour = '(0,R.jsx)(WellNestProductTour,{inline:true})';
    region('(0,R.jsx)(`section`,{className:`hb-features hb-section`', '(0,R.jsx)(`section`,{className:`hb-questions hb-section`',
      section('hb-features', example) + modalSlot + '(0,R.jsxs)(`details`,{className:`wn-tour-fold`,children:[(0,R.jsx)(`summary`,{children:`Tour the app without an account`}),' + tour +
      ',(0,R.jsx)(`div`,{dangerouslySetInnerHTML:{__html:' + JSON.stringify(phones) + '}})]}),');
    region('(0,R.jsx)(`section`,{className:`hb-final-section`', '(0,R.jsx)(`footer`,{className:`hb-footer`', section('wn-story', story));
  } else {
    region('>A chronic health tracker, </span>', '<span class="hb-hero-headline-line hb-hero-headline-live">', '>' + title + '</span>');
    swap('hb-hero-headline-live">appointment.', 'hb-hero-headline-live">' + accent);
    swap('Questions?<br/><em>We&#x27;ve got you.</em>', 'Common questions');
    swap('<a href="#hb-features">Why WellNest</a><a href="#hb-how">How it works</a><a href="#hb-conditions">Made for you</a>',
      '<a href="#hb-how">How it works</a><a href="#hb-conditions">Conditions</a><a href="#wn-founder">Our story</a>');
    region('<section class="hb-features hb-section"', '<section class="hb-questions hb-section"', section('hb-features', example) + modalSlot +
      '<details class="wn-tour-fold"><summary>Tour the app without an account</summary><div id="hb-product-tour">' + phones + '</div></details>');
    region('<section class="hb-final-section"', '<footer class="hb-footer"', section('wn-story', story));
  }
  return text;
}
