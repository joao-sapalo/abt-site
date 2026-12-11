import { useI18n } from '../../i18n/I18nContext';

export default function SkipLink() {
  const { t } = useI18n();
  return (
    <a className="skip-link" href="#conteudo">
      {t('common.skip')}
    </a>
  );
}
