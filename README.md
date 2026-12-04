# Studyroom

Studyroom is a static GitHub Pages site. Accounts, exams, and lesson content are versioned in Git. Google Sheets holds the shared scorebook. The browser keeps in-progress answers and a queue for submissions that have yet to reach the Sheet.

## Development

Use Node.js 24 or later and Bun.

```sh
bun install --frozen-lockfile
bun run dev
```

Open http://localhost:3000. The demo password is `studyroom` for every role.

| Role | Accounts | Entry |
| --- | --- | --- |
| Student | `student4` | Grade 4 |
| Student | `student`, `student2` | Grade 6 |
| Teacher | `teacher` | Teacher sign in |
| Admin | `admin` | Admin sign in |

Edit accounts in `frontend/accounts.js`, assessments in `frontend/exams.js`, and lessons in `frontend/app.js` or their standalone HTML source. Increment the exam's `revision` when changing its questions or scoring. Deploy the matching Apps Script code when changing the account list, exam catalog, or grading logic. Previously submitted rows stay in the Sheet.

The current accounts, exam keys, and timer are public demo features. The receiver computes scores from the submitted answers, but uses the public roster and accepts learner identifiers declared by the browser. Use this deployment for demo data. A real school rollout needs private authentication and server-verified exam sessions.

## Google Sheets setup

1. Create or open a private Google Sheet and copy the ID from its URL.
2. Run `bun run build:sheets`. In Google Apps Script, create a project and paste the generated `.artifacts/sheets/Code.gs` into `Code.gs`.
3. In **Project Settings → Script properties**, add `SPREADSHEET_ID` with the Sheet ID. The default `SITE_ORIGIN` is `https://thien-0408.github.io`. To test on the local dev URL with a separate Sheet deployment, set it to `http://localhost:3000`.
4. In **Deploy → New deployment → Web app**, set **Execute as** to your account and **Who has access** to **Anyone** for this demo. Authorize access to the Sheet and copy the URL ending in `/exec`. The spreadsheet itself stays private.
5. Set the GitHub repository Actions variable `STUDYROOM_SHEET_URL` to that URL, then run the **Deploy Studyroom to GitHub Pages** workflow again. To configure the local server, set the same environment variable before running `bun run dev`.

The first accepted submission creates the `Scores` tab. `final_score` is the percentage computed by Apps Script. A blank final score means written answers still need marking. A retry with the same `attempt_id` returns the saved result without writing a second row.

## GitHub Pages

Push changes to `main` to build and publish `dist/`. The site uses relative paths and runs under the repository URL. When the Sheet endpoint is absent, the site labels submissions as saved on the current device and can retry pending submissions after configuration.

## Verification

```sh
bun run test
bun run build
bunx playwright install chromium
bun run test:browser
```

The browser suite uses a simulated Apps Script receipt. Verify the live deployment by submitting a demo attempt and checking the matching row in the private Sheet.
