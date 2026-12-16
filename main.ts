// The 3 A.M. Outage Status Page: One Calm Line — make.fun draft (prebuilt, not submitted).
// Writes the entry to entry.txt in the output directory
// (MAKEFUN_OUTPUT_DIR locally, /output when graded).
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const lines = [
  "Production is down, the cause is found, and the fix is rolling out — make tea; next update in 15 minutes, refreshing won't help."
];
const entry = lines.join('\n').trim();

if ([...entry].length > 140) throw new Error('entry exceeds 140 chars');

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), entry, 'utf8');
