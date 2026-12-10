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
  (0,$.jsx)('path',{d:'M12 20h9'}),
  (0,$.jsx)('path',{d:'M16.38 3.62a1 1 0 0 1 3 3L7.37 18.64a2 2 0 0 1-.86.5l-2.87.84a.5.5 0 0 1-.62-.62l.84-2.87a2 2 0 0 1 .5-.86z'})
 ]});
}
`;

export function dashboardCardsSource(source) {
 if (source.includes('function WnScribbleIcon(')) return source;
 if (source.split(ACHIEVEMENTS).length !== 2 || source.split(CARD_LINK).length !== 2) return source;
 return source.replace(ACHIEVEMENTS, SCRIBBLESPHERE).replace(CARD_LINK, CARD_LINK_NEW) + '\n' + SCRIBBLE_ICON_SOURCE;
}
