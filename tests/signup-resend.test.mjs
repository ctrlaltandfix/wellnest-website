import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
for (const file of ['worker','identity']) {
 const s=readFileSync(new URL('../cloudflare/'+file+'.js',import.meta.url),'utf8');
 const block=s.slice(s.indexOf('  if (path === "/resend"'),s.indexOf('  if (path === "/signup"'));
 const run=new Function('env','request','readBody','EMAIL_RE','rateLimited','sendConfirmation','fail','json','return (async()=>{const path="/resend",method="POST";'+block+'})()');
 async function check(user,email='new@example.com',limited=false,sent=true){let calls=0,queries=0;const response=await run({DB:{prepare:()=>{queries++;return {bind:()=>({first:async()=>user})}}}},new Request('https://wellnest.services/api/_identity/resend'),async()=>({email}),/^[^\s@]+@[^\s@]+\.[^\s@]+$/,async()=>limited,async()=>{calls++;return sent},(status,error)=>Response.json({error},{status}),data=>Response.json(data));return {response,calls,queries};}
 test(file+': resend sends only for unconfirmed users without account mutation',async()=>{const r=await check({confirmed_at:null});assert.equal(r.calls,1);assert.equal(r.queries,1);assert.equal(r.response.status,200);});
 test(file+': unknown and confirmed email responses do not disclose accounts',async()=>{const a=await check(null),b=await check({confirmed_at:'2026-01-01'});assert.equal(a.calls+b.calls,0);assert.deepEqual(await a.response.json(),await b.response.json());});
 test(file+': invalid email and rate limit stop before sending',async()=>{assert.equal((await check(null,'bad')).response.status,422);const r=await check(null,'new@example.com',true);assert.equal(r.response.status,429);assert.equal(r.calls,0);assert.equal(r.queries,0);});
 test(file+': mail delivery failure is retryable',async()=>{assert.equal((await check({confirmed_at:null},undefined,false,false)).response.status,503);});
}
