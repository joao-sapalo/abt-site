import { ROUTES, universeOf } from './routes';

test('every route in the spec URL map is declared', () => {
  const paths = ROUTES.map((r) => r.path);
  [
    '', 'studio', 'studio/demos', 'studio/portfolio', 'foundation', 'foundation/academy',
    'foundation/accelerator', 'foundation/desafios', 'evento/2026', 'evento/2027', 'sobre',
    'sobre/equipa', 'sobre/imprensa', 'sobre/parceiros', 'noticias', 'contacto',
    'privacidade', 'termos', 'aviso-legal',
  ].forEach((p) => expect(paths).toContain(p));
});

test('universeOf resolves nested and unknown paths', () => {
  expect(universeOf('/pt/foundation/academy')).toBe('foundation');
  expect(universeOf('/en/studio')).toBe('studio');
  expect(universeOf('/fr/noticias/um-artigo')).toBe('about');
  expect(universeOf('/pt/nada')).toBe('home');
});
