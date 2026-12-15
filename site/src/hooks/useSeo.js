import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useI18n } from '../i18n/I18nContext';
import { LANGS, DEFAULT_LANG, switchLangPath } from '../i18n/config';

const SITE_URL = (import.meta.env.REACT_APP_SITE_URL || 'https://africabuildstech.ao').replace(/\/$/, '');

function setMeta(attr, key, content) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function setLink(rel, href, hreflang) {
  const selector = hreflang ? `link[rel="${rel}"][hreflang="${hreflang}"]` : `link[rel="${rel}"]:not([hreflang])`;
  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    if (hreflang) el.setAttribute('hreflang', hreflang);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

/** Per-route title, description, canonical, hreflang and Open Graph. */
export default function useSeo({ title, description, image } = {}) {
  const { t, lang } = useI18n();
  const { pathname } = useLocation();

  useEffect(() => {
    const siteName = t('meta.siteName');
    const fullTitle = title ? `${title} · ${siteName}` : t('home.seoTitle');
    const desc = description || t('meta.description');
    const url = `${SITE_URL}${pathname}`;

    document.title = fullTitle;
    setMeta('name', 'description', desc);
    setMeta('property', 'og:title', fullTitle);
    setMeta('property', 'og:description', desc);
    setMeta('property', 'og:url', url);
    setMeta('property', 'og:locale', { pt: 'pt_AO', en: 'en_US', fr: 'fr_FR' }[lang]);
    const ogImage = image ? (image.startsWith('/') ? `${SITE_URL}${image}` : image) : `${SITE_URL}/og-image.png`;
    setMeta('property', 'og:image', ogImage);
    setMeta('name', 'twitter:image', ogImage);
    setLink('canonical', url);
    LANGS.forEach((l) => setLink('alternate', `${SITE_URL}${switchLangPath(pathname, l)}`, l));
    setLink('alternate', `${SITE_URL}${switchLangPath(pathname, DEFAULT_LANG)}`, 'x-default');
  }, [title, description, image, pathname, lang, t]);
}
