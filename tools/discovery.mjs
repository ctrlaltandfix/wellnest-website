import { dashboardFeedback, reportStart } from './report-start.mjs';
import { readFileSync } from 'node:fs';

// Keep article schema aligned with the reviewed page dates, even on rebuilds.
const sitemap = readFileSync(new URL('../sitemap.xml', import.meta.url), 'utf8');
function articleDate(text, slug) {
  const date = sitemap.split('/' + slug + '</loc>')[1]?.match(/^\s*<lastmod>([\d-]+)<\/lastmod>/)?.[1];
  if (!date) throw Error('Missing sitemap date for ' + slug);
  return text.replace(/"dateModified":"[\d-]+"/, '"dateModified":"' + date + '"');
}

// This site ships prerendered HTML plus a compiled React client. Keep the
// indexed content and the interactive version identical on Cloudflare.
const copy = [
  ['Chronic Health Tracker & Symptom Diary App | WellNest', 'Chronic Illness Tracker & Symptom Diary | WellNest'],
  ['Pain Scale Chart 1–10 (0–10): Free Printable PDF | WellNest', 'Free Printable Pain Scale Chart (0–10) and 7-Day Diary PDF'],
  ['Free printable 1–10 pain scale chart (0 = no pain) with a plain-English description for every level, so your pain scores mean the same to you and your doctor.',
   'Download a free pain scale chart with descriptions for scores 1–10 and 0 for no pain. Print a 7-day pain diary or try a digital entry without signing up.'],
  ['Pain scale chart 0–10 (free printable)', 'Free printable pain scale chart (0–10)'],
  ['A plain-English 0–10 pain scale you can print, save as a PDF or keep on your phone, so every pain score you give your doctor – or write in your diary – means the same thing.',
   'Use the chart to describe your pain from 1 to 10, or choose 0 for no pain. Print it or save the PDF on your phone.'],
  ['Chronic Pain Tracker & Diary: Free Report Preview | WellNest', 'Chronic Pain Tracker & Free Pain Diary PDF | WellNest'],
  ['Try the WellNest chronic pain tracker free: write one pain diary entry (or asthma or seizure notes) and download a PDF for your doctor. No signup or card.',
   'Track pain, flares, triggers and treatment history with WellNest’s Australian chronic pain tracker. Try a free one-day PDF diary for your GP or specialist.'],
  ['FREE CHRONIC PAIN DIARY', 'WELLNEST / PAIN DIARY'],
  ['See how WellNest, a chronic pain tracker and health diary, turns the details you choose to record into a helpful appointment summary. Try one entry, then download your own PDF — free, with no account needed.',
   'Track pain and flares over time with an Australian chronic pain tracker. Keep your medication and treatment history, CRPS notes, asthma readings and seizure diary together in one WellNest account.'],
  ['No signup. No payment. Your entries stay in this browser tab.', 'Try one day and download a free PDF without signing up. Your entry stays in this tab.'],
  ['Sign up for 30 days for 30 days', 'Start free for 30 days'],
];
const diary = '/seven-day-pain-diary.pdf';
const printLabel = 'Print a 7-day pain diary (PDF)';
const demoLabel = 'Try a digital entry free in the chronic pain tracker →';
const bridge = 'Keep a pain diary for your next GP visit';
const style = '.wn-ps-path a[href^="/chronic-pain-diary"]{display:inline-flex;align-items:center;justify-content:center;min-height:44px;max-width:100%;box-sizing:border-box;padding:10px 16px;border-radius:999px;background:#143d2a;color:#fff;text-decoration:none;font-weight:700}.wn-ps-path a[href^="/chronic-pain-diary"]:hover{background:#20583e}.wn-ps-path a[href^="/chronic-pain-diary"]:focus-visible{outline:3px solid #143d2a;outline-offset:3px}' + '.wn-ps-path{display:flex;flex-wrap:wrap;align-items:center;gap:0 20px;padding:8px 16px;margin:0 0 18px;background:#eef6ed;color:#16372f;border-radius:14px;font:500 15px/1.5 system-ui}.wn-ps-path a{display:inline-flex;align-items:center;min-height:44px;color:#15523c;font-weight:650;text-decoration:underline;text-underline-offset:3px}@media print{.wn-ps-path{display:none}}';

