import { useRef, useState } from 'react';
import { useI18n } from '../../i18n/I18nContext';
import { useLightMode } from '../../context/LightModeContext';
import { Tags } from '../ui/Tag';
import Button from '../ui/Button';
import './PhoneDemo.css';

/**
 * "See your website before you pay": 4 sectors (radio group); the site
 * inside the phone changes colours, products and button.
 */
export default function PhoneDemo({ moreLink }) {
  const { t } = useI18n();
  const { light } = useLightMode();
  const sectors = t('home.demo.sectors');
  const [index, setIndex] = useState(0);
  const [shown, setShown] = useState(0);
  const [switching, setSwitching] = useState(false);
  const refs = useRef([]);

  const select = (i) => {
    setIndex(i);
    if (light) {
      setShown(i);
      return;
    }
    setSwitching(true);
    setTimeout(() => {
      setShown(i);
      setSwitching(false);
    }, 220);
  };

  const onKey = (e, i) => {
    if (!/Arrow(Down|Right|Up|Left)/.test(e.key)) return;
    e.preventDefault();
    const next = (i + (/Down|Right/.test(e.key) ? 1 : sectors.length - 1)) % sectors.length;
    select(next);
    if (refs.current[next]) refs.current[next].focus();
  };

  const s = sectors[shown];

  return (
    <div className="pdemo">
      <div className="pdemo__sectors" role="radiogroup" aria-label={t('home.demo.sectorsLabel')}>
        {sectors.map((sec, i) => (
          <button
            key={sec.label}
            ref={(el) => (refs.current[i] = el)}
            type="button"
            role="radio"
            aria-checked={i === index}
            tabIndex={i === index ? 0 : -1}
            className="pdemo__sector"
            onClick={() => select(i)}
            onKeyDown={(e) => onKey(e, i)}
          >
            {sec.label} <small>{sec.sub}</small>
          </button>
        ))}
      </div>

      <div
        className={`phone ${switching ? 'is-switching' : ''}`}
        style={{ '--bg': s.bg, '--ink': s.ink, '--c': s.c }}
        aria-live="polite"
      >
        <div className="phone__status">
          <span>9:41</span>
          <span>4G ▮▮▮</span>
        </div>
        <div className="phone__head">
          <span className="phone__logo" aria-hidden="true" />
          <span className="phone__name">{s.name}</span>
        </div>
        <div className="phone__pic">{t('home.demo.photo')}</div>
        <p className="phone__title">{s.title}</p>
        <ul className="phone__items">
          {s.items.map((it) => (
            <li key={it}>
              <i aria-hidden="true" />
              {it}
            </li>
          ))}
        </ul>
        <div className="phone__cta">{s.button}</div>
      </div>

      <div className="pdemo__feat">
        <Tags items={t('home.demo.tags')} />
        <p>{s.feature}</p>
        <p className="pdemo__note">{t('home.demo.note')}</p>
        <Button whatsapp="demo" arrow track="demo_request">
          {t('home.demo.cta')}
        </Button>
        {moreLink}
      </div>
    </div>
  );
}
