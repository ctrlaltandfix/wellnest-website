// The free printable templates (A4 PDFs in the site root), in the same look as the app's reports.
// To change one: edit it here, run `node tools/printable-templates.mjs <folder>`, open each HTML file
// from the site's address (it uses /landing fonts and logo) and save it as PDF with background graphics on.
// Save all five to a separate folder. Add the trial links before publishing with
// python3 tools/printable-signup.py <printed-folder> <output-folder> (pypdf and reportlab).
import { writeFileSync } from 'node:fs';
import { reportIcons, reportThemes } from '../assets/wellnest-report-style-20261231.js';

const themes = { ...reportThemes, diary: ['#dcf0b2', '#f6fae9', '#2f654e'] };
const icons = { ...reportIcons, diary: 'M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5v14A2.5 2.5 0 0 0 6.5 22H20v-5 M8.5 8h7 M8.5 12h5' };

const css = landscape => `
@font-face{font-family:"Bricolage Grotesque";src:url(/landing/fonts/bricolage-grotesque-latin.woff2) format("woff2");font-weight:200 800}
@font-face{font-family:Geist;src:url(/landing/fonts/geist-latin.woff2) format("woff2");font-weight:100 900}
@page{size:A4 ${landscape ? 'landscape' : 'portrait'};margin:0}
*{box-sizing:border-box;-webkit-print-color-adjust:exact;print-color-adjust:exact}
body{display:flex;flex-direction:column;gap:7pt;width:${landscape ? '297mm;height:209.5mm' : '210mm;height:296.5mm'};margin:0;padding:10mm 11mm 8mm;color:#0f2d26;font:9pt/1.35 Geist,sans-serif}
h1,h2,p{margin:0}h1,h2,b.big{font-family:"Bricolage Grotesque",sans-serif;letter-spacing:-.035em;line-height:1.1}
.cover{display:flex;align-items:center;gap:13pt;padding:12pt 15pt;border-radius:15pt;background:radial-gradient(60% 170% at 100% 0,color-mix(in srgb,var(--tone) 28%,transparent),transparent 70%),var(--fill)}
.icon{display:grid;flex:none;place-items:center;width:38pt;height:38pt;border-radius:12pt;background:var(--tone);color:#fff}
.cover div{flex:1}h1{font-size:25pt}.cover p{margin-top:3pt;font-size:10pt}.cover img{width:112pt}
.blanks{display:flex;gap:7pt}.blanks p{flex:1;display:flex;align-items:end;gap:7pt;padding:9pt 12pt 8pt;border-radius:11pt;background:var(--tint);box-shadow:inset 0 0 0 .7pt color-mix(in srgb,var(--tone) 24%,transparent);font-weight:600}
.blanks i{flex:1;height:12pt;border-bottom:.8pt solid #6d837a}
table{flex:1;width:100%;border-collapse:separate;border-spacing:0;table-layout:fixed;border:.8pt solid #b9c8bf;border-radius:12pt;overflow:hidden}
th{padding:7pt 8pt;background:var(--fill);text-align:left;vertical-align:top;font:650 9.5pt/1.2 "Bricolage Grotesque",sans-serif}th small{display:block;margin-top:2pt;font:400 7.4pt/1.3 Geist,sans-serif;letter-spacing:0;color:#2c463b}
td{border-top:.7pt solid #ccd8d0}th+th,td+td{border-left:.7pt solid #ccd8d0}tbody tr:nth-child(even) td{background:color-mix(in srgb,var(--tint) 65%,#fff)}
.notes{display:flex;gap:7pt}.notes p{flex:1;padding:8pt 12pt;border-radius:11pt;background:#f2f5ef;font-size:8.6pt}.notes p:first-child{flex:2.2;background:var(--tint);box-shadow:inset 3pt 0 var(--tone)}
.foot{display:flex;justify-content:space-between;gap:20pt;color:#48605a;font-size:7.8pt}.foot b,.foot a{color:#0f2d26}
`;

