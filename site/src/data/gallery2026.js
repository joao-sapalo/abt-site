import raw from './gallery2026.json';

/**
 * Event gallery, 1st edition (Luanda, 2026).
 * Photos and metadata come from scripts/build-gallery.mjs; this file only
 * adds the editorial layer: chapters and the photos that fly in the tunnel.
 * Chapter texts live in the dictionaries (pages.gallery.chapters.<key>).
 */
const BASE = `${import.meta.env.BASE_URL}galeria/2026/`;

export const PHOTOS = raw.map((p) => ({
  ...p,
  src: `${BASE}${p.id}.webp`,
  sm: `${BASE}${p.id}-sm.webp`,
}));

const byId = Object.fromEntries(PHOTOS.map((p) => [p.id, p]));
const pick = (ids) => ids.map((id) => byId[id]).filter(Boolean);

/** Reading order of the gallery. Every photo belongs to exactly one chapter. */
export const CHAPTERS = [
  { key: 'projects', photos: pick(['01', '08', '03', '04', '05', '02', '06', '07', '09', '31', '30', '32', '33', '34']) },
  { key: 'arrival', photos: pick(['19', '20', '22', '23', '12', '14', '16', '17', '21']) },
  { key: 'crowd', photos: pick(['24', '26', '36', '27', '28', '35', '13', '10', '11']) },
  { key: 'stage', photos: pick(['18', '15', '29', '25']) },
];

/** Flat list in chapter order: what the lightbox walks through. */
export const SEQUENCE = CHAPTERS.flatMap((c) => c.photos.map((p) => ({ ...p, chapter: c.key })));

/** Photos that fly past in the opening tunnel (most vivid first, crowd last). */
export const TUNNEL = pick(['01', '19', '18', '26', '08', '15', '22', '36', '31', '13', '29', '35', '06', '27', '12', '24']);

export const indexOf = (id) => SEQUENCE.findIndex((p) => p.id === id);
