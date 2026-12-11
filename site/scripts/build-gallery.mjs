/* eslint-disable no-console */
/**
 * Builds the event gallery from the original photos.
 *
 *   imagens-evento/*.jpg|jpeg|png   (originals, as received)
 *     -> public/galeria/2026/NN.webp      large, max 1920 px
 *     -> public/galeria/2026/NN-sm.webp   small, max 640 px (grid + thumbnails)
 *     -> src/data/gallery2026.json        size, dominant colour, tiny blurred preview
 *
 * Run with `npm run gallery` after adding or removing photos. The output is
 * committed, so the production build and CI do not need sharp.
 */
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SRC = path.join(ROOT, 'imagens-evento');
const OUT = path.join(ROOT, 'public', 'galeria', '2026');
const DATA = path.join(ROOT, 'src', 'data', 'gallery2026.json');

const LARGE = 1920;
const SMALL = 640;

const hex = (n) => n.toString(16).padStart(2, '0');

async function main() {
  const files = (await fs.readdir(SRC))
    .filter((f) => /\.(jpe?g|png|webp)$/i.test(f))
    // WhatsApp names carry the time they were received: keep that order.
    .sort((a, b) => a.localeCompare(b, 'en', { numeric: true }));

  if (!files.length) throw new Error(`No photos found in ${SRC}`);

  await fs.rm(OUT, { recursive: true, force: true });
  await fs.mkdir(OUT, { recursive: true });
  await fs.mkdir(path.dirname(DATA), { recursive: true });

  const items = [];
  for (const [i, file] of files.entries()) {
    const id = String(i + 1).padStart(2, '0');
    // .rotate() applies the EXIF orientation, then metadata is stripped.
    const base = sharp(path.join(SRC, file)).rotate();
    const { width, height } = await base.clone().toBuffer({ resolveWithObject: true }).then((r) => r.info);

    await base.clone().resize({ width: LARGE, height: LARGE, fit: 'inside', withoutEnlargement: true }).webp({ quality: 78, effort: 5 }).toFile(path.join(OUT, `${id}.webp`));
    await base.clone().resize({ width: SMALL, height: SMALL, fit: 'inside', withoutEnlargement: true }).webp({ quality: 70, effort: 5 }).toFile(path.join(OUT, `${id}-sm.webp`));

    const { dominant } = await base.clone().stats();
    const blur = await base.clone().resize(24, 24, { fit: 'inside' }).webp({ quality: 40 }).toBuffer();

    items.push({
      id,
      w: width,
      h: height,
      color: `#${hex(dominant.r)}${hex(dominant.g)}${hex(dominant.b)}`,
      blur: `data:image/webp;base64,${blur.toString('base64')}`,
    });
    console.log(`  ${id}  ${width}x${height}  ${file}`);
  }

  await fs.writeFile(DATA, `${JSON.stringify(items, null, 2)}\n`);
  console.log(`Gallery: ${items.length} photos -> public/galeria/2026, src/data/gallery2026.json`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
