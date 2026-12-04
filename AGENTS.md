# Repository Guidelines

## Project structure

Studyroom is a static GitHub Pages application. Keep the browser code, account roster and exam catalog in `frontend/`, the Google Apps Script receiver in `sheets/`, operational scripts in `scripts/`, and tests in `tests/`. Use `previews/studyroom-mixed-exams.html` as the visual reference.

## Development and testing

- Use Node.js 24 or later and Bun. Install with `bun install --frozen-lockfile`.
- Run `bun run dev` locally, `bun run build` for the Pages files, and `bun run build:sheets` for Apps Script.
- Run `bun run test` when changing score calculation or submission validation. After building, run `bun run test:browser` when changing sign-in, attempt state, browser-to-Sheet submission, or user-visible interactions. Install Chromium with `bunx playwright install chromium` if needed.
- Check desktop and mobile layouts for UI changes. Name Node tests `*.test.ts` and Playwright specs `*.spec.ts`.
- Use two-space indentation, single quotes and kebab-case filenames. The checked-in roster and assessments are public demo content. Keep real learner data, secrets, local backups and generated files out of commits.

## Deployment

Changes to `main` publish to GitHub Pages. Redeploy Apps Script when changing its receiver, roster, exam catalog or grading code. Keep the Sheet private and document setup changes in `README.md`.
