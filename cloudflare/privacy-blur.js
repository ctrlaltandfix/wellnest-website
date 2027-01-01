// Settings > "Blur contact details": hides contacts and identity details from people who can see
// the screen. It is only a visual blur, saved on this device and off by default. "Show details"
// clears it until the person leaves the page or the tab. Styles are in tools/app-modern.src.css.
//
// <html data-wn-blur="on"> blurs, "shown" is on but revealed, and no attribute means switched off.
export const PRIVACY_SOURCE = String.raw`
function wnBlurOn(){try{return localStorage.getItem('wn-blur-details')==='1'}catch{return!1}}
function wnBlurSet(e){let t=document.documentElement;e?t.setAttribute('data-wn-blur',e):t.removeAttribute('data-wn-blur');window.dispatchEvent(new Event('wn-blur'))}
function wnBlurReset(){wnBlurSet(wnBlurOn()?'on':'')}
function wnUseBlur(){let[e,t]=(0,K.useState)(()=>document.documentElement.getAttribute('data-wn-blur')||'');(0,K.useEffect)(()=>{let n=()=>t(document.documentElement.getAttribute('data-wn-blur')||'');n();window.addEventListener('wn-blur',n);return()=>window.removeEventListener('wn-blur',n)},[]);return e}
wnBlurReset();
window.addEventListener('storage',e=>{(e.key==='wn-blur-details'||e.key===null)&&wnBlurReset()});
document.addEventListener('visibilitychange',()=>{document.hidden&&document.documentElement.getAttribute('data-wn-blur')==='shown'&&wnBlurReset()});
// "Dr. Jane Citizen" keeps "Dr. Jane" readable and blurs "Citizen". A title followed by one word
// ("Dr Citizen"), or a surname written first ("Citizen, Jane"), blurs that name, as it is a surname.
function wnNameParts(name){
 let words=String(name||'').trim().split(/\s+/),n=0;
 while(n<words.length&&/^(dr|doctor|a\/?prof|assoc|associate|prof|professor|mr|mrs|ms|miss|mx|sr|sister|nurse|rev|reverend|sir|dame)\.?$/i.test(words[n]))n++;
 let left=words.length-n;
 if(!(n&&left===1)&&!/,$/.test(words[n]||''))n++;
 return [words.slice(0,n).join(' '),words.slice(n).join(' ')];
}
function WnName({name}){
 let [shown,hidden]=wnNameParts(name);
 return (0,$.jsxs)('span',{className:'wn-name',children:[shown,shown&&hidden?' ':'',hidden?(0,$.jsx)('span',{className:'wn-private',children:hidden}):null]});
}
function WnBlurButton({page}){
 let state=wnUseBlur();
 (0,K.useEffect)(()=>page?()=>{document.documentElement.getAttribute('data-wn-blur')==='shown'&&wnBlurReset()}:void 0,[page]);
 if(!state)return null;
 return (0,$.jsx)('button',{type:'button',className:'db-btn-outline wn-blur-button',onClick:()=>wnBlurSet(state==='on'?'shown':'on'),children:state==='on'?'Show details':'Hide details'});
}
function WnBlurSetting(){
 let on=!!wnUseBlur();
 return (0,$.jsxs)('section',{className:'db-bento-card db-surface-white db-customise-panel wn-blur-setting',style:{marginBottom:24},'aria-labelledby':'wn-blur-title',children:[
  (0,$.jsxs)('div',{children:[(0,$.jsx)('span',{className:'db-kicker',children:'PRIVACY'}),(0,$.jsx)('h3',{id:'wn-blur-title',style:{fontSize:24,margin:'6px 0 8px'},children:'Blur contact details'}),(0,$.jsx)('p',{id:'wn-blur-help',style:{fontSize:13.5,color:'var(--db-ink-soft)',margin:0},children:'Blurs contact details, emergency contacts, clinic details, your email and the name on your emergency card, so people nearby can’t read them. A contact’s title and first name stay readable. Health entries stay visible. Tap Show details on a page to see everything. This choice is saved on this device.'})]}),
  (0,$.jsxs)('button',{type:'button',className:'db-preference-tile',role:'switch','aria-checked':on,'aria-label':'Blur contact details','aria-describedby':'wn-blur-help',onClick:()=>{try{localStorage.setItem('wn-blur-details',on?'0':'1')}catch{}wnBlurSet(on?'':'on')},style:{display:'flex',alignItems:'center',justifyContent:'space-between',gap:10,minHeight:48,padding:'12px 15px',borderRadius:14,border:'1px solid var(--db-border-strong)',background:on?'var(--db-mint)':'var(--db-paper)',color:'var(--db-ink)',fontSize:13,fontWeight:750,cursor:'pointer'},children:[(0,$.jsx)('span',{className:'db-preference-label',children:'Blur contact details'}),(0,$.jsx)('span',{style:{fontSize:11},children:on?'On ✓':'Off'})]})]});
}
`;

