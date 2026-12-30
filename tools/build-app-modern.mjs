// Builds assets/wn-app-modern-20261231.css from tools/app-modern.src.css.
// In the source, a leading P means the signed-in app in either theme, D the dark
// theme and L the light theme. Usage: node tools/build-app-modern.mjs
import fs from 'node:fs';
const src = fs.readFileSync(new URL('./app-modern.src.css', import.meta.url), 'utf8');
const app = '#root#root .db-beta';
const names = { P: app, D: app + '[data-theme=dark]', L: app + ':not([data-theme=dark])' };
const css = src.replace(/(^|[\s,}])([PDL])(?=[\s,{.:])(?=[^{}]*\{)/gm, (m, before, key) => before + names[key]);
fs.writeFileSync(new URL('../assets/wn-app-modern-20261231.css', import.meta.url), css);
