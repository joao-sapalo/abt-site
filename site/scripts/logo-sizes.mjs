// Reads the viewBox of every official logo in public/logos and writes
// src/data/logoSizes.json ({ file: [width, height] }), so <Logo> can set
// width/height attributes and the browser reserves the space (no layout shift).
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const dir = 'public/logos';
const sizes = {};
for (const file of readdirSync(dir).filter((f) => f.endsWith('.svg')).sort()) {
  const svg = readFileSync(join(dir, file), 'utf8');
  const vb = svg.match(/viewBox="([^"]+)"/);
  if (!vb) continue;
  const [, , w, h] = vb[1].trim().split(/[\s,]+/).map(Number);
  sizes[file] = [Math.round(w), Math.round(h)];
}
writeFileSync('src/data/logoSizes.json', `${JSON.stringify(sizes, null, 2)}\n`);
console.log(`logo sizes: ${Object.keys(sizes).length} files`);
