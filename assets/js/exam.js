import {MAX_SPR_INPUT_LENGTH, normalizeSpr} from '../../src/questions/spr.js';
import {createExam, endBreak, finishModule, tick, validExam} from '../../src/exam/engine.js';
import {reference} from './exam-reference.js';
import {hub, testView, reportView, overview, grid, colors, instructions, calculators,
  itemsOf, nameOf, validAnswer, icon, escape, duration, paperNumber} from './exam-views.js';

const key = 'axiom.exam.v1';
const $ = selector => document.querySelector(selector);
const main = $('#main'), modal = $('#popup'), status = $('#live'), warning = $('#warning');
const ui = {divider:50, reader:false, line:50, eliminate:false, reviewing:false, zoom:100};
let store = {active:null, reports:[]}, snapshot = null, memory = false, damaged = false;
let current = 'home', selection = null, lastAlert = '', viewed = null;
const exam = () => store.active;
let releaseEditor=null, requestingEditor=false;
const reportKey = r => [r.form, r.startedAt, r.finishedAt].join('-');
const module = () => exam().modules[exam().index];
const announce = text => {status.textContent=text;};
function warn(text) {
  warning.hidden=!text;
  warning.textContent=text;
}
function localOnly() {
  memory=true;
  warn('This tab cannot save changes. Keep it open while you practice. Closing or reloading will lose this session.');
}
function read(value) {
  let next;
  if(value===null)next={active:null,reports:[]};
  else {
    try {next=JSON.parse(value);} catch {next=null;}
  }
  snapshot=value;
  if(!next || (next.active!==null && (!validExam(next.active)||next.active.phase==='complete')) ||
     !Array.isArray(next.reports) || next.reports.length>10 ||
     !next.reports.every(r=>validExam(r)&&r.phase==='complete')) {
    damaged=true;
    store={active:null,reports:[]};
    warn('Saved test data could not be read. Practice will stay in this tab to protect the previous data.');
    return;
  }
  damaged=false;
  store=next;
  warn('');
}
try {read(localStorage.getItem(key));} catch {localOnly();}

