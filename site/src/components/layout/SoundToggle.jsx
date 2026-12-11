import { useState } from 'react';
import { useI18n } from '../../i18n/I18nContext';
import { isAmbientSupported, setAmbient } from '../../lib/ambientSound';
import './SoundToggle.css';

export default function SoundToggle() {
  const { t } = useI18n();
  const [on, setOn] = useState(false);
  const [failed, setFailed] = useState(false);
  if (failed || !isAmbientSupported()) return null;

  const toggle = async () => {
    try {
      await setAmbient(!on);
      setOn(!on);
    } catch (e) {
      setFailed(true);
    }
  };

  return (
    <button type="button" className="sound-toggle" aria-pressed={on} title={t('common.soundTitle')} onClick={toggle}>
      <i aria-hidden="true">
        <b />
        <b />
        <b />
      </i>
      <span>{t('common.sound')}</span>
    </button>
  );
}
