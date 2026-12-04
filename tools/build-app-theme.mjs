// Builds assets/<out>.css from tools/app-theme.src.css.
// "P " at the start of a selector becomes a selector that outranks the app's own
// ".db-beta[data-theme=dark] …" rules (they load later, so equal specificity would lose).
// Usage: node tools/build-app-theme.mjs assets/wn-app-theme-20261204a.css
import fs from 'node:fs';
const out = process.argv[2];
if (!out) throw new Error('Pass the output file path.');
const PREFIX = '.db-beta.db-beta.db-beta.db-beta[data-theme=dark]';
const src = fs.readFileSync(new URL('./app-theme.src.css', import.meta.url), 'utf8');
const css = src
  .replace(/(^|[\s,{(])P(?= |\s*\{|\.|\[|:|,)/g, (m, pre) => pre + PREFIX)
  .replace(/\/\*[\s\S]*?\*\//g, '')
  .replace(/\n\s*\n+/g, '\n')
  .trim() + '\n';
if (/(^|[\s,])P[\s.{[:]/m.test(css.replace(/"[^"]*"/g, ''))) throw new Error('Unreplaced P prefix left in output.');
fs.writeFileSync(out, '/* WellNest app theme (built from tools/app-theme.src.css) */\n' + css);
console.log('wrote', out, css.length, 'bytes');