const page = ({ kind, title, intro, landscape = true, style = '', body, foot }) => {
  const [fill, tint, tone] = themes[kind];
  return `<!doctype html><html lang="en-AU"><head><meta charset="utf-8"><title>${title[1]}</title><style>${css(landscape)}${style}</style></head><body style="--fill:${fill};--tint:${tint};--tone:${tone}">
<header class="cover"><span class="icon"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="${icons[kind]}"/></svg></span><div><h1>${title[0]}</h1><p>${intro}</p></div><img src="/landing/report-wordmark.png" alt="WellNest"></header>
${body}
<footer class="foot">${foot || '<span>Free printable template from <b>wellnest.services</b>. Prefer your phone? WellNest keeps this diary for you and turns it into a dated PDF for your doctor.</span>'}</footer></body></html>`;
};
const blanks = list => `<div class="blanks">${list.map(([label, flex, unit = '']) => `<p style="flex:${flex}">${label}<i></i>${unit}</p>`).join('')}</div>`;
const table = (cols, rows) => `<table><colgroup>${cols.map(c => `<col style="width:${c[2]}%">`).join('')}</colgroup><thead><tr>${cols.map(c => `<th scope="col">${c[0]}${c[1] ? `<small>${c[1]}</small>` : ''}</th>`).join('')}</tr></thead><tbody>${`<tr>${'<td></td>'.repeat(cols.length)}</tr>`.repeat(rows)}</tbody></table>`;
const notes = (main, tip) => `<div class="notes"><p>${main}</p><p><b>Tip:</b> ${tip}</p></div>`;
const line = '<u style="display:inline-block;width:30pt;border-bottom:.8pt solid #6d837a;text-decoration:none"></u>';

const days = Array.from({ length: 14 }, (_, i) => i + 1);
const levels = [
  ['No pain', 'Nothing at all.', '#1f8a5b'],
  ['Very mild', 'Barely noticeable; you forget about it most of the time.', '#3b9a55'],
  ['Mild', "Noticeable but doesn't get in the way of anything.", '#4f953b'],
  ['Uncomfortable', 'Distracting at times, but you can do everything you planned.', '#93b93f'],
  ['Moderate', 'Hard to ignore for long; you can still work and do daily tasks.', '#d3c03a'],
  ['Distracting', 'Always on your mind; you can do most things, with effort.', '#f3bd3f'],
  ['Distressing', 'Makes it hard to concentrate; you start cutting back on activities.', '#f0a03a'],
  ['Severe', 'Stops you doing normal activities; hard to sleep.', '#dc6f28'],
  ['Very severe', 'Hard to talk or think about anything else.', '#d25029'],
  ['Excruciating', 'You can barely move or speak because of the pain.', '#cc432a'],
  ['Worst imaginable', 'The worst pain you can imagine.', '#b52f20'],
];

