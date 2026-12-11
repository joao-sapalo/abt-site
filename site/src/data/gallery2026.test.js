import fs from 'node:fs';
import path from 'node:path';
import { CHAPTERS, PHOTOS, SEQUENCE, TUNNEL, indexOf } from './gallery2026';
import pt from '../i18n/dictionaries/pt';
import en from '../i18n/dictionaries/en';
import fr from '../i18n/dictionaries/fr';

const PUBLIC = path.resolve(__dirname, '../../public');

test('every photo belongs to exactly one chapter', () => {
  const ids = CHAPTERS.flatMap((c) => c.photos.map((p) => p.id));
  expect(new Set(ids).size).toBe(ids.length);
  expect([...ids].sort()).toEqual(PHOTOS.map((p) => p.id).sort());
  expect(SEQUENCE).toHaveLength(PHOTOS.length);
});

test('tunnel photos exist and deep links resolve', () => {
  expect(TUNNEL.length).toBeGreaterThan(8);
  TUNNEL.forEach((p) => expect(indexOf(p.id)).toBeGreaterThanOrEqual(0));
  expect(indexOf('99')).toBe(-1);
});

test('optimised files are present for every photo', () => {
  PHOTOS.forEach((p) => {
    expect(fs.existsSync(path.join(PUBLIC, 'galeria/2026', `${p.id}.webp`))).toBe(true);
    expect(fs.existsSync(path.join(PUBLIC, 'galeria/2026', `${p.id}-sm.webp`))).toBe(true);
  });
});

test('each chapter has a title and text in PT, EN and FR', () => {
  const dicts = { pt: pt.pages, en: en.pages, fr: fr.pages };
  CHAPTERS.forEach(({ key }) => {
    Object.values(dicts).forEach((pages) => {
      expect(pages.gallery.chapters[key].title).toBeTruthy();
      expect(pages.gallery.chapters[key].text).toBeTruthy();
    });
  });
});
