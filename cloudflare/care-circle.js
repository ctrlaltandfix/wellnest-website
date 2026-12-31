import { REPORT_DOCUMENT_SOURCE, wnReportDocument } from './report-document.js';

// Browser helpers are appended to the existing dashboard bundle by the response transform.
export function contactFields(contact) {
 return [['Role',contact.role],['Categories',Array.isArray(contact.contactCategories)?contact.contactCategories.join(', '):''],['Practice / Business',contact.businessName],['Phone',contact.phone],['Email',contact.email],['Address',contact.address],['Emergency contact',contact.emerg||/emergency/i.test(contact.role||'')?'Yes':'No'],['Date of birth',contact.dob&&(contact.emerg||/emergency/i.test(contact.role||''))?new Date(contact.dob+'T00:00:00').toLocaleDateString('en-AU',{day:'numeric',month:'long',year:'numeric'}):''],['Notes',contact.notes],['Additional contacts',Array.isArray(contact.people)?contact.people.map(person=>[person?.name,person?.role,person?.phone,person?.email].map(value=>String(value||'').trim()).filter(Boolean).join(' · ')).filter(Boolean).join('\n'):'']];
}
function renderContactReport(contacts, contactFields, wnReportDocument) {
 // Emergency contacts first. (Inline functions only: this one's text is sent to the browser.)
 const urgent=contacts.filter(contact=>contactFields(contact).some(([label,value])=>label==='Emergency contact'&&value==='Yes'));
 return wnReportDocument({
  kind:'contacts',title:'Care Circle contact list',pair:true,
  count:contacts.length+' '+(contacts.length===1?'contact':'contacts'),
  date:new Date().toLocaleDateString('en-AU',{day:'numeric',month:'short',year:'numeric'}),
  items:[...urgent,...contacts.filter(contact=>!urgent.includes(contact))].map(contact=>({
   group:!urgent.length?'':urgent.includes(contact)?'Emergency contacts':'Other contacts',
   badge:'initials',heading:contact.name||'Contact',sub:contact.role||'',
   fields:contactFields(contact).filter(([label,value])=>value&&label!=='Role'&&!(label==='Emergency contact'&&value==='No'))
  })),
  footer:'Prepared with WellNest from the owner’s own records.'
 });
}
export function contactReport(contacts) {
 return renderContactReport(contacts,contactFields,wnReportDocument);
}
function WnContactPrint({contacts}) {
 const [status,setStatus]=K.useState('');
 return (0,$.jsxs)('div',{style:{position:'relative'},children:[(0,$.jsxs)('button',{type:'button',className:'db-btn-dark',disabled:!contacts.length,onClick:()=>{
  const popup=window.open('','_blank');
  if(!popup){setStatus('Allow the print window, then try again.');return;}
  popup.opener=null;popup.document.open();popup.document.write(contactReport(contacts));popup.document.close();
  setStatus('');
 },children:['Print contact list',(0,$.jsx)('span',{className:'db-btn-dark-circle','aria-hidden':true,children:(0,$.jsxs)('svg',{width:16,height:16,viewBox:'0 0 24 24',fill:'none',stroke:'currentColor',strokeWidth:2,strokeLinecap:'round',strokeLinejoin:'round',children:[(0,$.jsx)('path',{d:'M6 9V3h12v6 M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2'}),(0,$.jsx)('rect',{x:6,y:14,width:12,height:8}),(0,$.jsx)('path',{d:'M18 12h.01'})]})})]}),status&&(0,$.jsx)('p',{role:'status',className:'db-print-status',style:{position:'absolute',top:'100%',right:0,width:260,fontSize:13,zIndex:1},children:status})]});
}
function WnContactView({contact}) {
 const dialog=K.useRef(null),heading=K.useId();
 return (0,$.jsxs)($.Fragment,{children:[(0,$.jsx)('button',{type:'button',className:'db-btn-outline','aria-label':'View '+(contact.name||'contact'),onClick:()=>dialog.current?.showModal(),children:'View'}),(0,$.jsxs)('dialog',{ref:dialog,'aria-labelledby':heading,style:{width:'min(560px, calc(100vw - 32px))',maxHeight:'85vh',overflowY:'auto',padding:24,borderRadius:24,border:'1px solid var(--db-border-strong)',background:'var(--db-paper, #fff)',color:'var(--db-ink, #16392e)'},children:[(0,$.jsx)('h2',{id:heading,style:{marginTop:0,overflowWrap:'anywhere'},children:contact.name||'Contact'}),(0,$.jsx)('dl',{children:contactFields(contact).map(([label,value])=>(0,$.jsxs)('div',{style:{marginBottom:14},children:[(0,$.jsx)('dt',{style:{fontWeight:700},children:label}),(0,$.jsx)('dd',{style:{margin:0,whiteSpace:'pre-wrap',overflowWrap:'anywhere'},children:value||'Not provided'})]},label))}),(0,$.jsx)('button',{type:'button',autoFocus:true,className:'db-btn-outline',onClick:()=>dialog.current?.close(),children:'Close'})]})]});
}
const CONTACT_CLIENT_SOURCE = contactFields.toString().replace(/^function\s+[^ (]+/, 'function contactFields') +
 '\nconst contactReport = contacts => (' + renderContactReport.toString() + ')(contacts,contactFields,wnReportDocument);\n' +
 "function WnContactPrint({contacts}) {\n const [status,setStatus]=K.useState('');\n return (0,$.jsxs)('div',{style:{position:'relative'},children:[(0,$.jsxs)('button',{type:'button',className:'db-btn-dark',disabled:!contacts.length,onClick:()=>{\n  const popup=window.open('','_blank');\n  if(!popup){setStatus('Allow the print window, then try again.');return;}\n  popup.opener=null;popup.document.open();popup.document.write(contactReport(contacts));popup.document.close();\n  setStatus('');\n },children:['Print contact list',(0,$.jsx)('span',{className:'db-btn-dark-circle','aria-hidden':true,children:(0,$.jsxs)('svg',{width:16,height:16,viewBox:'0 0 24 24',fill:'none',stroke:'currentColor',strokeWidth:2,strokeLinecap:'round',strokeLinejoin:'round',children:[(0,$.jsx)('path',{d:'M6 9V3h12v6 M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2'}),(0,$.jsx)('rect',{x:6,y:14,width:12,height:8}),(0,$.jsx)('path',{d:'M18 12h.01'})]})})]}),status&&(0,$.jsx)('p',{role:'status',className:'db-print-status',style:{position:'absolute',top:'100%',right:0,width:260,fontSize:13,zIndex:1},children:status})]});\n}\nfunction WnContactView({contact}) {\n const dialog=K.useRef(null),heading=K.useId();\n return (0,$.jsxs)($.Fragment,{children:[(0,$.jsx)('button',{type:'button',className:'db-btn-outline','aria-label':'View '+(contact.name||'contact'),onClick:()=>dialog.current?.showModal(),children:'View'}),(0,$.jsxs)('dialog',{ref:dialog,'aria-labelledby':heading,style:{width:'min(560px, calc(100vw - 32px))',maxHeight:'85vh',overflowY:'auto',padding:24,borderRadius:24,border:'1px solid var(--db-border-strong)',background:'var(--db-paper, #fff)',color:'var(--db-ink, #16392e)'},children:[(0,$.jsx)('h2',{id:heading,style:{marginTop:0,overflowWrap:'anywhere'},children:contact.name||'Contact'}),(0,$.jsx)('dl',{children:contactFields(contact).map(([label,value])=>(0,$.jsxs)('div',{style:{marginBottom:14},children:[(0,$.jsx)('dt',{style:{fontWeight:700},children:label}),(0,$.jsx)('dd',{style:{margin:0,whiteSpace:'pre-wrap',overflowWrap:'anywhere'},children:value||'Not provided'})]},label))}),(0,$.jsx)('button',{type:'button',autoFocus:true,className:'db-btn-outline',onClick:()=>dialog.current?.close(),children:'Close'})]})]});\n}\n";
// Section labels ("contact types") chosen for a contact, using the app's own lookup (xe labels, Se legacy mapping).
const CONTACT_PEOPLE_SOURCE = String.raw`
function wnCleanPeople(people) {
 return (Array.isArray(people)?people:[]).map(person=>({id:person?.id||Math.random().toString(36).slice(2,10),name:String(person?.name||'').trim(),role:String(person?.role||'').trim(),phone:String(person?.phone||'').trim(),email:String(person?.email||'').trim()})).filter(person=>person.name||person.phone||person.email);
}
function WnContactPeople({value,onChange}) {
 const people=Array.isArray(value)?value:[];
 const update=(index,key,next)=>onChange(people.map((person,i)=>i===index?{...person,[key]:next}:person));
 const field=(index,person,key,label,type,placeholder)=>(0,$.jsxs)('label',{className:'wn-person-field',children:[(0,$.jsx)('span',{children:label}),(0,$.jsx)('input',{type,placeholder,value:person[key]||'',onChange:event=>update(index,key,event.target.value)})]});
 return (0,$.jsxs)('fieldset',{className:'db-field db-field-full wn-contact-people',children:[
  (0,$.jsx)('legend',{children:'Additional contacts'}),
  (0,$.jsx)('p',{className:'db-escripts-help',children:'People you deal with here, such as a case manager or claims officer.'}),
  people.map((person,index)=>(0,$.jsxs)('div',{className:'wn-person-card',children:[
   field(index,person,'name','Name','text','e.g. Sam Taylor'),
   field(index,person,'role','Role','text','e.g. Case manager'),
   field(index,person,'phone','Phone','tel','e.g. 13 00 00'),
   field(index,person,'email','Email','email','name@insurer.com.au'),
   (0,$.jsx)('button',{type:'button',className:'db-btn-outline wn-person-remove','aria-label':'Remove '+(person.name||'this person'),onClick:()=>onChange(people.filter((_,i)=>i!==index)),children:'Remove'})
  ]},person.id||index)),
  (0,$.jsx)('button',{type:'button',className:'db-btn-outline db-escript-add',onClick:()=>onChange([...people,{id:Math.random().toString(36).slice(2,10),name:'',role:'',phone:'',email:''}]),children:'+ Add person'}),
  (0,$.jsx)('style',{children:'.wn-contact-people{display:grid;gap:12px;border:0;padding:0;margin:0}.wn-contact-people legend{padding:0;margin-bottom:6px}.wn-person-card{display:grid;grid-template-columns:1fr 1fr;gap:10px 12px;padding:14px;border-radius:18px;border:1px solid rgba(127,127,127,.22)}.wn-person-field{display:grid;gap:6px;font-size:13px;font-weight:600}.wn-person-remove{justify-self:start;grid-column:1/-1}@media(max-width:620px){.wn-person-card{grid-template-columns:1fr}}'})
 ]});
}
function WnContactPeopleList({contact}) {
 if(!contact?.contactCategories?.includes?.('expenses')&&!(contact?.related_to||[]).includes('expenses'))return null;
 const people=wnCleanPeople(contact.people);
 if(!people.length)return null;
 return (0,$.jsx)('ul',{className:'db-record-note',style:{listStyle:'none',padding:0,display:'grid',gap:6},'aria-label':'Additional contacts',children:people.map(person=>(0,$.jsxs)('li',{style:{display:'flex',flexWrap:'wrap',alignItems:'center',gap:'4px 10px'},children:[(0,$.jsx)('strong',{children:person.name||'Contact'}),person.role&&(0,$.jsx)('span',{children:person.role}),person.phone&&(0,$.jsx)('a',{href:'tel:'+person.phone.replace(/\s+/g,''),style:{color:'inherit',fontWeight:700},children:person.phone}),person.email&&(0,$.jsx)('a',{href:'mailto:'+person.email,style:{color:'inherit'},children:person.email})]},person.id))});
}
`;
const CONTACT_TYPES_SOURCE = "function wnInitials(name) {\n const titles=/^(dr|doctor|prof|professor|assoc|a\\/prof|mr|mrs|ms|miss|mx|sr|sister|nurse)\\.?$/i;\n const words=String(name||'').trim().split(/\\s+/).filter(word=>/[\\p{L}\\p{N}]/u.test(word));\n const parts=words.length>1?words.filter((word,index)=>index===words.length-1||!titles.test(word)):words;\n const letter=word=>(word.match(/[\\p{L}\\p{N}]/u)||[''])[0];\n const result=parts.length>1?letter(parts[0])+letter(parts[parts.length-1]):letter(parts[0]||'');\n return (result||'C').toUpperCase();\n}\nfunction wnEmergencyFirst(contacts) {\n const urgent=contact=>!!(contact?.emerg||/emergency/i.test(String(contact?.role||'')));\n return [...contacts.filter(urgent),...contacts.filter(contact=>!urgent(contact))];\n}\nfunction wnContactTypes(contact) {\n const keys=[...(Array.isArray(contact?.contactCategories)?contact.contactCategories:[]),...Se(contact||{})];\n return [...new Set(keys)].map(key=>xe.find(([id])=>id===key)?.[1]).filter(Boolean);\n}\n";
export function careCircleSource(source) {
 if(source.includes('function WnContactView('))return source;
 const start=source.indexOf('function bt('),end=source.indexOf('var xt=',start);
 if(start<0||end<=start)return source;
 let section=source.slice(start,end);
 const actions='className:`db-record-actions`,children:[';
 const add='(0,$.jsxs)(`button`,{type:`button`,className:`db-btn-dark`,onClick:n,children:[`Add contact`,(0,$.jsx)(`span`,{className:`db-btn-dark-circle`,children:(0,$.jsx)(c,{size:15})})]})';
 if(section.split(actions).length!==2||!section.includes(add))return source;
 const title='children:[e.name,t&&(0,$.jsx)(`span`,{className:`db-chip`,style:{marginLeft:8,background:`#fde2d9`,color:`#b94327`},children:`Emergency`})]';
 if(section.split(title).length!==2)return source;
 section=section.replace(title,title.slice(0,-1)+',wnContactTypes(e).map(label=>(0,$.jsx)(`span`,{className:`db-chip`,style:{background:`#e3f3f8`,color:`#1f5a74`},children:label},label))]');
 const heading='(0,$.jsxs)(`h4`,{className:`db-record-title`,children:[e.name,t&&(0,$.jsx)(`span`,{className:`db-chip`,style:{marginLeft:8,';
 if(section.split(heading).length===2)section=section.replace(heading,'(0,$.jsxs)(`h4`,{className:`db-record-title`,style:{display:`flex`,flexWrap:`wrap`,alignItems:`center`,gap:8},children:[e.name,t&&(0,$.jsx)(`span`,{className:`db-chip`,style:{');
 const filter='l===`emergency`?e.emerg||String(e.role||``).toLowerCase().includes(`emergency`):String(e.role||``).toLowerCase().includes(l)';
 if(section.split(filter).length===2)section=section.replace(filter,filter.replace('String(e.role||``).toLowerCase().includes(l)','String(e.role||``).toLowerCase().includes(l)||l===`practitioner`&&wnContactTypes(e).includes(`GP`)'));
 const rows='d.map(e=>{let t=e.emerg||String(e.role||``).toLowerCase().includes(`emergency`);';
 if(section.split(rows).length===2)section=section.replace(rows,'wnEmergencyFirst('+rows.slice(0,1)+')'+rows.slice(1));
 section=section.replace('children:(e.name||`C`).slice(0,2).toUpperCase()','children:wnInitials(e.name)');
 const note='e.notes&&(0,$.jsx)(`p`,{className:`db-record-note`,children:e.notes})';
 if(section.split(note).length===2)section=section.replace(note,note+',(0,$.jsx)(WnContactPeopleList,{contact:e})');
 section=section.replace(actions,actions+'(0,$.jsx)(WnContactView,{contact:e}),').replace(add,'(0,$.jsxs)(`div`,{className:`db-care-circle-header-actions`,style:{display:`flex`,alignItems:`center`,gap:12,flexWrap:`wrap`},children:[(0,$.jsx)(WnContactPrint,{contacts:e}),'+add+']})');
 let out=source.slice(0,start)+section+source.slice(end);
 const checkbox='`Include on my Emergency Plan card`]})})';
 const dobField='(l.emerg||/emergency/i.test(l.role||``))&&(0,$.jsxs)(`div`,{className:`db-field`,children:[(0,$.jsx)(`label`,{htmlFor:`wn-contact-dob`,children:`Date of birth`}),(0,$.jsx)(`input`,{id:`wn-contact-dob`,type:`date`,max:J(),value:l.dob||``,onChange:e=>d(`dob`,e.target.value)})]})';
 const fields=[
  [checkbox, checkbox+','+dobField+',l.contactCategories.includes(`expenses`)&&(0,$.jsx)(WnContactPeople,{value:l.people,onChange:e=>d(`people`,e)})'],
  ['address:t.address||``,emerg:!!t.emerg,intensity:', 'address:t.address||``,emerg:!!t.emerg,dob:t.dob||``,people:Array.isArray(t.people)?t.people:[],intensity:'],
  ['address:t.address||``,emerg:!!t.emerg,conditions:', 'address:t.address||``,emerg:!!t.emerg,dob:t.emerg||/emergency/i.test(t.role||``)?t.dob||``:``,people:t.contactCategories?.includes(`expenses`)?wnCleanPeople(t.people):[],conditions:']
 ];
 if(fields.every(([before])=>out.split(before).length===2))for(const [before,after] of fields)out=out.replace(before,after);
 return out+'\n'+(source.includes('function wnReportDocument(')?'':REPORT_DOCUMENT_SOURCE+'\n')+CONTACT_CLIENT_SOURCE+'\n'+CONTACT_TYPES_SOURCE+CONTACT_PEOPLE_SOURCE;
}
