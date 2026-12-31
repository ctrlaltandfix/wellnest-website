// Look of every printable WellNest report: the app's section reports
// (cloudflare/report-document.js) and the medication list (index bundle).
// Colours are kept when printing, and every mark also has an outline or a number,
// so a report still reads well in black and white.
export const reportThemes = {
  pain: ['#ffd3c9', '#fff1ed', '#b0402f'], asthma: ['#c3e8f7', '#edf8fd', '#19657f'], seizure: ['#d3dbff', '#f0f3ff', '#4b57a0'],
  meds: ['#bdeee2', '#ecfaf6', '#17695b'], appts: ['#ffe49a', '#fff8e2', '#7a5912'], contacts: ['#bdefea', '#ebfaf8', '#1a686a'],
  exercise: ['#c8f1cf', '#eefaf0', '#246a48'], expense: ['#ffdcb5', '#fff5ea', '#825a2a'],
};
export const reportIcons = {
  pain: 'M3.2 12h4l2-5 4 10 2-5h5.6 M20.4 9.6A5 5 0 0 0 12 6.2a5 5 0 0 0-8.4 3.4', asthma: 'M12.8 19.6A2 2 0 1 0 14 16H2 M17.5 8a2.5 2.5 0 1 1 2 4H2 M9.8 4.4A2 2 0 1 1 11 8H2',
  seizure: 'M13 2 4 14h7l-1 8 10-12h-7z', meds: 'm10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7z M8.5 8.5l7 7',
  appts: 'M8 2v4 M16 2v4 M3 10h18 M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z',
  contacts: 'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2 M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z M22 21v-2a4 4 0 0 0-3-3.9 M16 3.1a4 4 0 0 1 0 7.8',
  exercise: 'M4 9v6 M7 6v12 M17 6v12 M20 9v6 M7 12h10', expense: 'M4 2v20l3-2 2.5 2 2.5-2 2.5 2 2.5-2 3 2V2l-3 2-2.5-2L12 4 9.5 2 7 4z M8 9h8 M8 14h6',
};
export const reportCss = `
  @font-face{font-family:"Bricolage Grotesque";src:url(/landing/fonts/bricolage-grotesque-latin.woff2) format("woff2");font-weight:200 800;font-display:swap}
  @font-face{font-family:Geist;src:url(/landing/fonts/geist-latin.woff2) format("woff2");font-weight:100 900;font-display:swap}
  @page{size:A4;margin:11mm 11mm 15mm;@bottom-left{content:"WellNest · wellnest.services";font:8pt Geist,system-ui,sans-serif;color:#5b6f66}@bottom-right{content:"Page " counter(page) " of " counter(pages);font:8pt Geist,system-ui,sans-serif;color:#5b6f66}}
  *{box-sizing:border-box;-webkit-print-color-adjust:exact;print-color-adjust:exact}
  body{margin:0;background:#eaeee4;color:#0f2d26;font:15px/1.45 Geist,system-ui,-apple-system,"Segoe UI",sans-serif;font-variant-numeric:tabular-nums}
  h1,h2,h3{margin:0;font-family:"Bricolage Grotesque",Geist,system-ui,sans-serif;font-weight:700;letter-spacing:-.035em;line-height:1.12;overflow-wrap:anywhere}
  p{margin:0}
  .bar{position:sticky;z-index:2;top:0;display:flex;align-items:center;justify-content:space-between;gap:14px;padding:12px max(20px,calc(50vw - 450px));background:#0f2d26;color:#d9e6dc;font-size:14px}
  .bar button{flex:none;min-height:44px;padding:10px 20px;border:0;border-radius:13px;background:#dcfa97;color:#0f2d26;font:650 15px/1.2 Geist,system-ui,sans-serif;cursor:pointer}
  .bar button:hover{background:#e9ffb5}.bar button:focus-visible{outline:3px solid #fff;outline-offset:2px}
  .sheet{max-width:900px;margin:26px auto 50px;padding:26px;border-radius:26px;background:#fff;box-shadow:0 26px 60px -34px #0f2d2680}
  .cover{padding:22px 24px 24px;border-radius:20px;background:radial-gradient(70% 150% at 100% 0,color-mix(in srgb,var(--tone) 30%,transparent),transparent 70%),var(--fill)}
  .cover-id{display:flex;align-items:center;gap:16px;margin-top:30px}
  .cover-icon{display:grid;flex:none;place-items:center;width:58px;height:58px;border-radius:18px;background:var(--tone);color:#fff}
  .cover h1{font-size:38px}.cover-id p{margin-top:5px;color:#2c463b;font-size:15px}
  .stats{display:flex;flex-wrap:wrap;gap:10px;margin:12px 0 0;padding:0;list-style:none}
  .stats li{flex:1 1 150px;padding:12px 16px;border-radius:15px;background:var(--tint);box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--tone) 22%,transparent)}
  .stats li:first-child{flex:1.7 1 210px}.stats strong::first-letter{text-transform:uppercase}.stats span{display:block;color:#3c534a;font-size:13px}.stats strong{display:block;margin-top:2px;font:700 20px/1.2 "Bricolage Grotesque",Geist,sans-serif;letter-spacing:-.03em}
  .panels{display:flex;flex-wrap:wrap;gap:10px;margin-top:10px}
  .panel{flex:1 1 220px;min-width:0;padding:15px 17px;border:1px solid #dce5dd;border-radius:17px;break-inside:avoid}.panel.is-wide{flex-basis:100%}
  .panel h2{margin-bottom:10px;font-size:16px}.panel svg{display:block;overflow:visible;width:100%;height:auto}.panel svg:nth-of-type(2){display:none}
  .panel svg text{font-family:Geist,system-ui,sans-serif}
  .key{display:flex;flex-wrap:wrap;gap:5px 16px;margin-top:8px;color:#3c534a;font-size:12.5px}.key span{display:inline-flex;align-items:center;gap:6px}.key i{width:11px;height:11px;border-radius:4px}.key i.dash{height:0;border-top:2px dashed #0f2d26;border-radius:0;width:18px}
  .rank{display:grid;gap:8px;margin:0;padding:0;list-style:none}.rank li{font-size:14px}.rank div{display:flex;justify-content:space-between;gap:10px}.rank strong{font-weight:650}
  .rank i{display:block;height:7px;margin-top:4px;border-radius:9px;background:linear-gradient(90deg,var(--tone) var(--w),color-mix(in srgb,var(--tone) 14%,#fff) var(--w))}
  .group{display:flex;align-items:baseline;gap:10px;margin:24px 0 9px;font-size:21px;break-after:avoid}.group small{color:#5b6f66;font:500 13.5px Geist,system-ui,sans-serif;letter-spacing:0}
  .entries.is-pair .entry{align-content:start}
  .entries{display:grid;gap:8px}.entries.is-pair{grid-template-columns:repeat(2,minmax(0,1fr))}
  article{display:flex;gap:14px;padding:13px 15px;border:1px solid #dce5dd;border-radius:16px;background:#fff;break-inside:avoid}
  .badge{display:grid;flex:none;align-content:center;justify-items:center;width:50px;height:50px;border-radius:14px;background:var(--tone);color:#fff;font:700 22px/1 "Bricolage Grotesque",Geist,sans-serif;letter-spacing:-.03em}
  .badge small{font:600 11px/1.15 Geist,system-ui,sans-serif;letter-spacing:0}.badge.is-mild{background:#1f7a50}.badge.is-moderate{background:#f3bd3f;color:#2b2106}.badge.is-severe{background:#c03a22}
  .entry{display:grid;flex:1;align-content:center;min-width:0;grid-template-columns:minmax(0,1fr) auto;gap:0 20px}.entry>b{font:700 19px/1.15 "Bricolage Grotesque",Geist,sans-serif;letter-spacing:-.03em;text-align:right}.entry dl{grid-column:1/-1}
  @media(min-width:641px){.entries:not(.is-pair) .entry{grid-template-columns:minmax(0,31%) minmax(0,1fr) auto}.entries:not(.is-pair) .entry dl{grid-column:2;grid-row:1;margin:2px 0 0}.entries:not(.is-pair) .entry>b{grid-column:3;grid-row:1}}
  .entry h3{font-size:17.5px}
  .entry-sub{margin-top:2px;color:#4a6157;font-size:14px}
  dl{display:flex;flex-wrap:wrap;gap:7px 24px;margin:9px 0 0}dl div{min-width:0;max-width:100%}dl .is-wide{flex-basis:100%}
  dt{color:#5b6f66;font-size:12.5px;line-height:1.3}dd{margin:0;font-size:14.5px;font-weight:550;white-space:pre-wrap;overflow-wrap:anywhere}dl .is-note dd{font-weight:450}
  .none{grid-column:1/-1;margin-top:6px;color:#5b6f66;font-size:14px}
  .foot{margin-top:20px;padding-top:12px;border-top:1px solid #dce5dd;color:#4a6157;font-size:12.5px}.foot a{color:inherit}
  table{width:100%;margin-top:14px;border-spacing:0 7px;table-layout:fixed}th{padding:0 14px 1px;color:#5b6f66;font-size:12.5px;font-weight:550;text-align:left}thead{display:table-header-group}tr{break-inside:avoid}
  td{padding:13px 14px;border:solid #dce5dd;border-width:1px 0;vertical-align:top;font-size:14.5px;overflow-wrap:anywhere;white-space:pre-wrap}td:first-child{border-left:5px solid var(--tone);border-radius:14px 0 0 14px}td:last-child{border-right-width:1px;border-radius:0 14px 14px 0}
  td strong{font:700 17px/1.2 "Bricolage Grotesque",Geist,sans-serif;letter-spacing:-.03em}
  @media(max-width:640px){.bar{padding:10px 14px}.bar span{display:none}.bar button{width:100%}.sheet{margin:0;padding:14px;border-radius:0;box-shadow:none}.cover{padding:18px}.cover-id{margin-top:20px;gap:13px}.cover-icon{width:50px;height:50px;border-radius:15px}.cover h1{font-size:29px}.entries.is-pair{grid-template-columns:minmax(0,1fr)}article{gap:12px;padding:13px}
    table,tbody,tr,td{display:block}thead{display:none}tr{margin-bottom:9px;padding:12px 14px;border:1px solid #dce5dd;border-left:5px solid var(--tone);border-radius:15px}td,td:first-child,td:last-child{padding:2px 0;border:0;border-radius:0}td:empty{display:none}td[data-label]{margin-top:7px}td[data-label]::before{content:attr(data-label);display:block;color:#5b6f66;font-size:12.5px;line-height:1.3}
    .panel svg:nth-of-type(1){display:none}.panel svg:nth-of-type(2){display:block}}
  @media print{body{background:#fff;font-size:10pt}.bar{display:none}.sheet{max-width:none;margin:0;padding:0;border-radius:0;box-shadow:none}.cover{display:flex;flex-direction:row-reverse;align-items:center;justify-content:space-between;gap:16pt;padding:15pt 17pt}.cover-id{margin-top:0}.cover h1{font-size:25pt}.cover-id p{font-size:10pt}.cover-icon{width:40pt;height:40pt;border-radius:12pt}.stats{margin-top:7pt}.stats,.panels{gap:7pt}.panels{margin-top:7pt}.entries{gap:5pt}.stats li{padding:7pt 11pt}.stats strong{font-size:13pt}.stats span,.key,dt{font-size:8.5pt}.panel{padding:9pt 12pt}.panel h2{margin-bottom:6pt;font-size:11pt}.rank li,dd,td{font-size:9.5pt}.group{margin:14pt 0 6pt;font-size:14pt}.group small{font-size:9pt}article{padding:7pt 10pt}.panel .rank{gap:5pt}.badge{width:34pt;height:34pt;border-radius:10pt;font-size:15pt}.badge small{font-size:7.5pt}.entry h3{font-size:12pt}.entry-sub{font-size:9.5pt}.entry>b{font-size:13pt}.foot{font-size:8.5pt}td{padding:8pt 10pt}td strong{font-size:12pt}}
`;
