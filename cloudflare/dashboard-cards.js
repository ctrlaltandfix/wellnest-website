// Dashboard overview cards: the Achievements card is replaced by a Scribblesphere
// card that opens wellnest.services/scribblesphere. The Achievements page itself
// is unchanged.
const ACHIEVEMENTS = '{id:`achievements`,num:`11`,title:`Achievements`,subtitle:`Milestones unlocked as you build a clearer health history.`,tone:`mint`,icon:I,meta:`Milestones`}';
const SCRIBBLESPHERE = '{id:`scribblesphere`,num:`11`,title:`Scribblesphere`,subtitle:`Creative games and colouring pages for kids.`,tone:`mint`,icon:WnScribbleIcon,meta:`Kids`,href:`https://wellnest.services/scribblesphere`}';
const CARD_LINK = '(0,$.jsxs)(S,{to:k[e.id],reloadDocument:e.id===`expenses`,className:`db-space-card db-overview-space-card db-space-${e.tone}`';
const CARD_LINK_NEW = '(0,$.jsxs)(e.href?`a`:S,{...(e.href?{href:e.href}:{to:k[e.id],reloadDocument:e.id===`expenses`}),className:`db-space-card db-overview-space-card db-space-${e.tone}`';

export const SCRIBBLE_ICON_SOURCE = String.raw`
function WnScribbleIcon({size=24,strokeWidth=2}) {
 return (0,$.jsxs)('svg',{xmlns:'http://www.w3.org/2000/svg',width:size,height:size,viewBox:'0 0 24 24',fill:'none',stroke:'currentColor',strokeWidth,strokeLinecap:'round',strokeLinejoin:'round','aria-hidden':'true',children:[
  (0,$.jsx)('line',{x1:6,x2:10,y1:11,y2:11}),
  (0,$.jsx)('line',{x1:8,x2:8,y1:9,y2:13}),
  (0,$.jsx)('line',{x1:15,x2:15.01,y1:12,y2:12}),
  (0,$.jsx)('line',{x1:18,x2:18.01,y1:10,y2:10}),
  (0,$.jsx)('path',{d:'M17.32 5H6.68a4 4 0 0 0-3.978 3.59c-.006.052-.01.101-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258-.007-.05-.011-.1-.017-.151A4 4 0 0 0 17.32 5z'})
 ]});
}
`;

export function dashboardCardsSource(source) {
 if (source.includes('function WnScribbleIcon(')) return source;
 if (source.split(ACHIEVEMENTS).length !== 2 || source.split(CARD_LINK).length !== 2) return source;
 return source.replace(ACHIEVEMENTS, SCRIBBLESPHERE).replace(CARD_LINK, CARD_LINK_NEW) + '\n' + SCRIBBLE_ICON_SOURCE;
}

// Overview labels in sentence case, to suit the modern app styles.
const LABELS = [
 ['` RECENT PAIN TRENDS`', '` Pain trends`'],
 ['` RECENT LOGS`', '` recent logs`'],
 ['` DAILY CARE ROUTINE`', '` Daily care routine`'],
 ['` NEXT APPOINTMENTS`', '` Next appointments`'],
 ["` TODAY'S MEDICATIONS`", "` Today's medications`"],
 ['` DAILY INSPIRATION`', '` Daily inspiration`'],
 ['` NEXT APPOINTMENT`', '` Next appointment`'],
 ['className:`db-stat-label`,children:[`Current Medications`', 'className:`db-stat-label`,children:[`Current medications`'],
 ['month:`short`}).toUpperCase(),avg:r', 'month:`short`}),avg:r'],
];
export function dashboardLabelsSource(source) {
 for (const [before, after] of LABELS) source = source.split(before).join(after);
 return source;
}

