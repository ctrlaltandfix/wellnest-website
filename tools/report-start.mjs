import { SIGNUP } from './trial-links.mjs';

// Cloudflare serves both prerendered HTML and the compiled application.
// Limit each change to a known component and fail loudly if its boundary moves.
const kinds = {
  pain: {
    title: 'Pain diary', prompts: ['Daily impact', 'What helped', 'Question for my GP'],
    example: [['Pain severity', '6/10'], ['Location', 'Left wrist'], ['Daily impact', 'I had to stop cooking after five minutes.']]
  },
  asthma: {
    title: 'Asthma diary', prompts: ['Activity at the time', 'Sleep disruption', 'Question for my GP'],
    example: [['Symptoms', 'Wheezing'], ['Possible trigger', 'Dust'], ['Activity at the time', 'Sorting boxes in the garage.']]
  },
  seizure: {
    title: 'Seizure diary', prompts: ['Witness notes', 'Before the event', 'Question for my GP'],
    example: [['Duration', '45 seconds'], ['Witness notes', 'I stopped speaking mid-sentence.'], ['Recovery', 'Felt tired afterwards.']]
  }
};
// Keep the introduction tied to the route the visitor followed. Switching
// tabs inside the form must not change the height of the page above it.
const guideIntros = {
  asthma: {
    title: kinds.asthma.title,
    description: 'Record symptoms, a peak flow reading or a possible trigger. Add a note about what you were doing or how you slept.'
  },
  seizure: {
    title: kinds.seizure.title,
    description: 'Note the type of event, how long it lasted and how you felt afterwards. You can include what a witness saw.'
  }
};
const routeKinds = {
  'asthma-tracker':'asthma', 'asthma-action-plan-guide':'asthma',
  'seizure-diary':'seizure', 'seizure-first-aid-and-diary':'seizure',
  'crps-tracker':'pain', 'fibromyalgia-tracker':'pain',
  'symptom-tracker-app':'', 'chronic-illness-tracker':'', 'free-tools':''
};
const pages = {
  AsthmaTracker:'asthma', AsthmaActionPlanGuide:'asthma',
  SeizureDiary:'seizure', SeizureFirstAidAndDiary:'seizure',
  CrpsTracker:'pain', FibromyalgiaTracker:'pain',
  SymptomTrackerApp:'', ChronicIllnessTracker:'', FreeTools:''
};
const root = '/chronic-pain-diary';
const preview = kind => root + (kind ? '?tracker=' + kind : '') + '#wd-workspace';

function replaceOnce(text, before, after) {
  const at = text.indexOf(before);
  if (at < 0 || at !== text.lastIndexOf(before)) throw Error('Check preview boundary ' + before.slice(0,75));
  return text.replace(before, () => after);
}

