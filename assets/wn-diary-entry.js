// The public diary offers a single, local download. It never needs the account
// report sharing dialog, the user's URL, or access to their saved records.
const themes = {
  pain:    { title: 'Pain diary',    metric: 'Intensity', accent: '#a83c2c', tint: '#fff1ed', fill: '#ffd3c9' },
  asthma:  { title: 'Asthma diary',  metric: 'Peak flow', accent: '#19657f', tint: '#edf8fd', fill: '#c3e8f7' },
  seizure: { title: 'Seizure diary', metric: 'Duration',  accent: '#4b57a0', tint: '#f0f3ff', fill: '#d3dbff' }
};

// Consume only the validated, formatted report. Its tables repeat the date
// and measurement already present in stats, sometimes in different columns.
export function entryDetails(report, kind) {
  if (!report.preview || !Object.hasOwn(themes, kind)) throw Error('Expected a public diary entry');
  const theme = themes[kind];
  const [table, extra] = report.sections.filter(section => section.columns);
  const [date, reading] = report.stats;
  const fields = [];
  for (const [index, {header}] of table.columns.entries()) {
    const value = table.rows[0][index];
    if (value && header !== 'Date' && header !== theme.metric) fields.push([header, value]);
  }
  if (extra) {
    const [, label, answer] = extra.rows[0];
    fields.push([label, answer]);
  }
  if (!reading && !fields.length) throw Error('Expected a note or reading');
  return {theme, date:date.value, reading, fields};
}

const ink = '#0f2d26';
const muted = '#48665c';
const rule = '#d3dfd6';

// Standard PDF fonts cannot represent every script. Draw those lines with
// the browser's local fonts instead of silently corrupting a visitor's note.
export function paragraph(doc, text, x, y, width, size, bold, colour) {
  if (/^[\x20-\x7e\xa0-\xff‘’“”–—…]*$/.test(text)) {
    doc.setFont('helvetica', bold ? 'bold' : 'normal').setFontSize(size).setTextColor(colour);
    const lines = doc.splitTextToSize(text, width);
    doc.text(lines, x, y, {lineHeightFactor:1.35});
    return y + (lines.length - 1) * size * 1.35;
  }
  const canvas = document.createElement('canvas');
  const scale = 3;
  const height = Math.ceil(size * 1.5);
  canvas.width = Math.ceil(width * scale);
  canvas.height = height * scale;
  const ctx = canvas.getContext('2d');
  ctx.scale(scale, scale);
  ctx.font = (bold ? 'bold ' : '') + size + 'px system-ui, sans-serif';
  ctx.fillStyle = colour;
  const lines = [''];
  for (const char of text) {
    if (ctx.measureText(lines.at(-1) + char).width > width - 4) lines.push('');
    lines[lines.length - 1] += char;
  }
  for (const [i, line] of lines.entries()) {
    ctx.clearRect(0, 0, width, height);
    ctx.fillText(line, 1, size + 1);
    doc.addImage(canvas.toDataURL('image/png'), 'PNG', x, y + i * height - size - 1, width, height);
  }
  return y + (lines.length - 1) * height;
}

// The coloured panel at the top of every WellNest PDF, matching the app's own reports.
export function reportCover(doc, {title, note, fill, logo, badge, accent}) {
  doc.setFillColor(fill).roundedRect(34, 34, 527, 124, 16, 16, 'F');
  if (logo) doc.addImage(logo, 'PNG', 52, 51, 117, 18.75);
  else doc.setFont('helvetica', 'bold').setFontSize(20).setTextColor(ink).text('wellnest', 52, 67);
  let x = 52;
  if (badge) {
    doc.setFillColor(accent).roundedRect(52, 90, 48, 48, 12, 12, 'F');
    doc.setTextColor('#ffffff').setFont('helvetica', 'bold').setFontSize(20).text(badge[0], 76, 114, {align:'center'});
    doc.setFontSize(9).text(badge[1], 76, 128, {align:'center'});
    x = 114;
  }
  doc.setFont('helvetica', 'bold').setFontSize(27).setTextColor(ink).text(title, x, 116);
  doc.setFont('helvetica', 'normal').setFontSize(11.5).setTextColor('#2c463b').text(note, x, 134);
}

