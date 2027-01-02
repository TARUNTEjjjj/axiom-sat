import {getItems, isCorrect, isScored, score} from '../../src/exam/engine.js';
import {isSprAnswer} from '../../src/questions/schema.js';
import {normalizeSpr} from '../../src/questions/spr.js';

const icons = {
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  book:'<path d="M12 6C9 4 5 4 2 5v14c4-1 7-1 10 1 3-2 6-2 10-1V5c-3-1-7-1-10 1v14"/>',
  math:'<rect x="4" y="2" width="16" height="20" rx="2"/><path d="M8 6h8v3H8zM8 13h.1m4 0h.1m4 0h.1M8 17h.1m4 0h.1m4 0h.1" stroke-width="2"/>',
  pen:'<path d="M15 5l4 4M4 16 17 3l4 4L8 20l-5 1zM12 21h9"/>',
  ruler:'<path d="M2 16 16 2l6 6L8 22zM6 12l2 2m1-5 3 3m0-6 2 2m1-5 3 3"/>',
  more:'<path d="M12 5h.01M12 12h.01M12 19h.01" stroke-width="4"/>',
  flag:'<path d="M5 3h14v19l-7-5-7 5z"/>',
  cross:'<path d="M5 5l14 14M19 5 5 19"/>',
  arrow:'<path d="M4 12h16m-6-6 6 6-6 6"/>',
  up:'<path d="m6 15 6-6 6 6"/>',
  down:'<path d="m6 9 6 6 6-6"/>',
  out:'<path d="M6 18 18 6M7 6h11v11"/>',
  check:'<path d="m4 13 5 5L20 6"/>',
};
export const icon = id => `<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round" stroke-width="1.9" aria-hidden="true">${icons[id]}</svg>`;
export const escape = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export const nameOf = i => (i < 2 ? 'Reading and Writing' : 'Math') + ' · Module ' + (i%2+1);
export const paperNumber = form => form === 'A' ? 1 : 2;
export const itemsOf = (e,i=e.index) => getItems(e.form,i,e.modules[i].route);
export const validAnswer = (item,value) => item.type==='mc' ? /^[A-D]$/.test(value||'') : isSprAnswer(normalizeSpr(value||''));
export const dateOf = t => new Date(t).toLocaleDateString(undefined,{year:'numeric',month:'short',day:'numeric'});
export function duration(ms) {
  const seconds = Math.max(0,Math.ceil(ms/1000));
  return `${Math.floor(seconds/60)}:${String(seconds%60).padStart(2,'0')}`;
}
const external = (href,label) => `<a class="external" href="${href}" target="_blank" rel="noopener noreferrer">${label} ${icon('out')}<span class="sr-only"> (opens a new tab)</span></a>`;
const official = 'https://satsuite.collegeboard.org/';
const practice = official+'practice/practice-tests/';
const desmos = 'https://www.desmos.com/testing/collegeboard/';
export const calculators = `<div class="calc-tools">${['graphing','scientific'].map(type=>`<a class="solid" href="${desmos+type}" target="_blank" rel="noopener noreferrer" data-calculator="${type}">${icon('math')} Desmos ${type} ${icon('out')}</a>`).join('')}</div>
  <p class="caption">Choose a College Board test calculator. It opens in its own window or tab and needs internet access. Arrange it beside the test. The clock keeps running.</p>`;
export const formatInfo = `<ol class="stages">
  <li>${icon('book')}<span><b>Reading and Writing</b><small>27 questions per module</small></span><strong>2 × 32 min</strong></li>
  <li>${icon('clock')}<span><b>Break</b></span><strong>10 min</strong></li>
  <li>${icon('math')}<span><b>Math</b><small>22 questions per module</small></span><strong>2 × 35 min</strong></li>
  </ol>`;
const scoreInfo = `<details class="how"><summary>How does Axiom estimate scores?</summary>
  <p>Each section starts at 200. Two items in each module are for practice only. Getting at least 60% of the scored items right on the first module selects the advanced second module for that section.</p>
  <p>Multiply your scored accuracy by 300 for module 1 and by 300 (advanced) or 225 (standard) for module 2. Add both to 200, round each section to the nearest 10, then add the sections. This practice scale is independent of College Board scoring and cannot predict your official score.</p></details>`;
