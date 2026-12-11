import { useLightMode } from '../../context/LightModeContext';
import { useI18n } from '../../i18n/I18nContext';
import './LightModeToggle.css';

export default function LightModeToggle({ className = '' }) {
  const { light, forced, setLight } = useLightMode();
  const { t } = useI18n();
  return (
    <label className={`light-toggle ${className}`.trim()} title={t('common.lightModeLong')}>
      <input type="checkbox" checked={light} disabled={forced} onChange={(e) => setLight(e.target.checked)} />
      {t('common.lightMode')}
    </label>
  );
}
