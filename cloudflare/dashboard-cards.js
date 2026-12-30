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
 ['month:`short`}).toUpperCase(),avg:r', 'month:`short`}),avg:r'],
];
export function dashboardLabelsSource(source) {
 for (const [before, after] of LABELS) source = source.split(before).join(after);
 return source;
}
