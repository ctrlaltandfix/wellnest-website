// The PDF from the free appointment summary maker, in the same look as the app's reports.
// Everything is drawn on the visitor's device; nothing they typed is sent anywhere.
import { loadLogo, paragraph, reportCover } from './wn-diary-entry.js';

const accent = '#2f654e', ink = '#0f2d26', muted = '#48665c', rule = '#d3dfd6';
const left = 34, right = 561, width = right - left, pad = 16, bottom = 772;

// sections: [[label, text]]. Units are points on an A4 page.
export function drawSummary(doc, sections, date, logo) {
  reportCover(doc, {title:'My appointment notes', note:'Prepared ' + date, fill:'#dcf0b2', accent, logo});
  let y = 170;
  const card = (top, height) => doc.setDrawColor(rule).setLineWidth(0.8).roundedRect(left, top, width, height, 12, 12, 'S');
  for (const [name, text] of sections) {
    let rest = text.replace(/\r/g, '').trim(), heading = name.replace(/ \(optional\)$/, '').replace('(optional, ', '('), title = heading;
    if (!rest) continue;
    doc.setFont('helvetica', 'normal').setFontSize(12);
    // A note breaks over a page between lines, never through one.
    let lines = rest.split('\n').flatMap(line => line ? wrap(doc, line) : ['']);
    while (lines.length) {
      const fits = Math.floor((bottom - y - 50) / 17);
      if (fits < Math.min(3, lines.length)) { doc.addPage(); y = 40; continue; }
      const now = lines.slice(0, fits); lines = lines.slice(fits);
      card(y, 50 + (now.length - 1) * 17);
      paragraph(doc, title, left + pad, y + 20, width - pad * 2, 10.5, true, accent);
      now.forEach((line, i) => { if (line) paragraph(doc, line, left + pad, y + 37 + i * 17, width - pad * 2 + 4, 12, false, ink); });
      y += 50 + (now.length - 1) * 17 + 8;
      title = heading + ', continued';
    }
  }
  if (y + 40 > bottom + 8) { doc.addPage(); y = 40; }
  doc.setFillColor('#f4f9e4').roundedRect(left, y + 2, width, 42, 12, 12, 'F');
  doc.setFont('helvetica', 'normal').setFontSize(9.5).setTextColor(ink).text(
    doc.splitTextToSize('These are my own observations and questions, not a diagnosis. I will discuss them with a qualified healthcare professional.', width - pad * 2),
    left + pad, y + 20, {lineHeightFactor:1.35});
  const pages = doc.getNumberOfPages();
  for (let page = 1; page <= pages; page++) {
    doc.setPage(page).setFont('helvetica', 'normal').setFontSize(8.5).setTextColor(muted);
    doc.text('Prepared by the individual using the free WellNest tool. Not a medical record or clinical advice.', left, 804);
    doc.text('wellnest.services/free-symptom-summary-maker.html', left, 816);
    doc.text('Page ' + page + ' of ' + pages, right, 804, {align:'right'});
  }
  return doc;
}

// Lines the standard PDF font can measure are wrapped by it; other scripts by the browser's font.
function wrap(doc, line) {
  const room = width - pad * 2;
  if (/^[\x20-\x7e\xa0-\xff‘’“”–—…]*$/.test(line)) return doc.splitTextToSize(line, room);
  const ctx = document.createElement('canvas').getContext('2d'), out = [''];
  ctx.font = '12px system-ui, sans-serif';
  for (const word of line.split(/(?<=\s)/)) {
    if (out.at(-1) && ctx.measureText(out.at(-1) + word).width > room - 6) out.push('');
    for (const char of word) {
      if (ctx.measureText(out.at(-1) + char).width > room - 6) out.push('');
      out[out.length - 1] += char;
    }
  }
  return out;
}

export async function summaryPdf(doc, sections) {
  const date = new Date().toLocaleDateString('en-AU', {day:'numeric', month:'short', year:'numeric'});
  return drawSummary(doc, sections, date, await loadLogo());
}