// Keep the product overview outside the preview so #wd-workspace still
// takes visitors straight to the form. The HTML is fixed, with no user data.
const overview = `
  <h2 id="wn-pain-heading">What changed since your last appointment?</h2>
  <div class="wn-pain-grid">
    <article>
      <h3>Track pain and flares</h3>
      <p>Record where it hurts, how severe it feels from 0 to 10 and how long a flare lasts. Note possible triggers, medication doses and what brought relief.</p>
      <a href="/pain-scale-chart">Use the printable 0–10 pain scale</a>
    </article>
    <article>
      <h3>See patterns over time</h3>
      <p>Compare pain scores across weeks. Look back at how long you could walk, whether you slept through the night or when you had to leave work early.</p>
    </article>
    <article>
      <h3>Prepare for your specialist</h3>
      <p>Review your treatment history and save questions for your visit. With Premium, export a dated PDF pain report to show how flares affect your quality of life.</p>
      <a href="/wellnest-sample-pain-report.pdf">View a sample pain report (PDF)</a>
    </article>
  </div>`;

function addPainOverview(text, app, file) {
  const marker = app ? '(0,R.jsxs)(`main`,{className:`wd-main`,id:`wd-workspace`' : '<main class="wd-main" id="wd-workspace">';
  if (text.split(marker).length !== 2) throw Error('Check pain diary workspace in ' + file);
  const section = app
    ? '!wnIntro&&(0,R.jsx)(`section`,{className:`wn-pain-overview hb-container`,"aria-labelledby":`wn-pain-heading`,dangerouslySetInnerHTML:{__html:' + JSON.stringify(overview) + '}}),'
    : '<section class="wn-pain-overview hb-container" aria-labelledby="wn-pain-heading">' + overview + '</section>';
  return text.replace(marker, () => section + marker);
}

// The client replaces the initial HTML. On a fresh deep link, Chrome can
// lose the initial scroll position or leave the heading under the fixed nav.
// Respect history restoration and visitors who have already started reading.
function alignFirstVisit() {
  const hash = location.hash;
  if (!['#compare-by-task', '#wd-workspace'].includes(hash) ||
      performance.getEntriesByType('navigation')[0]?.type === 'back_forward') return;
  const controller = new AbortController();
  const options = { once: true, passive: true, signal: controller.signal };
  function align() {
    if (controller.signal.aborted || location.hash !== hash) return;
    const section = document.getElementById(hash.slice(1));
    if (!section) return;
    const top = section.getBoundingClientRect().top;
    const offset = parseFloat(getComputedStyle(section).scrollMarginTop) || 100;
    if (Math.abs(top - offset) > 1) {
      window.scrollTo({ top: window.scrollY + top - offset, behavior: 'instant' });
    }
  }
  for (const name of ['pointerdown', 'wheel', 'keydown', 'touchstart']) {
    window.addEventListener(name, () => controller.abort(), options);
  }
  document.addEventListener('DOMContentLoaded', () => {
    // React can mount before or after load. Watch only the initial root swap.
    const observer = new MutationObserver(align);
    observer.observe(document.getElementById('root'), { childList: true });
    controller.signal.addEventListener('abort', () => observer.disconnect());
    window.addEventListener('load', () => {
      document.fonts.ready.then(align);
      setTimeout(() => controller.abort(), 2000);
    }, options);
    align();
  }, options);
}