// file name, page, PDF subject, PDF keywords
export const templates = [
  ['peak-flow-chart', page({
    kind: 'asthma', title: ['Peak flow chart', 'Peak Flow Chart (Free Printable PDF) – WellNest'],
    intro: 'Take your best of three blows, morning and evening, and mark it with a dot. Join the dots to see the trend.',
    style: '.flow th{padding:5pt 1pt;text-align:center;font-size:9pt}.flow th small{font-size:7pt}.flow .ampm th{padding:2pt 0;background:var(--tint);border-top:.7pt solid #ccd8d0;font:500 7.4pt Geist,sans-serif}.flow th:first-child{padding:6pt 8pt;background:var(--fill);text-align:right}.flow tbody th{border-top:.7pt solid #ccd8d0;background:var(--tint)!important;padding:0 8pt!important;vertical-align:middle;font-size:10pt}.flow tbody td{background:#fff!important}.flow td:nth-child(even){border-left-color:#8fa89b}.flow thead tr:first-child th+th{border-left-color:#8fa89b}.flow .extra th,.flow .extra td{height:25pt;background:var(--tint)!important}.flow .extra th{font-size:8.4pt}.flow .extra small{font-size:6.6pt;line-height:1.2;margin:1pt 0 0}',
    body: blanks([['Name', 2], ['Personal best', 1, 'L/min']]) +
      `<table class="flow"><colgroup><col style="width:11%">${'<col>'.repeat(28)}</colgroup><thead><tr><th scope="col" rowspan="2">L/min</th>${days.map(d => `<th scope="col" colspan="2">Day ${d}<small>Date ____</small></th>`).join('')}</tr><tr class="ampm">${days.map(() => '<th scope="col" style="text-align:center;padding:2pt 0;background:var(--tint)">AM</th><th scope="col">PM</th>').join('')}</tr></thead><tbody>${Array.from({ length: 13 }, (_, i) => 700 - i * 50).map(n => `<tr><th scope="row">${n}</th>${'<td></td>'.repeat(28)}</tr>`).join('')}<tr class="extra"><th scope="row">Reliever puffs<small>number used</small></th>${'<td></td>'.repeat(28)}</tr><tr class="extra"><th scope="row">Symptoms<small>W wheeze, C cough,<br>T tight, N night</small></th>${'<td></td>'.repeat(28)}</tr></tbody></table>` +
      notes(`<b>Your action plan zones:</b> fill in from your written asthma action plan. Green above ${line} L/min · Yellow ${line} to ${line} · Red below ${line}. Follow your plan if readings drop.`, 'blow standing up, the same way each time, and record the highest of three blows.'),
  }), 'Printable 14-day morning and evening peak flow chart with reliever use and symptoms', 'peak flow chart, peak flow diary printable, asthma diary'],

  ['seizure-log-template', page({
    kind: 'seizure', title: ['Seizure log', 'Seizure Log Template (Free Printable PDF) – WellNest'],
    intro: 'Record every seizure, including small ones. Bring this log to your neurologist or GP.',
    body: blanks([['Name', 2], ['Month', 1]]) + table([
      ['Date', '', 8.5], ['Time', '', 7.5], ['What happened', 'Type, what it looked like, awareness', 21], ['How long', '', 8.5],
      ['Possible triggers', 'Sleep, missed dose, illness, stress, alcohol', 17], ['Afterwards', 'Recovery time, injuries, how you felt', 15],
      ['Rescue medicine', 'Given? What and when', 10.5], ['Witness or notes', '', 12]], 12) +
      notes("<b>Call an ambulance (000 in Australia)</b> if a seizure lasts longer than 5 minutes, another seizure follows, the person is injured, or it is their first seizure. Follow the person's seizure management plan if they have one.", 'a phone video, taken by a witness, can help your doctor identify the seizure type.'),
  }), 'Printable seizure diary to record date, type, duration, triggers, recovery and rescue medicine', 'seizure log, seizure diary template, epilepsy diary printable'],

  ['symptom-diary-template', page({
    kind: 'diary', title: ['Symptom diary', 'Symptom Diary Template (Free Printable PDF) – WellNest'],
    intro: 'One line each time a symptom happens. Fill in a quick line on good days too.',
    body: blanks([['Name', 2], ['Week starting', 1]]) + table([
      ['Date &amp; time', '', 10], ['Symptom', 'What you felt and where', 20], ['Severity', '0–10', 8], ['How long', '', 9],
      ['Beforehand', 'Activity, food, sleep, stress', 17], ['What you tried', 'Medicine or other, and did it help?', 18],
      ['Effect on your day', "What you couldn't do", 18]], 12) +
      notes('<b>Severity scale:</b> 0 none · 1–3 mild, noticeable but you can carry on · 4–6 moderate, gets in the way · 7–9 severe, hard to do anything · 10 worst imaginable', 'use the same words and the same scale every time, and note medication changes on the day they happen.'),
  }), 'Printable symptom diary with columns for severity, duration, triggers and what helped', 'symptom diary template, symptom tracker printable, symptom log'],

  ['seven-day-pain-diary', page({
    kind: 'pain', landscape: false, title: ['My 7-day pain diary', '7-day pain diary | WellNest'],
    intro: 'Choose a similar time each day. Note what you felt and what you could do that day.',
    style: '.cover h1{font-size:23pt}.scale{display:flex;align-items:center;gap:4pt;padding:9pt 12pt;border:.8pt solid #ccd8d0;border-radius:12pt}.scale b{flex:none;width:66pt}.scale span{flex:1;padding:5pt 0;border-radius:6pt;color:#fff;text-align:center;font:700 11pt/1 "Bricolage Grotesque",sans-serif}.ends{display:flex;justify-content:space-between;margin:-3pt 12pt 0 86pt;color:#48605a;font-size:8pt}td{padding:7pt 8pt;vertical-align:top;font:650 9pt "Bricolage Grotesque",sans-serif}.ask{padding:10pt 12pt;border-radius:12pt;background:var(--tint)}.ask h2{font-size:12pt}.ask i{display:block;height:20pt;border-bottom:.8pt solid #9db0a5}',
    body: blanks([['Week starting', 1]]) +
      `<div class="scale"><b>Pain score</b>${levels.map((l, i) => `<span style="background:${l[2]}${i > 2 && i < 7 ? ';color:#2b2106' : ''}">${i}</span>`).join('')}</div><p class="ends"><span>No pain</span><span>Worst pain imaginable</span></p>` +
      table([['Date', 'and time', 14], ['Score', '0 to 10', 11], ['Where did it hurt?', 'How did it feel?', 25], ['What did it affect?', 'Sleep, work, activity', 25], ['What helped or made it worse?', '', 25]], 7)
        .replace(/<tr><td><\/td>/g, (() => { let n = 0; return () => `<tr><td>Day ${++n}</td>`; })()) +
      '<div class="ask"><h2>What changed this week? What would I like to ask at my next appointment?</h2><i></i><i></i></div>',
    foot: '<span><b>Prefer a digital diary?</b> Try one entry and download a free PDF report without signing up.</span><a href="https://wellnest.services/chronic-pain-diary">wellnest.services/chronic-pain-diary</a>',
  }), 'Printable 7-day pain diary with a 0–10 score, location, impact and what helped', 'pain diary, 7-day pain diary, printable pain diary'],

  ['pain-scale-chart-0-10', page({
    kind: 'pain', landscape: false, title: ['Pain scale (0–10)', 'Pain Scale Chart 0–10 (Free Printable) – WellNest'],
    intro: 'Pick the number that best matches how pain affects you, and use the same scale every time.',
    style: 'ol{display:flex;flex:1;flex-direction:column;gap:5pt;margin:0;padding:0;list-style:none}li{display:grid;flex:1;grid-template-columns:44pt 132pt 1fr;align-items:center;gap:13pt;padding:5pt 12pt 5pt 6pt;border:.8pt solid #d5dfd8;border-radius:13pt}li span{display:grid;place-items:center;height:100%;border-radius:9pt;color:#fff;font:750 20pt/1 "Bricolage Grotesque",sans-serif}li b{font:700 14.5pt/1.1 "Bricolage Grotesque",sans-serif;letter-spacing:-.03em}li p{font-size:11pt}.more{display:flex;justify-content:space-between;align-items:center;padding:10pt 13pt;border-radius:12pt;background:var(--tint);font-size:10pt}.more a{color:#0f2d26;font-weight:600}',
    body: `<ol>${levels.map((l, i) => `<li><span style="background:${l[2]}${i > 2 && i < 7 ? ';color:#2b2106' : ''}">${i}</span><b>${l[0]}</b><p>${l[1]}</p></li>`).join('')}</ol><p class="more"><span>Keep dated pain scores in the WellNest chronic health tracker.</span><a href="https://wellnest.services/chronic-illness-tracker">wellnest.services/chronic-illness-tracker</a></p>`,
    foot: '<span>Free from WellNest (wellnest.services). A self-rating aid, not a diagnosis. <b>In an emergency in Australia call 000.</b></span>',
  }), 'Printable 0–10 pain scale with a plain-English description for every level', 'pain scale chart, 1-10 pain scale, printable pain scale, pain rating scale'],
];

if (process.argv[1]?.endsWith('printable-templates.mjs')) {
  const out = process.argv[2] || '.';
  for (const [name, html] of templates) writeFileSync(`${out}/${name}.html`, html);
  console.log(JSON.stringify(templates.map(([name, , subject, keywords]) => ({ name, subject, keywords }))));
}
