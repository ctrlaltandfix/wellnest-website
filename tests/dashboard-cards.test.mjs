import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {dashboardCardsSource} from '../cloudflare/dashboard-cards.js';

test('overview: Achievements card replaced by a Scribblesphere link card', () => {
 const src=dashboardCardsSource(readFileSync(new URL('../assets/dashboardbeta-calendar-20261107-wn2.js',import.meta.url),'utf8'));
 assert.ok(!src.includes('{id:`achievements`,num:`11`'));
 assert.ok(src.includes('title:`Scribblesphere`'));
 assert.ok(src.includes('href:`https://wellnest.services/scribblesphere`'));
 assert.ok(src.includes('(0,$.jsxs)(e.href?`a`:S,{...(e.href?{href:e.href}:{to:k[e.id],reloadDocument:e.id===`expenses`})'));
 assert.ok(src.includes('function WnScribbleIcon('));
 assert.equal(dashboardCardsSource(src),src);
 new Function(src.slice(src.indexOf('function WnScribbleIcon(')));
});
