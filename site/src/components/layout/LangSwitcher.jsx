import { Link, useLocation } from 'react-router-dom';
import { useI18n } from '../../i18n/I18nContext';
import { LANGS, LANG_LABELS, switchLangPath } from '../../i18n/config';
import './LangSwitcher.css';

export default function LangSwitcher() {
  const { lang, t } = useI18n();
  const { pathname, hash } = useLocation();
  return (
    <div className="lang" role="group" aria-label={t('common.language')}>
      {LANGS.map((l) => (
        <Link
          key={l}
          to={`${switchLangPath(pathname, l)}${hash}`}
          hrefLang={l}
          lang={l}
          title={LANG_LABELS[l]}
          aria-current={l === lang ? 'true' : undefined}
          className={l === lang ? 'is-current' : ''}
        >
          <span aria-hidden="true">{l.toUpperCase()}</span>
          <span className="sr-only">{LANG_LABELS[l]}</span>
        </Link>
      ))}
    </div>
  );
}
