/* eslint-disable no-console */
/**
 * Generates public/sitemap.xml from src/routes.js (PT/EN/FR + hreflang).
 * Runs automatically before `npm run build` (prebuild).
 */
const fs = require('fs');
const path = require('path');

const SITE = (process.env.REACT_APP_SITE_URL || 'https://africabuildstech.ao').replace(/\/$/, '');
const LANGS = ['pt', 'en', 'fr'];
const NOINDEX = new Set(['privacidade', 'termos', 'aviso-legal']);

const routesSrc = fs.readFileSync(path.join(__dirname, '..', 'src', 'routes.js'), 'utf8');
const table = routesSrc.slice(routesSrc.indexOf('export const ROUTES'), routesSrc.indexOf('export const NAV'));
const paths = [...table.matchAll(/path: '([^']*)'/g)].map((m) => m[1]);

const url = (lang, p) => `${SITE}/${lang}${p ? `/${p}` : ''}`;
const today = new Date().toISOString().slice(0, 10);

const entries = paths.flatMap((p) =>
  LANGS.map((lang) => {
    const alternates = LANGS.map((l) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${url(l, p)}"/>`)
      .concat(`    <xhtml:link rel="alternate" hreflang="x-default" href="${url('pt', p)}"/>`)
      .join('\n');
    const priority = p === '' ? '1.0' : NOINDEX.has(p) ? '0.2' : p.includes('/') ? '0.6' : '0.8';
    return `  <url>\n    <loc>${url(lang, p)}</loc>\n    <lastmod>${today}</lastmod>\n    <priority>${priority}</priority>\n${alternates}\n  </url>`;
  })
);

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entries.join('\n')}
</urlset>
`;

fs.writeFileSync(path.join(__dirname, '..', 'public', 'sitemap.xml'), xml);
console.log(`sitemap.xml: ${entries.length} URLs (${paths.length} routes x ${LANGS.length} languages)`);
