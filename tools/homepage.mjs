// The homepage ships as prerendered HTML and a compiled React view. Replace
// only the homepage regions during the build, before either reaches a browser.
// These are fixed public fragments. Never interpolate user or request data.
const example = `
  <div class="wn-spread" id="hb-how">
    <div class="wn-explanation">
      <h2>What changed since <em>your last visit?</em></h2>
      <p>Log a flare when it happens. Add the time, how severe it was and what it interrupted.</p>
      <p>At your next visit, show your doctor how often it happened and which days it affected you most.</p>
      <a href="/chronic-pain-diary">Try a diary entry</a>
    </div>
    <figure class="wn-entry">
      <figcaption>Example diary entry <time datetime="2026-12-08">8 Dec 2026</time></figcaption>
      <div class="wn-reading"><strong>Left wrist pain</strong><span>6/10</span></div>
      <div class="wn-scale" aria-hidden="true"></div>
      <blockquote>“I stopped chopping vegetables after five minutes.”</blockquote>
      <a href="/wellnest-sample-pain-report.pdf">See this entry in a sample report (PDF)</a>
    </figure>
  </div>
  <nav id="hb-conditions" aria-label="Condition trackers">
    <strong>Track by condition</strong>
    <a href="/chronic-pain-diary">Chronic pain</a>
    <a href="/crps-tracker">CRPS</a>
    <a href="/asthma-tracker">Asthma</a>
    <a href="/seizure-diary">Epilepsy</a>
    <a href="/best-chronic-illness-tracker-apps">Compare apps</a>
  </nav>`;

const story = `
  <div id="wn-founder">
    <img src="/landing/founder-cg.webp" alt="Chris, founder of WellNest" width="96" height="96" loading="lazy">
    <div>
      <h2>Why I built WellNest</h2>
      <p>I live with asthma, chronic pain and epilepsy. By the time I saw my doctor, I’d often forgotten when a flare started or what helped. I built WellNest so I could bring those details with me.</p>
      <p>Chris, founder of WellNest · <a href="/about">About WellNest</a></p>
    </div>
  </div>
  <p id="wn-ribbon">The light blue ribbon on our logo represents chronic illness, including conditions others can’t see.</p>
  <details class="wn-kit-slot"><summary>Get the free appointment prep kit</summary><div id="wn-kit-mount"></div></details>`;

export function homepage(text, file) {
  const app = /^assets\/index-calendar-[^/]+\.js$/.test(file);
  if (!app && file !== 'index.html' && file !== '404.html') return text;
  function once(token) {
    const i = text.indexOf(token);
    if (i < 0 || i !== text.lastIndexOf(token)) throw Error(file + ': check homepage boundary ' + token);
    return i;
  }
  function swap(from, to) {
    once(from);
    text = text.replace(from, () => to);
  }
  function region(start, end, content) {
    const i = once(start), j = text.indexOf(end, i + start.length);
    if (j <= i || j - i > 35000) throw Error(file + ': unexpected homepage section order');
    text = text.slice(0, i) + content + text.slice(j);
  }
  function section(id, html) {
    return app
      ? '(0,R.jsx)(`section`,{id:`' + id + '`,className:`wn-brief`,dangerouslySetInnerHTML:{__html:' + JSON.stringify(html) + '}}),'
      : '<section id="' + id + '" class="wn-brief">' + html + '</section>';
  }
  const title = 'Your health diary ';
  const accent = 'between visits.';
  const lead = ', record medications and keep appointments in one place. With WellNest Premium, share a PDF summary with your doctor.';
  swap(', log medications and bring a clear PDF summary to your next doctor’s visit.', lead);
  swap(app ? '"Take a look "' : '>Take a look <', app ? '"Try the "' : '>Try the <');
  swap(app ? 'children:"inside."' : '>inside.</em>', app ? 'children:"pain diary."' : '>pain diary.</em>');
  swap(' Explore WellNest at your own pace.', ' No account needed.');
  swap('Curious how it works? Here are a few things worth knowing before you begin.', 'Cloud backup is optional. You can enable it in Settings.');
  swap('How we think about privacy ', 'Read the Privacy Policy ');
  if (app) {
    region('children:`A chronic health tracker, `', '(0,R.jsx)(`span`,{className:`hb-hero-headline-line hb-hero-headline-live`',
      'children:`' + title + '`}),');
    swap('hb-hero-headline-live`,children:`appointment.`', 'hb-hero-headline-live`,children:`' + accent + '`');
    swap('children:[`Questions?`,(0,R.jsx)(`br`,{}),(0,R.jsx)(`em`,{children:`We\'ve got you.`})]', 'children:[`Common questions`]');
    const nav = (id, label) => '(0,R.jsx)(`a`,{href:l+`#' + id + '`,onClick:s,children:`' + label + '`})';
    swap([nav('hb-features', 'Why WellNest'), nav('hb-how', 'How it works'), nav('hb-conditions', 'Made for you')].join(','),
      [nav('hb-how', 'How it works'), nav('hb-conditions', 'Conditions'), nav('wn-founder', 'Our story')].join(','));
    const tour = '(0,R.jsx)(WellNestProductTour,{})';
    once(tour);
    region('(0,R.jsx)(`section`,{className:`hb-features hb-section`', '(0,R.jsx)(`section`,{className:`hb-questions hb-section`',
      section('hb-features', example) + '(0,R.jsxs)(`details`,{className:`wn-tour-fold`,children:[(0,R.jsx)(`summary`,{children:`Tour the app without an account`}),'+tour+']}),');
    region('(0,R.jsx)(`section`,{className:`hb-final-section`', '(0,R.jsx)(`footer`,{className:`hb-footer`', section('wn-story', story));
  } else {
    region('>A chronic health tracker, </span>', '<span class="hb-hero-headline-line hb-hero-headline-live">', '>' + title + '</span>');
    swap('hb-hero-headline-live">appointment.', 'hb-hero-headline-live">' + accent);
    swap('Questions?<br/><em>We&#x27;ve got you.</em>', 'Common questions');
    swap('<a href="#hb-features">Why WellNest</a><a href="#hb-how">How it works</a><a href="#hb-conditions">Made for you</a>',
      '<a href="#hb-how">How it works</a><a href="#hb-conditions">Conditions</a><a href="#wn-founder">Our story</a>');
    region('<section class="hb-features hb-section"', '<section class="hb-questions hb-section"', section('hb-features', example));
    region('<section class="hb-final-section"', '<footer class="hb-footer"', section('wn-story', story));
  }
  return text;
}
