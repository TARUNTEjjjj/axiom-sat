import { test, assert, assertEqual, assertThrows } from './harness.js';
import {
  createExam, endBreak, finishModule, getItems, isCorrect, isScored, score, tick, validExam,
} from '../src/exam/engine.js';
import { getTemplate } from '../src/questions/index.js';
import { createRng } from '../src/questions/prng.js';

const minute = 60_000;
const start = 1_000_000;
const forms = ['A', 'B'];
const copy = obj => JSON.parse(JSON.stringify(obj));
const routes = i => i % 2 === 0 ? ['mixed'] : ['standard', 'advanced'];

function answer(exam, count, includePretests = false) {
  const { index, form } = exam;
  const mod = exam.modules[index];
  getItems(form, index, mod.route).forEach((item, i) => {
    if (isScored(index, i) ? count-- > 0 : includePretests) mod.answers[i] = item.answer;
  });
}

test('two full tests provide distinct questions across modules, forms and alternate routes', () => {
  const questions = new Set();
  for (const form of forms) {
    for (let i = 0; i < 4; i++) {
      for (const route of routes(i)) {
        const items = getItems(form, i, route);
        assertEqual(items.length, i < 2 ? 27 : 22);
        assertEqual(items.filter((_, n) => !isScored(i, n)).length, 2);
        for (const item of items) {
          const text = i < 2 ? item.passage : item.stem;
          assert(text?.trim() && item.stem.trim() && item.explanation.trim());
          assert(!questions.has(text), 'Repeated question: ' + text);
          questions.add(text);
          assert(isCorrect(item, item.answer));
          assert(!isCorrect(item, '') && !isCorrect(item, undefined));
          if (i < 2 || item.type === 'mc') {
            assertEqual(item.choices.map(c => c.key).join(''), 'ABCD');
            assertEqual(new Set(item.choices.map(c => c.text.trim())).size, 4);
            assertEqual(item.choices.filter(c => isCorrect(item, c.key)).length, 1);
          }
        }
      }
    }
  }
  assertEqual(questions.size, 294);
});

test('all 132 fixed math items verify and both routes keep domain and response quotas', () => {
  for (const form of forms) {
    const levels = {};
    for (const [index, route] of [[2, 'mixed'], [3, 'standard'], [3, 'advanced']]) {
      const items = getItems(form, index, route);
      for (const { templateId, seed } of items) {
        const template = getTemplate(templateId);
        assert(template.verify(template.generate(createRng(seed))), templateId);
      }
      const scored = items.filter((_, i) => isScored(index, i));
      for (const [domain, count] of Object.entries({ algebra: 7, advanced: 7, psda: 3, geometry: 3 })) {
        assertEqual(scored.filter(q => q.domain === domain).length, count);
      }
      assertEqual(scored.filter(q => q.type === 'spr').length, 5);
      assertEqual(new Set(items.map(q => q.difficulty)).size, 3);
      assert(items.every((q, i) => !i || q.difficulty >= items[i - 1].difficulty));
      levels[route] = items.reduce((sum, q) => sum + q.difficulty, 0);
    }
    assert(levels.standard < levels.mixed && levels.mixed < levels.advanced);
  }
});

test('the two sections route independently using only scored answers, including threshold ties', () => {
  for (const form of forms) {
    for (const reading of [14, 15]) {
      for (const math of [11, 12]) {
        const exam = createExam(form, start);
        answer(exam, reading, reading === 14);
        finishModule(exam, start);
        assertEqual(exam.modules[1].route, reading === 15 ? 'advanced' : 'standard');
        finishModule(exam, start);
        endBreak(exam, start);
        assertEqual(exam.modules[2].route, 'mixed');
        answer(exam, math, math === 11);
        finishModule(exam, start);
        assertEqual(exam.modules[3].route, math === 12 ? 'advanced' : 'standard');
        assert(validExam(copy(exam)));
      }
    }
  }
});

test('deadlines cover 32, 32, 10, 35, 35 minutes with no carryover from early submission', () => {
  const exam = createExam('A', start);
  assertEqual(exam.deadline, start + 32 * minute);
  assert(!tick(exam, exam.deadline - 1));
  assert(tick(exam, exam.deadline));
  assertEqual(exam.index, 1);
  assertEqual(exam.deadline, start + 64 * minute);
  assert(!endBreak(exam, start + 33 * minute));
  assert(finishModule(exam, start + 34 * minute));
  assertEqual(exam.phase, 'break');
  assertEqual(exam.deadline, start + 44 * minute);
  assert(!finishModule(exam, start + 35 * minute));
  assert(endBreak(exam, start + 36 * minute));
  assertEqual(exam.deadline, start + 71 * minute);
  assertEqual(exam.index, 2);
  assert(finishModule(exam, start + 40 * minute));
  assertEqual(exam.deadline, start + 75 * minute);
  assert(tick(exam, exam.deadline));
  assertEqual(exam.finishedAt, start + 75 * minute);
  assertEqual(exam.phase, 'complete');
  assert(!finishModule(exam, exam.finishedAt) && !endBreak(exam, exam.finishedAt));
});

