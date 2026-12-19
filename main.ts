import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const inDir = process.env.MAKEFUN_INPUT_DIR || '/input';
const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
const name = readdirSync(inDir).find((f) => f.endsWith('.in'));
const text = readFileSync(join(inDir, name), 'utf8');
const lines = text.split('\n');
if (lines.length && lines[lines.length - 1] === '') lines.pop();

const out = new Array(lines.length);
for (let i = 0; i < lines.length; i++) {
  const s = lines[i].replaceAll(' ', '').toUpperCase();
  const a = s.charCodeAt(0), b = s.charCodeAt(1);
  if (!(a >= 65 && a <= 90 && b >= 65 && b <= 90)) {
    out[i] = 'XX INVALID';
    continue;
  }
  let ok = s.length >= 15 && s.length <= 34;
  if (ok) {
    const c = s.charCodeAt(2), d = s.charCodeAt(3);
    ok = c >= 48 && c <= 57 && d >= 48 && d <= 57;
  }
  let rem = 0;
  if (ok) {
    const len = s.length, cut = len - 4;
    for (let k = 0; k < len && ok; k++) {
      const ch = s.charCodeAt(k < cut ? k + 4 : k - cut);
      if (ch >= 48 && ch <= 57) rem = (rem * 10 + ch - 48) % 97;
      else if (ch >= 65 && ch <= 90) rem = (rem * 100 + ch - 55) % 97;
      else ok = false;
    }
    ok = ok && rem === 1;
  }
  out[i] = s.slice(0, 2) + (ok ? ' VALID' : ' INVALID');
}
writeFileSync(join(outDir, name.slice(0, -3) + '.out'), out.length ? out.join('\n') + '\n' : '');
