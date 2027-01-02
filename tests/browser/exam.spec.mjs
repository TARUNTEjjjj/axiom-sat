// Full forms use a different store, clock and question bank than short practice.
import { test, expect, START } from './fixtures.mjs';

const minute = 60_000;
const saved = page => page.evaluate(() => JSON.parse(localStorage.getItem('axiom.exam.v1')));
const action = (page, name, value) => page.locator(
  '[data-act="' + name + '"]' + (value === undefined ? '' : '[data-value="' + value + '"]'),
);

async function begin(page, number = 1) {
  await page.goto('/exam');
  await page.getByRole('button', {name: 'Start test ' + number}).click();
  await page.getByRole('button', {name: 'Begin test'}).click();
  await expect(action(page, 'grid')).toHaveText('Question 1 of 27');
  await expect(page.locator('#clock')).toHaveText('32:00');
}

async function submit(page, size) {
  await action(page, 'grid').click();
  await expect(action(page, 'jump')).toHaveCount(size);
  await action(page, 'review').click();
  await expect(page.getByRole('heading', {name: 'Check your work'})).toBeVisible();
  await action(page, 'confirm').click();
  await action(page, 'submit').click();
}

test('full test keeps the answer, flag, highlight and eliminated choice across navigation and reload', async ({page}) => {
  await begin(page);
  await expect(action(page, 'calculator')).toHaveCount(0);
  await expect(action(page, 'reference')).toHaveCount(0);
  await action(page, 'directions').click();
  await expect(page.getByRole('dialog')).toContainText('Read the passage');
  await page.keyboard.press('Escape');
  await action(page, 'answer', 'C').click();
  await action(page, 'flag').click();
  await action(page, 'eliminate').click();
  await page.getByRole('button', {name:'Eliminate choice B'}).click();
  await expect(page.getByRole('button', {name:'Restore choice B'})).toHaveAttribute('aria-pressed','true');
  // Make a real partial selection without depending on a particular font's letter widths.
  const text = await page.locator('#passage').evaluate(el => {
    const range = document.createRange();
    range.setStart(el.firstChild, 0);
    range.setEnd(el.firstChild, 14);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    return selection.toString();
  });
  await page.clock.runFor(50);
  await action(page, 'paint', 'blue').click();
  await expect(page.locator('#passage mark.blue')).toHaveText(text);
  await action(page, 'note').click();
  await page.locator('#note').fill('Recheck the location of the pier.');
  await page.getByRole('button', {name:'Done'}).click();
  await action(page, 'next').click();
  await expect(action(page, 'grid')).toHaveText('Question 2 of 27');
  await expect(page.locator('#passage mark')).toHaveCount(0);
  await action(page, 'grid').click();
  await expect(action(page, 'jump', 0)).toHaveAccessibleName('Question 1, answered, marked for review');
  await action(page, 'jump', 8).click();
  await expect(action(page, 'grid')).toHaveText('Question 9 of 27');
  await page.clock.fastForward(3 * minute);
  const before = (await saved(page)).active;
  expect(before.deadline).toBe(START.getTime() + 32 * minute);
  expect(before.modules[0].cursor).toBe(8);
  await page.reload();
  await expect(page.locator('[data-act=resume], [data-act=grid]')).toBeVisible();
  if (await action(page, 'resume').isVisible()) await action(page, 'resume').click();
  await expect(action(page, 'grid')).toHaveText('Question 9 of 27');
  await expect(page.locator('#clock')).toHaveText('29:00');
  const after = (await saved(page)).active;
  expect(after.deadline).toBe(before.deadline);
  expect(after.modules).toEqual(before.modules);
  await action(page, 'grid').click();
  await action(page, 'jump', 0).click();
  await expect(action(page, 'answer', 'C')).toHaveAttribute('aria-pressed', 'true');
  await expect(action(page, 'flag')).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('#passage mark.blue')).toHaveText(text);
  await action(page, 'note').click();
  await expect(page.locator('#note')).toHaveValue('Recheck the location of the pier.');
  await page.keyboard.press('Escape');
  if (await action(page, 'eliminate').getAttribute('aria-pressed') === 'false') await action(page, 'eliminate').click();
  await page.getByRole('button', {name:'Restore choice B'}).click();
  await expect(page.getByRole('button', {name:'Eliminate choice B'})).toBeVisible();
});

