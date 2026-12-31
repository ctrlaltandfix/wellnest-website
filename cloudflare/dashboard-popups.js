// The app's pop-up windows: every form and "View" window gets a header in its section's
// colour, pain severity becomes a large scale to tap or drag, journal moods can be picked,
// and "View" windows list what was filled in first. Applied to the dashboard bundle when it
// is served (worker.js). If the bundle ever changes shape, the original pop-ups are served.
const between = (source, start, end) => {
 const from = source.indexOf(start), to = from < 0 ? -1 : source.indexOf(end, from);
 return from < 0 || to < 0 || to - from > 3000 || source.indexOf(start, from + 1) >= 0 ? null : [from, to + end.length];
};
const viewTitle = title => `(0,$.jsx)('h2',{id:heading,style:{marginTop:0,overflowWrap:'anywhere'},children:${title}}),`;
const viewHead = props => `(0,$.jsx)(WnPopHead,{id:heading,onClose:()=>dialog.current?.close(),${props}}),`;
const SWAPS = [
 [viewTitle(`'Pain entry'`), viewHead(`kind:'pain',title:'Pain entry',score:entry.severity,note:entry.date?Y(entry.date):''`)],
 [viewTitle(`'Asthma entry'`), viewHead(`kind:'asthma',title:'Asthma entry',note:entry.date?Y(entry.date):''`)],
 [viewTitle(`'Epilepsy entry'`), viewHead(`kind:'epilepsy',title:'Seizure event',note:entry.date?Y(entry.date):''`)],
 [viewTitle(`appointment.title||'Appointment'`), viewHead(`kind:'appt',title:appointment.title||'Appointment',date:appointment.date,note:[appointment.date?Y(appointment.date):'',appointment.time?Ue(appointment.time):''].filter(Boolean).join(' · ')`)],
 [`(0,$.jsx)('h2',{id:heading,style:{marginTop:0,overflowWrap:'anywhere'},children:contact.name||'Contact'}),`,
  viewHead(`kind:'contact',title:contact.name||'Contact',initials:wnInitials(contact.name),note:contact.role||''`) + `(0,$.jsx)(WnContactActions,{contact}),`],
 // "Save" for something new, "Save changes" for an edit.
 ['`Save changes`})]})]})}function', 't?.id||[`asthmaPlan`,`emergency`].includes(e)?`Save changes`:`Save`})]})]})}function'],
 ['(0,$.jsx)(g,{size:12}),t,`: `,e.doseByTime?.[t]', '(0,$.jsx)(g,{size:12}),t.charAt(0).toUpperCase()+t.slice(1),`: `,e.doseByTime?.[t]'],
 // Journal, reminder and tip windows.
 ['(0,$.jsxs)(`h2`,{children:[e.entry?`Edit`:`Add`,` `,wt.find(([t])=>t===e.key)[1]]})',
  '(0,$.jsx)(WnPopHead,{kind:`reflection`,onClose:t,title:(e.entry?`Edit `:`Add `)+({reflection:`journal entry`,refReminders:`reminder`,refTips:`professional tip`}[e.key]),note:{reflection:`How you are feeling, in your own words.`,refReminders:`Something to come back to on a hard day.`,refTips:`Advice from your care team worth keeping.`}[e.key]})'],
 ['onChange:e=>o(`mood`,e.target.value),placeholder:`How are you feeling?`})]}),',
  'onChange:e=>o(`mood`,e.target.value),placeholder:`How are you feeling?`})]}),(0,$.jsx)(WnMoods,{value:i.mood,onPick:e=>o(`mood`,e)}),'],
];
const BLOCKS = [
 ['(0,$.jsxs)(`div`,{className:`db-modal-head`,children:[(0,$.jsxs)(`div`,{children:[(0,$.jsxs)(`span`,{className:`db-kicker`,children:[(0,$.jsx)(`span`,{className:`db-kicker-line`}),` `,_]})',
  'onClick:n,children:(0,$.jsx)(s,{size:16})})]})',
  '(0,$.jsx)(WnPopHead,{kind:e,onClose:n,title:(WN_POPUPS[e]||[])[t?.id?1:0]||v+y,note:(WN_POPUPS[e]||[])[2]})'],
 ['(0,$.jsxs)(`div`,{className:`db-modal-head`,children:[(0,$.jsxs)(`div`,{children:[(0,$.jsx)(`span`,{className:`db-kicker`,children:`MEDICATION DETAILS`})',
  '(0,$.jsx)(s,{size:14})})]})',
  '(0,$.jsx)(WnPopHead,{kind:`med`,onClose:n,title:e.name,note:[e.dose,wnFreq(e)].filter(Boolean).join(` · `)})'],
 ['(0,$.jsxs)(`div`,{className:`db-field db-field-full`,children:[(0,$.jsxs)(`label`,{children:[`Severity (`',
  '`😣`:`🔥`})]})]})',
  '(0,$.jsx)(WnSeverity,{value:l.severity,onChange:e=>d(`severity`,e)})'],
];
const ROW = `('div',{style:{marginBottom:14},children:[(0,$.jsx)('dt'`;
const PARTS = String.raw`
var WN_POPUPS = {
 pain: ["Log pain entry", "Edit pain entry", "How it felt, where, and what helped."],
 asthma: ["Log asthma entry", "Edit asthma entry", "Peak flow, symptoms and reliever use."],
 asthmaPlan: ["Asthma action plan", "Asthma action plan", "What your doctor has told you to take in each zone."],
 epilepsy: ["Log seizure event", "Edit seizure event", "What happened, how long it lasted and recovery."],
 med: ["Add medication", "Edit medication", "Dose, timing and scripts."],
 appt: ["Add appointment", "Edit appointment", "Who, when, where and what to ask."],
 contact: ["Add contact", "Edit contact", "The people and places that look after you."],
 exercise: ["Log exercise", "Edit exercise", "What you did and how it felt."],
 reflection: ["Add journal entry", "Edit journal entry", "How you are feeling, in your own words."],
 expense: ["Add expense", "Edit expense", "Cost, claim status and receipt details."],
 emergency: ["Patient emergency card", "Patient emergency card", "What responders need to know."]
};
function wnBand(n) { return n >= 7 ? "severe" : n >= 4 ? "moderate" : "mild"; }
function wnRowClass(label, value) {
 if (value == null || value === "" || Array.isArray(value) && !value.length || value === "Not provided") return "is-empty";
 return /notes|location|address|additional|categor/i.test(label) || String(value).length > (/email/i.test(label) ? 16 : 30) ? "is-wide" : "";
}
function WnPopHead({id, kind, title, note, onClose, score, date, initials}) {
 let jsx = $.jsx, jsxs = $.jsxs, number = score == null || score === "" ? NaN : Number(score);
 let Icon = {pain: m, asthma: he, asthmaPlan: he, epilepsy: ge, med: g, appt: N, contact: i, exercise: oe, reflection: L, expense: ie, emergency: U}[kind] || H;
 let badge = Number.isFinite(number) ? jsx("b", {children: number}) : date && !isNaN(new Date(String(date).slice(0, 10) + "T12:00:00")) ? jsx(WnDateBadge, {date}) : initials ? jsx("b", {children: initials}) : jsx(Icon, {size: 24, strokeWidth: 1.9});
 return jsxs("header", {className: "wn-pop-head", "data-kind": kind, children: [
  jsx("span", {className: "wn-pop-badge" + (Number.isFinite(number) ? " is-" + wnBand(number) : ""), "aria-hidden": "true", children: badge}),
  jsxs("div", {children: [jsx("h2", {id, children: title}), note ? jsx("p", {children: Number.isFinite(number) ? {mild: "Mild", moderate: "Moderate", severe: "Severe"}[wnBand(number)] + " · " + note : note}) : null]}),
  jsx("button", {type: "button", className: "wn-pop-close", onClick: onClose, "aria-label": "Close", children: jsx(s, {size: 18})})]});
}
function WnSeverity({value, onChange}) {
 let jsx = $.jsx, jsxs = $.jsxs, n = Number(value) || 0, band = wnBand(n);
 return jsxs("div", {className: "db-field db-field-full wn-severity is-" + band, children: [
  jsx("label", {htmlFor: "wn-severity", children: "Severity"}),
  jsxs("div", {className: "wn-severity-card", children: [
   jsxs("p", {"aria-hidden": "true", children: [jsx("b", {children: n}, n), jsxs("span", {children: [jsx("strong", {children: {mild: "Mild", moderate: "Moderate", severe: "Severe"}[band]}), " out of 10"]}), jsx("i", {children: n <= 3 ? "🙂" : n <= 6 ? "😐" : n <= 8 ? "😣" : "🔥"}, band + (n > 8))]}),
   jsxs("div", {className: "wn-severity-scale", children: [
    Array.from({length: 10}, (_, k) => jsx("span", {className: (k < n ? "is-on " : "") + "is-" + wnBand(k + 1), "aria-hidden": "true", children: k + 1}, k)),
    jsx("input", {id: "wn-severity", type: "range", min: 1, max: 10, step: 1, value: n, onChange: e => onChange(Number(e.target.value)), "aria-valuetext": n + " out of 10, " + band})]})]})]});
}
function WnMoods({value, onPick}) {
 let jsx = $.jsx, jsxs = $.jsxs;
 return jsx("div", {className: "wn-moods", role: "group", "aria-label": "Pick a mood", children: [["Calm", "😌"], ["Good", "🙂"], ["Okay", "😐"], ["Low", "🙁"], ["Anxious", "😟"], ["Worn out", "😴"]].map(([name, face]) => {
  let on = String(value || "").trim().toLowerCase() === name.toLowerCase();
  return jsxs("button", {type: "button", "aria-pressed": on, onClick: () => onPick(on ? "" : name), children: [jsx("span", {"aria-hidden": "true", children: face}), name]}, name);
 })});
}
function WnContactActions({contact}) {
 let jsx = $.jsx, phone = String(contact.phone || "").trim(), email = String(contact.email || "").trim();
 if (!phone && !email) return null;
 return $.jsxs("div", {className: "wn-pop-actions", children: [
  phone && jsx("a", {href: "tel:" + phone.replace(/[^\d+]/g, ""), children: "Call"}, "tel"),
  email && jsx("a", {href: "mailto:" + encodeURIComponent(email).replace(/%40/g, "@"), children: "Email"}, "mail")]});
}
`;
export function dashboardPopupsSource(source) {
 if (source.includes('function WnPopHead(')) return source;
 if (!source.includes('function WnDateBadge(') || source.split(ROW).length !== 6) return source;
 for (const [before] of SWAPS) if (source.split(before).length !== 2) return source;
 for (const [start, end] of BLOCKS) if (!between(source, start, end)) return source;
 for (const [start, end, after] of BLOCKS) { const [from, to] = between(source, start, end); source = source.slice(0, from) + after + source.slice(to); }
 for (const [before, after] of SWAPS) source = source.replace(before, () => after);
 source = source.split(ROW).join(ROW.replace(`{style:`, `{className:wnRowClass(label,value),style:`));
 return source + '\n' + PARTS;
}
