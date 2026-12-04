const SCORE_TAB = 'Scores';
const SCORE_COLUMNS = [
  'attempt_id', 'submitted_at', 'student', 'grade', 'exam_id', 'revision',
  'exam_title', 'earned_points', 'max_points', 'final_score', 'marking_status', 'answers_json',
];
const UUID = /^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/i;

function doPost(event) {
  const config = PropertiesService.getScriptProperties();
  const origin = config.getProperty('SITE_ORIGIN') || 'https://thien-0408.github.io';
  const raw = event.parameter.submission;
  let request;
  try {
    if (typeof raw !== 'string' || raw.length > 120000) throw Error('Invalid submission.');
    request = JSON.parse(raw);
    if (request.origin !== origin || !UUID.test(request.nonce)) throw Error('Invalid sender.');
  } catch {
    return HtmlService.createHtmlOutput('Invalid submission.');
  }

  let result;
  try {
    const scored = scoreSubmission(request);
    result = saveSubmission(config.getProperty('SPREADSHEET_ID'), request, scored);
  } catch (error) {
    console.error(error.message);
    result = { error: error instanceof SubmissionError
      ? error.message
      : 'The Sheet could not save this submission. Try again.' };
  }
  const message = JSON.stringify({ type: 'studyroom-sheet', nonce: request.nonce, ...result })
    .replace(/</g, '\\u003c');
  return HtmlService.createHtmlOutput(
    '<!doctype html><title>Studyroom submission</title><script>window.top.postMessage('
    + message + ',' + JSON.stringify(origin) + ')</script>',
  ).setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

class SubmissionError extends Error {}

function scoreSubmission(request) {
  const student = STUDYROOM_ACCOUNTS.find(account => account.role === 'student'
    && account.account === request.student && account.grade === request.grade);
  const exam = STUDYROOM_EXAMS.find(item => item.id === request.examId
    && item.revision === request.revision && item.status === 'published');
  if (!student || !exam || (exam.grade && exam.grade !== 'all' && Number(exam.grade) !== student.grade)
      || !UUID.test(request.attemptId)) {
    throw new SubmissionError('This account or exam revision is unavailable.');
  }
  if (!Array.isArray(request.answers) || request.answers.length !== exam.questions.length
      || !request.answers.every(entry => Array.isArray(entry) && entry.length === 2)) {
    throw new SubmissionError('Invalid answer list.');
  }
  const answers = new Map(request.answers);
  const marks = exam.questions.map(question => {
    if (!answers.has(question.id) || !validAnswer(question, answers.get(question.id))) {
      throw new SubmissionError('Invalid answer for this exam.');
    }
    return gradeQuestion(question, answers.get(question.id));
  });
  const result = { exam, marks };
  updateMarkTotals(result);
  result.finalScore = marks.some(mark => mark.pending) ? null : result.score;
  return result;
}

function validAnswer(question, answer) {
  if (answer === null) return true;
  if (isWritten(question)) return typeof answer === 'string' && answer.length <= 4000;
  if (qType(question) === 'rearrange') {
    return Array.isArray(answer) && answer.length <= question.tokens.length
      && new Set(answer).size === answer.length
      && answer.every(index => Number.isInteger(index) && index >= 0 && index < question.tokens.length);
  }
  const count = qType(question) === 'tf' ? 2 : question.options.length;
  return Number.isInteger(answer) && answer >= 0 && answer < count;
}

function saveSubmission(sheetId, request, scored) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const book = SpreadsheetApp.openById(sheetId);
    const sheet = book.getSheetByName(SCORE_TAB) || book.insertSheet(SCORE_TAB);
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(SCORE_COLUMNS);
      sheet.setFrozenRows(1);
    }
    const count = sheet.getLastRow() - 1;
    const existing = count > 0
      ? sheet.getRange(2, 1, count, 1).createTextFinder(request.attemptId).matchEntireCell(true).findNext()
      : null;
    if (existing) {
      const [previousStudent, previousGrade, previousExam, previousRevision] = sheet
        .getRange(existing.getRow(), 3, 1, 4).getValues()[0];
      if (previousStudent !== request.student || previousGrade !== request.grade
          || previousExam !== request.examId || String(previousRevision) !== request.revision) {
        throw new SubmissionError('This submission ID is already in use.');
      }
      const savedScore = sheet.getRange(existing.getRow(), 10).getValue();
      return { finalScore: savedScore === '' ? null : savedScore };
    }
    sheet.appendRow([
      request.attemptId, new Date(), request.student, request.grade, request.examId,
      request.revision, scored.exam.title, scored.earnedPoints, scored.maxPoints,
      scored.finalScore ?? '', scored.finalScore === null ? 'pending' : 'final', JSON.stringify(request.answers),
    ]);
    SpreadsheetApp.flush();
    return { finalScore: scored.finalScore };
  } finally {
    lock.releaseLock();
  }
}
