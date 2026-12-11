export const LANGS = ['pt', 'en', 'fr'];
export const DEFAULT_LANG = 'pt';

export const LANG_LABELS = {
  pt: 'Português',
  en: 'English',
  fr: 'Français',
};

export function isLang(value) {
  return LANGS.includes(value);
}

/** Build a path in the given language. Slugs are identical in the three languages. */
export function localePath(lang, path = '') {
  const clean = String(path).replace(/^\/+/, '');
  return clean ? `/${lang}/${clean}` : `/${lang}`;
}

/** Swap the language segment of a pathname, keeping the rest of the route. */
export function switchLangPath(pathname, nextLang) {
  const parts = String(pathname || '/').split('/');
  if (isLang(parts[1])) {
    parts[1] = nextLang;
    return parts.join('/') || `/${nextLang}`;
  }
  return localePath(nextLang, pathname);
}