const PRIVATE = 'className:`wn-private`';
const NAME = value => '(0,$.jsx)(WnName,{name:' + value + '})';
const BUTTON = '(0,$.jsx)(WnBlurButton,{page:!0}),';
const CHANGES = [
  // Settings: the switch, and the account email in both cards.
  ['(0,$.jsxs)(`section`,{className:`db-bento-card db-surface-white db-customise-panel`,style:{marginBottom:24},"aria-labelledby":`db-nav-settings-title`', '(0,$.jsx)(WnBlurSetting,{}),(0,$.jsxs)(`section`,{className:`db-bento-card db-surface-white db-customise-panel`,style:{marginBottom:24},"aria-labelledby":`db-nav-settings-title`'],
  ['` Active on this device ·`,` `,e?.email||`Local workspace`', '` Active on this device ·`,` `,e?.email?(0,$.jsx)(`span`,{' + PRIVATE + ',children:e.email}):`Local workspace`'],
  ["children:'Sync health records and backup settings'+(email?' for '+email:'')+'. This uses", "children:['Sync health records and backup settings',email?' for ':'',email?(0,$.jsx)('span',{className:'wn-private',children:email},'e'):'','. This uses"],
  ['Files and billing use their existing account storage.\'})', "Files and billing use their existing account storage.']})"],
  // Overview: who the next appointments are with. The name in the greeting stays readable.
  ['e.specialist?` · ${e.specialist}`:``]})]},e.id))', 'e.specialist?` · `:``,e.specialist?' + NAME('e.specialist') + ':``]})]},e.id))'],
  ['(0,$.jsx)(`p`,{children:x?`${Y(x.date)}${x.time?` · ${Ue(x.time)}`:``}${x.specialist?` · ${x.specialist}`:``}`:', '(0,$.jsx)(`p`,{children:x?(0,$.jsxs)($.Fragment,{children:[`${Y(x.date)}${x.time?` · ${Ue(x.time)}`:``}${x.specialist?` · `:``}`,x.specialist?' + NAME('x.specialist') + ':``]}):'],
  // Care Circle.
  ['(0,$.jsx)(WnContactPrint,{contacts:e})', BUTTON + '(0,$.jsx)(WnContactPrint,{contacts:e})'],
  ['className:`db-list`,children:wnEmergencyFirst(d)', 'className:`db-list wn-contacts`,children:wnEmergencyFirst(d)'],
  ['children:[e.name,t&&(0,$.jsx)(`span`,{className:`db-chip`', 'children:[' + NAME('e.name') + ',t&&(0,$.jsx)(`span`,{className:`db-chip`'],
  ['(0,$.jsx)(WnContactActions,{contact}),', '(0,$.jsx)(WnBlurButton,{}),(0,$.jsx)(WnContactActions,{contact}),'],
  ["kind:'contact',title:contact.name||'Contact'", "kind:'contact',title:" + NAME("contact.name||'Contact'")],
  // Related contacts, the filtered list under every section (asthma, epilepsy, medications and so on).
  // Appointments already has a button at the top of the page.
  ['(0,$.jsx)(`h2`,{style:{fontSize:22,margin:`0 0 14px`},children:`Related contacts`}),(0,$.jsx)(`div`,{className:`db-list`', '(0,$.jsxs)(`div`,{className:`wn-related-head`,children:[(0,$.jsx)(`h2`,{style:{fontSize:22,margin:0},children:`Related contacts`}),r!==`appts`&&(0,$.jsx)(WnBlurButton,{page:r})]}),(0,$.jsx)(`div`,{className:`db-list wn-contacts`'],
  ['(0,$.jsx)(`h3`,{className:`db-record-title`,children:e.name}),(0,$.jsxs)(`p`,{className:`db-record-meta`,children:[e.role,', '(0,$.jsx)(`h3`,{className:`db-record-title`,children:' + NAME('e.name') + '}),(0,$.jsxs)(`p`,{className:`db-record-meta`,children:[e.role,'],
  // Appointments.
  ['(0,$.jsx)(WnPrintReport,{label:`Print appointments`', BUTTON + '(0,$.jsx)(WnPrintReport,{label:`Print appointments`'],
  ["\n (0,$.jsxs)('dl',{children:[row('Date',appointment.date?", "\n (0,$.jsx)(WnBlurButton,{}),\n (0,$.jsxs)('dl',{children:[row('Date',appointment.date?"],
  ['(0,$.jsx)(`dt`,{children:`With:`}),(0,$.jsx)(`dd`,{children:e.specialist})', '(0,$.jsx)(`dt`,{children:`With:`}),(0,$.jsx)(`dd`,{children:' + NAME('e.specialist') + '})'],
  ["row('Specialist / Clinician',appointment.specialist||appointment.spec)", "row('Specialist / Clinician',(appointment.specialist||appointment.spec)&&" + NAME('appointment.specialist||appointment.spec') + ')'],
  // Emergency plan. Conditions, allergies, medicines and blood type stay readable.
  ['` Call Emergency (`,m,`)`]}),', '` Call Emergency (`,m,`)`]}),' + BUTTON],
  ['margin:`6px 0 0`},children:e?.name||`Patient Name Not Set`', 'margin:`6px 0 0`},className:e?.name?`wn-private`:void 0,children:e?.name||`Patient Name Not Set`'],
  ['className:`db-chip`,children:[`DOB: `,Y(e.dob)]', 'className:`db-chip`,children:[`DOB: `,(0,$.jsx)(`span`,{' + PRIVATE + ',children:Y(e.dob)})]'],
  ['children:`Emergency Contacts`}),p.length>0?(0,$.jsx)(`ul`,{className:`db-emergency-detail-list`', 'children:`Emergency Contacts`}),p.length>0?(0,$.jsx)(`ul`,{className:`db-emergency-detail-list wn-private-list`'],
  ['children:p.map((e,t)=>(0,$.jsxs)(`li`,{children:[(0,$.jsx)(`strong`,{children:e.name})', 'children:p.map((e,t)=>(0,$.jsxs)(`li`,{children:[(0,$.jsx)(`strong`,{children:' + NAME('e.name') + '})'],
  ['whiteSpace:`pre-wrap`},children:e?.plan||', 'whiteSpace:`pre-wrap`},className:e?.plan?`wn-private`:void 0,children:e?.plan||'],
];

export function privacyBlurSource(source) {
  if (source.includes('function WnBlurSetting(')) return source;
  // All or nothing: a switch that only blurred some places would be worse than none.
  const missing = CHANGES.filter(([before]) => source.split(before).length !== 2);
  if (missing.length) return source;
  for (const [before, after] of CHANGES) source = source.replace(before, () => after);
  return source + '\n' + PRIVACY_SOURCE;
}
export const privacyBlurMissing = source => CHANGES.filter(([before]) => source.split(before).length !== 2).map(([before]) => source.split(before).length - 1 + ' x ' + before);
