import { localePath, switchLangPath, isLang } from './config';

test('localePath builds language-prefixed routes', () => {
  expect(localePath('pt')).toBe('/pt');
  expect(localePath('en', 'studio/demos')).toBe('/en/studio/demos');
  expect(localePath('fr', '/sobre')).toBe('/fr/sobre');
});

test('switchLangPath keeps the route and swaps the language', () => {
  expect(switchLangPath('/pt/foundation/academy', 'en')).toBe('/en/foundation/academy');
  expect(switchLangPath('/fr', 'pt')).toBe('/pt');
});

test('isLang only accepts supported languages', () => {
  expect(isLang('pt')).toBe(true);
  expect(isLang('es')).toBe(false);
});
