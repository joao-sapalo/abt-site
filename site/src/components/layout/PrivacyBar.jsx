import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useI18n } from '../../i18n/I18nContext';
import { readConsent, saveConsent } from '../../lib/events';
import './PrivacyBar.css';

/**
 * Thin bottom bar (never over the mobile title). Meta and TikTok only
 * load after marketing consent; nothing is tracked before a choice.
 */
export default function PrivacyBar() {
  const { t, path } = useI18n();
  const [consent, setConsent] = useState(() => readConsent());
  const [custom, setCustom] = useState(false);
  const [prefs, setPrefs] = useState({ analytics: false, marketing: false });
  const ref = useRef(null);

  // Publish the banner height so fixed UI (hero chips, story bars) moves above it.
  useEffect(() => {
    const root = document.documentElement;
    const el = ref.current;
    if (consent || !el || typeof ResizeObserver === 'undefined') {
      root.style.setProperty('--cookie-h', '0px');
      return undefined;
    }
    const ro = new ResizeObserver(() => root.style.setProperty('--cookie-h', `${el.offsetHeight + 12}px`));
    ro.observe(el);
    return () => {
      ro.disconnect();
      root.style.setProperty('--cookie-h', '0px');
    };
  }, [consent, custom]);

  if (consent) return null;

  const decide = (choice) => setConsent(saveConsent(choice));

  return (
    <section ref={ref} className="privacy-bar" aria-label={t('cookies.title')}>
      <p>
        {t('cookies.text')} <Link to={path('privacidade')}>{t('cookies.policy')}</Link>
      </p>
      {custom && (
        <fieldset className="privacy-bar__prefs">
          <legend className="sr-only">{t('cookies.title')}</legend>
          <label>
            <input type="checkbox" checked disabled /> {t('cookies.necessary')}
          </label>
          <label>
            <input
              type="checkbox"
              checked={prefs.analytics}
              onChange={(e) => setPrefs((p) => ({ ...p, analytics: e.target.checked }))}
            />{' '}
            {t('cookies.analytics')}
          </label>
          <label>
            <input
              type="checkbox"
              checked={prefs.marketing}
              onChange={(e) => setPrefs((p) => ({ ...p, marketing: e.target.checked }))}
            />{' '}
            {t('cookies.marketing')}
          </label>
        </fieldset>
      )}
      <div className="privacy-bar__actions">
        {custom ? (
          <button type="button" className="privacy-bar__btn is-main" onClick={() => decide(prefs)}>
            {t('cookies.save')}
          </button>
        ) : (
          <>
            <button type="button" className="privacy-bar__btn" onClick={() => setCustom(true)}>
              {t('cookies.settings')}
            </button>
            <button type="button" className="privacy-bar__btn" onClick={() => decide({ analytics: false, marketing: false })}>
              {t('cookies.reject')}
            </button>
            <button type="button" className="privacy-bar__btn is-main" onClick={() => decide({ analytics: true, marketing: true })}>
              {t('cookies.accept')}
            </button>
          </>
        )}
      </div>
    </section>
  );
}
