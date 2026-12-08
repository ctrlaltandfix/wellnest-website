// Keep the prerendered comparison and its React table in sync at build time.
const additions = [
  { name: 'Visible', suited: 'Wearable-assisted activity pacing', notes: 'The Visible band and app use biometric signals to show a daily energy budget for people with energy-limiting conditions.' },
  { name: 'Human Health', suited: 'Keeping symptoms and treatments in one timeline', notes: 'Log symptoms and treatments over time and review the record when preparing for a care appointment.' },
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
function htmlLink(url, label) {
  return '<a href="' + url + '">' + label + '</a>';
}
function reactLink(url, label) {
  return '(0,R.jsx)(`a`,{href:' + JSON.stringify(url) + ',children:' + JSON.stringify(label) + '})';
}
const summary = 'Choose a chronic health tracker by the record you want to keep. WellNest combines condition-specific diaries, medication check-offs and appointments on iPhone and the web, with dated PDF reports for care visits. Visible focuses on wearable-assisted pacing, Human Health on symptoms and treatments, and Bearable on patterns across symptoms, mood and daily factors.';
function insert(text, anchor, replacement) {
  if (text.split(anchor).length !== 2) throw Error('Comparison template changed: ' + anchor);
  return text.replace(anchor, replacement);
}
export function trackerComparison(text, path) {
  const pages = ['best-chronic-illness-tracker-apps.html', 'best-chronic-illness-tracker-apps/index.html'];
  const app = path === 'assets/index-calendar-20261117-wn3.js';
  const productPages = ['chronic-illness-tracker.html', 'chronic-illness-tracker/index.html'];
  const heading = 'Which chronic health tracker fits your routine?';
  const detail = 'WellNest suits keeping a record for appointments, on iPhone or the web. For wearable-guided pacing, see Visible; for a symptom and treatment timeline, Human Health; for mood and habit patterns, Bearable.';
  const comparison = '/best-chronic-illness-tracker-apps';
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
  text = insert(text, 'Descriptions of other apps are based on their own published information as of September 2026.', 'Chronic Insights and Flaredown were checked on 8 December 2026. WellNest, Visible, Human Health and Bearable were checked on 21 November 2026. Other listings were reviewed in September 2026.');
  if (pages.includes(path)) {
    const row = '<tr><td>Bearable</td>';
    const card = '<div class="gp-card"><b>Bearable</b>';
    text = insert(text, row, additions.map(a => '<tr><td>'+a.name+'</td><td>'+a.suited+'</td><td>'+a.notes+'</td></tr>').join('')+row);
    text = insert(text, card, additions.map(a => '<div class="gp-card"><b>'+a.name+'</b><span>'+a.suited+'</span><p>'+a.notes+'</p></div>').join('')+card);
    const anchor = '<div class="gp-table-wrap">';
    const references = sources.map(([name, url]) => htmlLink(url, name)).join(' · ');
    const preview = '<a href="/chronic-pain-diary">Try the WellNest report preview</a>';
    text = insert(text, preview, htmlLink(sampleUrl, sampleLabel) + ' · ' + preview);
    return insert(text, anchor, '<p id="tracker-comparison" class="gp-p">'+summary+'</p><p class="gp-small">Official product descriptions · '+references+'</p>'+anchor);
  }
  if (path === 'assets/index-calendar-20261117-wn3.js') {
    const anchor = '},{name:`Bearable`,suited:`Broad, customisable tracking across many symptoms and factors`';
    text = insert(text, anchor, '},'+additions.map(item => JSON.stringify(item)).join(',')+anchor.slice(1));
    const table = 'function by(){let e=(0,R.jsxs)(`div`,{children:[';
    const links = sources.map(([name, url]) => reactLink(url, name)).join(',` · `,');
    const preview = '(0,R.jsx)(`a`,{href:"/chronic-pain-diary",children:"Try the WellNest report preview"})';
    text = insert(text, preview, reactLink(sampleUrl, sampleLabel) + ',` · `,' + preview);
    return insert(text, table, table+'(0,R.jsx)(`p`,{id:`tracker-comparison`,className:`gp-p`,children:'+JSON.stringify(summary)+'}),(0,R.jsxs)(`p`,{className:`gp-small`,children:[`Official product descriptions · `,'+links+']}),');
  }
  return text;
}