function links(text, slug, app) {
  // Leave the main trial, pricing, medication and product tour actions alone.
  if (app || slug === 'index' || slug === '404') {
    for (const [kind, old, label] of [
      ['pain', 'Start a pain diary free', 'Try the pain diary'],
      ['asthma', 'Track asthma free', 'Try the asthma diary'],
      ['seizure', 'Start a seizure diary free', 'Try the seizure diary']
    ]) {
      const action = (url, name) => app
        ? 'className:"hb-fc-btn",href:"'+url+'",onClick:()=>q_("hero_cta_click",{placement:"preview"}),children:["'+name+'"'
        : 'class="hb-fc-btn" href="'+url+'">'+name;
      text = replaceOnce(text, action('/pricing', old), action(preview(kind), label));
    }
  }
  if (!app) {
    if (!Object.hasOwn(routeKinds, slug)) return text;
    const destination = preview(routeKinds[slug]);
    return text.replace(/<a\b[^>]*href="\/chronic-pain-diary(?:\?tracker=(?:pain|asthma|seizure))?"[^>]*>[^<]*/g, tag => {
      if (!/cp-hero-demo|btn-secondary|wn-free-tool-card|Try the interactive preview|Try the free seizure diary report preview|Try the (asthma|seizure) report preview|Try a free sample report|Try the free health report preview|Create a sample report/.test(tag)) return tag;
      return tag.replace(/href="[^"]+"/, 'href="' + destination + '"');
    });
  }
  // Both public guide components call Sv with the page's own name. Scope
  // new targets to this list so non-diary tools retain their own destination.
  const lookup = JSON.stringify(Object.fromEntries(Object.entries(pages).map(([name,kind]) => [name, preview(kind)])));
  text = replaceOnce(text, 'function Sv(e){let t=bv[e]', 'const wnPreviewLinks='+lookup+';function Sv(e){if(wnPreviewLinks[e])return wnPreviewLinks[e];let t=bv[e]');
  for (const suffix of ['className:`btn-secondary`,children:`Try a no-signup preview`', 'children:`Try the interactive preview`']) {
    const target = 'href:`/chronic-pain-diary`,' + suffix;
    if (text.split(target).length !== 3) throw Error('Check shared preview actions');
    text = text.replaceAll(target, 'href:wnPreviewLinks[e]||`/chronic-pain-diary`,' + suffix);
  }
  for (const [marker, kind] of [
    ['onClick:()=>m(`demo`,`condition_screenshots`)', ''],
    ['label:`Try the free seizure diary report preview`', 'seizure'],
    ['label:`Try the free health report preview`', ''],
    ['label:`Create a sample report`', ''],
    ['title:`Interactive report preview`', '']
  ]) {
    text = replaceOnce(text, 'href:`/chronic-pain-diary`,'+marker, 'href:`'+preview(kind)+'`,'+marker);
  }
  return text;
}

// Generate subject-only email links at build time. No diary state,
// account details, current URL or analytics data are available here.
const email = 'admin@wellnest.services';
const compose = subject => 'mailto:' + email + '?subject=' + encodeURIComponent('WellNest ' + subject);
const topics = ['Adding an entry', 'Saving the PDF', 'Page layout', 'Other idea'];
const caution = 'Please leave out names, health details, screenshots and reports.';
const feedback = `
  <summary>Need help or want to give feedback?</summary>
  <div class="wn-help-content">
    <p><strong>To start,</strong> add one note under “Add details” or choose a reading. The example stays separate.</p>
    <p><strong>To save,</strong> select “Download my PDF” and look for WellNest-diary-entry.pdf in your downloads.</p>
    <p>Choose a topic to email WellNest. ${caution}</p>
    <div class="wn-help-links">${topics.map(topic =>
      '<a href="' + compose('preview - ' + topic) + '">' + topic + '</a>').join('')}</div>
    <small>Or email ${email}</small>
  </div>`;

// Expose a contact option in the signed-in footer as well. The disclosure
// gives visitors the privacy reminder before they choose to open their mail app.
export function dashboardFeedback(text) {
  const home = '(0,$.jsx)(`a`,{href:`/`,style:{color:`inherit`},children:`Home`})';
  const privacy = '(0,$.jsx)(`a`,{href:`/PrivacyPolicy`,style:{color:`inherit`},children:`Privacy Policy`})';
  const pair = '(0,$.jsxs)(`div`,{style:{display:`flex`,gap:18},children:[' + home + ',' + privacy + ']})';
  const feedback = '(0,$.jsxs)("details",{className:"wn-dashboard-feedback",style:{maxWidth:"30rem",fontSize:14,lineHeight:1.5,overflowWrap:"anywhere",color:"var(--db-ink)"},children:[' +
    '(0,$.jsx)("summary",{style:{cursor:"pointer",fontWeight:650,padding:"12px 0"},children:"Give feedback"}),' +
    '(0,$.jsx)("p",{children:' + JSON.stringify('What could we make easier to use? ' + caution) + '}),' +
    '(0,$.jsx)("a",{style:{display:"inline-block",color:"inherit",padding:"12px 0",textDecoration:"underline"},href:' +
    JSON.stringify(compose('dashboard feedback')) + ',children:"Email ' + email + '"})]})';
  return replaceOnce(text, pair, pair + ',' + feedback);
}

