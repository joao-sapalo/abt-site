import { saveConsent, readConsent, trackCta } from './analytics';

beforeEach(() => {
  window.localStorage.clear();
  window.dataLayer = [];
});

test('does not track before consent', () => {
  trackCta('quote');
  expect(window.dataLayer).toHaveLength(0);
});

test('tracks CTA clicks after analytics consent', () => {
  saveConsent({ analytics: true, marketing: false });
  trackCta('quote');
  expect(readConsent().analytics).toBe(true);
  expect(window.dataLayer.at(-1)).toMatchObject({ event: 'cta_click', cta: 'quote' });
});