// Check the stored snapshot on every edit, including when returning from a suspended tab.
// A second tab must never apply an old cursor or answer to a newly advanced module.
function reconcile() {
  if(memory || damaged)return false;
  try {
    const value=localStorage.getItem(key);
    if(value===snapshot)return false;
    const previous=store;
    read(value);
    // Another tab can stay on the paper library or a completed report while
    // a test is running. Saving each keystroke must not reset its scroll.
    if(current!=='test' && !damaged && previous.active && exam() &&
        previous.active.startedAt===exam().startedAt && previous.active.form===exam().form &&
        previous.active.index===exam().index && previous.active.phase===exam().phase &&
        previous.reports.length===store.reports.length)return false;
    resetTools();
    if(current==='test'&&!exam())current='home';
    if(current==='report' && !store.reports.some(r=>reportKey(r)===reportKey(viewed)))current='home';
    render();
    announce('Test updated from another tab.');
    return true;
  } catch {localOnly(); return false;}
}
function save(){
  if(memory || damaged || reconcile())return;
  try {
    const value=JSON.stringify(store);
    localStorage.setItem(key,value);
    snapshot=value;
  } catch {localOnly();}
}
function resetTools(){
  selection=null;
  ui.reviewing=false;
  ui.eliminate=false;
  ui.reader=false;
  modal.close();
}
// A single test has one shared cursor, clock and set of answers. Hold the
// editing lock until the learner exits, finishes, or navigates away. Other
// tabs can still use their own paper sheets and view completed reports.
function unlock(){
  releaseEditor?.();
  releaseEditor=null;
}
function enterExam(form=null){
  if(requestingEditor || releaseEditor)return;
  const enter=()=>{
    if(reconcile() && form){unlock();return;}
    if(form){
      store.active=createExam(form);
      save();
    }
    if(!exam()){go('home');return;}
    resetTools();
    go('test');
  };
  if(!navigator.locks || memory || damaged){enter();return;}
  requestingEditor=true;
  navigator.locks.request(key,{ifAvailable:true},lock=>{
    requestingEditor=false;
    if(!lock){
      go('home');
      show('Test open in another tab','<p>Continue in the other tab or exit the test there first. Your timer keeps running.</p><div class="controls"><button class="solid" data-act="close">Got it</button></div>');
      return;
    }
    const held=new Promise(resolve=>{releaseEditor=resolve;});
    enter();
    return held;
  }).catch(()=>{
    requestingEditor=false;
    unlock();
    go('home');
    warn('Could not open the test safely. Close other Axiom test tabs, then try again.');
  });
}
function go(view) {
  if(view!=='test')unlock();
  current=view;
  const hash=view==='test'?'#taking':view==='report'?'#results':'';
  // A report's array position changes whenever another test finishes.
  const state=view==='report'?{report:reportKey(viewed)}:null;
  history.replaceState(state,'',location.pathname+location.search+hash);
  render();
}
function advance() {
  resetTools();
  const active=exam();
  active.timerHidden=false;
  if(active.phase==='complete'){
    store.reports.unshift(active);
    store.reports.length=Math.min(10,store.reports.length);
    store.active=null;
    save();
    if(current==='test'){
      viewed=active;
      go('report');
    }else if(current==='home')render();
    return;
  }
  save();
  render();
  announce(active.phase==='break'?'Reading and Writing complete. Your break has started.':nameOf(active.index)+' has started.');
}
let pendingExpiry=false;
function expire(){
  if(exam() && Date.now()>=exam().deadline) {
    // Only the writer may advance a running test. When a saved test expires
    // in the test center, briefly acquire the same lock to update its result.
    if(!releaseEditor && navigator.locks && !memory && !damaged){
      if(!requestingEditor && !pendingExpiry){
        pendingExpiry=true;
        navigator.locks.request(key,{ifAvailable:true},lock=>{
          if(!lock || reconcile() || !exam())return;
          if(tick(exam()))advance();
        }).catch(()=>warn('Resume your test to check the remaining time.'))
          .finally(()=>{pendingExpiry=false;});
      }
      return false;
    }
    if(reconcile())return true;
    if(tick(exam())){advance();return true;}
  }
  return false;
}
function clock(){
  const active=exam();
  if(!active || expire() || current!=='test')return;
  const ms=active.deadline-Date.now(), urgent=ms<=300000 && active.phase==='testing';
  const toggle=$('[data-act="timer"]'), time=$('#clock');
  if(!time)return;
  const hidden=toggle&&active.timerHidden===true&&!urgent;
  time.hidden=!!hidden;
  time.classList.toggle('urgent',urgent);
  const label=duration(ms);
  if(time.textContent!==label)time.textContent=label;
  if(toggle){
    toggle.hidden=urgent;
    toggle.textContent=hidden?'Show':'Hide';
    toggle.setAttribute('aria-label',toggle.textContent+' timer');
  }
  if(urgent && lastAlert!==String(active.deadline)){
    lastAlert=String(active.deadline);
    announce('Five minutes or less remain in this module.');
    const message=document.createElement('div');
    message.className='five-minutes';
    message.textContent='5 minutes or less remaining';
    time.parentElement.append(message);
    setTimeout(()=>message.remove(),5000);
  }
}