// These examples are display-only. They never enter form state, URLs or PDFs.
function example({title,example}) {
  return '<summary>See a filled '+title.toLowerCase()+' example</summary>' +
    '<div class="wn-example-sheet"><strong>Fictional example</strong><dl>' +
    example.map(([label, value]) => '<div><dt>'+label+'</dt><dd>'+value+'</dd></div>').join('') +
    '</dl><p>These details stay out of your PDF.</p></div>';
}

// The link is fixed at build time. Only the visibility check needs to know
// whether there's an entry. Preserve the unsaved preview in the original tab.
const previewDiary = '(0,R.jsxs)("div",{className:"wn-preview-diary",children:[' +
  '(0,R.jsx)("h4",{children:"Keep a diary between visits"}),' +
  '(0,R.jsx)("p",{children:"Start fresh with 30 days of Premium. No card needed."}),' +
  '(0,R.jsx)("a",' + JSON.stringify({
    href: SIGNUP, 'data-wn-trial': '/pricing', target: '_blank',
    rel: 'noopener noreferrer', referrerPolicy: 'no-referrer',
    'aria-label': 'Start a free diary (opens in a new tab)', children: 'Start a free diary ↗'
  }) + '),' +
  '(0,R.jsx)("p",{children:"Your entry stays in this tab and won’t transfer to your account."})]})';
const previewDiaryCss = `
.wn-preview-diary{margin-top:16px;padding:18px;border-radius:22px;background:var(--cream,#f5faf3);color:var(--deep,#0f2d26);overflow-wrap:anywhere}
.wn-preview-diary h4{margin:0;color:inherit;font-size:18px;line-height:1.4;font-weight:800;letter-spacing:-.03em}
.wn-preview-diary p{margin:8px 0 0;color:inherit;font-size:15.5px;line-height:1.45}
.wn-preview-diary a{display:flex;align-items:center;justify-content:center;box-sizing:border-box;margin-top:12px;min-height:46px;padding:9px 16px;border-radius:24px;background:var(--deep,#0f2d26);color:var(--lime,#dcfa97);font-size:16px;font-weight:700;text-align:center;text-decoration:none}
.wn-preview-diary a:hover{background:#1b4a3e}
.wn-preview-diary a:focus-visible{outline:3px solid #1c5fd6;outline-offset:3px}
`;

// Serialised as a client component in the existing React build. Controlled
// values are escaped by React. Keep a separate prompt choice in each tab.
function extraDetail(jsx, kind, prompts, values, setFields) {
  const choice = values.prompt || '';
  const custom = choice === 'Other';
  const answer = values.customValue || '';
  const label = values.customLabel || '';
  const hasInput = Boolean(answer || label);
  function field(key, caption, value, limit, edit) {
    const id = 'demo-' + kind + '-' + key;
    return jsx('label', { className:'demo-editor-label', htmlFor:id, children:[
      caption, jsx('input', { id, type:'text', autoComplete:'off', maxLength:limit, value,
        onChange:event => edit(event.target.value) })
    ]}, key);
  }
  const buttons = [...prompts, 'Other'].map(name => jsx('button', {
    type:'button', 'aria-pressed':choice === name, disabled:hasInput,
    onClick:() => setFields({prompt:choice === name ? '' : name}), children:name
  },name));
  return jsx('div', { className:'wn-prompt', children:[
    jsx('span', {children:'Add one detail for your visit (optional)'}),
    jsx('div', {className:'wn-prompt-options',role:'group','aria-label':'Extra detail', children:buttons}),
    custom && field('customLabel','Field name',label,32, customLabel => setFields({customLabel})),
    choice && field('customValue',custom ? 'Field value' : choice,answer,100, customValue => {
      // A suggestion alone is never an entry. Only add its label alongside an answer.
      setFields(custom ? {customValue} : {customValue, customLabel:customValue.trim() ? choice : ''});
    }),
    hasInput && jsx('small',{children:'Clear this extra detail to choose another prompt.'})
  ]});
}

