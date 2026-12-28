import test from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFileSync,readdirSync} from 'node:fs';
import {adminLinkSource,OWNER_EMAIL_SHA256} from '../cloudflare/admin-link.js';

test('admin 🔧 sits left of the settings cog and only matches the owner fingerprint', () => {
 const src=adminLinkSource(readFileSync(new URL('../assets/dashboardbeta-calendar-20261107-wn2.js',import.meta.url),'utf8'));
 assert.ok(src.includes('(0,$.jsx)(WnAdminLink,{}),(0,$.jsx)(S,{to:k.settings'));
 assert.ok(src.includes("href:'https://wellnest.services/admin/analytics?days=1'"));
 assert.ok(!/chrisgreenfield@/i.test(src),'owner email is not shipped to the browser');
 const hash=e=>createHash('sha256').update(e.trim().toLowerCase()).digest('hex');
 assert.equal(OWNER_EMAIL_SHA256,hash('email.chrisgreenfield@gmail.com'));
 assert.notEqual(OWNER_EMAIL_SHA256,hash('chrisgreenfield@gmail.com'));
 assert.equal(adminLinkSource(src),src,'idempotent');
});

test('the trial reminder knows the owner by fingerprint, and no served file holds the address', () => {
 const root=new URL('../',import.meta.url);
 assert.ok(readFileSync(new URL('assets/wn-trial-banner-20261202e.js',root),'utf8').includes(OWNER_EMAIL_SHA256));
 for(const [dir,kind] of [['assets/',/\.(js|css)$/],['',/\.(html|txt|xml)$/]])
  for(const name of readdirSync(new URL('./'+dir,root)).filter(n=>kind.test(n)))
   assert.ok(!/chrisgreenfield@/i.test(readFileSync(new URL('./'+dir+name,root),'utf8')),dir+name);
});
