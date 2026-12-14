// Entry for make.fun's "The Funniest One-Line Excuse for Being Late".
//
// Draft candidates considered:
//  1. "I left at 08:02 for a 20-minute trip, then sat behind a garbage
//     truck doing its 14-stop farewell tour of my street."
//  2. "My cat sat on my keys at 07:45 and treated every attempt to
//     move her as a negotiation I had not budgeted for."
//  3. Chosen below: the alarm did its job at 07:10; the 40-minute
//     negotiation that followed is the whole confession, and losing
//     to your own alarm clock is the twist. 91 of 140 characters.
//
// The program writes that exact line to /output/entry.txt on every run.
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE =
  'Sorry — my 07:10 alarm worked perfectly; I just negotiated with it for 40 minutes and lost.';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), LINE, 'utf8');

if (LINE.length < 1 || LINE.length > 140) {
  console.error(`entry line is ${LINE.length} characters, outside 1..140`);
}