// Short paragraphs in place of long blocks. The date is shown once, at the
// top of the entry. Privacy and medical facts keep their full meaning.
const notes = [
  'Fill in only what you want in the PDF.',
  'Your notes are processed in this browser tab. They are not uploaded to WellNest or sent in analytics. On a shared computer, avoid entering identifying details.'
];
const oldHint = 'Enter at least one field or select a slider reading to enable PDF download.';
const newHint = 'To download, add a note or choose a reading.';
const about = 'WellNest is a record-keeping and organisation tool, not a diagnostic service, medical device or emergency monitoring system.';
const contents = 'The PDF contains information you choose to enter on this page; it is not a verified clinical record. Clear the entry before leaving a shared device.';
const emergency = 'In an Australian emergency, call 000. ';
function readable(text, app) {
  const [before, after] = ['The fields start blank. Enter only what you want in the PDF for ',
    '. The information is processed in this browser tab and is not uploaded to WellNest or sent in analytics. Avoid entering identifying details on a shared computer.'];
  const small = about + ' ' + contents + ' ' + emergency;
  if (app) {
    const p = (name, value) => '(0,R.jsx)(`p`,{className:`' + name + '`,children:`' + value + '`}),';
    text = replaceOnce(text, '(0,R.jsxs)(`p`,{className:`demo-custom-note`,children:[`' + before + '`,(0,R.jsx)(`strong`,{children:C.selectedDay}),`' + after + '`]}),',
      notes.map(value => p('demo-custom-note', value)).join(''));
    text = replaceOnce(text, '(0,R.jsxs)(`legend`,{children:[C.selectedDay,` · Today\'s entry`]})', '(0,R.jsx)(`legend`,{children:`Your notes`})');
    text = replaceOnce(text, '(0,R.jsxs)(`p`,{className:`demo-disclaimer`,children:[`' + small, p('demo-disclaimer', about) + p('demo-disclaimer', contents) +
      '(0,R.jsxs)(`p`,{className:`demo-disclaimer`,children:[`' + emergency);
  } else {
    const p = (name, value) => '<p class="' + name + '">' + value + '</p>';
    text = replaceOnce(text, '<p class="demo-custom-note">' + before + '<strong>Loading local date…</strong>' + after + '</p>',
      notes.map(value => p('demo-custom-note', value)).join(''));
    text = replaceOnce(text, '<legend>Loading local date…<!-- --> · Today&#x27;s entry</legend>', '<legend>Your notes</legend>');
    text = replaceOnce(text, '<p class="demo-disclaimer">' + small, p('demo-disclaimer', about) + p('demo-disclaimer', contents) + '<p class="demo-disclaimer">' + emergency);
  }
  return replaceOnce(text, oldHint, newHint);
}

