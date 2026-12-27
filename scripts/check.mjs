import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { gzipSync } from 'node:zlib';
import { join } from 'node:path';

const root = new URL('..', import.meta.url).pathname;
const effectsDir = join(root, 'effects');
const required = ['vanilla.html', 'react.tsx', 'README.md', 'prompt.md', 'meta.json'];
const fields = ['slug','nameZh','nameEn','category','difficulty','tags','deps','mobile','reducedMotion','descriptionZh','descriptionEn','style'];
let fail = 0;

for (const slug of readdirSync(effectsDir)) {
  const dir = join(effectsDir, slug);
  for (const f of required) {
    if (!existsSync(join(dir, f))) { console.error(`✗ ${slug}: missing ${f}`); fail++; }
  }
  if (fail) continue;
  const meta = JSON.parse(readFileSync(join(dir, 'meta.json'), 'utf8'));
  for (const k of fields) if (!(k in meta)) { console.error(`✗ ${slug}: meta missing ${k}`); fail++; }
  if (meta.slug !== slug) { console.error(`✗ ${slug}: meta.slug mismatch`); fail++; }
  const html = readFileSync(join(dir, 'vanilla.html'));
  const gz = gzipSync(html).length;
  if (gz > 8192) { console.error(`✗ ${slug}: vanilla.html ${gz}B gzipped > 8192B budget`); fail++; }
  const text = html.toString();
  if (/https?:\/\//.test(text)) { console.error(`✗ ${slug}: vanilla.html must not load external resources`); fail++; }
  if (!text.includes('prefers-reduced-motion')) { console.error(`✗ ${slug}: missing prefers-reduced-motion handling`); fail++; }
  console.log(`✓ ${slug} (${gz}B gzipped, difficulty ${meta.difficulty})`);
}
if (fail) { console.error(`\n${fail} problem(s)`); process.exit(1); }
console.log('\nAll effects pass.');
