import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { useI18n } from '../../i18n/I18nContext';
import { useMotion } from '../../context/MotionContext';
import { localized } from '../../data/team';
import { Portrait } from './TeamCard';

const LINKS = [
  ['linkedin', 'LinkedIn'],
  ['instagram', 'Instagram'],
  ['site', 'Site'],
];

/**
 * Full profile of one member, as a modal dialog.
 * Keys: ← → for the previous or next person, Esc to close. Focus stays inside.
 */
export default function TeamProfile({ members, index, onIndex, onClose, areaLabel }) {
  const { t, lang } = useI18n();
  const { lenis } = useMotion();
  const dialogRef = useRef(null);
  const closeRef = useRef(null);
  const total = members.length;
  const m = members[index];
  const go = (step) => onIndex((index + step + total) % total);

  // Lock page scroll and remember focus; restore both on close.
  useEffect(() => {
    const previous = document.activeElement;
    const root = document.documentElement;
    const smooth = lenis?.current;
    root.classList.add('tp-open');
    smooth?.stop();
    closeRef.current?.focus();
    return () => {
      root.classList.remove('tp-open');
      smooth?.start();
      if (previous && previous.focus) previous.focus({ preventScroll: true });
    };
  }, [lenis]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowRight' && total > 1) go(1);
      else if (e.key === 'ArrowLeft' && total > 1) go(-1);
      else if (e.key === 'Tab') {
        const nodes = dialogRef.current.querySelectorAll('button, a[href]');
        const first = nodes[0];
        const last = nodes[nodes.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  const bio = localized(m.bio, lang);
  const quote = localized(m.quote, lang);
  const links = LINKS.filter(([k]) => m.links?.[k]);
  const titleId = `tp-name-${m.id}`;

  return createPortal(
    <div className="tp" role="dialog" aria-modal="true" aria-labelledby={titleId} ref={dialogRef}>
      <button type="button" className="tp__backdrop" tabIndex={-1} aria-hidden="true" onClick={onClose} />
      <div className="tp__panel" key={m.id}>
        <div className="tp__photo">
          <Portrait member={m} size="lg" eager />
        </div>
        <div className="tp__body">
          <span className="tp__area">{areaLabel(m.area)}</span>
          <h2 className="tp__name" id={titleId}>
            {m.name}
          </h2>
          <p className="tp__role">{localized(m.role, lang)}</p>
          {bio && <p className="tp__bio">{bio}</p>}
          {quote && <blockquote className="tp__quote">«{quote}»</blockquote>}
          {links.length > 0 && (
            <ul className="tp__links">
              {links.map(([k, label]) => (
                <li key={k}>
                  <a className="link-underline" href={m.links[k]} target="_blank" rel="noopener noreferrer">
                    {label} ↗
                  </a>
                </li>
              ))}
            </ul>
          )}
          <div className="tp__nav">
            {total > 1 && (
              <>
                <button type="button" onClick={() => go(-1)} aria-label={t('pages.team.prev')}>
                  ←
                </button>
                <span aria-hidden="true">
                  {index + 1} / {total}
                </span>
                <button type="button" onClick={() => go(1)} aria-label={t('pages.team.next')}>
                  →
                </button>
              </>
            )}
          </div>
        </div>
        <button type="button" className="tp__close" onClick={onClose} ref={closeRef} aria-label={t('pages.team.close')}>
          ✕
        </button>
      </div>
    </div>,
    document.body
  );
}
