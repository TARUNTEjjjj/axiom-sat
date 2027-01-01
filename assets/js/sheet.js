import { MAX_SPR_INPUT_LENGTH, normalizeSpr, parseSpr } from '../../src/questions/spr.js';

const byId = id => document.getElementById(id);
const moduleSpecs = ['Reading and Writing', 'Reading and Writing', 'Math', 'Math'].map((section, i) => ({
  section, number: i % 2 + 1, count: i < 2 ? 33 : 27, duration: (i < 2 ? 39 : 43) * 60_000,
}));
const paper = new URLSearchParams(location.search).get('test') ?? '11';
const key = 'axiom.sheet.v1.' + paper;
const scoreInputs = [...byId('ranges').querySelectorAll('input')];
const pdfBase = 'https://satsuite.collegeboard.org/media/pdf/';
let writable = true;
let active, state, moduleButtons, rows, flaggedOnly = false;

// Only locally supplied paper numbers reach the URL builder or storage.
if (/^(?:[4-9]|10|11)$/.test(paper)) {
  byId('name').textContent = 'SAT Practice Test ' + paper;
  document.title = byId('name').textContent + ' — Axiom answer sheet';
  byId('pdf').href = pdfBase + 'sat-practice-test-' + paper + '-digital.pdf';
  byId('guide').href = pdfBase + 'scoring-sat-practice-test-' + paper + '-digital.pdf';
  byId('explanations').href = pdfBase + 'sat-practice-test-' + paper + '-answers-digital.pdf';
  byId('sheet').hidden = false;
  start();
} else {
  byId('unknown').hidden = false;
}

function blank() {
  return {
    active: 0,
    scores: ['', '', '', ''],
    modules: moduleSpecs.map(({ count, duration }) => ({
      time: duration, until: 0,
      rows: Array.from({ length: count }, () => ({ pick: '', entry: '', flag: false })),
    })),
  };
}

function valid(s) {
  return [0, 1, 2, 3].includes(s?.active) && Array.isArray(s.scores) && s.scores.length === 4 &&
    s.scores.every(value => typeof value === 'string' && value.length <= 12) &&
    Array.isArray(s.modules) && s.modules.length === 4 && s.modules.every((m, i) =>
      Number.isSafeInteger(m?.time) && m.time >= 0 && m.time <= moduleSpecs[i].duration &&
      Number.isSafeInteger(m.until) && m.until >= 0 &&
      Array.isArray(m.rows) && m.rows.length === moduleSpecs[i].count && m.rows.every(r =>
        typeof r?.flag === 'boolean' && typeof r.pick === 'string' && /^[A-D]?$/.test(r.pick) &&
        typeof r.entry === 'string' && r.entry.length <= MAX_SPR_INPUT_LENGTH &&
        (!r.entry || (i >= 2 && !r.pick))
      )
    );
}

function storageWarning() {
  writable = false;
  byId('save').classList.add('error');
  byId('save').textContent = 'Changes cannot be saved. Keep this tab open to retain your answers.';
}

function read() {
  if (!writable) return state;
  try {
    const raw = localStorage.getItem(key);
    if (raw === null) return blank();
    const parsed = JSON.parse(raw);
    if (valid(parsed)) return parsed;
  } catch { /* Storage may be disabled or a saved sheet may be damaged. */ }
  // Never replace unreadable work with an empty sheet.
  storageWarning();
  return state ?? blank();
}

function update(edit) {
  // Re-read before editing one field so other windows' answers survive.
  state = read();
  edit(state);
  if (writable) {
    try {
      localStorage.setItem(key, JSON.stringify(state));
      byId('save').textContent = 'Saved on this browser';
    } catch { storageWarning(); }
  }
  refresh();
}