test('early submission routes sections independently, offers Math tools and saves the scored review', async ({page}) => {
  await begin(page);
  // Enter exactly 15 scored answers correctly via the UI, enough for the advanced route.
  const first = await page.evaluate(async () => {
    const { getItems, isScored } = await import('/src/exam/engine.js');
    return getItems('A', 0, 'mixed').map((item, i) => isScored(0, i) ? item.answer : '');
  });
  let correct = 0;
  for (const key of first) {
    if (key) {
      await action(page, 'answer', key).click();
      if (++correct === 15) break;
    }
    await action(page, 'next').click();
  }
  await submit(page, 27);
  await expect(page.locator('.bar h1')).toContainText('Section 1, Module 2');
  expect((await saved(page)).active.modules[1].route).toBe('advanced');
  await expect(action(page, 'back')).toHaveCount(0);
  await submit(page, 27);
  await expect(action(page, 'end-break')).toBeVisible();
  await action(page, 'end-break').click();
  await expect(action(page, 'grid')).toHaveText('Question 1 of 22');
  await expect(page.locator('#clock')).toHaveText('35:00');
  await expect(action(page, 'note')).toHaveCount(0);
  await action(page, 'directions').click();
  await expect(page.getByRole('dialog')).toContainText('fraction');
  await page.keyboard.press('Escape');
  await action(page, 'calculator').click();
  for (const kind of ['graphing','scientific']) {
    const link = page.locator('[data-calculator="' + kind + '"]');
    await expect(link).toHaveAttribute('href', 'https://www.desmos.com/testing/collegeboard/' + kind);
    await expect(link).toHaveAttribute('target', '_blank');
    await expect(link).toHaveAttribute('rel', /noopener/);
  }
  await page.keyboard.press('Escape');
  await action(page, 'reference').click();
  await expect(page.locator('.formula-sheet')).toBeVisible();
  await expect(page.locator('.formula-sheet')).toContainText('Circle');
  await page.keyboard.press('Escape');
  const numeric = await page.evaluate(async () => {
    const { getItems, isScored } = await import('/src/exam/engine.js');
    const items = getItems('A', 2, 'mixed');
    const index = items.findIndex((item, i) => item.type === 'spr' && isScored(2, i));
    return { index, answer:items[index].answer };
  });
  await action(page, 'grid').click();
  await action(page, 'jump', numeric.index).click();
  await page.locator('#spr').fill(numeric.answer);
  await action(page, 'flag').click();
  await submit(page, 22);
  await expect(page.locator('.bar h1')).toContainText('Section 2, Module 2');
  expect((await saved(page)).active.modules[3].route).toBe('standard');
  await submit(page, 22);
  await expect(page.getByRole('heading', {name:'Practice score estimate'})).toBeVisible();
  await expect(page.locator('.scores strong')).toHaveText(['600 / 1600','380 / 800','220 / 800']);
  await expect(page.locator('.review-item')).toHaveCount(98);
  await expect(page.locator('.review-item summary').filter({hasText:'Unscored'})).toHaveCount(8);
  await action(page, 'filter', 'flags').click();
  await expect(page.locator('.review-item')).toHaveCount(1);
  await page.locator('.review-item summary').click();
  await expect(page.locator('.review-item')).toContainText('Correct answer');
  const completed = await saved(page);
  expect(completed.active).toBeNull();
  expect(completed.reports).toHaveLength(1);
  await action(page, 'home').click();
  await page.reload();
  await action(page, 'report', 0).click();
  await expect(page.locator('.review-item')).toHaveCount(98);
});

test('full test 2 expires on the original four deadlines with a ten-minute break', async ({page}) => {
  await begin(page, 2);
  await action(page, 'timer').click();
  await expect(page.locator('#clock')).toBeHidden();
  await page.clock.fastForward(27 * minute);
  await expect(page.locator('#clock')).toBeVisible();
  await expect(page.locator('#clock')).toHaveText('5:00');
  await expect(action(page, 'timer')).toBeHidden();
  await action(page, 'grid').click();
  await page.clock.fastForward(5 * minute);
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await expect(page.locator('.bar h1')).toContainText('Section 1, Module 2');
  await page.clock.fastForward(32 * minute);
  await expect(action(page, 'end-break')).toBeVisible();
  expect((await saved(page)).active.deadline).toBe(START.getTime() + 74 * minute);
  await page.clock.fastForward(9 * minute);
  await expect(action(page, 'end-break')).toBeVisible();
  await page.clock.fastForward(minute);
  await expect(page.locator('.bar h1')).toContainText('Section 2, Module 1');
  await expect(page.locator('#clock')).toHaveText('35:00');
  await page.clock.fastForward(35 * minute);
  await expect(page.locator('.bar h1')).toContainText('Section 2, Module 2');
  await page.clock.fastForward(35 * minute);
  await expect(page.locator('.scores strong').first()).toHaveText('400 / 1600');
  const { active, reports } = await saved(page);
  expect(active).toBeNull();
  expect(reports[0].form).toBe('B');
  expect(reports[0].finishedAt).toBe(START.getTime() + 144 * minute);
});

