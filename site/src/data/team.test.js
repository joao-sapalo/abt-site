import fs from 'node:fs';
import path from 'node:path';
import { ALL_MEMBERS, AREAS, BOARD, STAFF, TEAM, initials, localized } from './team';
import photos from './teamPhotos.json';
import pt from '../i18n/dictionaries/pt';
import en from '../i18n/dictionaries/en';
import fr from '../i18n/dictionaries/fr';

const PUBLIC = path.resolve(__dirname, '../../public');

test('only members with written consent are shown', () => {
  ALL_MEMBERS.filter((m) => m.consent !== true).forEach((m) => {
    expect(TEAM.find((t) => t.id === m.id)).toBeUndefined();
  });
  expect(STAFF.length + BOARD.length).toBe(TEAM.length);
});

test('every member is complete and well formed', () => {
  const ids = ALL_MEMBERS.map((m) => m.id);
  expect(new Set(ids).size).toBe(ids.length);
  ALL_MEMBERS.forEach((m) => {
    expect(m.id).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
    expect(m.name.trim()).not.toBe('');
    expect(AREAS).toContain(m.area);
    expect(localized(m.role, 'pt')).not.toBe('');
    Object.values(m.links || {}).forEach((url) => expect(url).toMatch(/^https:\/\//));
  });
});

test('portraits exist for every photo entry', () => {
  Object.keys(photos).forEach((id) => {
    expect(fs.existsSync(path.join(PUBLIC, 'equipa', `${id}.webp`))).toBe(true);
    expect(fs.existsSync(path.join(PUBLIC, 'equipa', `${id}-sm.webp`))).toBe(true);
  });
});

test('every area has a label in PT, EN and FR', () => {
  [pt, en, fr].forEach((d) => {
    AREAS.forEach((a) => expect(d.pages.team.areas[a]).toBeTruthy());
  });
});

test('texts fall back to Portuguese', () => {
  expect(localized({ pt: 'Olá' }, 'fr')).toBe('Olá');
  expect(localized({ pt: 'Olá', en: 'Hi' }, 'en')).toBe('Hi');
  expect(localized(undefined, 'en')).toBe('');
  expect(initials('Leslie DIBY')).toBe('LD');
  expect(initials('Ana')).toBe('A');
});