export function instructions(i) {
  return i < 2 ? `<p>Read the passage or notes and choose the best answer. Each question has one correct choice. Use the highlighting tool on selected text or save a private note.</p>` :
    `<p>Choose one answer or enter a number. You can use the calculator and math reference throughout both Math modules. Unless a question says otherwise, assume real numbers and a plane for geometric figures.</p>
    <p>Enter a fraction, integer or decimal without units or commas. Use at most five characters plus an optional minus sign. For example, enter 7/2 or 3.5 for three and a half.</p>`;
}
export function overview(form) {
  return `<p>Test ${paperNumber(form)} uses Axiom’s original questions. Your performance in each first module determines the difficulty of its second module.</p>
  ${formatInfo}<p>Review answers before leaving a module. You can’t go back once it ends. The timer continues if you leave this page.</p>
  <p>Answers and reports stay in this browser. The score out of 1600 is a practice estimate.</p>
  <div class="controls"><button data-act="close">Cancel</button><button class="solid" data-act="start" data-value="${form}">Begin test ${icon('arrow')}</button></div>`;
}

function papers() {
  return `<section id="papers" class="shelf"><h2>Official practice papers</h2>
  <p>These full-length College Board PDFs use a fixed paper format with 120 questions. Open a PDF alongside its Axiom answer sheet. Use the official guide to score it.</p>
  <p>College Board does not provide a public archive of digital SAT exam shifts. These are published practice tests. ${external(official+'scores/sending-sat-scores/additional/score-verification','About question releases')}</p>
  <div class="papers">${Array.from({length:8},(_,i)=>{
    const n=11-i, base=official+'media/pdf/';
    return `<article class="paper"><h3>SAT Practice Test ${n}</h3><div>
      ${external(base+'sat-practice-test-'+n+'-digital.pdf','Test PDF')}
      ${external(base+'scoring-sat-practice-test-'+n+'-digital.pdf','Scoring')}
      ${external(base+'sat-practice-test-'+n+'-answers-digital.pdf','Explanations')}</div>
      <a class="open-sheet" href="sheet.html?test=${n}">Answer sheet <span class="sr-only">for Test ${n}</span>${icon('arrow')}</a></article>`;
  }).join('')}</div><p>${external(practice+'paper','College Board paper catalog')} · ${external(official+'practice/student-question-bank','Student Question Bank')}</p></section>`;
}

export function hub(store) {
  const active=store.active;
  return `<div class="container portal">
    <p class="kicker">Axiom &nbsp; / &nbsp; Test center</p>
    <h1>Full-length digital SAT practice</h1>
    <p class="subhead">Take a timed, adaptive test and get an estimated score out of 1600.</p>
    <nav class="shortcut" aria-label="Test center"><a href="#tests">Adaptive tests</a><a href="#papers">Official practice PDFs</a><a href="#history">My scores</a></nav>
    <div class="launch" id="tests"><section><h2>Choose a practice test</h2>
    ${['A','B'].map(form=>{
      const running=active?.form===form, recent=store.reports.find(r=>r.form===form);
      const detail=running ? (active.phase==='break' ? 'Break before Math' : nameOf(active.index)) :
        recent ? `Last estimate · ${score(recent).total}/1600` : '98 questions · 2 hr 14 min + break';
      return `<article class="test-card ${running?'running':''}">
        <div class="cover ${form}" aria-hidden="true"><span>0${paperNumber(form)}</span></div>
        <div><h3>Practice Test ${paperNumber(form)}</h3><p>${detail}</p></div>
        <button class="${running || (!active && form==='A')?'solid':'outline'}" data-act="${running?'resume':'overview'}" data-value="${form}">${running?'Resume':recent?'Retake':'Start test'} <span class="sr-only">${paperNumber(form)}</span> ${icon('arrow')}</button></article>`;
    }).join('')}
    <p class="caption">Each test has original Axiom questions. A retake uses the same first modules. Work is saved on this browser.</p>
    ${scoreInfo}</section><aside class="plan"><h2>Test schedule</h2>${formatInfo}
    <p>Open Desmos in a separate window and use a formula sheet during Math. Mark questions, eliminate choices and review before submitting each module.</p></aside></div>
    <div class="official"><div><h2>Official adaptive practice</h2><p>For the College Board testing app and official scoring, use Bluebook.</p></div>${external(practice+'bluebook','Open Bluebook practice')}</div>
    <section id="history" class="shelf"><h2>My scores</h2>
      ${store.reports.length?`<p>Your last 10 completed Axiom tests in this browser.</p>${store.reports.map((e,i)=>`<article class="history"><div><b>Practice Test ${paperNumber(e.form)}</b><small>${dateOf(e.finishedAt)}</small></div><strong>${score(e).total} / 1600</strong><button data-act="report" class="outline" data-value="${i}">Review</button></article>`).join('')}`:'<p>Finish a test to see your section scores and review every answer here.</p>'}
    </section>
    ${papers()}
    <footer class="caption">Independent practice by Axiom. College Board does not sponsor or endorse this site.</footer>
  </div>`;
}

