import { lazy } from 'react';

/**
 * Lazy-loaded internal pages (code splitting keeps the home bundle small).
 * Keys match `page` in src/routes.js. Unregistered pages fall through to 404.
 */
const legal = () => import('./misc/Legal');

export const PAGES = {
  Studio: lazy(() => import('./studio/Studio')),
  StudioDemos: lazy(() => import('./studio/StudioDemos')),
  StudioPortfolio: lazy(() => import('./studio/StudioPortfolio')),
  Foundation: lazy(() => import('./foundation/Foundation')),
  Academy: lazy(() => import('./foundation/Academy')),
  Accelerator: lazy(() => import('./foundation/Accelerator')),
  Desafios: lazy(() => import('./foundation/Desafios')),
  Event2026: lazy(() => import('./event/Event2026')),
  EventGallery: lazy(() => import('./event/EventGallery')),
  Event2027: lazy(() => import('./event/Event2027')),
  About: lazy(() => import('./about/About')),
  Team: lazy(() => import('./about/Team')),
  Press: lazy(() => import('./about/Press')),
  Partners: lazy(() => import('./about/Partners')),
  News: lazy(() => import('./misc/News')),
  Contact: lazy(() => import('./misc/Contact')),
  Privacy: lazy(() => legal().then((m) => ({ default: m.Privacy }))),
  Terms: lazy(() => legal().then((m) => ({ default: m.Terms }))),
  LegalNotice: lazy(() => legal().then((m) => ({ default: m.LegalNotice }))),
};
