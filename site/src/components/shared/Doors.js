import { Link } from 'react-router-dom';
import { useI18n } from '../../i18n/I18nContext';
import { whatsappLink } from '../../lib/whatsapp';
import { trackCta } from '../../lib/analytics';
import SplitTitle from '../ui/SplitTitle';
import SonaGrid from '../ui/SonaGrid';
import './Doors.css';

const TONES = ['studio', 'foundation', 'event'];

/** Final doors "O que quer construir?" — sand rises on hover. */
export default function Doors({ title, items, id = 'construir' }) {
  const { t, path } = useI18n();
  const doors = items || t('doors.items');
  return (
    <section className="doors band in" id={id}>
      <SonaGrid className="sona--clear-center" />
      <div className="wrap doors__inner">
        <SplitTitle>{title || t('doors.title')}</SplitTitle>
        <div className="doors__grid">
          {doors.map((d, i) => {
            const inner = (
              <>
                <b>{d.title}</b>
                <span>
                  {d.meta} <span aria-hidden="true">→</span>
                </span>
              </>
            );
            const cls = `door door--${d.tone || TONES[i % 3]}`;
            const track = () => trackCta(`door_${i + 1}`);
            return d.to ? (
              <Link key={d.title} className={cls} to={path(d.to)} onClick={track}>
                {inner}
              </Link>
            ) : (
              <a key={d.title} className={cls} href={whatsappLink(d.action)} target="_blank" rel="noopener noreferrer" onClick={track}>
                {inner}
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