function start() {
  state = read();
  active = state.active;
  window.appUpdateCanReload = () => writable;
  moduleButtons = moduleSpecs.map(({ section, number }, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    const label = document.createElement('span');
    const mod = document.createElement('small');
    mod.textContent = 'Module ' + number;
    label.append(section, mod);
    button.append(label, document.createElement('span'));
    button.onclick = () => selectModule(index);
    byId('modules').append(button);
    return button;
  });
  byId('review').onclick = () => { flaggedOnly = !flaggedOnly; refresh(); };
  byId('next').onclick = () => {
    if (active < 3) selectModule(active + 1);
    else byId('scores').focus();
  };
  byId('toggle').onclick = () => update(s => {
    const timer = s.modules[active];
    if (timer.until && remaining(timer)) pause(timer);
    else {
      s.modules.forEach(pause);
      if (!timer.time) timer.time = moduleSpecs[active].duration;
      timer.until = Date.now() + timer.time;
    }
  });
  byId('reset').onclick = () => update(s => {
    const timer = s.modules[active];
    timer.until = 0;
    timer.time = moduleSpecs[active].duration;
  });
  scoreInputs.forEach((input, i) => {
    input.setAttribute('aria-describedby', 'scale score-error');
    input.maxLength = 12;
    input.oninput = () => update(s => { s.scores[i] = input.value; });
  });
  byId('ranges').onsubmit = e => e.preventDefault();
  window.addEventListener('storage', event => {
    if (event.key === key || event.key === null) { state = read(); refresh(); }
  });
  window.addEventListener('pageshow', () => { state = read(); refresh(); });
  window.setInterval(showTimer, 500);
  drawRows();
  refresh();
}

function selectModule(index) {
  if (index !== active) {
    const previous = active;
    active = index;
    flaggedOnly = false;
    drawRows();
    update(s => { pause(s.modules[previous]); s.active = index; });
  }
  byId('responses').focus();
  byId('responses').scrollIntoView({ block: 'start' });
}

function remaining(timer) {
  return timer.until ? Math.min(timer.time, Math.max(0, timer.until - Date.now())) : timer.time;
}
function pause(timer) {
  timer.time = remaining(timer);
  timer.until = 0;
}
function showTimer() {
  const timer = state.modules[active];
  const left = Math.ceil(remaining(timer) / 1000);
  const running = timer.until > 0 && left > 0;
  const clock = byId('time');
  const display = [Math.floor(left / 60), left % 60].map(n => String(n).padStart(2, '0')).join(':');
  if (clock.textContent !== display) clock.textContent = display;
  clock.classList.toggle('low', left <= 300);
  const action = running ? 'Pause' : !left ? 'Restart' :
    timer.time < moduleSpecs[active].duration ? 'Resume' : 'Start timer';
  if (byId('toggle').textContent !== action) byId('toggle').textContent = action;
  const note = !left ? 'Time is up. You can still edit your answers.' :
    running ? 'Switching modules pauses the clock. Reading the PDF keeps it running.' :
      'Optional module timer. Your answers stay editable.';
  if (byId('timer-note').textContent !== note) byId('timer-note').textContent = note;
}

