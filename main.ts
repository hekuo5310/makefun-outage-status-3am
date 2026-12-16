// One calm status-page line for a 3 A.M. outage.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const parts = [
  'Production is down, the cause is found, and the fix is rolling out — make tea;',
  "next update in 15 minutes, refreshing won't help.",
];
const entry = parts.join(' ').trim();
if ([...entry].length > 140) throw new Error('too long');

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, 'entry.txt'), entry, 'utf8');
