import { mkdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { chromium } from 'playwright';

const source = pathToFileURL(
  resolve('previews/studyroom-mixed-exams.html'),
).href;
const browser = await chromium.launch({
  executablePath: process.env.STUDYROOM_CHROMIUM_PATH,
});
const student =
  "selectedGrade=6;studentSession={account:'student',grade:6};enterWorkspace('student');";
const practice = student + 'startFresh(demoMixed);';
const states = {
  portal: '',
  student,
  formal:
    student + "startIntegrityExam(state.exams.find(x=>x.id==='math-01'));",
  builder:
    "enterWorkspace('teacher');state.draft=structuredClone(demoMixed);navigate('builder');",
  admin: "enterWorkspace('admin');",
  import:
    "enterWorkspace('admin');importBuffer={name:'reading.json',questions:demoMixed.questions,passages:demoMixed.passages};navigate('admin-import');",
  reading: practice,
  rearrange: practice + 'state.attempt.index=6;render();',
  marking:
    practice +
    "state.attempt.answers[9]='thirty classrooms and a large library in my new school.';finishExam();enterWorkspace('admin');navigate('admin-scores');opsDetail(adminRows().find(r=>r.title===demoMixed.title).id);",
};
mkdirSync('.artifacts/reference', { recursive: true });
try {
  for (const [width, height] of [
    [1440, 1000],
    [390, 844],
  ]) {
    for (const [screen, prepare] of Object.entries(states)) {
      const page = await browser.newPage({ viewport: { width, height } });
      await page.goto(source);
      if (prepare) await page.evaluate(prepare);
      await page.screenshot({
        path: '.artifacts/reference/' + screen + '-' + width + '.png',
        animations: 'disabled',
      });
      await page.close();
    }
  }
} finally {
  await browser.close();
}
