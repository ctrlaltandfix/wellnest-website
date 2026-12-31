// Interactive parts of the app overview: a pain chart you can pick bars on, live
// details on the section tiles, and a snapshot card that can be swiped and pauses
// while pointed at. Applied to the dashboard bundle when it is served (worker.js).
// If the bundle ever changes shape, the original overview is served untouched.
const CHART_START = '(0,$.jsxs)(`div`,{style:{height:112,display:`grid`,';
const CHART_END = '` Every entry adds clinical context`]})})';
const SWAPS = [
 // Tiles: live details in place of the fixed description, where there is something to show.
 ['.filter(e=>!b.has(e.id));return(0,$.jsxs)($.Fragment,{children:[(0,$.jsxs)(`div`,{className:`db-bento`',
  '.filter(e=>!b.has(e.id)),wnNotes=wnTileNotes(e,p,l);return(0,$.jsxs)($.Fragment,{children:[(0,$.jsxs)(`div`,{className:`db-bento`'],
 ['className:`db-space-details`,children:(0,$.jsx)(`p`,{children:e.subtitle})',
  'className:`db-space-details ${wnNotes[e.id]?`is-live`:``}`,children:(0,$.jsx)(`p`,{children:wnNotes[e.id]||e.subtitle})'],
 ['(0,$.jsx)(`div`,{className:`db-spaces-grid`,children:C.map(',
  '(0,$.jsx)(`div`,{className:`db-spaces-grid`,onPointerMove:wnTileGlow,children:C.map('],
 // Care routine: when nothing is due right now, show what is due next today.
 ['onClick:()=>t(`meds`),children:`View medications ↗`})]}):(0,$.jsx)(`div`,{className:`db-routine-list`',
  'onClick:()=>t(`meds`),children:`View medications ↗`}),(0,$.jsx)(WnNextDoses,{meds:e.meds,slot:s})]}):(0,$.jsx)(`div`,{className:`db-routine-list`'],
 // Snapshot card: pause while pointed at, swipe on touch screens.
 ['(0,K.useEffect)(()=>{let e=window.setInterval(()=>{if(document.hidden){d.current=Date.now();return}',
  '(0,K.useEffect)(()=>{wnHold.on=!1;let e=window.setInterval(()=>{if(document.hidden){d.current=Date.now();return}if(wnHold.on){d.current+=Ke;return}'],
 ['"aria-label":`Daily highlights`,"aria-roledescription":`carousel`,',
  '"aria-label":`Daily highlights`,"aria-roledescription":`carousel`,onPointerEnter:e=>{wnHold.on=e.pointerType===`mouse`},onPointerLeave:()=>{wnHold.on=!1},onTouchStart:e=>{wnHold.x=e.touches[0].clientX;wnHold.y=e.touches[0].clientY},onTouchEnd:e=>{let t=e.changedTouches[0].clientX-wnHold.x,n=e.changedTouches[0].clientY-wnHold.y;Math.abs(t)>45&&Math.abs(t)>Math.abs(n)*1.5&&f((r+(t<0?1:2))%3)},'],
];
const PARTS = String.raw`
var wnHold = {on: false, x: 0, y: 0};
function wnTileGlow(e) {
 let card = e.pointerType === "mouse" && e.target.closest(".db-space-card");
 if (!card) return;
 let box = card.getBoundingClientRect();
 card.style.setProperty("--mx", e.clientX - box.left + "px");
 card.style.setProperty("--my", e.clientY - box.top + "px");
}
function wnShortDay(value, today) {
 let day = String(value || "").slice(0, 10), date = new Date(day + "T12:00:00");
 if (isNaN(date)) return "";
 return day === today ? "today" : date.toLocaleDateString("en-AU", {day: "numeric", month: "short"});
}
function wnTileNotes(data, upcoming, today) {
 let latest = list => (Array.isArray(list) ? list : [])
  .filter(e => e && wnShortDay(e.date, today) && String(e.date).slice(0, 10) <= today)
  .sort((a, b) => (b.date + (b.time || "")).localeCompare(a.date + (a.time || "")))[0];
 let count = (list, one, many) => { let n = Array.isArray(list) ? list.length : 0; return n ? n + " " + (n === 1 ? one : many) : null; };
 let notes = {}, on = e => wnShortDay(e.date, today);
 let pain = latest(data.pain), asthma = latest(data.asthma), event = latest(data.epilepsy), session = latest(data.exercises), note = latest(data.reflection);
 if (pain) notes.pain = "Last entry " + on(pain) + (pain.severity == null || pain.severity === "" ? "" : " · " + pain.severity + "/10");
 if (asthma) notes.asthma = "Last entry " + on(asthma) + (Number(asthma.peakFlow) > 0 ? " · " + asthma.peakFlow + " L/min" : "");
 if (event) notes.epilepsy = "Last event " + on(event);
 let taken = new Set((data.medlog || {})[today] || []), doses = 0, done = 0;
 for (let med of data.meds || []) for (let slot of Array.isArray(med.routine) ? med.routine : []) { doses++; if (taken.has(med.id + "__" + slot)) done++; }
 if (doses) notes.meds = done + " of " + doses + " doses taken today";
 if (upcoming[0]) notes.appts = "Next " + wnShortDay(upcoming[0].date, today) + (upcoming[0].title ? " · " + upcoming[0].title : "");
 notes.contacts = count(data.contacts, "contact saved", "contacts saved");
 if (session) notes.exercises = "Last session " + on(session);
 if (note) notes.reflection = "Last entry " + on(note);
 notes.expenses = count(data.expenses, "expense recorded", "expenses recorded");
 return notes;
}
function WnNextDoses({meds, slot}) {
 let order = ["morning", "afternoon", "evening", "night"], jsx = $.jsx, jsxs = $.jsxs;
 let due = name => (meds || []).filter(m => Array.isArray(m.routine) && m.routine.includes(name));
 let next = order.slice(order.indexOf(slot) + 1).find(name => due(name).length);
 if (!next) return null;
 let list = due(next);
 return jsxs("div", {className: "wn-next-doses", children: [
  jsxs("p", {children: [jsx("strong", {children: "Next, " + (next === "night" ? "tonight" : "this " + next)}), jsx("span", {children: list.length + (list.length === 1 ? " dose" : " doses")})]}),
  jsx("ul", {children: list.slice(0, 3).map((m, i) => jsxs("li", {children: [jsx("span", {children: m.name}), jsx("small", {children: (m.doseByTime && m.doseByTime[next]) || m.dose || ""})]}, m.id || i))})]});
}
function WnPainChart({days, onOpen}) {
 let [picked, pick] = K.useState(null), [over, hover] = K.useState(null), jsx = $.jsx, jsxs = $.jsxs;
 if (!days.length) return jsx("section", {className: "wn-chart", children: jsx("p", {className: "wn-chart-empty", children: "No pain entries yet. Log one and your trend will build here."})});
 let band = n => n >= 7 ? "severe" : n >= 4 ? "moderate" : n > 0 ? "mild" : "none";
 let word = {severe: "Severe", moderate: "Moderate", mild: "Mild", none: "No pain"};
 let at = Math.max(0, days.findIndex(d => d.key === (over || picked))), shown = over || picked ? days[at] : days[days.length - 1];
 let average = days.reduce((sum, d) => sum + d.avg, 0) / days.length, averageText = String(Math.round(average * 10) / 10);
 return jsxs("section", {className: "wn-chart", "aria-label": "Pain severity, latest entries", children: [
  jsxs("div", {className: "wn-plot", onPointerLeave: () => hover(null), children: [
   jsx("span", {className: "wn-average", style: {bottom: average * 10 + "%"}, "aria-hidden": "true"}),
   days.map((d, i) => jsxs("button", {type: "button", className: "wn-bar is-" + band(d.avg) + (d.key === shown.key ? " is-shown" : ""),
    "aria-pressed": d.key === shown.key, "aria-label": d.label + ", " + d.avg + " out of 10",
    style: {"--h": Math.max(4, d.avg * 10) + "%", "--i": i}, onClick: () => pick(d.key), onPointerEnter: e => e.pointerType === "mouse" && hover(d.key),
    children: [jsx("b", {children: d.avg}), jsx("i", {})]}, d.key))]}),
  jsx("div", {className: "wn-days", "aria-hidden": "true", children: days.map(d => jsx("span", {className: d.key === shown.key ? "is-shown" : "", children: d.label}, d.key))}),
  jsxs("div", {className: "wn-readout", children: [
   jsxs("p", {"aria-live": "polite", children: [jsx("b", {children: word[band(shown.avg)] + ", " + shown.avg + "/10"}), jsxs("span", {children: ["Average ", averageText]})]}),
   jsx("button", {type: "button", onClick: onOpen, "aria-label": "Open Chronic Pain diary", children: "Open diary"})]})]});
}
`;
export function dashboardLiveSource(source) {
 if (source.includes('function WnPainChart(')) return source;
 const start = source.indexOf(CHART_START), end = source.indexOf(CHART_END, start);
 if (start < 0 || end < 0 || end - start > 4000 || source.indexOf(CHART_START, start + 1) >= 0) return source;
 for (const [before] of SWAPS) if (source.split(before).length !== 2) return source;
 source = source.slice(0, start) + '(0,$.jsx)(WnPainChart,{days:_,onOpen:()=>t(`pain`)})' + source.slice(end + CHART_END.length);
 for (const [before, after] of SWAPS) source = source.replace(before, () => after);
 return source + '\n' + PARTS;
}
