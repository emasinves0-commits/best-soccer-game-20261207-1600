// LANELOCK entrypoint — emits the playable game into MAKEFUN_OUTPUT_DIR.
// Server runs node; this file uses node:fs only and never assumes cwd.
import { copyFileSync, chmodSync, existsSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || join(here, 'output');

// The deliverable: one page, one stylesheet, one engine script.
const gameFiles = ['index.html', 'styles.css', 'game.js'];

// Screenshots are whitelisted by name: the grading cap is four files,
// and a stale extra shot must never slip into the output.
const screenshotWhitelist = [
  '01-match-live.jpg',
  '02-shot-rising.jpg',
  '03-fulltime-table.jpg',
  '04-title.jpg',
];

function emit(srcPath: string, destName: string): boolean {
  if (!existsSync(srcPath)) {
    console.log(`skip (missing): ${destName}`);
    return false;
  }
  const dest = join(outDir, destName);
  copyFileSync(srcPath, dest);
  chmodSync(dest, 0o644);
  console.log(`wrote ${destName}`);
  return true;
}

mkdirSync(outDir, { recursive: true });

let written = 0;
for (const name of gameFiles) {
  if (emit(join(here, 'game', name), name)) written++;
}

const shotsDir = join(outDir, 'screenshots');
mkdirSync(shotsDir, { recursive: true });
for (const name of screenshotWhitelist) {
  if (emit(join(here, 'screenshots', name), join('screenshots', name))) written++;
}

console.log(`LANELOCK ready: ${written} files in ${outDir}`);
console.log('LANELOCK — every flank you milk teaches them to strangle it.');
console.log('12 matchdays, 3 lanes, 18 named players, 4 rival clubs, $6,000 promotion.');
console.log('Open index.html — demo plays itself until any key takes control.');
