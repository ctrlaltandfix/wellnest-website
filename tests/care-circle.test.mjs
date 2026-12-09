import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {contactFields,contactReport,careCircleSource} from '../cloudflare/care-circle.js';
import worker from '../cloudflare/worker.js';
const original=readFileSync(new URL('../assets/dashboardbeta-calendar-20261107-wn2.js',import.meta.url),'utf8');
test('report includes full details and safely renders user text',()=>{
 const contact={name:'<script>alert(1)</script>',phone:'123',email:'a@example.test',address:'First\nSecond',notes:'<img onerror=alert(1)>',emerg:true,contactCategories:['GP','Family']};
 const html=contactReport([contact]);
 assert.ok(html.includes('&lt;script&gt;'));assert.ok(!html.includes('<script>'));assert.ok(!html.includes('<img'));
 for(const value of ['123','a@example.test','First\nSecond','GP, Family','Yes','Print / save as PDF'])assert.ok(html.includes(value));
 assert.equal(contactFields({})[6][1],'No');
});
test('production injects both controls, preserves other views and refreshes cache',async()=>{
 const env={ASSETS:{fetch:async request=>new Response(new URL(request.url).pathname.includes('dashboardbeta')?original:'&dosemerge=20261112',{headers:{'Content-Type':'application/javascript'}})}};
 const response=await worker.fetch(new Request('https://wellnest.services/assets/dashboardbeta-calendar-20261107-wn2.js'),env);
 const source=await response.text();
 for(const text of ['WnContactView,{contact:e}','WnContactPrint,{contacts:e}','function WnAppointmentView(','function WnContactView(','disabled:!contacts.length'])assert.ok(source.includes(text),text);
 execFileSync(process.execPath,['--check','--input-type=module'],{input:source});
 assert.equal(careCircleSource(source),source);
 const entry=await worker.fetch(new Request('https://wellnest.services/assets/index-calendar-20261117-wn3.js'),env);
 assert.match(await entry.text(),/carecircle=20261116/);
});

test('care circle list shows each contact type chosen for the contact', async () => {
 const {careCircleSource}=await import('../cloudflare/care-circle.js');
 const {readFileSync}=await import('node:fs');
 const vm=await import('node:vm');
 const src=careCircleSource(readFileSync(new URL('../assets/dashboardbeta-calendar-20261107-wn2.js',import.meta.url),'utf8'));
 const pick=(start,end)=>src.slice(src.indexOf(start),src.indexOf(end,src.indexOf(start)));
 const code=[pick('xe=[','function Se('),pick('function Se(','function Ce('),pick('function bt(','var xt='),pick('function wnContactTypes(','\n}\n')+'\n}\n'].join(';\n');
 const jsx=(type,props)=>({type,...props});
 const ctx=vm.createContext({$:{jsx,jsxs:jsx,Fragment:'fragment'},K:{useState:v=>[v,()=>{}]},WnContactView:()=>null,WnContactPrint:()=>null,F:'F',c:'c',i:'i',o:'o',r:'r',W:'W',ue:'ue'});
 vm.runInContext('var '+code.replace(/^xe=/,'xe=')+';this.bt=bt;this.types=wnContactTypes;',ctx);
 assert.deepEqual([...ctx.types({contactCategories:['meds','asthma']})],['Medications','Asthma']);
 assert.deepEqual([...ctx.types({conditions:['Chronic Pain']})],['Chronic Pain']);
 const text=JSON.stringify(ctx.bt({contacts:[{id:'1',name:'Dr Lee',contactCategories:['meds']},{id:'2',name:'Physio',conditions:['Chronic Pain']}],onBack(){},onAdd(){},onEdit(){},onDelete(){}}));
 assert.match(text,/"children":"Medications"/);
 assert.match(text,/"children":"Chronic Pain"/);
 assert.deepEqual([...ctx.types({contactCategories:['gp']})],['GP']);
 assert.deepEqual([...ctx.types({contactCategories:['reflection']})],['Psychiatry']);
 assert.deepEqual([...ctx.types({conditions:['Reflection']})],['Psychiatry'],'older contacts saved as Reflection still match');
 assert.ok(src.includes('xe=[[`gp`,`GP`],'));
 assert.ok(src.includes('l===`practitioner`&&wnContactTypes(e).includes(`GP`)'));
});
