// Same content in static HTML and React. All strings are build-time constants.
const tasks = [
  {
    title: 'WellNest · Bring a specific flare to a GP visit',
    body: 'In the fictional report for 8 December, the pain score is 6/10. The note tells you what that meant for someone with left wrist pain. They stopped chopping vegetables after five minutes. Try the same example in the free preview and check whether the date, score, location and note all make it onto the page.',
    limit: 'The preview covers one entry. It cannot show whether a flare is becoming more frequent.',
    links: [['Open the sample PDF', '/wellnest-sample-pain-report.pdf'], ['Try one entry', '/chronic-pain-diary']]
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
    title: 'Visible · Explore energy pacing in Australia',
    body: 'If you want to pace activity through the day, check which features you can use locally before choosing a wearable. Visible lists Australia among the countries where you can download its app.',
    limit: 'Visible currently lists only the US and UK for its paid membership.',
    links: [['App availability', 'https://help.makevisible.com/en/articles/16902439-getting-the-visible-app'], ['Membership availability', 'https://help.makevisible.com/en/articles/9615091-where-is-the-visible-membership-available']]
  }
];
const heading = 'What do you want to do with your records?';
const intro = 'WellNest offers pain, asthma and seizure diaries on iPhone and the web. Human Health offers a three-month PDF, Bearable exports spreadsheet data and Visible focuses on energy pacing.';
const disclosure = 'Published by WellNest. We checked the sample PDF and provider guides on 17 December 2026. These are examples, not independent app ratings.';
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
    tag('a', {href:'#tracker-comparison'}, literal('Compare all 10 apps'))
  );
}