function editor(text, app) {
  const examples = Object.fromEntries(Object.entries(kinds).map(([key, item]) => [key, example(item)]));
  const prompts = Object.fromEntries(Object.entries(kinds).map(([key,item]) => [key, item.prompts]));
  // The resting state is always blank. Viewing an example does not unlock
  // the download button. Keep the app's date, field limits and validation.
  if (app) {
    // Only the anonymous diary uses this layout. Keep jsPDF lazy and leave
    // the dashboard's multi-entry generator and sharing flow alone.
    text = replaceOnce(text,
      'Av(()=>import(`./wellnestreport-822f2d5f-calendar-20261204-wn3.js`),__vite__mapDeps([0,1,2]))',
      'Av(()=>import("./wn-diary-entry.js"),__vite__mapDeps([1,2]))');
    text = replaceOnce(text, 'await n(r(e,S,b,t,x)),_(!0)', 'await n(r(e,S,b,t,x),e),_(!0)');
    text = replaceOnce(text, 'Preparing sample…', 'Preparing PDF…');
    text = replaceOnce(text, 'Could not create sample PDF', 'Could not create diary PDF');
    text = replaceOnce(text, 'className:`demo-tab demo-tab-${t}`,onClick:()=>w(t)',
      'className:`demo-tab demo-tab-${t}`,disabled:d,onClick:()=>w(t)');
    // The main text already shows symptoms, pain notes or recovery.
    text = replaceOnce(text, '![`notes`,`recovery`].includes(e.key)',
      '![`notes`,`symptoms`,`recovery`].includes(e.key)');
    text = replaceOnce(text, 'function Mv(){',
      'const wnExamples='+JSON.stringify(examples)+',wnPrompts='+JSON.stringify(prompts)+';'+
      'const wnIntros='+JSON.stringify(guideIntros)+';function wnGuideIntro(){return wnIntros[Cv(typeof window==="undefined"?"":window.location.search)]}'+
      extraDetail.toString()+';function Mv(){const wnIntro=wnGuideIntro();');
    // Only adjust the demo's display copy for the two allowlisted deep links.
    // Preserve its canonical path and the indexed chronic pain introduction.
    text = replaceOnce(text, 'document.title=t.title;',
      'if(e==="Demo"&&wnGuideIntro()){const intro=wnGuideIntro();t={...t,title:intro.title+" & free PDF | WellNest",description:intro.description}}document.title=t.title;');
    text = replaceOnce(text, '` FREE CHRONIC PAIN DIARY`', 'wnIntro?" WELLNEST / FREE PDF":` FREE CHRONIC PAIN DIARY`');
    text = replaceOnce(text, 'children:`See how WellNest, a chronic pain tracker and health diary,',
      'children:wnIntro?wnIntro.description:`See how WellNest, a chronic pain tracker and health diary,');
    text = replaceOnce(text,
      '(0,R.jsx)(`p`,{className:`demo-empty`,children:`Your entry is empty. Choose a reading with the slider or fill out any field below to preview your report.`})',
      '(0,R.jsx)("details",{className:"wn-example",dangerouslySetInnerHTML:{__html:wnExamples[e]}},e)');
    // Use the same tab-specific state and reset semantics as the existing
    // text fields. The exporter only sees its known customLabel/value keys.
    text = replaceOnce(text, 'className:`demo-editor-grid`,children:cv(e).map(',
      'className:`demo-editor-grid`,children:cv(e).filter(t=>!t.key.startsWith("custom")).map(');
    text = replaceOnce(text,
      '})]},t.key))})]}),(0,R.jsx)(`p`,{className:`demo-note`,children:`Add an extra field only if both its name and value are entered.`})',
      '})]},t.key))}),extraDetail(R.jsx,e,wnPrompts[e],x,delta=>{_(!1);h("");c(prev=>({...prev,[e]:{...prev[e],...delta}}))})]})');
    text = replaceOnce(text, 'let e=yv(`demo_share`);', 'let e=yv(`demo_share`).replace("chronic-pain-diary.html?", "chronic-pain-diary?")+"#wd-workspace";');
    text = replaceOnce(text, 'method:t,placement:`after_sample_report`', 'method:t,placement:g?`after_sample_report`:`blank_preview`');
    const readyHover = '.demo-report-ready a:hover{background:#26613f}';
    text = replaceOnce(text, readyHover, readyHover + previewDiaryCss);
    text = replaceOnce(text, 'g&&(0,R.jsxs)(R.Fragment,{children:[(0,R.jsxs)(`div`,{className:`demo-report-ready`',
      '!g&&C.hasData&&!C.hasIncompleteExtraField&&' + previewDiary + ',' +
      '!g&&(0,R.jsx)("details",{className:"wn-preview-help",dangerouslySetInnerHTML:{__html:' + JSON.stringify(feedback) + '}}),' +
      '!g&&(0,R.jsxs)("div",{className:"demo-share-public",children:[(0,R.jsx)("p",{children:"Send someone a blank copy. Your notes, readings and chosen diary are not shared."}),(0,R.jsx)("button",{type:"button",onClick:ne,children:"Share blank tool →"}),v&&(0,R.jsx)("p",{role:"status",children:v})]}),g&&(0,R.jsxs)(R.Fragment,{children:[(0,R.jsxs)(`div`,{className:`demo-report-ready`');
    text = replaceOnce(text, 'className:`demo-subtitle`,children:[`One blank entry dated from your computer: `,(0,R.jsx)(`strong`,{children:C.selectedDay}),`. No earlier dates or example readings will be added to your report.`]',
      'className:`demo-subtitle`,children:[(0,R.jsx)(`strong`,{children:C.selectedDay}),` · Only your entries go into the PDF.`]');
  } else {
    text = replaceOnce(text, '<p class="demo-empty">Your entry is empty. Choose a reading with the slider or fill out any field below to preview your report.</p>',
      '<details class="wn-example">'+examples.pain+'</details>');
    const hint = newHint + '</p>';
    text = replaceOnce(text, hint, hint + '<details class="wn-preview-help">' + feedback + '</details>');
    const fields = text.match(/<label class="demo-editor-label" for="demo-pain-customLabel">[^]*?<\/label><label class="demo-editor-label" for="demo-pain-customValue">[^]*?<\/label><\/div><\/fieldset><p class="demo-note">Add an extra field only if both its name and value are entered\.<\/p>/)?.[0];
    if (!fields || fields.length > 900) throw Error('Check optional diary fields');
    text = replaceOnce(text, fields, '</div><div class="wn-prompt"><span>Add one detail for your visit (optional)</span><div class="wn-prompt-options" role="group" aria-label="Extra detail">'+
      [...prompts.pain,'Other'].map(p => '<button type="button" disabled aria-pressed="false">'+p+'</button>').join('')+'</div></div></fieldset>');
    text = replaceOnce(text, 'One blank entry dated from your computer: <strong>Loading local date…</strong>. No earlier dates or example readings will be added to your report.', '<strong>Loading local date…</strong> · Only your entries go into the PDF.');
  }
  return text;
}

