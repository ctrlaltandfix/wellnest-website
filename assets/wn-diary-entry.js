// The public diary offers a single, local download. It never needs the account
// report sharing dialog, the user's URL, or access to their saved records.
const themes = {
  pain:    { title: 'Pain diary',    metric: 'Intensity', accent: '#9b382b', tint: '#fcece8' },
  asthma:  { title: 'Asthma diary',  metric: 'Peak flow', accent: '#185b87', tint: '#e7f4fc' },
  seizure: { title: 'Seizure diary', metric: 'Duration',  accent: '#60429a', tint: '#f1edfb' }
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

const ink = '#16392e';
const muted = '#48665c';
const rule = '#b8cfc6';

// Standard PDF fonts cannot represent every script. Draw those lines with
// the browser's local fonts instead of silently corrupting a visitor's note.
function paragraph(doc, text, x, y, width, size, bold, colour) {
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

export function drawEntry(doc, entry, logo) {
  const {theme, date, reading, fields} = entry;
  const left = 42, right = 553, width = right - left;
  function label(text, x, y, size, colour = ink, weight = 'bold', align = 'left') {
    doc.setFont('helvetica', weight).setFontSize(size).setTextColor(colour).text(text, x, y, {align});
  }
  function divider(y) {
    doc.setDrawColor(rule).setLineWidth(0.7).line(left, y, right, y);
  }
  if (logo) doc.addImage(logo, 'PNG', left, 35, 117, 18.75);
  else label('wellnest', left, 52, 20);
  label('APPOINTMENT SUMMARY', right, 49, 10, muted, 'bold', 'right');
  divider(70);
  label(theme.title, left, 114, 30);
  label('Personal entry', left, 138, 12, muted, 'normal');
  label(date, right, 114, 16, ink, 'bold', 'right');

  let y = 164;
  if (reading) {
    doc.setFillColor(theme.tint).roundedRect(left, y, width, 57, 9, 9, 'F');
    label(reading.label, left + 17, y + 34, 14, theme.accent);
    label(reading.value, right - 17, y + 36, 21, theme.accent, 'bold', 'right');
    y += 79;
  }
  for (const [name, value] of fields) {
    y = paragraph(doc, name, left, y + 13, width, 12, true, theme.accent);
    y = paragraph(doc, value, left, y + 22, width, 14, false, ink);
    divider(y + 15);
    y += 30;
  }

  // Reserve the remaining space for handwriting. Long entries take priority.
  y = Math.max(y + 15, 296);
  // Leave enough space for the next heading and at least one ruled line.
  const lines = Math.max(1, Math.min(6, Math.floor((758 - y - 49) / 62)));
  for (const prompt of ['Questions for my visit', 'What we decided']) {
    if (y > 717) break;
    label(prompt, left, y, 15);
    for (let i = 1; i <= lines; ++i) divider(y + i * 31);
    y += lines * 31 + 49;
  }
  divider(777);
  label('User-entered information. Not a medical record, diagnosis or clinical advice.', left, 798, 9, muted, 'normal');
  label('wellnest.services', right, 798, 9, ink, 'bold', 'right');
  return doc;
}

export async function createWellNestReport(report, kind) {
  const entry = entryDetails(report, kind);
  const { jsPDF } = await import('./jspdf.es.min-44fa3e97-calendar-20261107-wn2.js');
  const doc = new jsPDF({unit:'pt', format:'a4'});
  let logo;
  try {
    const response = await fetch('/landing/report-wordmark.png', {
      credentials:'omit', referrerPolicy:'no-referrer', signal:AbortSignal.timeout(2500)
    });
    if (response.ok && response.headers.get('Content-Type')?.includes('image/png')) {
      logo = new Uint8Array(await response.arrayBuffer());
    }
  } catch { /* Text branding also works offline. */ }
  drawEntry(doc, entry, logo);
  // Keep the file name neutral on shared devices. Retain the existing
  // aggregate event without attaching diary contents or the selected tab.
  doc.save('WellNest-diary-entry.pdf');
  try {
    window.gtag?.('event', 'report_export', {report:'health_report', page_path:window.location.pathname});
  } catch { /* Optional analytics cannot undo a download. */ }
  return doc;
}