test('official practice links and answer sheets keep their paper numbers paired', async ({page}) => {
  await page.goto('/exam#papers');
  const cards = page.locator('#papers .paper');
  await expect(cards).toHaveCount(8);
  for (let n = 4; n <= 11; n++) {
    const card = cards.filter({has:page.getByRole('heading',{name:'SAT Practice Test ' + n, exact:true})});
    const pdf = 'https://satsuite.collegeboard.org/media/pdf/';
    const hrefs = await card.locator('a').evaluateAll(links => links.map(a => a.getAttribute('href')));
    expect(hrefs).toEqual([
      pdf + 'sat-practice-test-' + n + '-digital.pdf',
      pdf + 'scoring-sat-practice-test-' + n + '-digital.pdf',
      pdf + 'sat-practice-test-' + n + '-answers-digital.pdf',
      'sheet.html?test=' + n,
    ]);
  }
  await page.getByRole('link', {name:'Answer sheet for Test 11'}).click();
  await expect(page.locator('#name')).toHaveText('SAT Practice Test 11');
  await expect(page.locator('#pdf')).toHaveAttribute('href', /sat-practice-test-11-digital\.pdf$/);
});

test('keyboard reading tools adjust the guide and passage width without losing work', async ({page}) => {
  await begin(page);
  await action(page, 'answer', 'B').click();
  const before = (await saved(page)).active;
  const divider = page.getByRole('separator', {name:'Reading pane width'});
  await divider.press('ArrowRight');
  await expect(divider).toHaveAttribute('aria-valuenow', '52');
  await action(page, 'more').click();
  await action(page, 'reader').click();
  const guide = page.getByRole('slider', {name:'Reading guide position'});
  await expect(guide).toBeFocused();
  await guide.press('ArrowDown');
  await expect(guide).toHaveAttribute('aria-valuenow', '53');
  await action(page, 'more').click();
  await action(page, 'zoom').click();
  await expect(action(page, 'zoom')).toContainText('125%');
  await action(page, 'reader').click();
  await expect(guide).toHaveCount(0);
  await expect(divider).toHaveAttribute('aria-valuenow', '52');
  await expect(action(page, 'answer', 'B')).toHaveAttribute('aria-pressed', 'true');
  expect((await saved(page)).active).toEqual(before);
});

test('an incomplete numeric draft is unanswered in the navigator and skipped in the report', async ({page}) => {
  await begin(page);
  await page.clock.fastForward(74 * minute);
  await expect(action(page, 'grid')).toHaveText('Question 1 of 22');
  const index = await page.evaluate(async () => {
    const { getItems } = await import('/src/exam/engine.js');
    return getItems('A', 2, 'mixed').findIndex(item => item.type === 'spr');
  });
  await action(page, 'grid').click();
  await action(page, 'jump', index).click();
  await page.locator('#spr').fill('3/');
  await expect(page.locator('#spr')).toHaveAttribute('aria-invalid', 'true');
  await action(page, 'flag').click();
  await action(page, 'grid').click();
  await expect(action(page, 'jump', index)).toHaveAccessibleName('Question ' + (index + 1) + ', unanswered, marked for review');
  await page.keyboard.press('Escape');
  await page.clock.fastForward(70 * minute);
  await action(page, 'filter', 'flags').click();
  await expect(page.locator('.review-item')).toHaveCount(1);
  await expect(page.locator('.review-item summary')).toContainText('Skipped');
  await page.locator('.review-item summary').click();
  await expect(page.locator('.review-item')).toContainText('No answer');
});

test('a phone keeps the current answer in view and starts a new passage at its beginning', async ({page})=>{
  await page.setViewportSize({width:320,height:540});
  await begin(page);
  await action(page,'grid').click();
  await action(page,'jump',26).click();
  const panes=page.locator('.panes');
  expect(await panes.evaluate(node=>node.scrollTop)).toBe(0);
  const option=action(page,'answer','D');
  await option.scrollIntoViewIfNeeded();
  await option.click();
  await expect(option).toBeInViewport();
  await expect(option).toHaveAttribute('aria-pressed','true');
  await action(page,'back').click();
  expect(await panes.evaluate(node=>node.scrollTop)).toBe(0);
  await expect(page.locator('#passage')).toBeInViewport();
});

test('stored notes survive leaving and resuming a test',async ({page})=>{
  await begin(page);
  await action(page,'note').click();
  const message='Look for <evidence> & rhythm';
  await page.locator('#note').fill(message);
  await page.getByRole('button',{name:'Done'}).click();
  await action(page,'more').click();
  await action(page,'exit').click();
  await page.clock.fastForward(60000);
  await action(page,'resume').click();
  await expect(page.locator('#clock')).toHaveText('31:00');
  await page.getByRole('button',{name:'View notes'}).click();
  await expect(page.locator('#note')).toHaveValue(message);
  await page.keyboard.press('Escape');
  await page.clock.fastForward(143*minute);
  await expect(page.locator('.review-item').first()).toContainText(message);
  expect(await page.locator('evidence').count()).toBe(0);
});

