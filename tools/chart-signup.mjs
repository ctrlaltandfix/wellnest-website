// The chart is available as a static guide and as a React route. The same
// controls work in either version, without changing either file download.
import { SIGNUP } from './trial-links.mjs';

const css = `
#wn-chart-next { color:#0f2d26; font:500 16px/1.45 system-ui,sans-serif }
#wn-chart-next [role=status] { position:absolute; width:1px; height:1px; overflow:hidden; clip-path:inset(50%) }
#wn-chart-next .wn-chart-offer { display:flex; align-items:center; flex-wrap:wrap; position:relative; gap:12px 20px; margin:0 0 18px; padding:18px 54px 18px 18px; background:#dcfa97; border-radius:20px }
#wn-chart-next .wn-chart-copy { flex:1 1 290px; min-width:0 }
#wn-chart-next strong { display:block; font-size:19px; line-height:1.2; letter-spacing:-.025em; margin-bottom:5px }
#wn-chart-next a { display:inline-flex; align-items:center; justify-content:center; min-height:46px; padding:8px 18px; box-sizing:border-box; border-radius:32px; color:white; background:#0f382d; font:inherit; font-weight:700; text-align:center; text-decoration:none }
#wn-chart-next a:hover { background:#1b5646 }
#wn-chart-next button { position:absolute; top:6px; right:6px; display:grid; place-items:center; padding:0; width:44px; height:44px; border:0; border-radius:50%; background:transparent; color:inherit; font:500 26px/1 system-ui; cursor:pointer }
#wn-chart-next button:hover { background:#ffffff90 }
#wn-chart-next :is(a,button):focus-visible { outline:3px solid #164cc1; outline-offset:2px }
@media(max-width:520px) {
  #wn-chart-next .wn-chart-offer { padding:16px }
  #wn-chart-next strong { padding-right:34px }
  #wn-chart-next a { width:100% }
}
@media print { #wn-chart-next, .wn-ps-actions { display:none!important } }
`;

// Called on the static controls before the app loads and on the new controls
// after React mounts. Keep all state in the chart instance, never in storage.
function attachChartOffer(host, signup, staticGuide) {
  if (!host || host.dataset.ready) return;
  host.dataset.ready = 'true';
  const chart = host.parentElement;
  const status = document.createElement('span');
  status.setAttribute('role', 'status');
  status.setAttribute('aria-live', 'polite');
  host.append(status);
  let offered = false;
  function invite(event) {
    if (offered || event.defaultPrevented) return;
    try {
      if (JSON.parse(localStorage.getItem('gotrue.user') || 'null')?.token) return;
    } catch { /* The existing trial guard also supports disabled storage. */ }
    offered = true;
    const trigger = event.currentTarget;
    const box = document.createElement('div');
    box.className = 'wn-chart-offer';
    const copy = document.createElement('div');
    copy.className = 'wn-chart-copy';
    const heading = document.createElement('strong');
    heading.textContent = 'Keep a daily record on your phone';
    const detail = 'Log pain scores between visits and make a PDF for your GP. Try Premium free for 30 days. No card needed.';
    copy.append(heading, detail);
    const link = document.createElement('a');
    link.href = signup;
    link.setAttribute('data-wn-trial', '/pricing');
    link.textContent = 'Start my free diary';
    const close = document.createElement('button');
    close.type = 'button';
    close.setAttribute('aria-label', 'Dismiss diary invitation');
    close.textContent = '×';
    close.addEventListener('click', () => {
      box.remove();
      status.textContent = '';
      trigger.focus({ preventScroll: true });
    });
    box.append(copy, link, close);
    host.append(box);
    status.textContent = 'Optional diary signup is available below the free tools. No card needed.';
  }
  const print = chart.querySelector('.wn-ps-actions button:first-child');
  // React supplies its own dedicated chart print window. A static-only visit
  // still has a working print command if the application bundle never loads.
  if (staticGuide) print?.addEventListener('click', () => window.print());
  print?.addEventListener('click', invite);
  for (const path of ['/pain-scale-chart-0-10.pdf', '/seven-day-pain-diary.pdf']) {
    chart.querySelector('a[download][href="' + path + '"]')?.addEventListener('click', invite);
  }
}

export function chartSignup(text, file) {
  const app = /^assets\/index-calendar-[^/]+\.js$/.test(file);
  if (!app && !/^pain-scale-chart(?:\/index)?\.html$/.test(file)) return text;
  function swap(from, to) {
    if (text.split(from).length !== 2) throw Error(file + ': check chart controls near ' + from);
    text = text.replace(from, () => to);
  }
  for (const token of ['/pain-scale-chart-0-10.pdf', '/seven-day-pain-diary.pdf', 'wn-ps-actions', 'Print or save as PDF']) {
    if (!text.includes(token)) throw Error(file + ': missing chart control ' + token);
  }
  swap('.wn-ps-actions{', css + '.wn-ps-actions{');
  const setup = '(' + attachChartOffer.toString() + ')';
  const url = JSON.stringify(SIGNUP);
  if (app) {
    const source = '(0,R.jsx)(`div`,{id:`wn-ps-source`';
    swap('function Uy(){', 'const wnChartMount = host => ' + setup + '(host,' + url + ',false);\nfunction Uy(){');
    swap(source, '(0,R.jsx)(`div`,{id:`wn-chart-next`,ref:wnChartMount}),' + source);
  } else {
    const source = '<div id="wn-ps-source"';
    swap(source, '<div id="wn-chart-next"></div>' + source);
    swap('</body>', '<script id="wn-chart-static">' + setup + '(document.getElementById("wn-chart-next"),' + url + ',true);</script></body>');
  }
  return text;
}
