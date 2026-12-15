import photos from './teamPhotos.json';

/**
 * The ABT team, as shown on /sobre/equipa.
 *
 * Rules (dossier + Lei n.º 22/11):
 * - Only real people, with real names and roles. Never invent anyone.
 * - A member appears only with `consent: true`: written agreement received
 *   for the name, the role, the text and the photo.
 * - Texts are in Portuguese first; `en` and `fr` are optional and fall back
 *   to Portuguese.
 * - Photos: drop the original in `site/equipa-fotos/<id>.jpg` and run
 *   `npm run team`. People at work, not posing (marca/direcao-foto-FR.md).
 *
 * Fields:
 *   id       unique slug, also the photo file name (e.g. 'leslie-diby')
 *   name     full name, as the person wants it written
 *   area     one of AREAS below
 *   role     { pt, en?, fr? }  function in the team
 *   bio      { pt, en?, fr? }  one to three short sentences (optional)
 *   quote    { pt, en?, fr? }  validated by the person (optional)
 *   links    { linkedin?, instagram?, site? }  full https URLs (optional)
 *   consent  true only once the written agreement is received
 */
export const AREAS = ['direcao', 'evento', 'studio', 'foundation', 'tecnologia', 'comunicacao', 'conselho'];

const MEMBERS = [
  {
    id: 'leslie-diby',
    name: 'Leslie DIBY',
    area: 'direcao',
    role: {
      pt: 'Cofundadora e Diretora-Geral',
      en: 'Co-founder and Managing Director',
      fr: 'Cofondatrice et directrice générale',
    },
    bio: {
      pt: 'Cofundou o Africa Builds Tech e criou o concurso Jovens Talentos.',
      en: 'Co-founded Africa Builds Tech and created the Jovens Talentos competition.',
      fr: 'A cofondé Africa Builds Tech et créé le concours Jovens Talentos.',
    },
    consent: true,
  },
];

const BASE = `${import.meta.env.BASE_URL}equipa/`;

/** Text in the visitor's language, falling back to Portuguese. */
export function localized(field, lang) {
  if (!field) return '';
  if (typeof field === 'string') return field;
  return field[lang] || field.pt || '';
}

/** Two letters for the placeholder when there is no photo yet. */
export function initials(name) {
  const parts = name.trim().split(/\s+/);
  const first = parts[0]?.[0] || '';
  const last = parts.length > 1 ? parts[parts.length - 1][0] : '';
  return `${first}${last}`.toUpperCase();
}

function withPhoto(m) {
  const p = photos[m.id];
  if (!p) return { ...m, photo: null };
  return { ...m, photo: { ...p, src: `${BASE}${m.id}.webp`, sm: `${BASE}${m.id}-sm.webp` } };
}

/** Everyone who can be shown, in the order of the list above. */
export const TEAM = MEMBERS.filter((m) => m.consent === true).map(withPhoto);

/** The board is shown apart from the operational team. */
export const STAFF = TEAM.filter((m) => m.area !== 'conselho');
export const BOARD = TEAM.filter((m) => m.area === 'conselho');

/** Exported for tests only. */
export const ALL_MEMBERS = MEMBERS;
