/**
 * Minimal, consent-aware analytics layer.
 * - Always pushes to window.dataLayer (works with any tag manager).
 * - Without configured IDs it is a no-op beyond dataLayer.
 * - Marketing pixels (Meta, TikTok) only after marketing consent.
 */
const CONSENT_KEY = 'abt-consent';

export function readConsent() {
  try {
    const raw = window.localStorage.getItem(CONSENT_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch (e) {
    return null;
  }
}

export function saveConsent(consent) {
  const value = { necessary: true, analytics: !!consent.analytics, marketing: !!consent.marketing, at: Date.now() };
  try {
    window.localStorage.setItem(CONSENT_KEY, JSON.stringify(value));
  } catch (e) {
    /* ignore */
  }
  push({ event: 'consent_update', analytics: value.analytics, marketing: value.marketing });
  return value;
}

function push(payload) {
  if (typeof window === 'undefined') return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push(payload);
}

/** Track a call-to-action click: button name + page, as in 2026. */
export function trackCta(name, extra = {}) {
  const consent = readConsent();
  if (!consent || !consent.analytics) return;
  push({ event: 'cta_click', cta: name, page: window.location.pathname, ...extra });
}

export function trackLead(type, extra = {}) {
  const consent = readConsent();
  if (!consent || !consent.analytics) return;
  push({ event: 'lead_submit', lead_type: type, page: window.location.pathname, ...extra });
}

export function trackPage(path) {
  const consent = readConsent();
  if (!consent || !consent.analytics) return;
  push({ event: 'page_view', page: path });
}
