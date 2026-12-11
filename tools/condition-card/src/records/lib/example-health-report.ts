export function createExampleHealthReport(range: "week" | "month"): Blob {
  const period = range === "week" ? "12-18 August 2026" : "1-30 August 2026";
  const escape = (value: string) => value.replace(/\\/g, "\\\\").replace(/\(/g, "\\(").replace(/\)/g, "\\)");
  const text = (value: string, x: number, y: number, size = 11) =>
    `BT /F1 ${size} Tf ${x} ${y} Td (${escape(value)}) Tj ET`;
  const stream = [
    text("WELLNEST / HEALTH SUMMARY", 48, 782, 12),
    text("Your health story, ready to share.", 48, 733, 24),
    text("EXAMPLE DATA ONLY - Not a medical record or medical advice.", 48, 704, 10),
    "0.8 G 48 684 m 547 684 l S 0 G",
    text(`Report period: ${period}`, 48, 654, 12),
    text("Illustrative symptom record", 48, 610, 16),
    text("Sample entries use a self-reported scale from 0 to 10.", 48, 586),
    text("Date                 Symptom level       Example note", 48, 551),
    text("12 August            6 / 10              Morning check-in", 48, 526),
    text("14 August            4 / 10              Added a sleep note", 48, 501),
    text("16 August            7 / 10              Noted an afternoon flare", 48, 476),
    text("18 August            5 / 10              Prepared appointment questions", 48, 451),
    text("Medication and everyday-care notes", 48, 399, 16),
    text("Example: Daily medication recorded as prescribed.", 48, 373),
    text("Example: GP review on 20 August at 10:30 am.", 48, 349),
    text("Questions for the next appointment", 48, 297, 16),
    text("- Which changes would be useful to keep recording?", 48, 270),
    text("- What should I bring to the next review?", 48, 246),
    "0.8 G 48 100 m 547 100 l S 0 G",
    text("This sample demonstrates a dated, printable summary. No personal data is included.", 48, 78, 9),
    text("WellNest / Illustrative report / Page 1 of 1", 48, 59, 9),
  ].join("\n");
  const objects = [
    "<< /Type /Catalog /Pages 2 0 R >>",
    "<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
    "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >>",
    "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>",
    `<< /Length ${stream.length} >>\nstream\n${stream}\nendstream`,
  ];
  let pdf = "%PDF-1.4\n";
  const offsets: number[] = [0];
  objects.forEach((object, index) => {
    offsets.push(pdf.length);
    pdf += `${index + 1} 0 obj\n${object}\nendobj\n`;
  });
  const xref = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  offsets.slice(1).forEach((offset) => { pdf += `${String(offset).padStart(10, "0")} 00000 n \n`; });
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF`;
  return new Blob([pdf], { type: "application/pdf" });
}