// Clear old controls and note text once a dialog is dismissed.
modal.addEventListener('close',()=>{if(!modal.open)modal.replaceChildren();});
function show(title,body,kind=''){
  if(!modal.open)modal.returnValue='';
  modal.className=kind;
  modal.innerHTML=`<div class="dialog-top"><h2 id="popup-title">${title}</h2><button data-act="close" aria-label="Close dialog">${icon('cross')}</button></div>${body}`;
  if(!modal.open)modal.showModal();
  modal.scrollTop=0;
  (modal.querySelector('[autofocus]')||modal.querySelector('button')).focus();
}
function breakView(){
  return `<section class="rest"><p class="kicker">Reading and Writing complete</p>
    <h1>Take a break</h1><p>Your Math section starts automatically when this countdown ends.</p>
    <strong id="clock" role="timer"></strong>
    <button class="solid" data-act="end-break">End break and start Math ${icon('arrow')}</button>
    <p class="caption">Two modules · 35 minutes each · 44 questions</p></section>`;
}
// WebKit needs an explicit tab stop to scroll a long passage using the keyboard.
// The mobile layout instead scrolls the passage and question as a single pane.
const stacked = () => matchMedia('(max-width:760px)').matches;
const readingPane = typeof ResizeObserver==='undefined'?null:new ResizeObserver(entries=>{
  for(const {target} of entries){
    const pane=target.closest('.passage');
    if(pane?.isConnected)pane.tabIndex=!stacked()&&pane.scrollHeight>pane.clientHeight+1?0:-1;
  }
});
function render(focus=null,keep=false){
  readingPane?.disconnect();
  const taking=current==='test' && !!exam();
  if(!taking)unlock();
  modal.close();
  selection=null;
  const panes=['.panes','.passage','.response','.checklist'];
  const offsets=keep?panes.map(s=>$(s)?.scrollTop||0):[];
  $('#site').hidden=taking;
  document.body.classList.toggle('testing',taking);
  document.body.classList.toggle('contrast',taking&&!!ui.contrast);
  if(taking){
    main.innerHTML=exam().phase==='break'?breakView():testView(exam(),ui);
    document.title=exam().phase==='break'?'Break · Axiom':nameOf(exam().index)+' · Axiom';
    if($('.passage')){
      readingPane?.observe($('.passage'));
      readingPane?.observe($('#passage'));
      if(!readingPane&&!stacked())$('.passage').tabIndex=0;
    }
    if($('#line'))linePosition(ui.line);
    if($('#spr'))checkNumeric();
    clock();
  }else{
    document.title=current==='report'?'Practice results · Axiom':'Full digital SAT tests · Axiom';
    main.innerHTML=current==='report'?reportView(viewed):hub(store);
  }
  if(!keep)window.scrollTo({top:0,behavior:'instant'});
  const top=stacked() && $('.passage');
  const dest=focus ? $(focus) : top||$('#focus')||main;
  dest?.focus({preventScroll:true});
  if(keep)panes.forEach((s,i)=>{if($(s))$(s).scrollTop=offsets[i];});
}
function checkNumeric(){
  const input=$('#spr');
  const draft=normalizeSpr(input.value);
  const tooLong=draft.length>MAX_SPR_INPUT_LENGTH;
  const error=!!draft&&(tooLong||!validAnswer({type:'spr'},draft));
  input.setAttribute('aria-invalid',String(error));
  $('#spr-error').textContent=tooLong?'This draft is too long to save. Shorten it to answer this question.':error?'Enter a valid fraction or number within the character limit. This response currently counts as unanswered.':'';
}
function modalGrid(){
  show(nameOf(exam().index),grid(exam(),module(),itemsOf(exam()))+
    '<div class="controls"><button class="solid" data-act="review">Review module</button></div>','wide');
}
function notePanel(){
  const m=module(),i=m.cursor;
  show('Highlights & notes',`${exam().index<2?`<p>${selection?'Choose a color for the selected text.':'Select passage text to highlight it.'}</p>
    ${selection?colors():''} ${m.highlights[i]?.length?'<button class="text-action" data-act="unmark">Clear highlights</button>':''}`:''}
    <label for="note">Note for question ${i+1}</label><textarea id="note" rows="5" maxlength="1200" autofocus>${escape(m.notes[i])}</textarea>
    <div class="controls"><button data-act="close" class="solid">Done</button></div>`);
}
function more(){
  show('Test tools',`<div class="menu">
    <button data-act="reader">${ui.reader?'Remove':'Show'} line reader</button>
    <button data-act="contrast">${ui.contrast?'Standard':'High'} contrast</button>
    <button data-act="zoom">Text size · ${ui.zoom}%</button>
    ${!ui.reviewing?'<button data-act="note">Highlights & notes</button>':''}
    ${document.fullscreenEnabled?`<button data-act="fullscreen">${document.fullscreenElement?'Exit':'Enter'} full screen</button>`:''}
    <button data-act="exit">Exit to test center</button>
    </div><p class="caption">The timer keeps running if you leave. Your answers stay on this device when storage is available.</p>`);
}
function changeAnswer(action,value){
  const m=module(),i=m.cursor;
  const excluded=new Set(m.crossed[i]);
  if(action==='answer'){
    excluded.delete(value);
    m.answers[i]=m.answers[i]===value?'':value;
  }else if(excluded.has(value))excluded.delete(value);
  else{
    excluded.add(value);
    if(m.answers[i]===value)delete m.answers[i];
  }
  m.crossed[i]=[...excluded];
  save();
  render(`[data-act="${action}"][data-value="${value}"]`,true);
}
function move(i) {
  const m=module();
  if(i<0||i>=itemsOf(exam()).length)return;
  m.cursor=i;
  ui.reviewing=false;
  save();
  render();
}

