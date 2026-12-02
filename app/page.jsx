import { readFile } from 'node:fs/promises';
import path from 'node:path';
import Script from 'next/script';

export default async function Home() {
  const lesson = await readFile(path.join(process.cwd(), 'toan-lop-4-bai-25.html'), 'utf8');
  // Reuse the checked-in lesson as the source for both the app and the standalone HTML.
  const [, styles] = lesson.match(/<style>([\s\S]*?)<\/style>/) ?? [];
  const [, content, script] = lesson.match(/<body>([\s\S]*?)<script>([\s\S]*?)<\/script>\s*<\/body>/) ?? [];

  if (!styles || !content || !script) {
    throw new Error('The standalone lesson must include styles, body content, and an interaction script.');
  }

  return (
    <>
      <style>{styles}</style>
      <div dangerouslySetInnerHTML={{ __html: content }} />
      <Script id="lesson-interactions">{script}</Script>
    </>
  );
}
