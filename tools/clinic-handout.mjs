// The public guides ship as static pages and as React views in the main bundle.
// Reuse the existing QR and print handler. Only change these two guides.
function swap(text, before, after, copies = 1) {
  if (text.split(before).length !== copies + 1) throw Error('Clinic template changed near ' + before.slice(0, 60));
  return text.replaceAll(before, () => after);
}

function linkedParagraph(app, href, label, detail) {
  if (!app) return '<p class="gp-p"><a href="' + href + '">' + label + '</a>' + detail + '</p>';
  const link = '(0,R.jsx)(`a`,{href:' + JSON.stringify(href) + ',children:' + JSON.stringify(label) + '})';
  return '(0,R.jsxs)(`p`,{className:`gp-p`,children:[' + link + ',' + JSON.stringify(detail) + ']})';
}

function contact(text, app) {
  text = swap(text, 'Email the WellNest team about support, subscriptions, clinic flyers or press enquiries. We usually reply within one or two business days.',
    'Get the free printable clinic handout or contact WellNest about support, subscriptions and press enquiries.', app ? 1 : 4);
  const old = app
    ? '(0,R.jsxs)(`p`,{className:`gp-p`,children:[`For waiting-room flyers or a one-page information sheet about WellNest, email `,(0,R.jsx)(`a`,{href:`mailto:admin@wellnest.services`,children:`admin@wellnest.services`}),` with "Clinic flyers" in the subject line and we\'ll post them out.`]})'
    : '<p class="gp-p">For waiting-room flyers or a one-page information sheet about WellNest, email <a href="mailto:admin@wellnest.services">admin@wellnest.services</a> with &quot;Clinic flyers&quot; in the subject line and we&#x27;ll post them out.</p>';
  text = swap(text, 'Questions about WellNest, your subscription, clinic flyers or press', 'Questions about WellNest, your subscription or press');
  return swap(text, old, linkedParagraph(app, '/for-clinicians#clinic-handout', 'Get the free clinic handout',
    ' to print or save as a one-page PDF. Patients can scan the QR code to make a diary entry for their next appointment without signing up.'));
}

function clinicians(text, app) {
  text = swap(text, 'How WellNest helps patients bring dated symptom, medication, appointment and contact records to you as a clear PDF report. Clinic flyers available on request.',
    'Print the free WellNest clinic handout with a QR code for patients. See a sample PDF with five fictional pain diary entries and options for appointment preparation.', app ? 1 : 4);
  // Put the handout first so it is easy to find even when the browser loses
  // the fragment scroll position as the app replaces the static page.
  const heading = title => app ? '{heading:`' + title + '`' : '<section class="reveal"><h2 class="gp-h2">' + title + '</h2>';
  const first = heading('What the patient PDF report contains');
  const last = heading('Instant printable clinic handout');
  const end = app ? ']})}function bb(){return(0,R.jsx)(Uv,{pageName:`Contact`' : '</article><section class="gp-cta">';
  const start = text.indexOf(last);
  const stop = text.indexOf(end, start);
  if (start < text.indexOf(first) || stop < 0 || stop - start > 14000) throw Error('Check clinic handout section boundaries');
  const handout = text.slice(start, stop);
  const comma = app ? ',' : '';
  text = swap(text, comma + handout + end, end);
  text = swap(text, first, handout + comma + first);

  const opening = app ? ',content:(0,R.jsxs)(`div`,{children:[' : '<div>';
  const target = app ? ',content:(0,R.jsxs)(`div`,{id:"clinic-handout",style:{scrollMarginTop:176},children:[' : '<div id="clinic-handout" style="scroll-margin-top:176px">';
  text = swap(text, last + opening, heading('Free clinic handout') + target);
  text = swap(text, 'Print a one-page information sheet with a scannable link to the free report preview and links to other free resources. It is an independent WellNest handout, not a recommendation from your clinic.',
    'Print a copy for the waiting room or save the PDF to share with patients. The sheet identifies WellNest as the publisher and does not imply your clinic endorses it.');
  text = swap(text, 'The QR code opens a blank public tool. It contains no patient records.',
    'Scan or tap the QR code to try one diary entry free. No account needed.');
  text = swap(text, 'Print patient information handout', 'Print or save handout');
  const intro = 'Patients can export a report for any date range. Depending on which trackers they use, it can include:';
  const old = app ? '(0,R.jsx)(`p`,{className:`gp-p`,children:`' + intro + '`})' : '<p class="gp-p">' + intro + '</p>';
  const sample = linkedParagraph(app, '/wellnest-sample-pain-report.pdf', 'View a sample pain report (PDF)',
    ' with five fictional entries. The free preview covers one entry. With Premium, patients can export a report from their saved diary for a chosen date range.');
  text = swap(text, old, sample + comma + old.replace(intro, 'Reports can include the following details when patients record them.'));
  return swap(text, 'Patients generate the PDF in the app and bring it printed or on their phone. Many email it to the clinic ahead of a consult. Because every entry is dated, it gives you a between-visits history of symptoms, medications and flare-ups rather than a two-week recollection.',
    'Patients can bring a printout or show the PDF on their phone. If you need a copy before the visit, let them know how your clinic accepts confidential documents.');
}

function printable(text) {
  // Keep the existing QR destination and make links usable in a saved PDF.
  text = swap(text, 'Scan the QR code or open:', 'Scan the QR code or visit the link below.');
  text = swap(text, 'wellnest.services/chronic-pain-diary.html</a>', 'wellnest.services/chronic-pain-diary</a>');
  for (const path of ['free-symptom-summary-maker', 'free-medication-list', 'pain-scale-chart', 'free-tools']) {
    const address = 'wellnest.services/' + path;
    text = swap(text, '<p class="url">' + address + '.html</p>', '<p class="url"><a href="https://' + address + '">' + address + '</a></p>');
  }
  text = swap(text, 'New web accounts get 30-day free trial with no card needed. Afterwards, keep logging free or choose Premium at A$4.99/month or A$44.99/year. Current terms: <strong>wellnest.services/pricing</strong>.',
    'Start a diary with 30 days of Premium free. No card needed. Keep logging free afterwards or choose Premium for reports from your saved diary at A$4.99/month or A$44.99/year. See <a href="https://wellnest.services/pricing">wellnest.services/pricing</a>.');
  return swap(text, '@media print{.controls{display:none}a{text-decoration:none}}</style></head><body>',
    '@media print{.controls{display:none}header{background:white;color:#153927;border:1px solid #c4d6c4}a{text-decoration:none}}</style></head><body>');
}

export function clinicHandout(text, file) {
  if (/^assets\/index-calendar-[^/]+\.js$/.test(file)) return printable(clinicians(contact(text, true), true));
  if (/^contact(?:\/index)?\.html$/.test(file)) return contact(text, false);
  if (/^for-clinicians(?:\/index)?\.html$/.test(file)) return clinicians(text, false);
  return text;
}