test('a suspended test catches up after reload without resetting time',async ({page})=>{
  await begin(page,2);
  await action(page,'answer','B').click();
  await page.goto('/bank');
  await page.clock.fastForward(76*minute);
  await page.goto('/exam#taking');
  await expect(action(page,'grid')).toHaveText('Question 1 of 22');
  await expect(page.locator('#clock')).toHaveText('33:00');
  expect((await saved(page)).active.modules[0].answers[0]).toBe('B');
});

test('pasting a long fraction never saves a truncated integer',async ({page})=>{
  await begin(page);
  await page.clock.fastForward(74*minute);
  const index=await page.evaluate(async()=>{
    const {getItems}=await import('/src/exam/engine.js');
    return getItems('A',2,'mixed').findIndex(q=>q.type==='spr');
  });
  await action(page,'grid').click();
  await action(page,'jump',index).click();
  const input=page.locator('#spr');
  await input.fill('5'+' '.repeat(31)+'/2');
  expect((await saved(page)).active.modules[2].answers[index]).toBe('5/2');
  await page.reload();
  await expect(input).toHaveValue('5/2');
  const oversized='1'.repeat(40);
  await input.fill(oversized);
  await expect(input).toHaveValue(oversized);
  await expect(input).toHaveAttribute('aria-invalid','true');
  await expect(page.locator('#spr-error')).toContainText('too long');
  expect((await saved(page)).active.modules[2].answers[index]).toBe('');
});

test('an older report stays selected across reloads and new results',async ({page})=>{
  await begin(page,2);
  await page.clock.fastForward(144*minute);
  await action(page,'home').click();
  await action(page,'overview','A').click();
  await action(page,'start').click();
  await expect(action(page,'grid')).toBeVisible();
  await page.clock.fastForward(144*minute);
  await action(page,'home').click();
  await action(page,'report',1).click();
  await expect(page.locator('.report .kicker')).toContainText('Practice Test 2');
  await page.reload();
  await expect(page.locator('.report .kicker')).toContainText('Practice Test 2');
});

test.describe('narrow screens',()=>{
  test.use({hasTouch:true,viewport:{width:390,height:820}});
  test('the first tap after selecting text records the intended choice',async ({page})=>{
    await begin(page);
    await page.locator('#passage').evaluate(el=>{
      const r=document.createRange();
      r.setStart(el.firstChild,0);
      r.setEnd(el.firstChild,11);
      const selection=window.getSelection();
      selection.removeAllRanges();
      selection.addRange(r);
    });
    await page.clock.runFor(50);
    await expect(page.locator('.highlight-tools')).toBeVisible();
    await action(page,'answer','A').tap();
    await expect(action(page,'answer','A')).toHaveAttribute('aria-pressed','true');
    expect((await saved(page)).active.modules[0].answers).toEqual({0:'A'});
  });

  test('reading focus and Math navigation remain reachable on a short screen',async ({page})=>{
    await begin(page);
    await page.setViewportSize({width:320,height:600});
    await action(page,'grid').click();
    await action(page,'jump',25).click();
    await expect(page.locator('.passage')).toBeFocused();
    await expect(page.locator('.passage')).toBeInViewport();
    await page.clock.fastForward(74*minute);
    await action(page,'next').click();
    await page.setViewportSize({width:320,height:180});
    const overflow=await page.locator('.workspace').evaluate(node=>node.scrollWidth-innerWidth);
    expect(overflow).toBeLessThanOrEqual(1);
    await action(page,'more').click();
    await expect(page.getByRole('dialog')).toBeVisible();
    await page.keyboard.press('Escape');
    await action(page,'next').click();
    await expect(action(page,'grid')).toHaveText('Question 3 of 22');
  });
});

test('the active attempt is protected when a second tab tries to edit it',async ({page})=>{
  await begin(page);
  await action(page,'note').click();
  await page.locator('#note').fill('Review the map.');
  const other=await page.context().newPage();
  try{
    await other.goto('/exam#taking');
    await expect(other.getByRole('heading',{name:'Test open in another tab'})).toBeVisible();
    await expect(page.locator('#note')).toHaveValue('Review the map.');
    await other.getByRole('button',{name:'Got it'}).click();
    await page.keyboard.press('Escape');
    await action(page,'more').click();
    await action(page,'exit').click();
    await action(other,'resume').click();
    await action(other,'note').click();
    await expect(other.locator('#note')).toHaveValue('Review the map.');
  }finally{await other.close();}
});