export function grid(exam, mod, items) {
  const count=items.filter((item,i)=>!validAnswer(item,mod.answers[i])).length;
  const flagged=items.filter((_,i)=>mod.flags[i]).length;
  return `<p class="counts">${count} unanswered · ${flagged} marked for review</p>
    <div class="legend"><span>Answered</span><span>Unanswered</span><span>${icon('flag')} Marked</span></div>
    <div class="question-grid">${items.map((item,i)=>{
      const answered=validAnswer(item,mod.answers[i]);
      return `<button data-act="jump" data-value="${i}" class="${answered?'answered':''}" ${mod.cursor===i?'aria-current="step"':''} aria-label="Question ${i+1}, ${answered?'answered':'unanswered'}${mod.flags[i]?', marked for review':''}">${i+1}${mod.flags[i]?icon('flag'):''}</button>`;
    }).join('')}</div>`;
}
export function markedText(text,marks=[]) {
  let output='',last=0;
  for(const {start,end,color} of [...marks].sort((a,b)=>a.start-b.start)){
    if(start<last || end>text.length)continue;
    output+=escape(text.slice(last,start))+`<mark class="${color}">${escape(text.slice(start,end))}</mark>`;
    last=end;
  }
  return output+escape(text.slice(last));
}

function dataTable(table) {
  if(!table)return '';
  const row=(cells,tag)=>`<tr>${cells.map(c=>`<${tag}>${escape(c)}</${tag}>`).join('')}</tr>`;
  return `<div class="data-wrap" tabindex="0"><table>${table.caption?`<caption>${escape(table.caption)}</caption>`:''}<thead>${row(table.headers,'th')}</thead><tbody>${table.rows.map(r=>row(r,'td')).join('')}</tbody></table></div>`;
}
function choices(q,m,i,eliminate) {
  const answer=m.answers[i]||'';
  if(q.type==='spr')return `<div class="numeric"><label for="spr">Answer</label>
    <input id="spr" type="text" autocomplete="off" value="${escape(answer)}" aria-describedby="spr-tip spr-error">
    <p id="spr-tip">Enter a number or fraction. Use up to five characters plus a minus sign if needed.</p>
    <p id="spr-error" role="status"></p></div>`;
  return `<div class="options">${q.choices.map(({text,key})=>{
    const struck=m.crossed[i]?.includes(key);
    return `<div class="option-row ${struck?'struck':''}">
      <button class="option" data-act="answer" data-value="${key}" aria-pressed="${answer===key}"><span>${key}</span><span>${escape(text)}</span></button>
      ${eliminate?`<button class="strike" data-act="strike" data-value="${key}" aria-label="${struck?'Restore':'Eliminate'} choice ${key}" aria-pressed="${!!struck}">${struck?'Undo':key}</button>`:''}</div>`;
  }).join('')}</div>`;
}
const tool=(action,id,label,pressed)=>`<button data-act="${action}" ${pressed===undefined?'':`aria-pressed="${pressed}"`}>${icon(id)}<span>${label}</span></button>`;
export function testView(exam,{eliminate,reader,divider,reviewing}) {
  const index=exam.index, m=exam.modules[index], items=itemsOf(exam), i=m.cursor, q=items[i], words=index<2;
  return `<div class="workspace">
    <header class="bar"><div class="section-name"><h1>Section ${words?1:2}, Module ${index%2+1}<span> · ${words?'Reading and Writing':'Math'}</span></h1>
    <button class="directions" data-act="directions">Directions ${icon('down')}</button></div>
    <div class="time-box"><strong id="clock" role="timer"></strong><button data-act="timer">Hide</button></div>
    <div class="tools">${!reviewing && words?tool('note','pen',m.notes[i]?'View notes':'Highlights & notes'):''}
    ${!words?tool('calculator','math','Calculator')+tool('reference','ruler','Reference'):''}
    ${tool('more','more','More')}</div></header>
    ${reviewing?`<section class="checklist"><h2 id="focus" tabindex="-1">Check your work</h2>
      <p>Choose a number to revisit a question. You can’t return to this module after you submit it.</p>
      <h3>${nameOf(index)}</h3>${grid(exam,m,items)}</section>`:
    `<div class="panes ${words?'split':'math-only'}" style="--split:${divider}%">
      ${words?`<section class="passage" tabindex="-1" aria-label="Question ${i+1} reading passage"><div class="serif" id="passage">${markedText(q.passage,m.highlights[i])}</div>
      <div class="highlight-tools" hidden><span>Highlight</span>${colors()}</div></section>
      <div id="divider" tabindex="0" role="separator" aria-orientation="vertical" aria-valuemin="30" aria-valuemax="70" aria-valuenow="${divider}" aria-label="Reading pane width"><span aria-hidden="true">↔</span></div>`:''}
      <section class="response" aria-label="Answer area"><div class="qblock">
      <div class="stripe"><h2 id="focus" tabindex="-1"><span class="sr-only">Question </span>${i+1}</h2>
        <button data-act="flag" aria-pressed="${!!m.flags[i]}">${icon('flag')} Mark for Review</button>
        ${q.choices?`<button class="abc" data-act="eliminate" aria-label="Option eliminator" aria-pressed="${eliminate}" title="Eliminate answer choices">ABC</button>`:''}</div>
      ${dataTable(q.table)}<div class="serif prompt">${escape(q.stem)}</div>
      ${choices(q,m,i,eliminate)}
      </div></section>
    </div>`}
    <footer class="foot"><b>Axiom <span>· Test ${paperNumber(exam.form)}</span></b>
      <button data-act="grid" class="jump" ${reviewing?'hidden':''}>Question ${i+1} of ${items.length} ${icon('up')}</button>
      <div class="controls">${i||reviewing?'<button class="outline" data-act="back">Back</button>':''}
      <button data-act="${reviewing?'confirm':'next'}" class="solid">${reviewing?(index===3?'Finish test':'Submit module'):'Next'}</button></div>
    </footer>${reader&&!reviewing?'<div id="line" role="slider" aria-label="Reading guide position" tabindex="0" aria-valuemin="0" aria-valuemax="100" aria-valuenow="50"><span>↕</span></div>':''}
  </div>`;
}
export function colors(){
  return ['yellow','blue','pink'].map(c=>`<button data-act="paint" data-value="${c}" class="swatch ${c}" aria-label="Highlight ${c}"></button>`).join('');
}
export function reportView(e,filter='all') {
  const result=score(e);
  const modules=e.modules.map((m,index)=>{
    const items=itemsOf(e,index);
    const right=items.filter((q,i)=>isCorrect(q,m.answers[i])).length;
    const rows=items.map((q,i)=>{
      const value=validAnswer(q,m.answers[i]) ? m.answers[i] : '', ok=isCorrect(q,value);
      if(filter==='misses'&&ok || filter==='flags'&&!m.flags[i])return '';
      const answer=k=>escape(q.choices?.find(c=>c.key===k)?.text ?? (k||'No answer'));
      return `<details class="review-item"><summary><span class="${ok?'good':'miss'}">${ok?'Correct':value?'Incorrect':'Skipped'}</span> ${i+1}. ${escape(q.skill)} ${m.flags[i]?icon('flag'):''}${isScored(index,i)?'':' · Unscored'}</summary>
      <div>${q.passage?`<div class="serif">${markedText(q.passage,m.highlights[i])}</div>`:''}${dataTable(q.table)}
      <p><b>${escape(q.stem)}</b></p>
      ${q.choices?`<ol type="A">${q.choices.map(c=>`<li>${escape(c.text)}</li>`).join('')}</ol>`:''}
      <p>Your answer · ${answer(value)}<br>Correct answer · <b>${answer(q.answer)}</b></p><p>${escape(q.explanation)}</p>
      ${m.notes[i]?`<p>My note · ${escape(m.notes[i])}</p>`:''}</div></details>`;
    }).join('');
    return rows?`<section class="results-module"><h3>${nameOf(index)} · ${right}/${items.length} correct</h3>${rows}</section>`:'';
  }).join('');
  return `<section class="container portal report"><button class="outline" data-act="home">← All tests</button>
    <p class="kicker">Practice Test ${paperNumber(e.form)} · ${dateOf(e.finishedAt)}</p><h1>Practice score estimate</h1>
    <div class="scores">${[['Total',result.total,1600],['Reading and Writing',result.reading,800],['Math',result.math,800]].map(([name,v,max])=>`<div><span>${name}</span><strong>${v} <small>/ ${max}</small></strong></div>`).join('')}</div>
    ${scoreInfo}<h2>Answer review</h2><p>Counts include all questions. Two items per module are unscored.</p>
    <div class="filters">${[['all','All questions'],['misses','Incorrect & skipped'],['flags','Marked']].map(([key,label])=>`<button data-act="filter" data-value="${key}" aria-pressed="${key===filter}">${label}</button>`).join('')}</div>
    ${modules||'<p>No questions match this filter.</p>'}</section>`;
}