document.addEventListener('click',event=>{
  const button=event.target.closest('[data-act]');
  if(!button)return;
  const {act,value}=button.dataset;
  if(act==='close'){modal.close();return;}
  if(reconcile() || expire())return;
  switch(act){
    case 'overview':
      if(exam()){
        show('A test is already in progress',`<p>Resume Practice Test ${paperNumber(exam().form)}. Starting a different test permanently discards your current attempt.</p>
          <div class="controls"><button data-act="resume" class="solid">Resume</button><button data-act="replace" data-value="${value}">Choose another test</button></div>`);
      } else show('Practice Test '+paperNumber(value),overview(value));
      return;
    case 'replace':
      show('Replace current attempt?',overview(value).replace('Begin test','Discard attempt and begin test'));
      return;
    case 'start':enterExam(value);return;
    case 'resume':if(exam())enterExam();return;
    case 'home':case 'exit': resetTools();go('home');return;
    case 'report': viewed=store.reports[Number(value)];go('report');return;
    case 'filter':
      main.innerHTML=reportView(viewed,value);
      $(`[data-act="filter"][data-value="${value}"]`).focus({preventScroll:true});return;
    case 'end-break':endBreak(exam());advance();return;
  }
  const active=exam();
  if(!active || active.phase!=='testing')return;
  const m=module(), i=m.cursor, items=itemsOf(active);
  switch(act){
    case 'directions':
      show(nameOf(active.index),instructions(active.index)+'<p>Move freely within this module. Mark questions for review and use the question menu below to jump back. Select a choice again to clear it. Submit only when you’re ready to leave the module.</p>');return;
    case 'timer':active.timerHidden=!active.timerHidden;save();clock();return;
    case 'flag':
      m.flags[i]=!m.flags[i];
      button.setAttribute('aria-pressed',String(m.flags[i]));
      announce(m.flags[i]?'Marked for review.':'Review mark removed.');
      save();return;
    case 'answer':case 'strike':changeAnswer(act,value);return;
    case 'eliminate':ui.eliminate=!ui.eliminate;render('[data-act="eliminate"]',true);return;
    case 'grid':modalGrid();return;
    case 'review':ui.reviewing=true;render();return;
    case 'jump':move(Number(value));return;
    case 'back':move(ui.reviewing?i:i-1);return;
    case 'next':
      if(i+1===items.length){ui.reviewing=true;render();}
      else move(i+1);
      return;
    case 'confirm':{
      const missing=items.filter((q,j)=>!validAnswer(q,m.answers[j])).length;
      show('Submit this module?',`<p>${missing?`${missing} unanswered. `:'All questions answered. '}You can’t return after submitting.</p>
        <div class="controls"><button class="outline" data-act="close">Keep working</button>
        <button data-act="submit" class="solid">${['Start module 2','Start break','Start module 2','See results'][active.index]}</button></div>`);return;
    }
    case 'submit':finishModule(active);advance();return;
    case 'more':more();return;
    case 'contrast':ui.contrast=!ui.contrast;render('[data-act="more"]',true);return;
    case 'zoom':
      ui.zoom=ui.zoom===150?100:ui.zoom+25;
      main.style.setProperty('--size',ui.zoom/100);
      render('[data-act="more"]',true);more();return;
    case 'fullscreen':
      modal.close();
      (document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()).catch(()=>announce('Full screen is unavailable.'));
      return;
    case 'reader':ui.reader=!ui.reader;render(ui.reader?'#line':'[data-act="more"]',true);return;
    case 'note':notePanel();return;
    case 'paint':
      if(selection){
        const {start,end}=selection;
        const kept=(m.highlights[i]||[]).filter(h=>h.end<=start||h.start>=end);
        m.highlights[i]=[...kept,{start,end,color:value}];
        save();render('[data-act="note"]',true);
      }
      return;
    case 'unmark':delete m.highlights[i];save();render('[data-act="note"]',true);return;
    case 'reference':show('Math reference',reference,'wide');return;
    case 'calculator':show('Desmos calculators',calculators);return;
  }
});

