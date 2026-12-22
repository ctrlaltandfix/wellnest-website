// Pages for the free printables that only existed as PDFs, and the links to them.
//
//   node tools/printable-pages.mjs
//
// The pain scale chart, the one printable with its own page, brings in most of
// the site's search visits. This gives the seizure log, peak flow chart and
// 7-day pain diary the same: a page each, linked from the footers, the guides
// hub and the free tools page (in the pages and in the app's own copies, which
// redraw them after loading), the sitemap and llms.txt.
//
// The pages reuse the pain scale chart's header, footer and styles but are
// plain HTML: the compiled app has no route for them, so they must not load it.
// Re-runnable: rewrites the pages and skips links that are already there.
import { mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';

const BASE = '/wellnest-website', SITE = 'https://wellnest.services';
const read = f => readFileSync(new URL('../' + f, import.meta.url), 'utf8');
const write = (f, s) => writeFileSync(new URL('../' + f, import.meta.url), s);
const attr = s => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;');

export const PAGES = [
  {
    slug: 'seizure-log-template', published: '2026-12-22', updated: '2026-12-22',
    title: 'Seizure Log Template: Free Printable PDF | WellNest',
    description: 'Free printable seizure log (A4 PDF, no sign-up). Record the time, length, triggers and recovery for each seizure, with a filled-in example for your neurologist.',
    h1: 'Free printable seizure log template',
    intro: 'A one-page A4 log for writing down each seizure: when it happened, how long it lasted, what it looked like and how recovery went. Print it, or save the PDF to your phone.',
    pdf: 'seizure-log-template.pdf', image: 'seizure-log-template.png',
    alt: 'Printable seizure log with columns for date, time, what happened, how long, possible triggers, afterwards, rescue medicine and witness notes',
    footer: 'Printable seizure log', hub: 'A one-page log for each seizure, with a filled-in example.',
    tool: { title: 'Printable seizure log', body: 'Write down the time, length, possible triggers and recovery for each seizure on one A4 page.', action: 'Get the seizure log', icon: 'Ne' },
    llms: 'Seizure log template (printable page, what to write in each column, filled-in example)',
    body: `
<section><h2 class="gp-h2">In an emergency, call 000</h2><p class="gp-p">If you know or suspect this is their first seizure, call 000 for an ambulance. Epilepsy Action Australia says to call an ambulance if a seizure lasts longer than 5 minutes, another seizure quickly follows, the person is injured, it happens in water, they have trouble breathing afterwards, there is food, fluid or vomit in their mouth, or they are still unresponsive more than 5 minutes after it ends. If you are in any doubt, call. Fill in the log later, once the person is safe. See <a href="{B}/seizure-first-aid-and-diary">seizure first aid and what to record afterwards</a>.</p></section>
<section><h2 class="gp-h2">What to write in each column</h2><ul class="gp-list">
<li><strong>Date and time:</strong> when the seizure started, and whether it was during sleep or just after waking.</li>
<li><strong>What happened:</strong> what someone watching would have seen, such as staring, stiffening or jerking, which side it started on, and whether the person could respond.</li>
<li><strong>How long:</strong> a timed length if you have one. If it is a guess, write “about”.</li>
<li><strong>Possible triggers:</strong> missed sleep, a missed dose, illness, stress or alcohol.</li>
<li><strong>Afterwards:</strong> how long recovery took, any injuries, and how the person felt.</li>
<li><strong>Rescue medicine:</strong> whether it was given, what it was and when.</li>
<li><strong>Witness or notes:</strong> who saw it, and whether there is a phone video.</li></ul></section>
<section><h2 class="gp-h2">Example entry</h2><p class="gp-p">This is a made-up example to show the level of detail that helps.</p><dl class="wn-pt-example"><dt>Date and time</dt><dd>Tue 8 Dec, 6:40 am, just after waking</dd><dt>What happened</dt><dd>Stared, didn’t answer, right hand picking at the sheet</dd><dt>How long</dt><dd>About 90 seconds (timed on phone)</dd><dt>Possible triggers</dt><dd>Four hours’ sleep, missed last night’s tablet</dd><dt>Afterwards</dt><dd>Confused for 10 minutes, tired until lunch, no injuries</dd><dt>Rescue medicine</dt><dd>Not given</dd><dt>Witness</dt><dd>Partner, has a short video</dd></dl></section>
<section><h2 class="gp-h2">Taking it to your neurologist or GP</h2><p class="gp-p">Bring every page since your last visit, including days with small seizures. Mark anything new, such as a different type of seizure or a longer recovery. If you would rather keep the record on your phone, the <a href="{B}/seizure-diary">WellNest seizure diary</a> stores the same details and can export them as a dated PDF. WellNest does not detect or predict seizures.</p></section>`,
    sources: [['Epilepsy Action Australia – First aid', 'https://www.epilepsy.org.au/about-epilepsy/first-aid/'], ['Epilepsy Foundation – Seizure first aid', 'https://epilepsyfoundation.org.au/understanding-epilepsy/seizure-first-aid/'], ['healthdirect – Epilepsy', 'https://www.healthdirect.gov.au/amp/article/epilepsy']],
    faq: [
      ['What should a seizure log include?', 'The date and time, what happened, how long it lasted, possible triggers, recovery, any rescue medicine given and who saw it. This template has a column for each.'],
      ['Should I record small seizures?', 'Yes. Brief stares, jerks or strange sensations are easy to forget by your next appointment, so write them down as well and let your doctor decide what they mean.'],
      ['Can someone else fill in the log?', 'Yes, and it often helps. The person having the seizure may not remember it, so ask whoever was there to add what they saw.'],
      ['Is the seizure log free?', 'Yes. It is a free A4 PDF with no account or email address needed.'],
    ],
    cta: ['{B}/seizure-diary', 'See the seizure diary'],
  },
  {
    slug: 'peak-flow-chart', published: '2026-12-22', updated: '2026-12-22',
    title: 'Peak Flow Chart: Free Printable 14-Day PDF | WellNest',
    description: 'Free printable peak flow chart (A4 PDF, no sign-up). Plot morning and evening readings for 14 days, with rows for reliever puffs, symptoms and your own zones.',
    h1: 'Free printable peak flow chart (14 days)',
    intro: 'Plot your morning and evening peak flow for two weeks on one A4 page, with space for reliever puffs, symptoms and the zones from your own asthma action plan.',
    pdf: 'peak-flow-chart.pdf', image: 'peak-flow-chart.png',
    alt: 'Printable 14-day peak flow chart from 100 to 700 L/min with morning and evening columns, and rows for reliever puffs and symptoms',
    footer: 'Printable peak flow chart', hub: 'Two weeks of morning and evening readings on one page.',
    tool: { title: 'Printable peak flow chart', body: 'Plot 14 days of morning and evening readings alongside reliever puffs and symptoms.', action: 'Get the peak flow chart', icon: 'Ne' },
    llms: 'Peak flow chart (printable 14-day page, how to fill it in)',
    body: `
<section><h2 class="gp-h2">In an emergency, call 000</h2><p class="gp-p">Don’t stop to take a reading. The National Asthma Council Australia says to call an ambulance and say it is an asthma emergency if someone has sudden trouble breathing, can’t speak normally, has blue lips, gets little or no relief from their reliever, or is getting worse quickly. If you’re not sure, call. Follow <a href="https://www.nationalasthma.org.au/asthma-first-aid" rel="noopener">asthma first aid</a> while you wait.</p></section>
<section><h2 class="gp-h2">Is a peak flow chart right for you?</h2><p class="gp-p">Not everyone with asthma needs one. The National Asthma Council Australia says regular peak flow monitoring helps only a small proportion of people, and it isn’t recommended for children under 12. Ask your GP, nurse or asthma educator whether it would help you and how long to keep it up.</p></section>
<section><h2 class="gp-h2">How to fill in the chart</h2><ol class="gp-list">
<li>Use the same peak flow meter every time. Two meters can give different readings.</li>
<li>Take a deep breath and blow into the mouthpiece as hard as you can. Do this three times.</li>
<li>Mark the highest of the three with a dot. Don’t average them.</li>
<li>Repeat morning and evening, at about the same times each day, and join the dots.</li>
<li>Add how many reliever puffs you used and any symptoms: W for wheeze, C for cough, T for tight chest, N for waking at night.</li></ol><p class="gp-p">Ask your doctor whether to blow before or after your reliever, then do it the same way each day.</p></section>
<section><h2 class="gp-h2">Your green, yellow and red zones</h2><p class="gp-p">The chart leaves the zones blank on purpose. Your doctor works them out from your own readings, so copy them from your written plan rather than from a general table. If you don’t have a plan yet, read <a href="{B}/asthma-action-plan-guide">written asthma action plans, explained</a> and ask for one at your next visit. If your readings drop, follow your plan.</p></section>
<section><h2 class="gp-h2">Prefer to log it on your phone?</h2><p class="gp-p">The <a href="{B}/asthma-tracker">WellNest asthma tracker</a> records peak flow, symptoms, triggers and reliever use, and can export dated reports for your doctor. It does not assess your asthma control or replace your action plan.</p></section>`,
    sources: [['National Asthma Council Australia – Peak flow chart', 'https://www.nationalasthma.org.au/resources/peak-flow-chart'], ['National Asthma Council Australia – Asthma first aid', 'https://www.nationalasthma.org.au/asthma-first-aid'], ['Asthma Australia – Peak flow meter', 'https://asthma.org.au/manage-asthma/peak-flow-meter/']],
    faq: [
      ['Which peak flow reading do I write down?', 'The highest of your three blows. Don’t average them.'],
      ['How often should I check my peak flow?', 'Asthma Australia suggests every morning and evening for two weeks when you are finding your personal best. After that, ask your doctor how often to check.'],
      ['What is a normal peak flow?', 'It varies widely between people, so your own personal best is more useful than a general number. Your doctor can help you work it out from your readings.'],
      ['Is the peak flow chart free?', 'Yes. It is a free A4 PDF with no account or email address needed.'],
    ],
    cta: ['{B}/asthma-tracker', 'See the asthma tracker'],
  },
  {
    slug: 'pain-diary-template', published: '2026-12-22', updated: '2026-12-22',
    title: 'Pain Diary Template: Free Printable 7-Day PDF | WellNest',
    description: 'Free printable pain diary (A4 PDF, no sign-up). One line a day for your 0–10 score, where it hurt, what it affected and what helped, with a filled-in example.',
    h1: 'Free printable pain diary template (7 days)',
    intro: 'A one-page A4 pain diary with a row for each day of the week: your 0–10 score, where it hurt, what it stopped you doing and what helped. Print it, or save the PDF to your phone.',
    pdf: 'seven-day-pain-diary.pdf', image: 'pain-diary-template.png',
    alt: 'Printable 7-day pain diary with columns for date, pain score, where it hurt, what it affected and what helped or made it worse',
    footer: 'Printable pain diary', hub: 'A 7-day diary with a filled-in example.',
    tool: { title: 'Printable pain diary', body: 'Note your score, where it hurt and what helped, one line a day for a week.', action: 'Get the pain diary', icon: 'Ne' },
    llms: 'Pain diary template (printable 7-day page, what to write, filled-in example)',
    body: `
<section><h2 class="gp-h2">What to write each day</h2><ul class="gp-list">
<li><strong>Date and time:</strong> pick a similar time each day so the entries are easy to compare.</li>
<li><strong>Score, 0 to 10:</strong> 0 is no pain and 10 is the worst pain you can imagine. Our <a href="{B}/pain-scale-chart">pain scale chart</a> describes each number.</li>
<li><strong>Where it hurt and how it felt:</strong> burning, stabbing, aching or tight. Here are more <a href="{B}/how-to-describe-pain-to-your-doctor">words for describing pain</a>.</li>
<li><strong>What it affected:</strong> sleep, work, walking, cooking. This often tells your doctor more than the number.</li>
<li><strong>What helped or made it worse:</strong> medicine and dose, heat, rest, activity. Include the things that helped as well as the bad days.</li></ul></section>
<section><h2 class="gp-h2">Example entry</h2><p class="gp-p">This is a made-up example. A few words in each box is enough.</p><dl class="wn-pt-example"><dt>Date and time</dt><dd>Wed 9 Dec, 7 pm</dd><dt>Score</dt><dd>6</dd><dt>Where and how</dt><dd>Lower back, dull ache, sharp when standing up</dd><dt>What it affected</dt><dd>Sat out the school pick-up, woke twice overnight</dd><dt>Helped or made worse</dt><dd>Heat pack helped for an hour. Worse after 30 minutes of driving</dd></dl></section>
<section><h2 class="gp-h2">Using it at your appointment</h2><p class="gp-p">Print a new page each week. Before your visit, circle your best, worst and most typical day, then fill in the two lines at the bottom: what changed, and what you want to ask. Hand the page over at the start so it shapes the conversation.</p></section>
<section><h2 class="gp-h2">When not to wait for an appointment</h2><p class="gp-p">A diary is for ongoing pain. If you have sudden severe pain, chest pain or trouble breathing, call 000. For new or worsening pain you’re unsure about, contact your GP or call healthdirect on 1800 022 222.</p></section>
<section><h2 class="gp-h2">Prefer a digital diary?</h2><p class="gp-p">You can <a href="{B}/chronic-pain-diary">fill in one entry online and download it as a PDF</a> without an account. If you live with more than one condition, the <a href="{B}/chronic-illness-tracker">WellNest chronic illness tracker</a> keeps pain, asthma and seizure notes beside your medications and appointments.</p></section>`,
    sources: [['Arthritis UK – What is a pain diary and how do I start one?', 'https://www.arthritis-uk.org/news/2023/january/what-is-a-pain-diary-and-how-do-i-start-one/'], ['MyHealth Alberta – Learning about a pain diary', 'https://myhealth.alberta.ca/Health/aftercareinformation/pages/conditions.aspx?hwid=abk1346']],
    faq: [
      ['What do you write in a pain diary?', 'The date and time, a 0–10 score, where it hurt and how it felt, what it stopped you doing, and what helped or made it worse.'],
      ['How long should I keep a pain diary?', 'There is no set length. Arthritis UK says a couple of weeks gives you useful information. Your doctor may suggest longer after a treatment change.'],
      ['Do I need to write in it every day?', 'Try to, because good days show what helps. If you miss one, leave it blank rather than guessing.'],
      ['Is the pain diary free?', 'Yes. It is a free A4 PDF with no account or email address needed.'],
    ],
    cta: ['{B}/chronic-pain-diary', 'Try a digital entry free'],
  },
];

const STYLE = `<style>.gp-page .gp-h1{font-size:clamp(1.9rem,4vw,2.9rem);letter-spacing:-.03em;text-wrap:balance}.gp-page .gp-article>section{margin-bottom:34px}.gp-page .gp-list{margin:0 0 14px;padding-left:22px;font-size:1.02rem;line-height:1.65;color:#2d3b32}.gp-page .gp-list li{margin-bottom:8px}.gp-page ul.gp-list{list-style:disc}.gp-page ol.gp-list{list-style:decimal}.gp-page .gp-article section a{color:#15523c;text-decoration:underline;text-underline-offset:3px}.wn-pt-actions{display:flex;flex-wrap:wrap;gap:12px;margin:0 0 18px}.gp-page .gp-article .wn-pt-actions a{display:inline-flex;align-items:center;justify-content:center;min-height:48px;padding:12px 24px;border-radius:999px;border:1.5px solid #0d1f17;font-weight:650;text-decoration:none;color:#0d1f17}.gp-page .gp-article .wn-pt-actions a:first-child{background:#0d1f17;color:#f4f1ea}.wn-pt-actions a:focus-visible{outline:3px solid #118c56;outline-offset:3px}.wn-pt-image{display:block;width:100%;height:auto;border:1px solid #d1dccf;border-radius:12px;background:#fff}.wn-pt-image.tall{max-width:520px;margin:0 auto}.gp-page .wn-pt-example{display:grid;grid-template-columns:minmax(8rem,12rem) 1fr;background:#fff;border:1px solid #d1dccf;border-radius:14px;overflow:hidden}.gp-page .wn-pt-example :is(dt,dd){padding:11px 16px;border-top:1px solid #e6ece5;font-size:.96rem;line-height:1.5;color:#2d3b32}.gp-page .wn-pt-example dt{font-weight:700;color:#0d1f17}.gp-page .wn-pt-example :is(dt:first-of-type,dd:first-of-type){border-top:0}.gp-page .wn-pt-sources .gp-h2{font-size:1.2rem;margin-bottom:8px}.wn-pt-sources{font-size:.88rem;line-height:1.6;color:#4e5b52}@media(max-width:600px){.gp-page .gp-article .wn-pt-actions a{width:100%}.gp-page .wn-pt-example{grid-template-columns:1fr}.gp-page .wn-pt-example dd{border-top:0;padding-top:0}}</style>`;

function pngSize(file) {
  const b = readFileSync(new URL('../' + file, import.meta.url));
  return { width: b.readUInt32BE(16), height: b.readUInt32BE(20) };
}
const swap = (s, from, to) => {
  if (s.split(from).length !== 2) throw new Error('Expected one match in the pain scale page: ' + String(from).slice(0, 80));
  return s.replace(from, () => to);
};
const between = (s, a, b, to) => {
  const i = s.indexOf(a), j = s.indexOf(b, i);
  if (i < 0 || j < 0) throw new Error('Template marker missing: ' + a.slice(0, 80));
  return s.slice(0, i) + to + s.slice(j);
};

export function render(p, shell) {
  const url = SITE + '/' + p.slug, { width, height } = pngSize(p.image);
  const date = new Date(p.published).toLocaleDateString('en-AU', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
  const page = p.body.replaceAll('{B}', BASE).trim();
  let s = shell;
  // Head: this page's own details, and no app bundle.
  const oldTitle = s.match(/<title>([^<]*)<\/title>/)[1], oldDescription = s.match(/<meta name="description" content="([^"]*)"/)[1];
  s = s.replace(/<script type="module"[^>]*index-calendar[^>]*><\/script>\s*/, '').replace(/<link rel="modulepreload"[^>]*>\s*/g, '')
    .replace(/<script async[^>]*cdn\.seoplatform\.io[^>]*><\/script>\s*/, '');
  s = between(s, '<script id="wn-static-page-identity"', '</script>', '<script id="wn-static-page-identity" type="application/ld+json">' + JSON.stringify({
    '@context': 'https://schema.org', '@graph': [
      JSON.parse(shell.match(/<script id="wn-static-page-identity"[^>]*>([\s\S]*?)<\/script>/)[1])['@graph'].find(n => n['@type'] === 'Organization'),
      { '@type': 'WebPage', '@id': url + '#webpage', url, name: p.title, description: p.description, isPartOf: { '@id': SITE + '/#website' }, publisher: { '@id': SITE + '/#organization' } }] }));
  s = between(s, '<script id="wn-seo-extra"', '</script>', '<script id="wn-seo-extra" type="application/ld+json">' + JSON.stringify({
    '@context': 'https://schema.org', '@graph': [
      { '@type': 'BreadcrumbList', '@id': url + '#breadcrumb', itemListElement: [['Home', '/'], ['Free tools', '/free-tools'], [p.h1, '/' + p.slug]].map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: SITE + path })) },
      { '@type': 'Article', '@id': url + '#article', headline: p.h1, description: p.description, image: { '@type': 'ImageObject', url: `${SITE}/${p.image}`, width, height, caption: p.alt },
        author: { '@type': 'Person', name: 'Chris', url: SITE + '/about', jobTitle: 'Founder' }, publisher: { '@id': SITE + '/#organization' }, mainEntityOfPage: { '@id': url + '#webpage' },
        inLanguage: 'en-AU', datePublished: p.published, dateModified: p.updated },
      { '@type': 'FAQPage', '@id': url + '#faq', mainEntity: p.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }] }));
  s = s.replaceAll(`content="${oldTitle}"`, `content="${attr(p.title)}"`).replace(`<title>${oldTitle}</title>`, `<title>${attr(p.title)}</title>`)
    .replaceAll(`content="${oldDescription}"`, `content="${attr(p.description)}"`)
    .replaceAll('content="Pain scale chart 0–10 (free printable) — WellNest"', `content="${attr(p.h1)} — WellNest"`)
    .replace(`<link rel="canonical" href="${SITE}/pain-scale-chart"`, `<link rel="canonical" href="${url}"`)
    .replace(`<meta property="og:url" content="${SITE}/pain-scale-chart"`, `<meta property="og:url" content="${url}"`)
    .replaceAll(`${SITE}/og/pain-scale-chart.png`, `${SITE}/og/${p.slug}.png`);
  // The app rewrites these styles when it loads. Without it, escaped quotes would break the rules they are in.
  s = s.replace(/<style>[\s\S]*?<\/style>/g, css => css.replaceAll('&#x27;', "'").replaceAll('&quot;', '"'));
  // Body: hero, article, FAQ. The header, call to action and footer stay.
  s = between(s, '<section class="gp-hero">', '<article class="gp-article', `<section class="gp-hero"><h1 class="gp-h1">${p.h1}</h1><p class="gp-byline">By Chris, founder of WellNest · Published ${date}</p><p class="gp-intro">${p.intro}</p></section>`);
  const faq = p.faq.map(([q, a]) => `<details class="faq-item"><summary>${q}<span class="faq-icon"></span></summary><p class="faq-a">${a}</p></details>`).join('');
  const sources = p.sources.map(([name, href]) => `<li><a href="${href}" rel="noopener">${name}</a></li>`).join('');
  s = between(s, '<article class="gp-article', '<section class="gp-cta">', `<article class="gp-article">${STYLE}
<section aria-label="Download"><div class="wn-pt-actions"><a href="${BASE}/${p.pdf}" download>Download free PDF</a><a href="${BASE}/${p.pdf}" target="_blank" rel="noopener">Open to print</a></div><a href="${BASE}/${p.pdf}"><img class="wn-pt-image${height > width ? ' tall' : ''}" src="${BASE}/${p.image}" alt="${attr(p.alt)}" width="${width}" height="${height}"/></a></section>
${page}
<section class="wn-pt-sources"><h2 class="gp-h2">Sources</h2><ul class="gp-list">${sources}</ul><p>General information, not medical advice. Follow the plan and advice from your own doctor. These organisations have not reviewed or endorsed WellNest.</p></section></article><section class="gp-faq"><div class="gp-article"><h2 class="gp-faq-title">FAQ</h2><div class="faq-list">${faq}</div></div></section>`);
  s = swap(s, `<a href="${BASE}/chronic-pain-diary" class="btn-secondary">Try a no-signup preview</a>`, `<a href="${p.cta[0].replace('{B}', BASE)}" class="btn-secondary">${p.cta[1]}</a>`);
  return s;
}

