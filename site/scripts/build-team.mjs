/* eslint-disable no-console */
/**
 * Builds the team portraits from the original photos.
 *
 *   equipa-fotos/<id>.jpg|jpeg|png|webp   (originals, NOT committed: they may
 *                                          carry GPS and camera metadata)
 *     -> public/equipa/<id>.webp          profile view, 960 x 1200 (4:5)
 *     -> public/equipa/<id>-sm.webp       grid card, 480 x 600 (4:5)
 *     -> src/data/teamPhotos.json         dominant colour, tiny blurred preview
 *
 * The file name must match the member id in src/data/team.js.
 * Crops keep the upper part of the frame (faces), via sharp's attention strategy.
 * Run with `npm run team` after adding or replacing a photo.
 */
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SRC = path.join(ROOT, 'equipa-fotos');
const OUT = path.join(ROOT, 'public', 'equipa');
const DATA = path.join(ROOT, 'src', 'data', 'teamPhotos.json');

const SIZES = [
  { suffix: '', w: 960, h: 1200, q: 78 },
  { suffix: '-sm', w: 480, h: 600, q: 70 },
];

const hex = (n) => n.toString(16).padStart(2, '0');
const ID = /^[a-z0-9]+(-[a-z0-9]+)*$/;

async function main() {
  await fs.mkdir(SRC, { recursive: true });
  const files = (await fs.readdir(SRC)).filter((f) => /\.(jpe?g|png|webp)$/i.test(f)).sort();

  await fs.rm(OUT, { recursive: true, force: true });
  await fs.mkdir(OUT, { recursive: true });

  const data = {};
  for (const file of files) {
    const id = path.parse(file).name.toLowerCase();
    if (!ID.test(id)) {
      console.warn(`  skipped ${file}: name it after the member id, e.g. leslie-diby.jpg`);
      continue;
    }
    // .rotate() applies the EXIF orientation; sharp drops all metadata on output.
    const base = sharp(path.join(SRC, file)).rotate();
    for (const s of SIZES) {
      await base
        .clone()
        .resize(s.w, s.h, { fit: 'cover', position: sharp.strategy.attention })
        .webp({ quality: s.q, effort: 5 })
        .toFile(path.join(OUT, `${id}${s.suffix}.webp`));
    }
    const { dominant } = await base.clone().stats();
    const blur = await base.clone().resize(16, 20, { fit: 'cover' }).webp({ quality: 40 }).toBuffer();
    data[id] = {
      color: `#${hex(dominant.r)}${hex(dominant.g)}${hex(dominant.b)}`,
      blur: `data:image/webp;base64,${blur.toString('base64')}`,
    };
    console.log(`  ${id}`);
  }

  await fs.writeFile(DATA, `${JSON.stringify(data, null, 2)}\n`);
  console.log(`Team: ${Object.keys(data).length} portraits -> public/equipa, src/data/teamPhotos.json`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
