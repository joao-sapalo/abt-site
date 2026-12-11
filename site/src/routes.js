/**
 * Route table (slugs identical in /pt, /en and /fr).
 * `universe` drives the curtain colour and the header accent.
 */
export const UNIVERSE_COLORS = {
  studio: '#0D0F14',
  foundation: '#1F7A5C',
  event: '#1A2640',
  about: '#1A2640',
  home: '#111B2E',
};

export const ROUTES = [
  { path: '', page: 'Home', universe: 'home' },
  { path: 'studio', page: 'Studio', universe: 'studio' },
  { path: 'studio/demos', page: 'StudioDemos', universe: 'studio' },
  { path: 'studio/portfolio', page: 'StudioPortfolio', universe: 'studio' },
  { path: 'foundation', page: 'Foundation', universe: 'foundation' },
  { path: 'foundation/academy', page: 'Academy', universe: 'foundation' },
  { path: 'foundation/accelerator', page: 'Accelerator', universe: 'foundation' },
  { path: 'foundation/desafios', page: 'Desafios', universe: 'foundation' },
  { path: 'evento/2026', page: 'Event2026', universe: 'event' },
  { path: 'evento/2026/galeria', page: 'EventGallery', universe: 'event' },
  { path: 'evento/2027', page: 'Event2027', universe: 'event' },
  { path: 'sobre', page: 'About', universe: 'about' },
  { path: 'sobre/equipa', page: 'Team', universe: 'about' },
  { path: 'sobre/imprensa', page: 'Press', universe: 'about' },
  { path: 'sobre/parceiros', page: 'Partners', universe: 'about' },
  { path: 'noticias', page: 'News', universe: 'about' },
  { path: 'contacto', page: 'Contact', universe: 'home' },
  { path: 'privacidade', page: 'Privacy', universe: 'home' },
  { path: 'termos', page: 'Terms', universe: 'home' },
  { path: 'aviso-legal', page: 'LegalNotice', universe: 'home' },
];

export const NAV = [
  { key: 'studio', path: 'studio' },
  { key: 'foundation', path: 'foundation' },
  { key: 'event', path: 'evento/2027' },
  { key: 'about', path: 'sobre' },
  { key: 'contact', path: 'contacto' },
];

export function universeOf(pathname) {
  const rest = String(pathname).split('/').slice(2).join('/');
  const exact = ROUTES.find((r) => r.path === rest);
  if (exact) return exact.universe;
  const prefix = ROUTES.filter((r) => r.path && rest.startsWith(r.path)).sort((a, b) => b.path.length - a.path.length)[0];
  return prefix ? prefix.universe : 'home';
}
