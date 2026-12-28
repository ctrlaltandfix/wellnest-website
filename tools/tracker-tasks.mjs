// Same content in static HTML and React. All strings are build-time constants.
const tasks = [
  {
    title: 'WellNest · Show a GP what changed during a flare',
    body: 'Try a fictional example. Record left wrist pain at 6/10 and add a note about having to stop chopping vegetables after five minutes. Download the PDF and check whether the note explains what the score meant that day.',
    limit: 'The free preview covers one entry without an account. A dated report from your saved diary requires Premium.',
    links: [['Open the sample PDF', '/wellnest-sample-pain-report.pdf'], ['Make a free PDF', '/chronic-pain-diary#wd-workspace']]
  },
  {
    title: 'Human Health · Share three months in one PDF',
    body: 'For a follow-up appointment, check whether the last three months cover the period your clinician asked about. Human Health includes that reporting window for free.',
    limit: 'Choosing different dates or including your notes requires HumanPlus.',
    links: [['Health Report options', 'https://help.human.health/hc/en-us/articles/39460619714457-How-do-I-generate-a-report-to-share-with-my-healthcare-provider']]
  },
  {
    title: 'Bearable · Compare daily entries in a spreadsheet',
    body: 'If you want to count the days when two symptoms occurred together, Bearable lets you export your data as a CSV file for free. Open it in a spreadsheet and check that you can distinguish days with no symptoms from days you skipped.',
    limit: 'A spreadsheet gives you the entries. You choose what to summarise for your appointment.',
    links: [['Bearable export and plan details', 'https://bearable.app/support/common-questions/bearable-free-vs-premium-features/']]
  },
  {
    title: 'Guava · Bring lab results and notes to a visit',
    body: 'If your records are spread across clinics, Guava lets you upload documents and review lab results alongside your own notes. Its Visit Prep tool can produce a printable summary.',
    limit: 'Check whether your clinic connects to Guava or whether you will need to upload records yourself.',
    links: [['Guava records and Visit Prep', 'https://guavahealth.com/']]
  },
  {
    title: 'Visible · Explore energy pacing in Australia',
    body: 'If you want to pace activity through the day, check which features you can use locally before choosing a wearable. Visible lists Australia among the countries where you can download its app.',
    limit: 'Visible currently lists only the US and UK for its paid membership.',
    links: [['App availability', 'https://help.makevisible.com/en/articles/16902439-getting-the-visible-app'], ['Membership availability', 'https://help.makevisible.com/en/articles/9615091-where-is-the-visible-membership-available']]
  }
];
const heading = 'Which symptom tracker fits your routine?';
const intro = 'For custom daily check-ins, start with Bearable. For lab results and appointment notes, consider Guava. For energy pacing, look at Visible. If you track several conditions, WellNest keeps pain, asthma and seizure diaries in one account.';
const disclosure = 'WellNest publishes this guide. The examples use our sample report and the provider pages linked above. Check local availability before choosing.';
const style = `
.gp-page #tracker-comparison{scroll-margin-top:110px}
.gp-page .tracker-tasks{max-width:760px;width:calc(100% - 40px);margin:0 auto 28px;color:#123c32;text-align:left;scroll-margin-top:105px}
.gp-page .tracker-tasks h2{font:700 clamp(21px,3vw,28px)/1.2 Geist,sans-serif;letter-spacing:-.025em}
.gp-page .tracker-tasks p{font-size:16px;line-height:1.55;margin:10px 0 15px;color:#35534b}
.gp-page .tracker-tasks details{border-bottom:1px solid #c7d9cd}
.gp-page .tracker-tasks summary{cursor:pointer;line-height:1.45;padding:15px 8px;font-weight:650}
.gp-page .tracker-tasks summary:hover,.gp-page .tracker-tasks details[open] summary{background:#e9f3e9}
.gp-page .tracker-tasks a{color:#12654e;font-weight:600;text-decoration:underline;text-underline-offset:3px}
.gp-page .tracker-tasks :is(summary,a):focus-visible{outline:3px solid #207456;outline-offset:2px}
.gp-page .tracker-tasks .task-links{display:flex;gap:8px 20px;flex-wrap:wrap;padding-bottom:16px}
.gp-page .tracker-tasks nav.task-links{padding:12px 16px;background:#e6f4eb;border-radius:16px;gap:2px 22px}
.gp-page .tracker-tasks nav a{display:inline-flex;align-items:center;min-height:44px;font-size:15px}
.gp-page .tracker-tasks small{display:block;margin:16px 0;font-size:14px;line-height:1.45;color:#466057}
`;

export function taskGuide(react) {
  const escape = value => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;');
  const literal = react ? JSON.stringify : escape;
  function tag(name, attrs, ...children) {
    if (react) {
      const jsx = children.length === 1 ? 'jsx' : 'jsxs';
      const child = children.length === 1 ? children[0] : '[' + children.join(',') + ']';
      return '(0,R.' + jsx + ')(' + JSON.stringify(name) + ',{' +
        Object.entries(attrs).map(([k,v]) => JSON.stringify(k)+':'+JSON.stringify(v)+',').join('') +
        'children:' + child + '})';
    }
    const props = Object.entries(attrs).map(([k,v]) =>
      ' ' + (k === 'className' ? 'class' : k) + '="' + escape(v) + '"').join('');
    return '<' + name + props + '>' + children.join('') + '</' + name + '>';
  }
  const comparisons = [
    ['WellNest vs Bearable', '/wellnest-vs-bearable'],
    ['WellNest vs CareClinic', '/wellnest-vs-careclinic'],
    ['WellNest vs Manage My Pain', '/wellnest-vs-manage-my-pain']
  ];
  return tag('section', {className:'tracker-tasks', id:'compare-by-task', 'aria-labelledby':'tracker-task-title'},
    tag('style', {}, literal(style)),
    tag('h2', {id:'tracker-task-title'}, literal(heading)),
    tag('p', {}, literal(intro)),
    ...tasks.map(({title, body, limit, links}) => tag('details', {},
      tag('summary', {}, literal(title)),
      tag('p', {}, literal(body)), tag('p', {}, literal(limit)),
      tag('div', {className:'task-links'}, ...links.map(([label,href]) => tag('a', {href}, literal(label))))
    )),
    tag('small', {}, literal(disclosure)),
    tag('nav', {className:'task-links', 'aria-label':'App comparisons'},
      tag('a', {href:'#tracker-comparison'}, literal('Compare all 10 apps')),
      ...comparisons.map(([label,href]) => tag('a', {href}, literal(label)))
    )
  );
}