test('a reload after several deadlines advances once per elapsed module with exact times', () => {
  const exam = createExam('B', start);
  answer(exam, 20);
  const saved = copy(exam);
  assert(tick(saved, start + 68 * minute));
  assertEqual(saved.modules[1].route, 'advanced');
  assertEqual(saved.phase, 'break');
  assertEqual(saved.deadline, start + 74 * minute);
  assert(validExam(saved));
  assert(endBreak(saved, start + 84 * minute));
  assertEqual(saved.index, 2);
  assertEqual(saved.deadline, start + 109 * minute);
  assert(finishModule(saved, start + 500 * minute));
  assertEqual(saved.finishedAt, start + 144 * minute);
  assert(validExam(saved));
  assert(!tick(saved, start + 501 * minute));
  tick(exam, start + 501 * minute);
  assertEqual(JSON.stringify(saved), JSON.stringify(exam));
});

test('practice estimates span 400–1600 and ignore the eight embedded items', () => {
  for (const form of forms) {
    for (const correct of [false, true]) {
      const exam = createExam(form, start);
      for (let i = 0; i < 4; i++) {
        if (i === 2) endBreak(exam, start);
        assertThrows(() => score(exam));
        answer(exam, correct ? 30 : 0, !correct);
        finishModule(exam, start);
      }
      assert(validExam(exam));
      const result = score(copy(exam));
      assertEqual(result.reading, correct ? 800 : 200);
      assertEqual(result.math, correct ? 800 : 200);
      assertEqual(result.total, correct ? 1600 : 400);
    }
  }
});

test('section estimates use the route weight and round each section once', () => {
  const exam = createExam('A', start);
  [14, 25, 12, 15].forEach((count, i) => {
    if (i === 2) endBreak(exam, start);
    answer(exam, count);
    finishModule(exam, start);
  });
  const result = score(exam);
  assertEqual(result.reading, 590);
  assertEqual(result.math, 610);
  assertEqual(result.total, 1200);
});

test('restored answers, annotations and numeric drafts retain their identities', () => {
  const exam = createExam('B', start);
  const mod = exam.modules[0];
  mod.answers[0] = 'B';
  mod.notes[1] = 'Check the verb tense';
  mod.crossed[1] = ['C', 'D'];
  mod.highlights[2] = [{ start: 3, end: 8, color: 'blue' }, { start: 0, end: 3, color: 'pink' }];
  mod.flags[3] = true;
  mod.cursor = 3;
  tick(exam, start + 74 * minute);
  const math = getItems('B', 2, 'mixed');
  const i = math.findIndex(item => item.type === 'spr');
  exam.modules[2].answers[i] = '3/';
  const saved = copy(exam);
  assert(validExam(saved));
  assertEqual(JSON.stringify(saved.modules[0]), JSON.stringify(mod));
  assert(!isCorrect(math[i], '3/'));
  assert(isCorrect({ type: 'spr', answer: '2/3' }, '0.667'));
  assert(!isCorrect({ type: 'spr', answer: '2/3' }, '.667'));
  assert(!JSON.stringify(saved).includes('explanation'));
});

test('saved deadlines respect the phase budget even after a clock rollback', () => {
  const exam = createExam('A', start);
  for (const minutes of [0, 32, 64, 74, 109, 144]) {
    tick(exam, start + minutes * minute);
    assert(validExam(exam));
    const key = exam.phase === 'complete' ? 'finishedAt' : 'deadline';
    assert(!validExam({ ...exam, [key]: exam[key] + 1 }));
  }
  const early = createExam('B', start);
  for (let i = 0; i < 4; i++) {
    if (i === 2) endBreak(early, start - minute);
    finishModule(early, start - minute);
    assert(validExam(early));
  }
  assertEqual(early.finishedAt, start);
});

test('corrupt exam data, out-of-range question indices and altered routes fail validation', () => {
  assertThrows(() => createExam('C', start));
  assertThrows(() => getItems('A', 0, 'standard'));
  assertThrows(() => getItems('A', 3, 'mixed'));
  for (const state of [null, {}, 'A', 1, false]) assert(!validExam(state));
  const exam = createExam('B', start);
  finishModule(exam, start);
  for (const edit of [
    e => { e.deadline = null; },
    e => { e.deadline = start; },
    e => { e.timerHidden = 'no'; },
    e => { e.phase = 'complete'; },
    e => { e.index = 2; },
    e => { e.modules[0].cursor = 27; },
    e => { e.modules[1].route = 'advanced'; },
    e => { e.modules[1].answers[1] = 'Z'; },
    e => { e.modules[1].crossed[2] = ['E']; },
    e => { e.modules[1].crossed[2] = ['B', 'B']; },
    e => { e.modules[1].crossed[2] = ['B']; e.modules[1].answers[2] = 'B'; },
    e => { e.modules[0].flags[-1] = true; },
    e => { e.modules[0].notes[1] = 'x'.repeat(1201); },
    e => { e.modules[0].highlights[1] = [{ start: 0, end: 3, color: 'red' }]; },
    e => { e.modules[0].highlights[0] = [{ start: 8, end: 3, color: 'blue' }]; },
    e => { e.modules[0].highlights[0] = [{ start: 0, end: 9999, color: 'pink' }]; },
    e => { e.modules[0].highlights[0] = [{ start: 1, end: 7, color: 'blue' }, { start: 4, end: 9, color: 'pink' }]; },
    e => { e.modules[0].answers.constructor = 'A'; },
  ]) {
    const damaged = copy(exam);
    edit(damaged);
    assert(!validExam(damaged), String(edit));
  }
});