// Every list that already links to the pain scale chart gets the new pages after it.
const JSX = {
  more: (l, t) => `(0,R.jsx)(\`a\`,{href:\`${l}\`,children:\`${t}\`})`,
  item: (l, t) => `(0,R.jsx)(\`li\`,{children:(0,R.jsx)(\`a\`,{href:\`${l}\`,children:\`${t}\`})})`,
  hub: p => `(0,R.jsxs)(\`a\`,{className:\`gp-hub-card\`,href:\`/${p.slug}\`,children:[(0,R.jsx)(\`span\`,{className:\`gp-hub-tag\`,children:\`Free download\`}),(0,R.jsx)(\`h3\`,{children:\`${p.footer}\`}),(0,R.jsx)(\`p\`,{children:\`${p.hub}\`})]})`,
  tool: p => `{href:\`/${p.slug}\`,title:\`${p.tool.title}\`,body:\`${p.tool.body}\`,action:\`${p.tool.action}\`,icon:${p.tool.icon}}`,
};
const list = f => PAGES.map(f).join('');
function linkApp(s, file) {
  const chart = '/pain-scale-chart';
  const edits = [
    [JSX.more(chart, 'Pain scale chart 1–10') + ',', list(p => JSX.more('/' + p.slug, p.footer) + ','), 3],
    [JSX.item(chart, 'Printable pain scale chart') + ',', list(p => JSX.item('/' + p.slug, p.footer) + ','), 2],
    ['(0,R.jsx)(`p`,{children:`A printable pain scale with plain-English descriptions for every number.`})]}),', list(p => JSX.hub(p) + ','), 1],
    ['action:`View the pain scale`,icon:Ne},', list(p => JSX.tool(p) + ','), 1],
  ];
  for (const [after, add, count] of edits) {
    if (s.split(after).length - 1 !== count) throw new Error(`${file}: expected ${count} of ${after.slice(0, 90)}`);
    if (!s.includes(after + add)) s = s.replaceAll(after, () => after + add);
  }
  return s;
}
function linkPage(s) {
  const a = (slug, text) => `<a href="${BASE}/${slug}">${text}</a>`;
  const edits = [
    [a('pain-scale-chart', 'Pain scale chart 1–10'), list(p => a(p.slug, p.footer))],
    [`<li>${a('pain-scale-chart', 'Printable pain scale chart')}</li>`, list(p => `<li>${a(p.slug, p.footer)}</li>`)],
    ['<p>A printable pain scale with plain-English descriptions for every number.</p></a>', list(p => `<a class="gp-hub-card" href="${BASE}/${p.slug}"><span class="gp-hub-tag">Free download</span><h3>${p.footer}</h3><p>${p.hub}</p></a>`)],
  ];
  for (const [after, add] of edits) if (s.includes(after) && !s.includes(after + add)) s = s.replaceAll(after, () => after + add);
  // Free tools: copy the pain scale card, icon included.
  const card = s.match(new RegExp(`<a class="wn-free-tool-card" href="${BASE}/pain-scale-chart">[\\s\\S]*?</a>`))?.[0];
  if (card) {
    const cards = list(p => card.replace('/pain-scale-chart"', `/${p.slug}"`).replace('Printable pain scale', p.tool.title)
      .replace('Use a 0–10 pain scale with descriptions of daily impact to help put your experience into words.', p.tool.body).replace('View the pain scale', p.tool.action));
    if (!s.includes(card + cards)) s = s.replace(card, () => card + cards);
  }
  return s;
}

