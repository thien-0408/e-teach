import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { strict as assert } from 'node:assert';
import { test } from 'node:test';

const source = [
  'frontend/accounts.js', 'frontend/exams.js', 'frontend/grading.js', 'sheets/receiver.gs',
].map(path => readFileSync(path, 'utf8')).join('\n');

const setup = `
  const exam = STUDYROOM_EXAMS.find(item => item.id === 'eng-mixed-06');
  const request = {
    attemptId: '8d292f3b-ac65-44cc-8cf8-1c7f08e42c31',
    examId: exam.id,
    revision: exam.revision,
    student: 'student',
    grade: 6,
    finalScore: 100,
    answers: exam.questions.map(question => [question.id, null]),
  };
`;

test('receiver grades canonical answers and ignores a claimed score', () => {
  const outcome = runInNewContext(source + setup + `
    request.answers.reverse();
    request.answers.find(([id]) => id.endsWith('-q1'))[1] = 1;
    request.answers.find(([id]) => id.endsWith('-q7'))[1] = [0, 1, 2, 3, 4, 5, 6, 7];
    request.answers.find(([id]) => id.endsWith('-q10'))[1] = '  THIRTY classrooms and a large library in my new school.';
    const scored = scoreSubmission(request);
    JSON.stringify([scored.earnedPoints, scored.maxPoints, scored.finalScore]);
  `);
  assert.equal(outcome, '[0.75,3,25]');
});

test('receiver rejects mismatched learners, revisions and invalid response indexes', () => {
  for (const change of [
    "request.student = 'teacher';",
    'request.grade = 4;',
    "request.revision = 'another-revision';",
    'request.answers[0][1] = 4;',
    'request.answers[6][1] = [0, 0];',
    'request.answers[1][0] = request.answers[0][0];',
  ]) {
    assert.throws(() => runInNewContext(source + setup + change + 'scoreSubmission(request)'), {
      name: 'Error',
      message: /unavailable|Invalid answer/,
    });
  }
});
