import { taskGuide } from './tracker-tasks.mjs';
// Keep the prerendered comparison and its React table in sync at build time.
const additions = [
  { name: 'Visible', suited: 'Wearable-assisted activity pacing', notes: 'Visible offers an app in Australia. The band and membership provide an energy budget based on biometric signals. Membership is currently limited to the US and UK.' },
  { name: 'Human Health', suited: 'Free symptom tracking for chronic illness', notes: "Human Health's official product page describes a free chronic-illness symptom tracker. Check the linked page for current details." },
  { name: 'Chronic Insights', suited: 'Mapping where pain occurs', notes: 'Record symptoms and export a PDF. The optional paid 3D body map lets you mark where pain occurs and see how its location changes over time.' },
  { name: 'Flaredown', suited: 'Comparing symptoms with daily routines', notes: 'Use a daily check-in to record symptoms, foods, treatments and activities. Review them together in a visual history you can share.' },
];
const sources = [
  ['WellNest', '/chronic-illness-tracker'], ['Visible', 'https://www.makevisible.com/'],
  ['Human Health', 'https://www.human.health/'], ['Bearable', 'https://bearable.app/'],
  ['Chronic Insights', 'https://www.chronicinsights.com/user-manual/'], ['Flaredown', 'https://flaredown.com/'],
];
const comparisonUrl = '/best-chronic-illness-tracker-apps#tracker-comparison';
const comparisonLabel = 'Compare WellNest with other chronic health trackers';
const sampleUrl = '/wellnest-sample-pain-report.pdf';
const sampleLabel = 'View a completed WellNest pain report (PDF, fictional entry)';
const oldBearableNotes = 'Built with people living with PoTS, EDS, fibromyalgia, ME/CFS and long covid. Tracks flare-ups, energy, mood, gut symptoms, menstrual cycle and medications with reminders.';
const bearableNotes = "Bearable's official page describes symptom and mood tracking, reports, and correlations or patterns across tracked information. Correlation is not evidence that one factor caused another.";
const oldPriceCopy = 'Optional Premium costs AU$4.99/month or AU$44.99/year.';
const currentPriceCopy = 'Premium is optional; check the pricing page for current plan details.';
const oldPreviewAside = 'No account or payment card for the preview. The full app is free for 30 days with no card needed; after that, logging stays free and Premium is AU$4.99/month or AU$44.99/year.';
const currentPreviewAside = 'No account or payment card for the preview. The full app is free for 30 days with no card needed; after that, logging stays free and Premium is optional; see the pricing page for current terms.';
const oldMetaDescription = 'Compare chronic health trackers for symptoms, medications and doctor visits. See what stays free in WellNest, Bearable and Human Health and how their exports differ.';
const currentMetaDescription = 'Compare 10 chronic health tracker apps, including WellNest, Bearable, Human Health and Visible. Check PDF reports, CSV exports and Australian availability.';
const sourceNote = 'Provider-page summaries for Bearable and Human Health reflect their official public descriptions reviewed 16 December 2026; this is not independent product testing. Other competitor feature, plan, export and platform details retain earlier review dates and were not reverified for this update. Check the linked official pages before relying on those details.';
function htmlLink(url, label) {
  return '<a href="' + url + '">' + label + '</a>';
}
function reactLink(url, label) {
  return '(0,R.jsx)(`a`,{href:' + JSON.stringify(url) + ',children:' + JSON.stringify(label) + '})';
}
const summary = 'Compare 10 apps by the kind of record you need. The order is not a ranking.';
function insert(text, anchor, replacement) {
  if (text.split(anchor).length !== 2) throw Error('Comparison template changed: ' + anchor);
  return text.replace(anchor, replacement);
}
export function trackerComparison(text, path) {
  const pages = ['best-chronic-illness-tracker-apps.html', 'best-chronic-illness-tracker-apps/index.html'];
  const app = path === 'assets/index-calendar-20261117-wn3.js';
  const productPages = ['chronic-illness-tracker.html', 'chronic-illness-tracker/index.html'];
  const heading = 'Which chronic health tracker fits your routine?';
  const detail = 'A single pain entry can show how a flare interrupted an activity. For a longer view, consider whether you need a three-month PDF, a spreadsheet of individual entries or a daily pacing tool.';
  const comparison = '/best-chronic-illness-tracker-apps#compare-by-task';
  const label = 'Compare WellNest, Visible, Human Health and Bearable';
  if (['chronic-health-tracker-guide.html', 'chronic-health-tracker-guide/index.html'].includes(path)) {
    const anchor = 'your clinician can actually read.';
    return insert(text, anchor, anchor + ' ' + htmlLink(comparisonUrl, comparisonLabel) + '.');
  }
  if (productPages.includes(path)) {
    const anchor = '<h2 class="cp-h2">One medication and appointment history</h2>';
    const section = '<h2 class="cp-h2">'+heading+'</h2><p class="cp-p">'+detail+'</p><a class="cp-section-link" href="'+comparison+'">'+label+'</a></div></section><section class="cp-content reveal"><div class="cp-content-inner">';
    return insert(text, anchor, section+anchor);
  }
  if (app || pages.includes(path)) {
    text = text
      .replaceAll('Best Chronic Illness Tracker Apps Compared (2026) | WellNest', '10 Chronic Health Tracker Apps Compared | WellNest')
      .replaceAll(oldMetaDescription, currentMetaDescription)
      .replaceAll(oldBearableNotes, bearableNotes)
      .replaceAll(oldPriceCopy, currentPriceCopy)
      .replaceAll(oldPreviewAside, currentPreviewAside);
  }
  if (app) {
    // Append the comparison to the first decision in the choosing guide.
    const start = 'children:`Choose a condition-specific tracker';
    const end = 'your clinician can actually read.`';
    text = insert(text, start, 'children:[`Choose a condition-specific tracker');
    text = insert(text, end, end.slice(0, -1) + ' `,' + reactLink(comparisonUrl, comparisonLabel) + ',`.`]');
    const anchor = '{heading:`One medication and appointment history`';
    const section = {heading, body:detail, link:{href:comparison,label}};
    text = insert(text, anchor, JSON.stringify(section)+','+anchor);
  }
  if (!app && !pages.includes(path)) return text;
  text = insert(text, 'Descriptions of other apps are based on their own published information as of September 2026.', 'This comparison is published by WellNest, which is included. Summaries are based on provider descriptions rather than independent product testing; source dates and verification limits appear below.');
  if (pages.includes(path)) {
    const aside = '<aside class="gp-guide-choice"';
    text = insert(text, aside, taskGuide(false) + aside);
    text = insert(text, '"dateModified":"2026-12-09"', '"dateModified":"2026-12-17"');
    const row = '<tr><td>Bearable</td>';
    const card = '<div class="gp-card"><b>Bearable</b>';
    text = insert(text, row, additions.map(a => '<tr><td>'+a.name+'</td><td>'+a.suited+'</td><td>'+a.notes+'</td></tr>').join('')+row);
    text = insert(text, card, additions.map(a => '<div class="gp-card"><b>'+a.name+'</b><span>'+a.suited+'</span><p>'+a.notes+'</p></div>').join('')+card);
    const anchor = '<div class="gp-table-wrap">';
    const references = sources.map(([name, url]) => htmlLink(url, name)).join(' · ');
    const preview = '<a href="/chronic-pain-diary">Try the WellNest report preview</a>';
    text = insert(text, preview, htmlLink(sampleUrl, sampleLabel) + ' · ' + preview);
    return insert(text, anchor, '<p id="tracker-comparison" class="gp-p">'+summary+'</p><p class="gp-small">'+sourceNote+' · '+references+'</p>'+anchor);
  }
  if (path === 'assets/index-calendar-20261117-wn3.js') {
    const anchor = '},{name:`Bearable`,suited:`Broad, customisable tracking across many symptoms and factors`';
    text = insert(text, anchor, '},'+additions.map(item => JSON.stringify(item)).join(',')+anchor.slice(1));
    const aside = 'm&&(0,R.jsxs)(`aside`,{className:`gp-guide-choice`';
    text = insert(text, aside, 'e==="BestChronicIllnessTrackerApps"&&' + taskGuide(true) + ',' + aside);
    const table = 'function by(){let e=(0,R.jsxs)(`div`,{children:[';
    const links = sources.map(([name, url]) => reactLink(url, name)).join(',` · `,');
    const preview = '(0,R.jsx)(`a`,{href:"/chronic-pain-diary",children:"Try the WellNest report preview"})';
    text = insert(text, preview, reactLink(sampleUrl, sampleLabel) + ',` · `,' + preview);
    return insert(text, table, table+'(0,R.jsx)(`p`,{id:`tracker-comparison`,className:`gp-p`,children:'+JSON.stringify(summary)+'}),(0,R.jsx)(`p`,{className:`gp-small`,children:'+JSON.stringify(sourceNote)+'}),(0,R.jsxs)(`p`,{className:`gp-small`,children:['+links+']}),');
  }
  return text;
}
