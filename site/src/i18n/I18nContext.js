import { createContext, useContext, useEffect, useMemo } from 'react';
import { DEFAULT_LANG, isLang, localePath } from './config';
import pt from './dictionaries/pt';
import en from './dictionaries/en';
import fr from './dictionaries/fr';

const DICTIONARIES = { pt, en, fr };

function lookup(dict, key) {
  return key.split('.').reduce((node, part) => (node == null ? undefined : node[part]), dict);
}

/**
 * Translate a dotted key. Falls back to Portuguese (the source language)
 * when a key is missing, so a page never renders empty.
 */
export function translate(lang, key) {
  const value = lookup(DICTIONARIES[lang] || pt, key);
  if (value !== undefined) return value;
  const fallback = lookup(pt, key);
  if (fallback === undefined && process.env.NODE_ENV !== 'production') {
    // eslint-disable-next-line no-console
    console.warn(`[i18n] missing key "${key}"`);
  }
  return fallback === undefined ? key : fallback;
}

const I18nContext = createContext({
  lang: DEFAULT_LANG,
  t: (key) => translate(DEFAULT_LANG, key),
  path: (p) => localePath(DEFAULT_LANG, p),
});

export function I18nProvider({ lang, children }) {
  const current = isLang(lang) ? lang : DEFAULT_LANG;

  useEffect(() => {
    document.documentElement.lang = current;
  }, [current]);

  const value = useMemo(
    () => ({
      lang: current,
      t: (key) => translate(current, key),
      path: (p) => localePath(current, p),
    }),
    [current]
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  return useContext(I18nContext);
}