export function discovery(text, file) {
  if (file === 'assets/dashboardbeta-calendar-20261107-wn2.js') return dashboardFeedback(text);
  const app = /^assets\/index-calendar-[^/]+\.js$/.test(file);
  if (!app && !file.endsWith('.html')) return text;
  if (!app && !/^(?:index|404)\.html$/.test(file)) {
    // Leave price, terms, comparison and checkout links untouched. The landing
    // page's buttons and the top bar's Sign up open the pricing page (owner's
    // choice, Dec 2026), so they are not switched to sign-up here.
    text = text.replace(/<a\b[^>]*href="\/pricing"[^>]*>\s*(?:<span>)?(?:Get started\b)/g,
      tag => tag.replace('href="/pricing"', 'href="/signup"'));
  }
  if (!app) text = reportStart(text, file, false);
  if (app || file.startsWith('chronic-health-tracker-guide')) {
    text = text.replaceAll('What will your doctor see in a pain diary?', 'What can you show your GP in a pain diary?')
      .replaceAll('Try this fictional entry in the pain diary preview.', 'For an Australian GP appointment or specialist review, try this fictional entry in the chronic pain tracker.')
      .replaceAll('The note explains what it meant for your day.', 'The note explains what it meant for your day. Compare it with a second date when you could prepare a full meal. That gives your GP a concrete example of what changed between visits.');
    if (!app) text = articleDate(text, 'chronic-health-tracker-guide');
  }
  if (!app) {
    const guide = /^(asthma-action-plan-guide|seizure-first-aid-and-diary|pain-scale-chart|wellnest-vs-bearable|best-chronic-illness-tracker-apps|chronic-pain-diary)(?:\/index)?\.html$/.exec(file);
    if (guide) text = articleDate(text, guide[1]);
    if (guide && ['best-chronic-illness-tracker-apps', 'chronic-pain-diary'].includes(guide[1])) {
      text = text.replace('</head>', () => '<script>(' + alignFirstVisit.toString() + ')()</script></head>');
    }
  }
  if (!app && !/^(?:(?:pain-scale-chart|chronic-pain-diary)(?:\/index)?|index|404)\.html$/.test(file)) return text;
  // React replaces the prerendered homepage lead. Keep its guide link outside
  // the CTA group, which has separate navigation and mobile layout rules.
  if (app) {
    // Pin the exact compiled boundary so a changed lead cannot match across components.
    const lead = '(0,R.jsxs)(`p`,{className:`hb-hero-lead`,children:[(0,R.jsx)(`a`,{href:`/chronic-illness-tracker`,style:{color:`inherit`,textDecoration:`underline`,textUnderlineOffset:`3px`},children:(0,R.jsx)(`strong`,{children:`Track symptoms across conditions`})}),`, log medications and bring a clear PDF summary to your next doctor’s visit.`';
    const tail = ']}),(0,R.jsxs)(`div`,{className:`hb-hero-ctas`';
    const guide = '(0,R.jsx)(`a`,{href:`https://wellnest.services/chronic-health-tracker-guide`,style:{display:`block`,width:`fit-content`,maxWidth:`100%`,color:`inherit`,fontSize:`.9em`,textDecoration:`underline`,textUnderlineOffset:`3px`},children:`Read the chronic health tracker guide`})';
    const original = lead + tail;
    const linked = lead + ',' + guide + tail;
    const count = fragment => text.split(fragment).length - 1;
    const pending = count(original);
    const applied = count(linked);
    const leads = count('className:`hb-hero-lead`');
    if (pending + applied !== 1 || leads !== 1) {
      throw new Error(`${file}: expected exactly one compiled hero guide target, found ${pending + applied} (${leads} hero leads). Check the hero markup in tools/discovery.mjs.`);
    }
    if (pending) text = text.replace(original, () => linked);
    // Validate the upstream hero even when rebuilding a transformed client.
    // The router and the examples are emitted together by reportStart.
    if (!text.includes('const wnPreviewLinks=') || !text.includes('const wnExamples=')) {
      text = reportStart(text, file, true);
    }
  }
  const encode = s => app ? s : s.replaceAll('&', '&amp;');
  for (const [from, to] of copy) text = text.replaceAll(encode(from), encode(to));
  if (app || file.startsWith('chronic-pain-diary')) {
    text = addPainOverview(text, app, file)
      .replace('Keep going with your chosen tracker', 'Keep a diary between appointments')
      .replace('Your chosen tracker opens after signup. You get every Premium feature free for 30 days, with no card needed.', 'A free account includes 30 days of Premium without a card.');
    if (!app) text = text.replace('wn-cpd-20261202h.css"', 'wn-cpd-20261202h.css?v=report-help"');
  }
  text = text.replace('.wn-ps-actions{', style + '.wn-ps-actions{');
  if (!app) {
    return text
      .replace('<script defer src="/assets/wn-cpd-20261206a.js"></script>', '')
      .replace('Your story,<br/><em>a little clearer.</em>', 'Chronic pain tracker<br/><em>and free diary</em>')
      .replace('class="demo-primary" href="/pricing">Start free for 30 days ', 'class="demo-primary" href="/pricing">Compare plans ')
      .replace('<div id="wn-ps-source"', '<div class="wn-ps-path"><strong>' + bridge + '</strong><a href="' + diary + '" download>' + printLabel + '</a><a href="/chronic-pain-diary#wd-workspace">' + demoLabel + '</a></div><div id="wn-ps-source"');
  }
  return text
    .replaceAll('children:`Sign up trial`', 'children:`Start free trial`')
    .replace('`Your story,`,(0,R.jsx)(`br`,{}),(0,R.jsx)(`em`,{children:`a little clearer.`})', 'wnIntro?wnIntro.title:`Chronic pain tracker`,(0,R.jsx)(`br`,{}),(0,R.jsx)(`em`,{children:wnIntro?`for your next visit`:`and free diary`})')
    .replace('className:`demo-primary`,href:n,onClick:te,children:[`Sign up for 30 days ', 'className:`demo-primary`,href:n,onClick:te,children:[`Compare plans ')
    .replaceAll('`Sign up for 30 days', '`Start free for 30 days')
    .replace('That was a single entry. With a WellNest account you can build a dated history across appointments and export updated reports whenever you need them.',
      'Save your PDF before leaving. This entry stays in this tab and won’t transfer to your account. Start a fresh diary with 30 days of Premium included. No card needed.')
    // Only the completed preview goes to registration. Keep its content out of URLs and events.
    .replace('href:`/pricing`,onClick:()=>{typeof window.gtag==`function`&&window.gtag(`event`,`wellnest_demo_to_pricing`,{placement:`after_report`})},children:`Keep a running diary · See plans →`',
      'href:`/signup?from_url=%2Fdashboard&free=1`,onClick:()=>{typeof window.gtag==`function`&&window.gtag(`event`,`wellnest_demo_to_signup`,{placement:`after_report`})},children:`Start my free diary →`')
    .replace('Want to help shape WellNest?`}),(0,R.jsx)(`p`,{children:`We are inviting feedback on how easy this free preview was to use. You can offer a short conversation without signing up or subscribing.',
      'What would make this report more useful?`}),(0,R.jsx)(`p`,{children:`Tell us one thing you would change about the layout or the steps. A sentence is enough.')
    .replace('className:`demo-feedback-link`,href:hv,onClick:()=>gv(`after_sample_report`)', 'className:`demo-feedback-link`,href:`mailto:admin@wellnest.services?subject=WellNest%20report%20feedback`,onClick:()=>gv(`after_sample_report`)')
    .replace('(0,R.jsx)(`div`,{id:`wn-ps-source`', '(0,R.jsxs)(`div`,{className:`wn-ps-path`,children:[(0,R.jsx)(`strong`,{children:`' + bridge + '`}),(0,R.jsx)(`a`,{href:`' + diary + '`,download:``,children:`' + printLabel + '`}),(0,R.jsx)(`a`,{href:`/chronic-pain-diary#wd-workspace`,children:`' + demoLabel + '`})]}),(0,R.jsx)(`div`,{id:`wn-ps-source`');
}
