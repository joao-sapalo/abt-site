import { useI18n } from '../../i18n/I18nContext';
import './Pending.css';

/** Honest placeholder for content that is not validated yet ([A INSERIR]). */
export default function Pending({ children, label }) {
  const { t } = useI18n();
  return (
    <div className="pending" role="note">
      <b>{label || t('pages.placeholder.label')}</b>
      <span>{children}</span>
    </div>
  );
}