const htmlFiles = () => {
  const out = [];
  for (const e of readdirSync(new URL('..', import.meta.url), { withFileTypes: true })) {
    if (e.isFile() && e.name.endsWith('.html')) out.push(e.name);
    if (e.isDirectory()) try { read(e.name + '/index.html'); out.push(e.name + '/index.html'); } catch { /* no page here */ }
  }
  return out.filter(f => !/^(admin|dist-cloudflare|node_modules|tools|tests)\//.test(f));
};

function main() {
  const app = 'assets/index-calendar-20261117-wn3.js';
  write(app, linkApp(read(app), app));
  const own = new Set(PAGES.flatMap(p => [p.slug + '.html', p.slug + '/index.html']));
  for (const f of htmlFiles()) {
    if (own.has(f)) continue;
    const s = read(f), linked = linkPage(s);
    if (linked !== s) write(f, linked);
  }
  // From the linked pain scale page, so the new pages carry the same footer.
  const shell = read('pain-scale-chart.html');
  for (const p of PAGES) {
    const s = render(p, shell);
    mkdirSync(new URL('../' + p.slug, import.meta.url), { recursive: true });
    write(p.slug + '.html', s);
    write(p.slug + '/index.html', s);
  }
  let map = read('sitemap.xml');
  for (const p of PAGES) if (!map.includes(`${SITE}/${p.slug}</loc>`)) map = map.replace('</urlset>', `  <url>
    <loc>${SITE}/${p.slug}</loc>
    <lastmod>${p.updated}</lastmod>
    <image:image><image:loc>${SITE}/${p.image}</image:loc></image:image>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
</urlset>`);
  write('sitemap.xml', map);
  let llms = read('llms.txt');
  const anchor = `- Pain scale chart as a free A4 PDF (no sign-up): ${SITE}/pain-scale-chart-0-10.pdf\n`;
  for (const p of [...PAGES].reverse()) if (!llms.includes(`: ${SITE}/${p.slug}\n`)) llms = llms.replace(anchor, `${anchor}- ${p.llms}: ${SITE}/${p.slug}\n`);
  write('llms.txt', llms);
}
if (import.meta.url === 'file://' + process.argv[1]) main();