export function reportStart(text, file, app) {
  const slug = file.replace(/(?:\/index)?\.html$/, '');
  text = links(text, slug, app);
  if (!app && slug !== 'chronic-pain-diary') return text;
  text = replaceOnce(text, 'Download sample PDF', 'Download my PDF');
  const copy = [
    ['Start with one entry.', 'One entry. '],
    ['See the bigger picture.', 'A PDF for your visit.'],
    ['Choose pain, asthma or seizure tracking. Your fields start blank, and your report only includes what you enter. Nothing is saved to an account or uploaded.',
      'Choose a diary and add a reading or a note. Your entry stays in this tab. No account needed.'],
    ['See how your pain diary becomes an appointment summary','Pain diary'],
    ["Start with today's date. Add a pain reading or your own notes to create a free report.",'Record where it hurt and what changed in your day.'],
    ["Customize your sample report — today's entry",'Add details (optional)'],
    ['What your report can organise','Your free PDF'],
    ['This free PDF uses the same visual style as WellNest dashboard reports. No fictional records are added automatically.',
      'One entry is free without signing up. Premium lets you export dated reports from your saved diary.'],
    // The scale already says “Not selected” beside its label.
    ['No reading selected. Tap or click anywhere on the scale (including the middle), or use the arrow keys to select a reading. Nothing is added to your PDF until you choose.', 'Tap the scale or use the arrow keys. You can also download a note without a reading.']
  ];
  for (const [before, after] of copy) {
    const encode = value => app ? value : value.replaceAll("'",'&#x27;');
    text = text.replaceAll(encode(before), encode(after));
  }
  if (app) {
    text = replaceOnce(text, "headline:`Keep today's symptoms and peak-flow reading in one place`", 'headline:`Asthma diary`');
    text = replaceOnce(text, "headline:`Organise today's seizure information into a clear report`", 'headline:`Seizure diary`');
  }
  return editor(readable(text, app), app);
}
