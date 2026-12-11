import { useI18n } from '../../i18n/I18nContext';
import { useLightMode } from '../../context/LightModeContext';
import useInView from '../../hooks/useInView';
import useCountUp, { formatThousands } from '../../hooks/useCountUp';
import './Stats.css';

const SEPARATOR = { pt: ' ', en: ',', fr: ' ' };

function Counter({ item, start, light, sep }) {
  const shown = useCountUp(item.value, { start, disabled: light, separator: sep });
  const final = item.display || `${item.prefix || ''}${formatThousands(item.value, sep)}${item.suffix || ''}`;
  return (
    <div className="stats__item">
      <b aria-hidden="true">{item.display || `${item.prefix || ''}${shown}${item.suffix || ''}`}</b>
      <span className="sr-only">{final}</span>
      <span>{item.label}</span>
    </div>
  );
}

/** Official 2026 numbers. The final value is always in the accessible text. */
export function Numbers() {
  const { t, lang } = useI18n();
  const { light } = useLightMode();
  const [ref, inView] = useInView({ threshold: 0.4 });
  return (
    <div className="stats" ref={ref}>
      {t('stats.numbers').map((item) => (
        <Counter key={item.label} item={item} start={inView} light={light} sep={SEPARATOR[lang]} />
      ))}
    </div>
  );
}

/** Jovens Talentos funnel, bars at true scale (755 → 112 → 16 → 3). */
export function Funnel({ title }) {
  const { t } = useI18n();
  const { light } = useLightMode();
  const [ref, inView] = useInView({ threshold: 0.4 });
  const rows = t('stats.funnel');
  const max = rows[0].value;
  const grown = light || inView;
  return (
    <div className="funnel" ref={ref} id="jovens-talentos">
      {title && <h3>{title}</h3>}
      {rows.map((r, i) => (
        <div className="funnel__row" key={r.label}>
          <span className="funnel__label">{r.label}</span>
          <div className="funnel__bar" role="img" aria-label={`${r.label}: ${r.value}`}>
            <i style={{ transform: `scaleX(${grown ? r.value / max : 0})`, transitionDelay: `${i * 120}ms` }} />
          </div>
          <b>{r.value}</b>
        </div>
      ))}
    </div>
  );
}