document.addEventListener('input',event=>{
  const input=event.target;
  if(!['spr','note'].includes(input.id) || reconcile() || expire())return;
  const m=module();
  if(input.id==='note'){
    m.notes[m.cursor]=input.value.slice(0,1200);
    const button=$('[data-act="note"] span');
    if(button)button.textContent=input.value?'View notes':'Highlights & notes';
  }else{
    // Discard the previous answer if the new draft is too long. Truncating a
    // paste could silently turn a different fraction into a valid integer.
    const draft=normalizeSpr(input.value);
    m.answers[m.cursor]=draft.length>MAX_SPR_INPUT_LENGTH?'':draft;
    checkNumeric();
  }
  save();
});

// Use the official test calculator in its own window. A normal link remains
// available in browsers that do not allow a separate popup window.
modal.addEventListener('click',event=>{
  const link=event.target.closest('[data-calculator]');
  if(!link)return;
  const pop=window.open('about:blank','_blank','popup,width=600,height=680,resizable=yes,scrollbars=yes');
  if(pop){
    event.preventDefault();
    pop.opener=null;
    pop.location.replace(link.href);
  }
  modal.close();
});

// Hiding the palette on pointerdown would move the choices before the
// synthetic click generated by a touch, sometimes selecting the next answer.
document.addEventListener('click', event=>{
  if(!selection || modal.open || event.target.closest('[data-act="note"], .highlight-tools'))return;
  if(event.target.closest('#passage') && !window.getSelection()?.isCollapsed)return;
  selection=null;
  if($('.highlight-tools'))$('.highlight-tools').hidden=true;
});
document.addEventListener('selectionchange',()=>{
  const passage=$('#passage'), picked=window.getSelection();
  if(!passage || modal.open || !picked?.rangeCount)return;
  const range=picked.getRangeAt(0);
  if(range.collapsed || !passage.contains(range.commonAncestorContainer))return;
  const prefix=document.createRange();
  prefix.selectNodeContents(passage);
  prefix.setEnd(range.startContainer,range.startOffset);
  const start=prefix.toString().length;
  selection={start,end:start+range.toString().length};
  $('.highlight-tools').hidden=false;
});
function linePosition(y){
  ui.line=Math.min(100,Math.max(0,Math.round(y)));
  $('#line').style.top=(15+ui.line*.7)+'%';
  $('#line').setAttribute('aria-valuenow',ui.line);
}
function resize(x){
  ui.divider=Math.min(70,Math.max(30,Math.round(x)));
  $('.panes').style.setProperty('--split',ui.divider+'%');
  $('#divider').setAttribute('aria-valuenow',ui.divider);
}
main.addEventListener('keydown',event=>{
  if(event.target.id==='divider' && ['ArrowLeft','ArrowRight'].includes(event.key)){
    event.preventDefault();resize(ui.divider+(event.key==='ArrowRight'?2:-2));
  }
  if(event.target.id==='line' && ['ArrowUp','ArrowDown'].includes(event.key)){
    event.preventDefault();linePosition(ui.line+(event.key==='ArrowDown'?3:-3));
  }
});
main.addEventListener('pointerdown',event=>{
  const handle=event.target.closest('#divider,#line');
  if(!handle)return;
  handle.setPointerCapture(event.pointerId);
  handle.onpointermove=e=>{
    if(!handle.hasPointerCapture(e.pointerId))return;
    if(handle.id==='line')linePosition((e.clientY/innerHeight*100-15)/.7);
    else resize(e.clientX/innerWidth*100);
  };
  handle.onlostpointercapture=()=>{handle.onpointermove=null;};
});

window.appUpdateCanReload=()=>!exam() && !memory;
window.addEventListener('storage',event=>{if(event.key===key||event.key===null)reconcile();});
window.addEventListener('pagehide',unlock);
window.addEventListener('pageshow',event=>{
  if(event.persisted && current==='test'){
    go('home');
    enterExam();
  }else {reconcile();clock();}
});
document.addEventListener('visibilitychange',()=>{if(!document.hidden){reconcile();clock();}});
if(location.hash==='#results' && store.reports.length){
  const selected=history.state?.report;
  viewed=selected?store.reports.find(r=>reportKey(r)===selected):store.reports[0];
  if(viewed)current='report';
}
if(location.hash==='#taking' && exam())enterExam();
else if(!expire())render();
if(['#history','#papers','#tests'].includes(location.hash))$(location.hash)?.scrollIntoView();
setInterval(clock,500);