export function drawEntry(doc, entry, logo) {
  const {theme, date, reading, fields} = entry;
  const left = 34, right = 561, width = right - left, pad = 16;
  function label(text, x, y, size, colour = ink, weight = 'bold', align = 'left') {
    doc.setFont('helvetica', weight).setFontSize(size).setTextColor(colour).text(text, x, y, {align});
  }
  function outline(y, height) {
    doc.setDrawColor(rule).setLineWidth(0.8).roundedRect(left, y, width, height, 12, 12, 'S');
  }
  const day = /^(\d{1,2}) ([A-Z][a-z]{2})/.exec(date);
  reportCover(doc, {title:theme.title, note:'Personal entry · ' + date, fill:theme.fill, accent:theme.accent, logo, badge:day && [day[1], day[2]]});

  let y = 168;
  if (reading) {
    // Pain is out of 10, so show where the score sits on that scale.
    const score = /^(\d+)\/10$/.exec(reading.value);
    const height = score ? 74 : 54;
    doc.setFillColor(theme.tint).roundedRect(left, y, width, height, 12, 12, 'F');
    label(reading.label, left + pad, y + 33, 13, theme.accent);
    label(reading.value, right - pad, y + 35, 22, theme.accent, 'bold', 'right');
    if (score) for (let i = 0; i < 10; i++) {
      const step = (width - pad * 2 + 5) / 10;
      doc.setFillColor(i < Number(score[1]) ? theme.accent : theme.fill).roundedRect(left + pad + i * step, y + 50, step - 5, 9, 4, 4, 'F');
    }
    y += height + 10;
  }
  for (const [name, value] of fields) {
    if (y > 680) { doc.addPage(); y = 40; } // only when several long notes fill the page
    const top = y;
    y = paragraph(doc, name, left + pad, y + 21, width - pad * 2, 10.5, true, theme.accent);
    y = paragraph(doc, value, left + pad, y + 18, width - pad * 2, 13, false, ink) + 14;
    outline(top, y - top);
    y += 8;
  }

  // Reserve the remaining space for handwriting. Long entries take priority.
  y += 4;
  const room = 768 - y, prompts = ['Questions for my visit', 'What we decided'];
  const count = room >= 180 ? 2 : room >= 74 ? 1 : 0;
  const lines = Math.max(1, Math.min(7, Math.floor(((room - (count - 1) * 10) / (count || 1) - 46) / 28)));
  for (const prompt of prompts.slice(0, count)) {
    const height = 46 + lines * 28;
    outline(y, height);
    label(prompt, left + pad, y + 25, 13.5);
    doc.setDrawColor(rule).setLineWidth(0.7);
    for (let i = 1; i <= lines; ++i) doc.line(left + pad, y + 28 + i * 28, right - pad, y + 28 + i * 28);
    y += height + 10;
  }
  for (let page = doc.getNumberOfPages(); page; page--) {
    doc.setPage(page);
    label('User-entered information. Not a medical record, diagnosis or clinical advice.', left, 804, 9, muted, 'normal');
    label('wellnest.services', right, 804, 9, ink, 'bold', 'right');
  }
  return doc;
}

export async function loadLogo() {
  try {
    const response = await fetch('/landing/report-wordmark.png', {
      credentials:'omit', referrerPolicy:'no-referrer', signal:AbortSignal.timeout(2500)
    });
    if (response.ok && response.headers.get('Content-Type')?.includes('image/png')) return new Uint8Array(await response.arrayBuffer());
  } catch { /* Text branding also works offline. */ }
}

export async function createWellNestReport(report, kind) {
  const entry = entryDetails(report, kind);
  const { jsPDF } = await import('./jspdf.es.min-44fa3e97-calendar-20261107-wn2.js');
  const doc = new jsPDF({unit:'pt', format:'a4'});
  const logo = await loadLogo();
  drawEntry(doc, entry, logo);
  // Keep the file name neutral on shared devices. Retain the existing
  // aggregate event without attaching diary contents or the selected tab.
  doc.save('WellNest-diary-entry.pdf');
  try {
    window.gtag?.('event', 'report_export', {report:'health_report', page_path:window.location.pathname});
  } catch { /* Optional analytics cannot undo a download. */ }
  return doc;
}