function drawRows() {
  const { section, number, count } = moduleSpecs[active];
  byId('module').textContent = section + ' · Module ' + number;
  byId('next').textContent = active === 3 ? 'Score my paper ↓' : 'Next module →';
  byId('calculators').hidden = active < 2;
  byId('hint').textContent = 'Select a letter again to clear it. Use the bookmark to flag a question.' +
    (active >= 2 ? ' For a written answer, enter a number or fraction instead of a letter.' : '');
  rows = Array.from({ length: count }, (_, index) => {
    const row = byId('row').content.firstElementChild.cloneNode(true);
    const label = 'Question ' + (index + 1);
    row.setAttribute('aria-label', label);
    row.querySelector('.number').textContent = index + 1;
    const choices = [...row.querySelectorAll('.choices button')];
    const flag = row.querySelector('.flag');
    const edit = fn => update(s => fn(s.modules[active].rows[index]));
    choices.forEach(button => {
      button.setAttribute('aria-label', label + ', ' + button.textContent);
      button.onclick = () => edit(r => {
        r.pick = r.pick === button.textContent ? '' : button.textContent;
        r.entry = '';
      });
    });
    flag.setAttribute('aria-label', 'Flag question ' + (index + 1));
    flag.title = 'Flag for review';
    flag.onclick = () => {
      edit(r => { r.flag = !r.flag; });
      if (row.hidden) (rows.slice(index + 1).find(x => !x.row.hidden)?.flag ?? byId('review')).focus();
    };
    let input, error;
    if (active >= 2) {
      row.classList.add('math');
      input = document.createElement('input');
      input.type = 'text';
      input.maxLength = MAX_SPR_INPUT_LENGTH;
      input.autocomplete = 'off';
      input.placeholder = 'Or number';
      input.setAttribute('aria-label', label + ', numeric answer');
      input.oninput = () => edit(r => { r.entry = input.value; r.pick = ''; });
      error = document.createElement('span');
      error.className = 'invalid';
      error.id = 'error-' + index;
      error.textContent = 'Use a number or fraction with up to five characters, excluding a minus sign.';
      input.setAttribute('aria-describedby', error.id);
      flag.before(input);
      row.append(error);
    }
    return { row, choices, flag, input, error };
  });
  byId('rows').replaceChildren(...rows.map(r => r.row));
}

function answered(r) {
  return Boolean(r.pick) || (parseSpr(r.entry) !== null && normalizeSpr(r.entry).replace(/^-/, '').length <= 5);
}

function refresh() {
  let total = 0;
  moduleButtons.forEach((button, i) => {
    const list = state.modules[i].rows;
    const count = list.filter(answered).length;
    total += count;
    button.lastElementChild.textContent = count + ' / ' + list.length;
    if (active === i) button.setAttribute('aria-current', 'step');
    else button.removeAttribute('aria-current');
  });
  byId('count').textContent = total + ' of 120 answered';
  byId('progress').value = total;
  const data = state.modules[active].rows;
  const flags = data.filter(r => r.flag).length;
  byId('review').textContent = 'Flagged only (' + flags + ')';
  byId('review').setAttribute('aria-pressed', String(flaggedOnly));
  byId('empty').hidden = !flaggedOnly || flags > 0;
  rows.forEach(({ row, choices, flag, input, error }, i) => {
    const r = data[i];
    row.hidden = flaggedOnly && !r.flag;
    choices.forEach(button => button.setAttribute('aria-pressed', String(button.textContent === r.pick)));
    flag.setAttribute('aria-pressed', String(r.flag));
    if (input) {
      if (input.value !== r.entry) input.value = r.entry;
      error.hidden = !r.entry || answered(r);
      input.setAttribute('aria-invalid', String(!error.hidden));
    }
  });
  showTimer();
  showScores();
}

function showScores() {
  const values = state.scores.map(s => /^\d{3}$/.test(s) ? Number(s) : NaN);
  const invalid = values.map((n, i) =>
    Boolean(state.scores[i]) && !(n >= 200 && n <= 800 && n % 10 === 0));
  let message = invalid.some(Boolean) ? 'Enter a score between 200 and 800 in steps of 10.' : '';
  for (const i of [0, 2]) {
    if (!message && values[i] > values[i + 1]) {
      invalid[i + 1] = true;
      message = 'The upper score must be at least the lower score.';
    }
  }
  scoreInputs.forEach((input, i) => {
    if (input.value !== state.scores[i]) input.value = state.scores[i];
    input.setAttribute('aria-invalid', String(invalid[i]));
  });
  byId('score-error').textContent = message;
  const low = values[0] + values[2], high = values[1] + values[3];
  const total = !message && values.every(Number.isFinite) ? (low === high ? low : low + '–' + high) : '—';
  byId('total').textContent = total + ' / 1600';
}
