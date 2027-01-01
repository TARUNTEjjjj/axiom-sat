// Axiom practice forms. Only the form, route, and student inputs go in storage.
// The item bank is independent of the math-only sprint and practice history.
import { generate } from '../questions/index.js';
import { MAX_SPR_INPUT_LENGTH, sprEquals } from '../questions/spr.js';
import { verbal } from './verbal.js';
import { mathForms } from './math-forms.js';

const MINUTE = 60_000;
const DURATIONS = [32, 32, 35, 35];
const BREAK = 10 * MINUTE;
const COUNTS = [27, 27, 22, 22];
// Two embedded practice items per module are reviewed but excluded from both
// routing and scoring. Positions and difficulty thresholds are Axiom's own.
const PRETEST = [[3, 19], [6, 22], [4, 16], [7, 18]];
const validForm = (form) => form === 'A' || form === 'B';
const position = (i, n) => Number.isInteger(i) && i >= 0 && i < n;
const validTime = (n) => Number.isSafeInteger(n) && n >= 0;
const validRoute = (i, route) =>
  i % 2 === 0 ? route === 'mixed' : route === 'standard' || route === 'advanced';

const cache = new Map();
export function getItems(form, index, route) {
  if (!validForm(form) || !position(index, 4) || !validRoute(index, route))
    throw new Error('Unknown practice form, module, or route');
  const key = [form, index, route].join('.');
  if (!cache.has(key)) {
    const items = index < 2
      ? verbal(form, route)
      : mathForms[form][route].map(([templateId, seed]) => generate(templateId, seed));
    if (items.length !== COUNTS[index]) throw new Error('Incomplete practice module');
    cache.set(key, items);
  }
  return cache.get(key);
}

export function isScored(index, questionIndex) {
  return position(index, 4) && position(questionIndex, COUNTS[index]) &&
    !PRETEST[index].includes(questionIndex);
}

export function isCorrect(item, response) {
  if (typeof response !== 'string' || !response.trim()) return false;
  if (item.type === 'spr') return response.length <= MAX_SPR_INPUT_LENGTH && sprEquals(response, item.answer);
  return response === item.answer;
}

function newModule(route) {
  return { route, answers: {}, flags: {}, crossed: {}, notes: {}, highlights: {}, cursor: 0 };
}

export function createExam(form, nowMs = Date.now()) {
  if (!validForm(form) || !validTime(nowMs)) throw new Error('Invalid practice test setup');
  return {
    form, index: 0, phase: 'testing', startedAt: nowMs,
    deadline: nowMs + DURATIONS[0] * MINUTE,
    modules: [newModule('mixed')],
  };
}

function proportion(exam, index) {
  const mod = exam.modules[index];
  const items = getItems(exam.form, index, mod.route);
  const points = items.filter((item, i) => isScored(index, i) && isCorrect(item, mod.answers[i])).length;
  return points / (items.length - PRETEST[index].length);
}

// Route each section independently. Both routes have a mixture of difficulties.
function routeFor(exam, index) {
  if (index % 2 === 0) return 'mixed';
  return proportion(exam, index - 1) >= 0.6 ? 'advanced' : 'standard';
}

function startNext(exam, at) {
  exam.index += 1;
  exam.modules.push(newModule(routeFor(exam, exam.index)));
  exam.phase = 'testing';
  exam.deadline = at + DURATIONS[exam.index] * MINUTE;
}

function advance(exam, at) {
  if (exam.phase === 'testing' && exam.index === 1) {
    exam.phase = 'break';
    exam.deadline = at + BREAK;
  } else if (exam.index === 3) {
    exam.phase = 'complete';
    exam.deadline = null;
    exam.finishedAt = at;
  } else {
    startNext(exam, at);
  }
}

// A sleeping tab can miss any number of deadlines. Charge the elapsed time
// to the following modules and break precisely as if the tab had stayed open.
export function tick(exam, nowMs = Date.now()) {
  let changed = false;
  while (exam.phase !== 'complete' && nowMs >= exam.deadline) {
    advance(exam, exam.deadline);
    changed = true;
  }
  return changed;
}

export function finishModule(exam, nowMs = Date.now()) {
  if (exam.phase !== 'testing') return false;
  if (!tick(exam, nowMs)) advance(exam, nowMs);
  return true;
}

export function endBreak(exam, nowMs = Date.now()) {
  if (exam.phase !== 'break') return false;
  if (!tick(exam, nowMs)) startNext(exam, nowMs);
  return true;
}

// An independent practice estimate, not College Board IRT or a prediction.
// Section base 200, plus up to 300 from module 1 and up to 300 (advanced)
// or 225 (standard) from module 2. Round each section once to the nearest 10.
export function score(exam) {
  if (exam.phase !== 'complete') throw new Error('Finish all four modules to see a score');
  function section(first) {
    const maxSecond = exam.modules[first + 1].route === 'advanced' ? 300 : 225;
    const points = 300 * proportion(exam, first) + maxSecond * proportion(exam, first + 1);
    return 200 + 10 * Math.round(points / 10);
  }
  const reading = section(0);
  const math = section(2);
  return { total: reading + math, reading, math };
}

const record = (obj) => obj !== null && typeof obj === 'object' && !Array.isArray(obj);
const letter = (key) => typeof key === 'string' && /^[A-D]$/.test(key);
const mark = (h) => record(h) && position(h.start, 100000) && Number.isInteger(h.end) &&
  h.start < h.end && h.end <= 100000 && ['yellow', 'blue', 'pink'].includes(h.color);

function validModule(exam, mod, i) {
  if (!record(mod) || !position(mod.cursor, COUNTS[i]) || mod.route !== routeFor(exam, i)) return false;
  const items = getItems(exam.form, i, mod.route);
  const validMap = (map, check) => record(map) && Object.entries(map).every(([key, value]) =>
    position(Number(key), items.length) && String(Number(key)) === key && check(value, items[key]));
  return validMap(mod.answers, (answer, item) => typeof answer === 'string' &&
      (item.type === 'spr' ? answer.length <= MAX_SPR_INPUT_LENGTH : answer === '' || letter(answer))) &&
    validMap(mod.flags, flag => typeof flag === 'boolean') &&
    validMap(mod.crossed, keys => Array.isArray(keys) && keys.length <= 4 && keys.every(letter)) &&
    validMap(mod.notes, note => typeof note === 'string' && note.length <= 1200) &&
    validMap(mod.highlights, marks => Array.isArray(marks) && marks.every(mark));
}

// Validate the restored route against the answers that selected it. A timer may
// legitimately be overdue. The caller runs tick before accepting another answer.
export function validExam(exam) {
  if (!record(exam) || !validForm(exam.form) || !position(exam.index, 4) ||
      !validTime(exam.startedAt) || !Array.isArray(exam.modules) ||
      exam.modules.length !== exam.index + 1) return false;
  if (exam.phase === 'complete') {
    if (exam.index !== 3 || exam.deadline !== null ||
        !validTime(exam.finishedAt) || exam.finishedAt < exam.startedAt) return false;
  } else {
    if (exam.phase !== 'testing' && !(exam.phase === 'break' && exam.index === 1)) return false;
    if (!validTime(exam.deadline) || exam.deadline < exam.startedAt) return false;
  }
  for (let i = 0; i < exam.modules.length; i++) {
    if (!validModule(exam, exam.modules[i], i)) return false;
  }
  return true;
}
