import { MAX_SPR_INPUT_LENGTH, normalizeSpr, parseSpr } from '../../src/questions/spr.js';

const byId = id => document.getElementById(id);
const moduleSpecs = ['Reading and Writing', 'Reading and Writing', 'Math', 'Math'].map((section, i) => ({
  section, number: i % 2 + 1, count: i < 2 ? 33 : 27, duration: (i < 2 ? 39 : 43) * 60_000,
}));
const paper = new URLSearchParams(location.search).get('test') ?? '11';
// Retain the original snapshot for existing learners. Changes overlay it
// one field at a time so two tabs never overwrite unrelated responses.
const key = 'axiom.sheet.v1.' + paper;
const prefix = 'axiom.sheet.v2.' + paper + '.';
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

function read(changed = null) {
  if (!writable) return state;
  try {
    // Re-read one changed key rather than trusting a queued event's old
    // payload. A removal or a legacy change rebuilds the original baseline.
    const raw = changed ? null : localStorage.getItem(key);
    const sheet = changed ? structuredClone(state) : raw === null ? blank() : JSON.parse(raw);
    if (!valid(sheet)) throw new Error('Invalid saved sheet');
    const field = (name, fallback) => {
      if (changed && changed !== prefix + name) return fallback;
      const value = localStorage.getItem(prefix + name);
      return value === null ? fallback : JSON.parse(value);
    };
    const timers = field('timers', sheet.modules);
    if (!Array.isArray(timers) || timers.length !== 4) throw new Error('Invalid saved timers');
    sheet.active = field('module', sheet.active);
    sheet.scores = sheet.scores.map((score, i) => field('score.' + i, score));
    sheet.modules.forEach((mod, i) => {
      mod.time = timers[i].time;
      mod.until = timers[i].until;
      mod.rows.forEach((row, j) => {
        const id = i + '.' + j;
        const response = field('answer.' + id, row);
        row.pick = response.pick;
        row.entry = response.entry;
        row.flag = field('flag.' + id, row.flag);
      });
    });
    if (valid(sheet)) return sheet;
  } catch { /* Storage may be disabled or a saved sheet may be damaged. */ }
  // Never replace unreadable work with an empty sheet.
  storageWarning();
  return state ?? blank();
}

function save(name, value) {
  if (!writable) return;
  try {
    localStorage.setItem(prefix + name, JSON.stringify(value));
    byId('save').textContent = 'Saved on this browser';
  } catch { storageWarning(); }
}

// All four timers form one field because starting one pauses the others.
function updateTimers(edit) {
  state = read();
  edit(state);
  save('timers', state.modules.map(({ time, until }) => ({ time, until })));
  save('module', active);
  refresh();
}

function start() {
  state = read();
  // A different tab might have been browsing another module while the
  // clock was running. Restore the timed module first.
  const running = state.modules.findIndex(timer => timer.until && remaining(timer));
  active = running < 0 ? state.active : running;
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
  byId('toggle').onclick = () => updateTimers(s => {
    const timer = s.modules[active];
    if (timer.until && remaining(timer)) pause(timer);
    else {
      s.modules.forEach(pause);
      if (!timer.time) timer.time = moduleSpecs[active].duration;
      timer.until = Date.now() + timer.time;
    }
  });
  byId('reset').onclick = () => updateTimers(s => {
    const timer = s.modules[active];
    timer.until = 0;
    timer.time = moduleSpecs[active].duration;
  });
  scoreInputs.forEach((input, i) => {
    input.setAttribute('aria-describedby', 'scale score-error');
    input.maxLength = 12;
    input.oninput = () => {
      state.scores[i] = input.value;
      save('score.' + i, input.value);
      showScores();
    };
  });
  byId('ranges').onsubmit = e => e.preventDefault();
  window.addEventListener('storage', event => {
    if (event.key !== key && event.key !== null && !event.key.startsWith(prefix)) return;
    state = read(event.key?.startsWith(prefix) && event.newValue !== null ? event.key : null);
    refresh();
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
    updateTimers(s => { pause(s.modules[previous]); });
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
  const moduleIndex = active;
  const { section, number, count } = moduleSpecs[moduleIndex];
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
    const id = moduleIndex + '.' + index;
    const response = () => state.modules[moduleIndex].rows[index];
    const answer = (pick, entry) => {
      // A numeric response replaces a multiple-choice response and vice versa.
      Object.assign(response(), { pick, entry });
      save('answer.' + id, { pick, entry });
      refresh();
    };
    choices.forEach(button => {
      button.setAttribute('aria-label', label + ', ' + button.textContent);
      button.onclick = () => answer(response().pick === button.textContent ? '' : button.textContent, '');
    });
    flag.setAttribute('aria-label', 'Flag question ' + (index + 1));
    flag.title = 'Flag for review';
    flag.onclick = () => {
      const r = response();
      r.flag = !r.flag;
      save('flag.' + id, r.flag);
      refresh();
      if (row.hidden) (rows.slice(index + 1).find(x => !x.row.hidden)?.flag ?? byId('review')).focus();
    };
    let input, error;
    if (active >= 2) {
      row.classList.add('math');
      input = document.createElement('input');
      input.type = 'text';
      input.autocomplete = 'off';
      input.placeholder = 'Or number';
      input.setAttribute('aria-label', label + ', numeric answer');
      input.oninput = () => {
        // Native maxlength can cut a pasted fraction into a valid integer.
        const value = input.value.length > MAX_SPR_INPUT_LENGTH ? normalizeSpr(input.value) : input.value;
        answer('', value.length > MAX_SPR_INPUT_LENGTH ? '' : value);
      };
      error = document.createElement('span');
      error.className = 'invalid';
      error.id = 'error-' + index;
      error.setAttribute('aria-live', 'polite');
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
      const oversized = !r.pick && !r.entry && normalizeSpr(input.value).length > MAX_SPR_INPUT_LENGTH;
      if (!oversized && input.value !== r.entry) input.value = r.entry;
      error.hidden = !oversized && (!r.entry || answered(r));
      if (!error.hidden) error.textContent = oversized
        ? 'This draft is too long to save. Shorten it to answer this question.'
        : 'Use a number or fraction with up to five characters, excluding a minus sign.';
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
