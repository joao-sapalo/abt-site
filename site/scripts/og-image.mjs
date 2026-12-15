// Builds public/og-image.png (1200x630), the preview shown when the site is shared
// on WhatsApp, Facebook, LinkedIn or X: the official dark-background logo on night blue.
// No photos: image authorisations for the event pictures are still pending.
import sharp from 'sharp';

const W = 1200;
const H = 630;
const NIGHT = '#111B2E';

const logo = await sharp('public/logos/africa-builds-tech_dark.svg', { density: 300 })
  .resize({ width: 760 })
  .png()
  .toBuffer();
const { width, height } = await sharp(logo).metadata();

await sharp({ create: { width: W, height: H, channels: 4, background: NIGHT } })
  .composite([{ input: logo, left: Math.round((W - width) / 2), top: Math.round((H - height) / 2) }])
  .png({ compressionLevel: 9 })
  .toFile('public/og-image.png');

console.log(`og-image.png ${W}x${H}`);