// Overview details for the modern app styles: today's date, a ring for today's
// doses and a date badge on appointments (with the month on the overview).
// Each one repeats what the text beside it says, so all are hidden from screen readers.
const DETAILS = [
 ['(0,$.jsxs)(`div`,{children:[(0,$.jsxs)(`h1`,{children:[ee(),`, `',
  '(0,$.jsxs)(`div`,{children:[(0,$.jsx)(`p`,{className:`db-hero-date`,children:wnLongDate(new Date())}),(0,$.jsxs)(`h1`,{children:[ee(),`, `'],
 // The two buttons leave the greeting for a row of their own, so the words can
 // be centred against the highlights card.
 ['children:[E,`.`]})]}),(0,$.jsxs)(`div`,{className:`db-hero-actions`', 'children:[E,`.`]})]})]}),(0,$.jsxs)(`div`,{className:`db-hero-actions`'],
 ['` Schedule appointment`]})]})]}),(0,$.jsxs)(`div`,{className:`db-hero-window', '` Schedule appointment`]})]}),(0,$.jsxs)(`div`,{className:`db-hero-window'],
 ['children:`View medications ↗`})]})]})]},r)',
  'children:`View medications ↗`})]}),(0,$.jsx)(WnDoseRing,{taken:b,total:y})]})]},r)'],
 ['children:[x?`Open schedule`:`Add appointment`,` ↗`]})]})]})',
  'children:[x?`Open schedule`:`Add appointment`,` ↗`]})]}),(0,$.jsx)(WnDateBadge,{date:x?.date,large:!0,month:!0})]})'],
 ['children:[(0,$.jsx)(`strong`,{style:{display:`block`,fontSize:14,marginBottom:4},children:e.title})',
  'children:[(0,$.jsx)(WnDateBadge,{date:e.date,month:!0}),(0,$.jsx)(`strong`,{style:{display:`block`,fontSize:14,marginBottom:4},children:e.title})'],
 ['children:(0,$.jsx)(N,{size:20})}),(0,$.jsxs)(`div`,{className:`db-appointment-content`',
  'children:e.date?(0,$.jsx)(WnDateBadge,{date:e.date}):(0,$.jsx)(N,{size:20})}),(0,$.jsxs)(`div`,{className:`db-appointment-content`'],
];
// Today's date as "Thursday, 31st of December, 2026".
const LONG_DATE = 'function wnLongDate(e){let t=e.getDate(),n=t>10&&t<14?`th`:[`th`,`st`,`nd`,`rd`][t%10]||`th`,r=i=>e.toLocaleDateString(`en-AU`,i);' +
 'return`${r({weekday:`long`})}, ${t}${n} of ${r({month:`long`})}, ${e.getFullYear()}`}';
const DETAIL_PARTS = LONG_DATE + 'function WnDoseRing({taken:e,total:t}){let o=(0,K.useRef)(e),[i,a]=(0,K.useState)(!1);(0,K.useEffect)(()=>{let n=e===t&&e>o.current;o.current=e;if(!n)return;a(!0);let r=setTimeout(()=>a(!1),1500);return()=>clearTimeout(r)},[e,t]);' +
 'if(!t)return null;let n=2*Math.PI*42,r=Math.min(1,e/t);' +
 'return(0,$.jsxs)(`div`,{className:`db-dose-ring ${e>=t?`is-done`:``} ${i?`is-cheer`:``}`,"aria-hidden":`true`,children:[(0,$.jsxs)(`svg`,{viewBox:`0 0 100 100`,children:[' +
 '(0,$.jsx)(`circle`,{cx:50,cy:50,r:42}),(0,$.jsx)(`circle`,{className:`is-value`,cx:50,cy:50,r:42,strokeDasharray:n,strokeDashoffset:n*(1-r),style:{opacity:e?1:0}})]}),' +
 '(0,$.jsxs)(`span`,{children:e>=t?(0,$.jsx)(`svg`,{className:`db-dose-tick`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:3,strokeLinecap:`round`,strokeLinejoin:`round`,children:(0,$.jsx)(`path`,{d:`m5 12.5 4.5 4.5L19 7.5`})}):[(0,$.jsx)(`b`,{children:e},`n`),`/`,t]})]})}' +
 'function WnDateBadge({date:e,large:t,month:r}){let n=new Date(`${String(e||``).slice(0,10)}T12:00:00`);if(isNaN(n))return null;' +
 'return(0,$.jsxs)(`span`,{className:`db-date-badge ${t?`is-large`:``}`,"aria-hidden":`true`,children:[n.toLocaleDateString(`en-AU`,{weekday:`short`}),(0,$.jsx)(`b`,{children:n.getDate()}),r&&(0,$.jsx)(`span`,{className:`db-date-month`,children:n.toLocaleDateString(`en-AU`,{month:`short`})})]})}';
export function dashboardDetailsSource(source) {
 if (source.includes('function WnDoseRing(')) return source;
 for (const [before] of DETAILS) if (source.split(before).length !== 2) return source;
 for (const [before, after] of DETAILS) source = source.replace(before, () => after);
 return source + '\n' + DETAIL_PARTS;
}
