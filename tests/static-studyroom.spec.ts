import { expect, test, type Page } from '@playwright/test';
import { mkdir } from 'node:fs/promises';

async function chooseGrade(page: Page, grade: number) {
  await page.getByRole('radio', { name: 'Grade ' + grade, exact: true }).check();
  await page.getByRole('button', { name: 'Continue with Grade ' + grade }).click();
}

async function signIn(page: Page, account: string) {
  await page.getByRole('button', { name: 'Use ' + account, exact: true }).click();
  await page.locator('#entry-form button[type=submit]').click();
}

test('demo roles require matching credentials and Grade 4 opens the bundled lesson', async ({ page }) => {
  await page.goto('/');
  await mkdir('.artifacts/static-site', { recursive: true });
  for (const width of [1440, 390]) {
    await page.setViewportSize({ width, height: width === 390 ? 844 : 1000 });
    await page.screenshot({ path: '.artifacts/static-site/portal-' + width + '.png', fullPage: true });
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
  }
  await page.setViewportSize({ width: 1440, height: 1000 });

  await chooseGrade(page, 4);
  await page.getByLabel('Student account').fill('student');
  await page.getByLabel('Password', { exact: true }).fill('studyroom');
  await page.getByRole('button', { name: 'Sign in to Grade 4' }).click();
  await expect(page.getByRole('alert')).toContainText('Check the account');
  await signIn(page, 'student4');
  await expect(page.getByText('Grade 4 student', { exact: true })).toBeVisible();
  await page.getByRole('navigation').getByRole('button', { name: 'Learning materials' }).click();
  await page.locator('[data-action="lesson"][data-id="grade-4-math-25"]').click();
  await expect(page.frameLocator('#lesson-frame').locator('body')).toContainText(/tổng và hiệu/i);
  await page.getByRole('button', { name: 'Close lesson', exact: true }).click();
  await page.getByRole('button', { name: 'Return to sign in' }).click();
  await page.locator('[data-action="entry-teacher"]').click();
  await signIn(page, 'teacher');
  await expect(page.getByText('Teacher demo', { exact: true })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Scorebook' })).toBeVisible();
  await page.getByRole('button', { name: 'Return to sign in' }).click();
  await page.locator('[data-action="entry-admin"]').click();
  await signIn(page, 'admin');
  await expect(page.getByText('Administrator', { exact: true })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Open project repository' })).toBeVisible();
});

test('students keep separate attempts and see only their own results', async ({ page }) => {
  const endpoint = 'https://script.google.com/macros/s/test-deployment/exec';
  const sent: { attemptId: string; nonce: string; origin: string; answers: unknown[] }[] = [];
  await page.route('**/sheet-config.js', route => route.fulfill({
    contentType: 'text/javascript',
    body: 'const STUDYROOM_SHEET_URL = ' + JSON.stringify(endpoint) + ';',
  }));
  await page.route(endpoint, route => {
    const payload = new URLSearchParams(route.request().postData() ?? '').get('submission');
    const submission = JSON.parse(payload ?? '{}');
    sent.push(submission);
    const response = {
      type: 'studyroom-sheet',
      nonce: submission.nonce,
      ...(sent.length === 1 ? { error: 'Please retry.' } : { finalScore: 8 }),
    };
    return route.fulfill({
      contentType: 'text/html',
      body: '<script>window.top.postMessage(' + JSON.stringify(response) + ',' +
        JSON.stringify(submission.origin) + ')</script>',
    });
  });
  await page.goto('/');
  await chooseGrade(page, 6);
  await signIn(page, 'student');
  await page.getByRole('button', { name: 'Take the challenge' }).click();
  await page.getByRole('button', { name: 'Begin exam' }).click();
  await page.getByRole('radio', { name: /in late January or early February/i }).click();
  await page.getByRole('button', { name: 'Return to sign in' }).click();
  await chooseGrade(page, 6);
  await signIn(page, 'student2');
  await expect(page.getByText('Second student', { exact: true })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Take the challenge' })).toBeVisible();
  await page.getByRole('button', { name: 'Return to sign in' }).click();

  await page.reload();
  await chooseGrade(page, 6);
  await signIn(page, 'student');
  await expect(page.getByText('1 of 12 answered', { exact: true })).toBeVisible();
  await page.getByRole('button', { name: 'Submit exam', exact: true }).click();
  await page.getByRole('dialog').getByRole('button', { name: 'Submit exam', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Examination submitted.' })).toBeVisible();
  await expect(page.getByText('Please retry.')).toBeVisible();
  await page.getByRole('button', { name: 'Retry sending' }).click();
  await expect(page.getByText('Saved to Google Sheets. Final score: 8%.')).toBeVisible();
  expect(sent).toHaveLength(2);
  expect(sent[0].attemptId).toBe(sent[1].attemptId);
  expect(sent[0].answers[0]).toEqual(['eng-mixed-06-q1', 1]);
  await page.getByRole('button', { name: 'Return to sign in' }).click();
  await chooseGrade(page, 6);
  await signIn(page, 'student2');
  await page.getByRole('button', { name: 'My results', exact: true }).click();
  await expect(page.locator('main')).not.toContainText('English · Reading & writing');

});
