import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useI18n } from '../../i18n/I18nContext';
import { useLightMode } from '../../context/LightModeContext';
import { useMotion } from '../../context/MotionContext';
import useMediaQuery, { WIDE_QUERY } from '../../hooks/useMediaQuery';
import { ScrollTrigger } from '../../lib/gsap';
import Logo from '../ui/Logo';
import MediaSlot from '../ui/MediaSlot';
import Button from '../ui/Button';
import './Journey.css';

const STORY_MS = 5000;

/**
 * A chapter told in 5–6 shots.
 * - Desktop ("pin"): sticky screen, scroll progress picks the active shot.
 * - Phone ("story"): tap left/right, 5s auto-advance, press to pause.
 * - Light mode: shots stacked, no autoplay.
 */
export default function Journey({ id, data, tone = 'night', mode: forcedMode }) {
  const { t } = useI18n();
  const { light } = useLightMode();
  const { scrollTo } = useMotion();
  const wide = useMediaQuery(WIDE_QUERY);
  const mode = forcedMode || (light ? 'stack' : wide ? 'pin' : 'story');

  const frames = data.frames || [];
  const n = frames.length;
  const sectionRef = useRef(null);
  const [active, setActive] = useState(0);
  const [visible, setVisible] = useState(false);
  const [paused, setPaused] = useState(false);
  const [cycleKey, setCycleKey] = useState(0);

  const go = (k) => {
    setActive(Math.max(0, Math.min(n - 1, k)));
    setCycleKey((c) => c + 1);
  };

  // Desktop: scroll position chooses the shot.
  useLayoutEffect(() => {
    if (mode !== 'pin' || !sectionRef.current) return undefined;
    const st = ScrollTrigger.create({
      trigger: sectionRef.current,
      start: 'top top',
      end: 'bottom bottom',
      onUpdate: (self) => {
        const k = Math.min(n - 1, Math.floor(Math.min(0.999, self.progress) * n));
        setActive((prev) => (prev === k ? prev : k));
      },
    });
    return () => st.kill();
  }, [mode, n]);

  // Visibility drives autoplay (stories) and video playback.
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return undefined;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: mode === 'pin' ? 0.05 : 0.6 });
    io.observe(el);
    return () => io.disconnect();
  }, [mode]);

  useEffect(() => {
    setActive(0);
  }, [mode]);

  // Phone: auto-advance every 5s while visible and not pressed.
  useEffect(() => {
    if (mode !== 'story' || !visible || paused || active >= n - 1) return undefined;
    const timer = setTimeout(() => go(active + 1), STORY_MS);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode, visible, paused, active, n, cycleKey]);

  const captionKind = data.kind === 'real' ? 'FOTO/VÍDEO REAL' : 'VÍDEO IA';
  const pressHandlers =
    mode === 'story'
      ? {
          onPointerDown: () => setPaused(true),
          onPointerUp: () => setPaused(false),
          onPointerCancel: () => setPaused(false),
          onPointerLeave: () => setPaused(false),
        }
      : {};

  return (
    <section
      id={id}
      ref={sectionRef}
      className={`journey journey--${mode} journey--${tone} ${paused ? 'is-paused' : ''}`}
      style={{ '--n': n }}
      aria-label={data.label}
      {...pressHandlers}
    >
      <div className="journey__sticky">
        <div className="journey__head in">
          <Logo file={data.logo} alt={data.logoAlt} height={30} />
          <small>
            {data.kicker}
            {data.kind === 'ai' ? ` · ${t('common.aiCaption')}` : ''}
          </small>
        </div>

        <ol className="journey__list">
          {frames.map((f, i) => {
            const on = mode === 'stack' || i === active;
            return (
              <li key={i} className={`journey__frame ${on ? 'is-on' : ''}`} aria-hidden={mode !== 'stack' && !on}>
                <MediaSlot
                  tone={tone}
                  kind={data.kind}
                  label={`${captionKind} · ${i + 1}/${n}`}
                  caption={f.media}
                  video={f.video}
                  poster={f.poster}
                  logo={data.kind === 'real' ? data.logo : undefined}
                  active={on && visible}
                  className="journey__media"
                />
                <div className="journey__cap in">
                  <p className="wrap journey__text">{f.text}</p>
                  {i === n - 1 && data.cta && (
                    <div className="wrap">
                      {data.cta.whatsapp ? (
                        <Button arrow whatsapp={data.cta.whatsapp} track={`journey_${id}`} tabIndex={mode !== 'stack' && !on ? -1 : undefined}>
                          {data.cta.label}
                        </Button>
                      ) : (
                        <Button
                          arrow
                          href={`#${data.cta.anchor}`}
                          onClick={(e) => {
                            e.preventDefault();
                            scrollTo(data.cta.anchor);
                          }}
                          tabIndex={mode !== 'stack' && !on ? -1 : undefined}
                        >
                          {data.cta.label}
                        </Button>
                      )}
                    </div>
                  )}
                </div>
              </li>
            );
          })}
        </ol>

        {mode === 'story' && (
          <>
            <button type="button" className="journey__tap journey__tap--prev" aria-label={t('common.prev')} onClick={() => go(active - 1)} />
            <button type="button" className="journey__tap journey__tap--next" aria-label={t('common.next')} onClick={() => go(active + 1)} />
            <span className="journey__hint">{t('common.tapHint')}</span>
          </>
        )}

        {mode !== 'stack' && (
          <div className="journey__segs in" aria-hidden="true">
            {frames.map((_, i) => (
              <i
                key={i}
                className={`${i < active ? 'is-done' : ''} ${i === active ? 'is-on' : ''}`}
                style={i === active && mode === 'story' ? { animationDuration: `${STORY_MS}ms` } : undefined}
                data-cycle={i === active ? cycleKey : undefined}
              />
            ))}
          </div>
        )}
        {mode !== 'stack' && (
          <span className="journey__count" aria-live="polite">
            {String(active + 1).padStart(2, '0')} / {String(n).padStart(2, '0')}
          </span>
        )}
      </div>
    </section>
  );
}
