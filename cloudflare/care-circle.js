import { REPORT_DOCUMENT_SOURCE, wnReportDocument } from './report-document.js';

// Browser helpers are appended to the existing dashboard bundle by the response transform.
export function contactFields(contact) {
 return [['Role',contact.role],['Categories',Array.isArray(contact.contactCategories)?contact.contactCategories.join(', '):''],['Practice / Business',contact.businessName],['Phone',contact.phone],['Email',contact.email],['Address',contact.address],['Emergency contact',contact.emerg||/emergency/i.test(contact.role||'')?'Yes':'No'],['Date of birth',contact.dob&&(contact.emerg||/emergency/i.test(contact.role||''))?new Date(contact.dob+'T00:00:00').toLocaleDateString('en-AU',{day:'numeric',month:'long',year:'numeric'}):''],['Notes',contact.notes]];
}
function renderContactReport(contacts, contactFields, wnReportDocument) {
 return wnReportDocument({
  title:'Care Circle contact list',
  count:contacts.length+' '+(contacts.length===1?'contact':'contacts'),
  date:new Date().toLocaleDateString('en-AU'),
  items:contacts.map(contact=>({
   heading:contact.name||'Contact',
   fields:contactFields(contact).filter(([,value])=>value)
  }))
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
 section=section.replace(actions,actions+'(0,$.jsx)(WnContactView,{contact:e}),').replace(add,'(0,$.jsxs)(`div`,{className:`db-care-circle-header-actions`,style:{display:`flex`,alignItems:`center`,gap:12,flexWrap:`wrap`},children:[(0,$.jsx)(WnContactPrint,{contacts:e}),'+add+']})');
 let out=source.slice(0,start)+section+source.slice(end);
 const checkbox='`Include on my Emergency Plan card`]})})';
 const dobField='(l.emerg||/emergency/i.test(l.role||``))&&(0,$.jsxs)(`div`,{className:`db-field`,children:[(0,$.jsx)(`label`,{htmlFor:`wn-contact-dob`,children:`Date of birth`}),(0,$.jsx)(`input`,{id:`wn-contact-dob`,type:`date`,max:J(),value:l.dob||``,onChange:e=>d(`dob`,e.target.value)})]})';
 const fields=[
  [checkbox, checkbox+','+dobField],
  ['address:t.address||``,emerg:!!t.emerg,intensity:', 'address:t.address||``,emerg:!!t.emerg,dob:t.dob||``,intensity:'],
  ['address:t.address||``,emerg:!!t.emerg,conditions:', 'address:t.address||``,emerg:!!t.emerg,dob:t.emerg||/emergency/i.test(t.role||``)?t.dob||``:``,conditions:']
 ];
 if(fields.every(([before])=>out.split(before).length===2))for(const [before,after] of fields)out=out.replace(before,after);
 return out+'\n'+(source.includes('const wnReportDocument =')?'':REPORT_DOCUMENT_SOURCE+'\n')+CONTACT_CLIENT_SOURCE+'\n'+CONTACT_TYPES_SOURCE;
}
