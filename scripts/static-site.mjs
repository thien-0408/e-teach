import { mkdir, copyFile, readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';

const files = {
  'index.html': 'frontend/index.html',
  'app.js': 'frontend/app.js',
  'toan-lop-4-bai-25.html': 'toan-lop-4-bai-25.html',
  'accounts.js': 'frontend/accounts.js',
  'exams.js': 'frontend/exams.js',
  'grading.js': 'frontend/grading.js',
  'sheet-client.js': 'frontend/sheet-client.js',
};
const output = 'dist';
const mode = process.argv[2];
const sheetUrl = process.env.STUDYROOM_SHEET_URL ?? '';
if (sheetUrl && !/^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/.test(sheetUrl)) {
  throw new Error('STUDYROOM_SHEET_URL must be a Google Apps Script /exec URL.');
}
const sheetConfig = `const STUDYROOM_SHEET_URL = ${JSON.stringify(sheetUrl)};\n`;

if (mode === 'build') {
  await mkdir(output, { recursive: true });
  await Promise.all(Object.entries(files).map(([name, source]) =>
    copyFile(source, resolve(output, name)),
  ));
  await writeFile(resolve(output, 'sheet-config.js'), sheetConfig);
  console.log('Built static Studyroom in dist/');
} else if (mode === 'sheets') {
  const sources = await Promise.all([
    'frontend/accounts.js', 'frontend/exams.js', 'frontend/grading.js', 'sheets/receiver.gs',
  ].map(path => readFile(path, 'utf8')));
  await mkdir('.artifacts/sheets', { recursive: true });
  await writeFile('.artifacts/sheets/Code.gs', sources.join('\n'));
  console.log('Generated .artifacts/sheets/Code.gs');
} else if (mode === 'dev' || mode === 'start') {
  const server = Bun.serve({
    hostname: 'localhost',
    port: Number(process.env.PORT ?? 3000),
    fetch(request) {
      if (request.method !== 'GET' && request.method !== 'HEAD') {
        return new Response(null, { status: 405, headers: { Allow: 'GET, HEAD' } });
      }
      const path = new URL(request.url).pathname;
      const name = path === '/' ? 'index.html' : path.slice(1);
      if (!Object.hasOwn(files, name) && name !== 'sheet-config.js') {
        return new Response('Page not found', { status: 404 });
      }
      const file = name === 'sheet-config.js' && mode === 'dev'
        ? sheetConfig
        : Bun.file(mode === 'dev' ? files[name] : resolve(output, name));
      return new Response(request.method === 'HEAD' ? null : file, {
        headers: {
          'Content-Type': name.endsWith('.js') ? 'text/javascript; charset=utf-8' : 'text/html; charset=utf-8',
          'Cache-Control': 'no-cache',
        },
      });
    },
  });
  console.log(`Studyroom is available at ${server.url}`);
} else {
  throw new Error('Expected dev, build, start, or sheets.');
}
