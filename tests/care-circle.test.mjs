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
 const code=[pick('xe=[','function Se('),pick('function Se(','function Ce('),pick('function bt(','var xt='),pick('function wnInitials(','function wnEmergencyFirst(')+pick('function wnEmergencyFirst(','function wnContactTypes(')+pick('function wnContactTypes(','\n}\n')+'\n}\n'].join(';\n');
 const jsx=(type,props)=>({type,...props});
 const ctx=vm.createContext({$:{jsx,jsxs:jsx,Fragment:'fragment'},K:{useState:v=>[v,()=>{}]},WnContactView:()=>null,WnContactPrint:()=>null,WnContactPeopleList:()=>null,F:'F',c:'c',i:'i',o:'o',r:'r',W:'W',ue:'ue'});
 vm.runInContext('var '+code.replace(/^xe=/,'xe=')+';this.bt=bt;this.types=wnContactTypes;',ctx);
 assert.deepEqual([...ctx.types({contactCategories:['meds','asthma']})],['Medications','Asthma']);
 assert.deepEqual([...ctx.types({conditions:['Chronic Pain']})],['Chronic Pain']);
 const text=JSON.stringify(ctx.bt({contacts:[{id:'1',name:'Dr Lee',contactCategories:['meds']},{id:'2',name:'Physio',conditions:['Chronic Pain']},{id:'3',name:'Mum',emerg:true},{id:'4',name:'Ambo',role:'Emergency contact'}],onBack(){},onAdd(){},onEdit(){},onDelete(){}}));
 const order=['Mum','Ambo','Dr Lee','Physio'].map(name=>text.indexOf('"children":["'+name));
 assert.ok(order.every(i=>i>0)&&order.every((v,i)=>i===0||v>order[i-1]),'emergency contacts first, others keep their order');
 assert.match(text,/"children":"Medications"/);
 assert.match(text,/"children":"Chronic Pain"/);
 assert.deepEqual([...ctx.types({contactCategories:['gp']})],['GP']);
 assert.deepEqual([...ctx.types({contactCategories:['reflection']})],['Psychiatry']);
 assert.deepEqual([...ctx.types({conditions:['Reflection']})],['Psychiatry'],'older contacts saved as Reflection still match');
 assert.ok(src.includes('xe=[[`gp`,`GP`],'));
 assert.ok(src.includes('l===`practitioner`&&wnContactTypes(e).includes(`GP`)'));
});

test('emergency contacts have a date of birth field, saved and shown only for emergency contacts', async () => {
 const {careCircleSource,contactFields}=await import('../cloudflare/care-circle.js');
 const {readFileSync}=await import('node:fs');
 const src=careCircleSource(readFileSync(new URL('../assets/dashboardbeta-calendar-20261107-wn2.js',import.meta.url),'utf8'));
 assert.ok(src.includes('(l.emerg||/emergency/i.test(l.role||``))&&(0,$.jsxs)(`div`,{className:`db-field`,children:[(0,$.jsx)(`label`,{htmlFor:`wn-contact-dob`'));
 assert.ok(src.includes('dob:t.emerg||/emergency/i.test(t.role||``)?t.dob||``:``,'));
 assert.ok(src.includes('emerg:!!t.emerg,dob:t.dob||``,'));
 const dob=fields=>Object.fromEntries(fields)['Date of birth'];
 assert.equal(dob(contactFields({name:'Mum',emerg:true,dob:'1958-04-21'})),'21 April 1958');
 assert.equal(dob(contactFields({name:'GP',dob:'1958-04-21'})),'');
});

test('contact badge uses first-name and last-name initials, skipping titles', async () => {
 const {careCircleSource}=await import('../cloudflare/care-circle.js');
 const {readFileSync}=await import('node:fs');
 const src=careCircleSource(readFileSync(new URL('../assets/dashboardbeta-calendar-20261107-wn2.js',import.meta.url),'utf8'));
 assert.ok(src.includes('children:wnInitials(e.name)'));
 assert.ok(!src.slice(src.indexOf('function bt('),src.indexOf('var xt=')).includes('.slice(0,2).toUpperCase()'));
 const i=src.indexOf('function wnInitials(');
 const initials=new Function(src.slice(i,src.indexOf('\n}\n',i)+2)+';return wnInitials')();
 assert.equal(initials('Dr Andrew Patterson'),'AP');
 assert.equal(initials('Neil Smith'),'NS');
 assert.equal(initials('Prof Mary Ann Jones'),'MJ');
 assert.equal(initials('Mum'),'M');
 assert.equal(initials(''),'C');
});

test('expenses contacts can hold additional individual people', async () => {
 const {careCircleSource,contactFields}=await import('../cloudflare/care-circle.js');
 const {readFileSync}=await import('node:fs');
 const vm=await import('node:vm');
 const src=careCircleSource(readFileSync(new URL('../assets/dashboardbeta-calendar-20261107-wn2.js',import.meta.url),'utf8'));
 assert.ok(src.includes('l.contactCategories.includes(`expenses`)&&(0,$.jsx)(WnContactPeople,{value:l.people,onChange:e=>d(`people`,e)})'));
 assert.ok(src.includes('people:t.contactCategories?.includes(`expenses`)?wnCleanPeople(t.people):[]'));
 assert.ok(src.includes(',(0,$.jsx)(WnContactPeopleList,{contact:e})'));
 const start=src.indexOf('function wnCleanPeople(');
 const jsx=(type,props)=>({type,...props});
 const ctx=vm.createContext({$:{jsx,jsxs:jsx}});
 vm.runInContext(src.slice(start,src.indexOf('`;',start)>0?src.length:src.length)+';this.clean=wnCleanPeople;this.List=WnContactPeopleList;',ctx);
 const people=[{name:' Sam Taylor ',role:'Case manager',phone:'13 00 00'},{name:'',phone:'',email:''}];
 assert.equal(ctx.clean(people).length,1);
 assert.equal(ctx.clean(people)[0].name,'Sam Taylor');
 assert.equal(ctx.List({contact:{name:'GP',people}}),null,'only for expenses contacts');
 assert.match(JSON.stringify(ctx.List({contact:{contactCategories:['expenses'],people}})),/Sam Taylor/);
 const fields=Object.fromEntries(contactFields({name:'HCF',people}));
 assert.equal(fields['Additional contacts'],'Sam Taylor · Case manager · 13 00 00');
});
