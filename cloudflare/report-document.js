import { reportBrand, reportBrandStyles } from '../assets/wellnest-report-brand.js';
import { reportCss, reportIcons, reportThemes } from '../assets/wellnest-report-style-20261231.js';

// One printable page for every section report. The code below runs in the browser as part
// of the dashboard bundle, so it is plain source text: deployment bundling can then never
// rename anything inside it. `wnReport` holds the look (style file above).
//
// report: { kind, title, count, date, summary: ['Label: value'], footer, pair,
//   charts: [{ type:'bars'|'line'|'rank', title, ... }],
//   items: [{ heading, sub, right, group, badge: { big, small, top, band } | 'initials', fields: [[label, value]] }] }
const RENDER_SOURCE = String.raw`
function wnReportDocument(report) {
 const E = v => String(v == null ? '' : v).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'})[c]);
 const theme = wnReport.themes[report.kind] || wnReport.themes.meds, tone = theme[2];
 const band = n => n >= 7 ? ['severe', '#c03a22'] : n >= 4 ? ['moderate', '#f3bd3f'] : ['mild', '#1f7a50'];
 const T = (x, y, text, more) => '<text x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" ' + (more || 'font-size="12" fill="#3c534a"') + ' text-anchor="middle">' + E(text) + '</text>';
 const bars = (c, W) => {
  const H = 172, base = 140, top = 22, n = c.data.length, step = W / n, w = Math.min(34, step * .62), max = c.max || Math.max(...c.data.map(d => d.value), 1), skip = Math.ceil(n / (W / 62));
  const y = v => base - (base - top) * Math.min(1, v / max);
  return '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + E(c.title) + '">' +
   '<line x1="0" x2="' + W + '" y1="' + base + '" y2="' + base + '" stroke="#c9d6cc"/>' +
   (c.average ? '<line x1="0" x2="' + W + '" y1="' + y(c.average).toFixed(1) + '" y2="' + y(c.average).toFixed(1) + '" stroke="#0f2d26" stroke-width="1.6" stroke-dasharray="6 5" opacity=".6"/>' : '') +
   c.data.map((d, i) => { const x = step * (i + .5), h = Math.max(4, base - y(d.value)); return '<rect x="' + (x - w / 2).toFixed(1) + '" y="' + (base - h).toFixed(1) + '" width="' + w.toFixed(1) + '" height="' + h.toFixed(1) + '" rx="' + Math.min(9, w / 2, h / 2).toFixed(1) + '" fill="' + (c.bands ? band(d.value)[1] : tone) + '"/>' + (step > 25 ? T(x, base - h - 6, d.text || d.value, 'font-size="13" font-weight="650" fill="#0f2d26" stroke="#fff" stroke-width="5" stroke-linejoin="round" paint-order="stroke"') : '') + (i % skip === 0 ? T(x, base + 19, d.label) : ''); }).join('') + '</svg>';
 };
 const line = (c, W) => {
  const H = 172, v = c.data.map(d => d.value), lo = Math.min(...v), hi = Math.max(...v), pad = Math.max(10, (hi - lo) * .25), n = v.length, skip = Math.ceil(n / (W / 62));
  const X = i => 30 + (W - 60) * (n === 1 ? .5 : i / (n - 1)), Y = x => 132 - 102 * (x - lo + pad) / (hi - lo + pad * 2), path = v.map((x, i) => X(i).toFixed(1) + ',' + Y(x).toFixed(1)).join(' ');
  return '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + E(c.title) + '"><line x1="0" x2="' + W + '" y1="140" y2="140" stroke="#c9d6cc"/>' +
   (n > 1 ? '<polygon points="' + X(0).toFixed(1) + ',140 ' + path + ' ' + X(n - 1).toFixed(1) + ',140" fill="' + theme[0] + '" opacity=".7"/><polyline points="' + path + '" fill="none" stroke="' + tone + '" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>' : '') +
   c.data.map((d, i) => '<circle cx="' + X(i).toFixed(1) + '" cy="' + Y(d.value).toFixed(1) + '" r="4.5" fill="#fff" stroke="' + tone + '" stroke-width="3"/>' + (n <= W / 47 || d.value === lo || d.value === hi ? T(X(i), Y(d.value) - 11, d.value, 'font-size="13" font-weight="650" fill="#0f2d26" stroke="#fff" stroke-width="5" stroke-linejoin="round" paint-order="stroke"') : '') + (i % skip === 0 ? T(X(i), 159, d.label) : '')).join('') + '</svg>';
 };
 const rank = c => { const max = c.of || Math.max(...c.data.map(d => d.value), 1); return '<ol class="rank">' + c.data.map(d => '<li><div><span>' + E(d.label) + '</span><strong>' + E(d.text || d.value) + '</strong></div><i style="--w:' + Math.round(d.value / max * 100) + '%"></i></li>').join('') + '</ol>'; };
 const key = c => c.bands ? '<p class="key"><span><i style="background:#1f7a50"></i>Mild 1–3</span><span><i style="background:#f3bd3f"></i>Moderate 4–6</span><span><i style="background:#c03a22"></i>Severe 7–10</span>' + (c.average ? '<span><i class="dash"></i>Average ' + (Math.round(c.average * 10) / 10) + '</span>' : '') + '</p>' : c.note ? '<p class="key">' + E(c.note) + '</p>' : '';
 const charts = (report.charts || []).filter(c => c && c.data.length).map(c => '<section class="panel' + (c.type === 'rank' ? '' : ' is-wide') + '"><h2>' + E(c.title) + '</h2>' + (c.type === 'rank' ? rank(c) : [760, 340].map(W => c.type === 'bars' ? bars(c, W) : line(c, W)).join('')) + key(c) + '</section>');
 const initials = name => { const words = String(name).replace(/^(dr|prof|mr|mrs|ms|miss)\.?\s+/i, '').split(/\s+/).filter(Boolean); return ((words[0] || 'C')[0] + (words.length > 1 ? words[words.length - 1][0] : '')).toUpperCase(); };
 const badge = item => { const b = item.badge === 'initials' ? {big: initials(item.heading)} : item.badge; return b && b.big !== '' && b.big != null ? '<div class="badge' + (b.band != null ? ' is-' + band(b.band)[0] : '') + '">' + (b.top ? '<small>' + E(b.top) + '</small>' : '') + E(b.big) + (b.small ? '<small>' + E(b.small) + '</small>' : '') + '</div>' : ''; };
 const article = item => '<article>' + badge(item) + '<div class="entry"><div><h3>' + E(item.heading) + '</h3>' + (item.sub ? '<p class="entry-sub">' + E(item.sub) + '</p>' : '') + '</div>' + (item.right ? '<b>' + E(item.right) + '</b>' : '') +
  (item.fields.length ? '<dl>' + item.fields.map(f => { const note = /notes|instructions/i.test(f[0]); return '<div class="' + (note ? 'is-wide is-note' : String(f[1]).length > 60 ? 'is-wide' : '') + '"><dt>' + E(f[0]) + '</dt><dd>' + E(f[1]) + '</dd></div>'; }).join('') + '</dl>' : item.sub || item.right ? '' : '<p class="none">No details recorded.</p>') + '</div></article>';
 const groups = [];
 for (const item of report.items) { const last = groups[groups.length - 1]; if (last && last.name === (item.group || '')) last.items.push(item); else groups.push({name: item.group || '', items: [item]}); }
 const stats = (report.summary || []).filter(Boolean).map(s => { const at = String(s).indexOf(': '); return at > 0 ? '<li><span>' + E(s.slice(0, at)) + '</span><strong>' + E(s.slice(at + 2)) + '</strong></li>' : '<li><strong>' + E(s) + '</strong></li>'; });
 return '<!doctype html><html lang="en-AU"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>' + E(report.title) + ' | WellNest</title><style>' + wnReport.css + '</style></head><body style="--fill:' + theme[0] + ';--tint:' + theme[1] + ';--tone:' + tone + '">' +
  '<div class="bar"><span>To keep a copy, choose “Save as PDF” as the printer.</span><button type="button" onclick="window.print()">Print / save as PDF</button></div>' +
  '<main class="sheet"><header class="cover">' + wnReport.brand + '<div class="cover-id"><span class="cover-icon" aria-hidden="true"><svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="' + (wnReport.icons[report.kind] || wnReport.icons.meds) + '"/></svg></span><div><h1>' + E(report.title) + '</h1><p>' + E(report.count) + ' · Prepared ' + E(report.date) + '</p></div></div></header>' +
  (stats.length ? '<ul class="stats">' + stats.join('') + '</ul>' : '') + (charts.length ? '<div class="panels">' + charts.join('') + '</div>' : '') +
  groups.map(g => (g.name ? '<h2 class="group">' + E(g.name) + ' <small>' + g.items.length + '</small></h2>' : '<div style="height:14px"></div>') + '<div class="entries' + (report.pair && g.items.length > 1 ? ' is-pair' : '') + '">' + g.items.map(article).join('') + '</div>').join('') +
  (report.footer ? '<p class="foot">' + E(report.footer) + '</p>' : '') + '</main></body></html>';
}
`;

const look = { css: reportBrandStyles + reportCss, themes: reportThemes, icons: reportIcons, brand: reportBrand('/landing/report-wordmark.png') };
export const REPORT_DOCUMENT_SOURCE = 'const wnReport = ' + JSON.stringify(look) + ';' + RENDER_SOURCE;

// The same page outside the browser bundle (used by the tests; never on a request).
export function wnReportDocument(report) {
  return new Function(REPORT_DOCUMENT_SOURCE + 'return wnReportDocument')()(report);
}
