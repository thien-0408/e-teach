const sheetRequests = new Set();

function createSheetSubmission(result) {
  return {
    attemptId: result.id,
    examId: result.examId,
    revision: result.revision,
    student: result.student,
    grade: result.grade,
    answers: result.questions.map((question, index) => {
      const answer = result.answers[index];
      return [question.id, question.sourceChoiceOrder?.[answer] ?? answer];
    }),
  };
}

function postToSheet(submission) {
  return new Promise((resolve, reject) => {
    const nonce = crypto.randomUUID();
    const frame = document.createElement('iframe');
    frame.name = 'sheet-' + nonce;
    frame.hidden = true;
    const form = document.createElement('form');
    form.action = STUDYROOM_SHEET_URL;
    form.method = 'POST';
    form.target = frame.name;
    form.hidden = true;
    const field = document.createElement('input');
    field.name = 'submission';
    field.value = JSON.stringify({ ...submission, nonce, origin: location.origin });
    form.append(field);

    const cleanUp = () => {
      clearTimeout(timeout);
      window.removeEventListener('message', receive);
      form.remove();
      frame.remove();
    };
    const receive = (event) => {
      const { origin, data } = event;
      const fromGoogle = /^https:\/\/(?:[a-z0-9-]+-)?script\.googleusercontent\.com$/.test(origin)
        || origin === 'https://script.google.com';
      if (!fromGoogle || data?.type !== 'studyroom-sheet' || data.nonce !== nonce) return;
      cleanUp();
      if (data.error) reject(new Error(data.error));
      else resolve(data);
    };
    const timeout = setTimeout(() => {
      cleanUp();
      reject(new Error('The Sheet did not confirm this submission. Try again to check or send it.'));
    }, 25000);

    window.addEventListener('message', receive);
    document.body.append(frame, form);
    form.submit();
  });
}

async function syncSheetResult(result) {
  if (!STUDYROOM_SHEET_URL || !result.sheetSubmission || result.sheetReceipt || sheetRequests.has(result.id)) return;
  sheetRequests.add(result.id);
  delete result.sheetError;
  refreshSheetResult(result);
  try {
    result.sheetReceipt = await postToSheet(result.sheetSubmission);
    delete result.sheetSubmission;
  } catch (error) {
    result.sheetError = error.message;
  } finally {
    sheetRequests.delete(result.id);
    persist();
    refreshSheetResult(result);
  }
}

function refreshSheetResult(result) {
  if (role === 'student' && !entryMode && page === 'result' && resultId === result.id) render();
}

function sheetStatusMarkup(result) {
  const receipt = result.sheetReceipt;
  if (receipt) {
    const status = receipt.finalScore === null
      ? 'Saved to Google Sheets. Written answers are awaiting marking.'
      : 'Saved to Google Sheets. Final score: ' + receipt.finalScore + '%.';
    return `<p class="ops-notice green" role="status">${e(status)}</p>`;
  }
  if (!STUDYROOM_SHEET_URL) {
    return '<p class="ops-notice yellow" role="status">Google Sheets is not connected. This submission is saved on this device.</p>';
  }
  if (sheetRequests.has(result.id)) {
    return '<p class="ops-notice yellow" role="status">Sending to Google Sheets…</p>';
  }
  return `<div class="ops-notice yellow"><p role="status">${e(result.sheetError || 'Waiting to send to Google Sheets.')}</p>${btn('Retry sending', 'sheet-retry', '', `data-id="${e(result.id)}"`)}</div>`;
}

function syncPendingSheetResults() {
  if (!studentSession) return;
  // Send sequentially so resuming several offline submissions doesn't burst Apps Script.
  return studentResults().reduce((queue, result) => queue.then(() => syncSheetResult(result)), Promise.resolve());
}

window.addEventListener('online', () => void syncPendingSheetResults());
