import { test, expect } from './fixtures.mjs';

const open = (page, paper = 11) => page.goto('/sheet.html?test=' + paper);
const button = (page, name) => page.getByRole('button', { name, exact: true });
const pick = (page, n, letter) => button(page, 'Question ' + n + ', ' + letter);
const moduleButton = (page, i) => page.getByRole('navigation', {name: 'Test modules'}).getByRole('button').nth(i);

test('paper links stay on approved College Board documents, with module numbers restarted', async ({ page }) => {
  await open(page, '12');
  await expect(page.getByRole('heading', {name: 'Choose a practice paper'})).toBeVisible();
  await expect(page.locator('#sheet')).toBeHidden();
  for (let n = 4; n <= 11; n++) {
    await open(page, n);
    const base = 'https://satsuite.collegeboard.org/media/pdf/';
    await expect(page.locator('#pdf')).toHaveAttribute('href', base + 'sat-practice-test-' + n + '-digital.pdf');
    await expect(page.locator('#pdf')).toHaveAttribute('target', '_blank');
    await expect(page.locator('#guide')).toHaveAttribute('href', base + 'scoring-sat-practice-test-' + n + '-digital.pdf');
    await expect(page.locator('#explanations')).toHaveAttribute('href', base + 'sat-practice-test-' + n + '-answers-digital.pdf');
  }
  for (const [i, count] of [33, 33, 27, 27].entries()) {
    await moduleButton(page, i).click();
    await expect(page.locator('#rows .row')).toHaveCount(count);
    await expect(page.locator('#rows .number').first()).toHaveText('1');
    await expect(page.locator('#rows .number').last()).toHaveText(String(count));
    await expect(page.locator('#time')).toHaveText(i < 2 ? '39:00' : '43:00');
    await expect(page.locator('#calculators')).toBeVisible({visible: i >= 2});
    await pick(page, count, 'D').click();
  }
  await expect(page.locator('#count')).toHaveText('4 of 120 answered');
  await expect(page.locator('#calculators a').first()).toHaveAttribute('href', 'https://www.desmos.com/testing/collegeboard/graphing');
  await expect(page.locator('#calculators a').last()).toHaveAttribute('href', 'https://www.desmos.com/testing/collegeboard/scientific');
});

test('paper answers, bookmarks and numeric drafts survive reload and are isolated by test', async ({ page }) => {
  await page.setViewportSize({width: 320, height: 720});
  await open(page);
  await pick(page, 1, 'A').press('Space');
  await button(page, 'Flag question 1').click();
  await page.reload();
  await expect(pick(page, 1, 'A')).toHaveAttribute('aria-pressed', 'true');
  await button(page, 'Flagged only (1)').click();
  await expect(page.locator('#rows .row:visible')).toHaveCount(1);
  await button(page, 'Flag question 1').click();
  await expect(page.locator('#empty')).toBeVisible();
  await moduleButton(page, 2).click();
  const input = page.getByLabel('Question 1, numeric answer');
  await input.fill('1/0');
  await expect(input).toHaveAttribute('aria-invalid', 'true');
  await expect(page.locator('#count')).toHaveText('1 of 120 answered');
  await input.fill('-2/3');
  await expect(page.locator('#count')).toHaveText('2 of 120 answered');
  await page.reload();
  await expect(input).toHaveValue('-2/3');
  await pick(page, 1, 'C').click();
  await expect(input).toHaveValue('');
  await input.fill('.125');
  await expect(pick(page, 1, 'C')).toHaveAttribute('aria-pressed', 'false');
  expect(await page.evaluate(() => document.body.scrollWidth <= innerWidth)).toBe(true);
  await open(page, 4);
  await expect(page.locator('#count')).toHaveText('0 of 120 answered');
  await open(page);
  await expect(input).toHaveValue('.125');
  await moduleButton(page, 0).click();
  await pick(page, 1, 'A').click();
  await expect(page.locator('#count')).toHaveText('1 of 120 answered');
});

test('paper timer uses an absolute deadline, pauses on module change and stays optional', async ({ page }) => {
  await open(page);
  const time = page.locator('#time');
  await button(page, 'Start timer').click();
  await page.clock.fastForward(5000);
  await page.reload();
  await expect(time).toHaveText('38:55');
  await moduleButton(page, 1).click();
  await page.clock.fastForward(10000);
  await expect(time).toHaveText('39:00');
  await moduleButton(page, 0).click();
  await expect(time).toHaveText('38:55');
  await button(page, 'Resume').click();
  await page.clock.fastForward(39 * 60000);
  await expect(time).toHaveText('00:00');
  await pick(page, 2, 'A').click();
  await button(page, 'Restart').click();
  await page.clock.fastForward(1000);
  await expect(time).toHaveText('38:59');
  await button(page, 'Reset').click();
  await expect(time).toHaveText('39:00');
  await expect(pick(page, 2, 'A')).toHaveAttribute('aria-pressed', 'true');
});

test('manual section ranges validate and combine without grading answers', async ({ page }) => {
  await open(page, 6);
  const fields = page.locator('#ranges input');
  for (const [i, value] of ['750','780','690','720'].entries()) await fields.nth(i).fill(value);
  await expect(page.locator('#total')).toHaveText('1440–1500 / 1600');
  await page.reload();
  await expect(page.locator('#total')).toHaveText('1440–1500 / 1600');
  await fields.nth(1).fill('740');
  await expect(page.locator('#score-error')).toContainText('at least');
  await fields.nth(1).fill('805');
  await expect(page.locator('#score-error')).toContainText('200 and 800');
  for (const field of await fields.all()) await field.fill('800');
  await expect(page.locator('#total')).toHaveText('1600 / 1600');
  await open(page, 7);
  await expect(page.locator('#total')).toHaveText('— / 1600');
});

test('blocked storage keeps a usable paper sheet and warns the learner', async ({ page }) => {
  await page.addInitScript(() => Object.defineProperty(window, 'localStorage', {
    get() { throw new DOMException('blocked', 'SecurityError'); },
  }));
  await open(page);
  await expect(page.locator('#save')).toContainText('cannot be saved');
  await pick(page, 33, 'B').click();
  await expect(page.locator('#count')).toHaveText('1 of 120 answered');
});
