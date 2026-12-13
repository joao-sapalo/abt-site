import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useI18n } from '../../i18n/I18nContext';
import { useLightMode } from '../../context/LightModeContext';
import { useCurtain } from '../../context/CurtainContext';
import { useMotion } from '../../context/MotionContext';
import { ScrollTrigger } from '../../lib/gsap';
import LightModeToggle from '../layout/LightModeToggle';
import './SignatureHero.css';

const NS = 'http://www.w3.org/2000/svg';
const UNIVERSE_BY_TARGET = { studio: 'studio', foundation: 'foundation', evento: 'event' };

/**
 * Signature opening: the media is seen through the letters AFRICA BUILDS.
 * Scrolling scales the letters from an anchor inside the "R" of BUILDS
 * until the media fills the screen; then the orange bandeau appears.
 */
export default function SignatureHero() {
  const { t } = useI18n();
  const { light } = useLightMode();
  const { play } = useCurtain();
  const { scrollTo } = useMotion();
  const words = t('home.hero.words');
  const chips = t('home.hero.chips');

  const sectionRef = useRef(null);
  const stageRef = useRef(null);
  const svgRef = useRef(null);
  const geo = useRef({ origin: [0, 0] });
  const [index, setIndex] = useState(0);
  const [swap, setSwap] = useState(false);
  const cycle = useRef(0);

  const drawMask = useCallback(() => {
    const stage = stageRef.current;
    const svg = svgRef.current;
    if (!stage || !svg) return;
    const W = stage.clientWidth;
    const H = stage.clientHeight;
    if (!W || !H) return;
    // Rebuilding the mask forces a layout (getExtentOfChar): only redo it when
    // the stage size changes or the web font finishes loading.
    const key = `${W}x${H}:${document.fonts ? document.fonts.status : ''}`;
    if (geo.current.key === key && geo.current.g && svg.contains(geo.current.g)) return;
    const fs = Math.min(W * 0.17, H * 0.26);
    const y1 = H * 0.42;
    const y2 = y1 + fs * 0.92;
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    while (svg.firstChild) svg.removeChild(svg.firstChild);

    const defs = document.createElementNS(NS, 'defs');
    const mask = document.createElementNS(NS, 'mask');
    mask.setAttribute('id', 'abt-hero-mask');
    mask.setAttribute('maskUnits', 'userSpaceOnUse');
    ['x', 'y'].forEach((a) => mask.setAttribute(a, '0'));
    mask.setAttribute('width', W);
    mask.setAttribute('height', H);
    const bg = document.createElementNS(NS, 'rect');
    bg.setAttribute('width', W);
    bg.setAttribute('height', H);
    bg.setAttribute('fill', '#fff');
    const g = document.createElementNS(NS, 'g');
    const makeText = (y, s) => {
      const el = document.createElementNS(NS, 'text');
      el.setAttribute('x', W / 2);
      el.setAttribute('y', y);
      el.setAttribute('text-anchor', 'middle');
      el.setAttribute('font-family', 'Montserrat, Arial, sans-serif');
      el.setAttribute('font-weight', '800');
      el.setAttribute('font-size', fs);
      el.setAttribute('letter-spacing', -fs * 0.02);
      el.textContent = s;
      return el;
    };
    const t1 = makeText(y1, 'AFRICA');
    const t2 = makeText(y2, 'BUILDS');
    g.append(t1, t2);
    mask.append(bg, g);
    defs.append(mask);
    const cover = document.createElementNS(NS, 'rect');
    cover.setAttribute('width', W);
    cover.setAttribute('height', H);
    cover.setAttribute('fill', '#111B2E');
    cover.setAttribute('mask', 'url(#abt-hero-mask)');
    svg.append(defs, cover);

    let origin = [W / 2, y2 - fs * 0.35];
    try {
      const r = t2.getExtentOfChar(2);
      origin = [r.x + r.width / 2, r.y + r.height * 0.55];
    } catch (e) {
      /* jsdom / old engines */
    }
    geo.current = { origin, g, cover, key };
  }, []);

  const apply = useCallback(
    (p) => {
      const { origin, g, cover } = geo.current;
      const stage = stageRef.current;
      if (!stage) return;
      if (g && cover) {
        const s = 1 + 40 * Math.pow(p, 2.4);
        g.setAttribute('transform', `translate(${origin[0]} ${origin[1]}) scale(${s}) translate(${-origin[0]} ${-origin[1]})`);
        cover.setAttribute('opacity', String(Math.max(0, 1 - Math.max(0, (p - 0.55) / 0.3))));
      }
      const a = light ? 1 : Math.max(0, Math.min(1, (p - 0.6) / 0.3));
      stage.style.setProperty('--a', a.toFixed(3));
      stage.style.setProperty('--p', p.toFixed(3));
    },
    [light]
  );

  useLayoutEffect(() => {
    drawMask();
    if (light) {
      apply(1);
      return undefined;
    }
    apply(0);
    const st = ScrollTrigger.create({
      trigger: sectionRef.current,
      start: 'top top',
      end: 'bottom bottom',
      scrub: true,
      onUpdate: (self) => apply(self.progress),
      onRefresh: (self) => {
        drawMask();
        apply(self.progress);
      },
    });
    const ro = new ResizeObserver(() => {
      drawMask();
      apply(st.progress);
    });
    if (stageRef.current) ro.observe(stageRef.current);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        drawMask();
        apply(st.progress);
      });
    }
    return () => {
      st.kill();
      ro.disconnect();
    };
  }, [light, drawMask, apply]);

  const setWord = useCallback(
    (i) => {
      if (light) {
        setIndex(i);
        return;
      }
      setSwap(true);
      setTimeout(() => {
        setIndex(i);
        setSwap(false);
      }, 320);
    },
    [light]
  );

  const startCycle = useCallback(() => {
    clearInterval(cycle.current);
    if (!light) cycle.current = setInterval(() => setIndex((i) => (i + 1) % words.length), 2600);
  }, [light, words.length]);

  useEffect(() => {
    startCycle();
    return () => clearInterval(cycle.current);
  }, [startCycle]);

  const goTo = (target, label) => {
    play(UNIVERSE_BY_TARGET[target] || 'home', label, () => scrollTo(target, { immediate: true }));
  };

  const current = words[index] || words[0];

  return (
    <section className="hero" id="topo" ref={sectionRef}>
      <div className="hero__stage" ref={stageRef}>
        <div className="hero__media" aria-hidden="true" />
        <svg className="hero__mask" ref={svgRef} aria-hidden="true" />
        <h1 className="sr-only">{t('home.hero.title')}</h1>

        <div className="hero__after in">
          <div className="wrap hero__after-inner">
            <span className="hero__word" aria-live="polite">
              <span className={`hero__w ${swap ? 'is-out' : ''}`}>{current.word}</span>
            </span>
            <p className="hero__sub">{current.text}</p>
          </div>
        </div>

        <span className="hero__hint" aria-hidden="true">
          {t('common.scrollHint')}
        </span>
        <LightModeToggle className="hero__light" />

        <div className="hero__chips in">
          {chips.map((c, i) => (
            <button
              key={c.go}
              type="button"
              className={`hero__chip ${i === index ? 'is-on' : ''}`}
              onMouseEnter={() => {
                clearInterval(cycle.current);
                setWord(i);
              }}
              onMouseLeave={startCycle}
              onFocus={() => {
                clearInterval(cycle.current);
                setWord(i);
              }}
              onClick={() => goTo(c.go, c.title)}
            >
              <b>{c.title}</b>
              <span>{c.text}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
