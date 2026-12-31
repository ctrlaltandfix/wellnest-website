// Mirror the homepage kit result in the React guide and tracker template.
// Render once the user requests the kit. Never include form text in either link.
import { SIGNUP } from './trial-links.mjs';

const style = `
#root .wn-kit-next { display:flex; flex-wrap:wrap; align-items:center; gap:4px 16px; margin-top:8px }
#root .wn-kit-next a { display:inline-flex; align-items:center; justify-content:center; text-align:center; min-height:44px; padding:6px 2px; box-sizing:border-box; color:#0f382d; font:inherit; font-weight:700; text-decoration:underline; text-underline-offset:3px }
#root .wn-kit-next a:first-child { padding:8px 17px; color:white; background:#0f382d; text-decoration:none; border-radius:24px }
#root .wn-kit-next a:first-child:hover { background:#1b5646 }
#root .wn-kit-next a:focus-visible { outline:3px solid #1c5fd6; outline-offset:2px }
`;

export function kitActions(text, file) {
  if (file === 'assets/wn-landing-boost-20261211.css') return text + style;
  if (!/^assets\/index-calendar-[^/]+\.js$/.test(file)) return text;
  const replaceOnce = (from, to) => {
    if (text.split(from).length !== 2) throw Error(file + ': unexpected free kit template near ' + from.slice(0, 48));
    text = text.replace(from, () => to);
  };
  const marker = '.fk-msg.success{';
  replaceOnce(marker, style + marker);
  replaceOnce('Done! Check your inbox for the kit (and your junk folder, just in case).', 'Check your inbox for the kit, or open it now.');
  const message = '(0,R.jsx)(`p`,{className:`fk-msg ${s}`,role:`status`,"aria-live":`polite`,children:l})';
  const open = '(0,R.jsx)(`a`,{href:`/free-tools`,children:`Open free kit`})';
  const signup = 's===`success`&&(0,R.jsx)(`a`,{href:`' + SIGNUP + '`,"data-wn-trial":`/pricing`,children:`Start a free health diary`})';
  const actions = '(0,R.jsxs)(`span`,{className:`wn-kit-next`,children:[' + open + ',' + signup + ']})';
  replaceOnce(message, message.replace('R.jsx)', 'R.jsxs)').replace('children:l', 'children:[l,' + actions + ']'));
  return text;
}
