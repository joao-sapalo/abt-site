import { useEffect, useRef, useState } from 'react';
import { useLightMode } from '../../context/LightModeContext';
import Logo from '../ui/Logo';
import './DepthTunnel.css';

const SPACING = 760; // px between photos along the Z axis
const LEAD = 500; // first photo sits this far in front of the camera
const GOLDEN = 2.39996; // golden angle (rad): spreads photos evenly around the path

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));

/** Where each photo floats: around the centre, never on the camera path. */
function placement(i) {
  const a = i * GOLDEN + 0.6;
  const ring = i % 2 ? 1 : 0.82;
  return {
    x: Math.cos(a) * 31 * ring, // vw
    y: Math.sin(a) * 24 * ring, // vh
    z: -(LEAD + i * SPACING), // px
    r: Math.sin(i * 1.7) * 5, // deg, slight tilt
  };
}

/**
 * Scroll-driven fly-through. The section is tall; its stage is sticky.
 * Scroll progress moves a perspective camera forward through photos laid
 * out in depth, so scrolling feels like walking into the event.
 * In light mode (Save-Data, reduced motion) it becomes a static collage.
 */
export default function DepthTunnel({ photos, logo, logoAlt, kicker, title, lead, leadStatic, hint, endTitle, endText, endCta, onOpen, onEnd }) {
  const { light } = useLightMode();
  const sectionRef = useRef(null);
  const worldRef = useRef(null);
  const cardsRef = useRef([]);
  const introRef = useRef(null);
  const endRef = useRef(null);
  const barRef = useRef(null);
  const countRef = useRef(null);
  const [active, setActive] = useState(false);

  // Only animate while the section is on screen.
  useEffect(() => {
    if (light) return undefined;
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setActive(true);
      return undefined;
    }
    const io = new IntersectionObserver(([e]) => setActive(e.isIntersecting), { rootMargin: '100px' });
    io.observe(el);
    return () => io.disconnect();
  }, [light]);

  useEffect(() => {
    if (light || !active) return undefined;
    const section = sectionRef.current;
    const world = worldRef.current;
    const cards = cardsRef.current;
    const travel = LEAD + (photos.length - 1) * SPACING + 600;
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    const upgraded = new Set();
    let raf = 0;

    const onPointer = (e) => {
      pointer.tx = (e.clientX / window.innerWidth - 0.5) * 2;
      pointer.ty = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('pointermove', onPointer, { passive: true });

    const frame = () => {
      const rect = section.getBoundingClientRect();
      const span = Math.max(1, rect.height - window.innerHeight);
      const p = clamp(-rect.top / span);
      const cam = p * travel;

      pointer.x += (pointer.tx - pointer.x) * 0.06;
      pointer.y += (pointer.ty - pointer.y) * 0.06;
      world.style.transform = `translate3d(0,0,${cam}px) rotateY(${pointer.x * 3}deg) rotateX(${-pointer.y * 2.2}deg)`;

      // Photos stay dim behind the intro copy, then come to full strength.
      const dim = 0.28 + 0.72 * clamp((p - 0.01) / 0.06);
      let nearest = 0;
      cards.forEach((card, i) => {
        if (!card) return;
        const rel = cam + placement(i).z; // < 0: ahead of the camera
        const fadeIn = clamp((rel + 4200) / 1600);
        const fadeOut = 1 - clamp((rel - 120) / 520);
        const o = fadeIn * fadeOut * dim;
        card.style.opacity = o.toFixed(3);
        card.style.visibility = o < 0.02 ? 'hidden' : 'visible';
        card.style.pointerEvents = o > 0.5 ? 'auto' : 'none';
        if (rel > -SPACING * 0.5) nearest = i;
        // Swap in the large file as a photo comes close.
        if (rel > -2200 && !upgraded.has(i)) {
          upgraded.add(i);
          const img = card.querySelector('img');
          const hi = new Image();
          hi.onload = () => { img.src = hi.src; };
          hi.src = photos[i].src;
        }
      });

      introRef.current.style.opacity = (1 - clamp(p / 0.07)).toFixed(3);
      introRef.current.style.transform = `translateY(${-p * 300}px)`;
      const end = clamp((p - 0.9) / 0.08);
      endRef.current.style.opacity = end.toFixed(3);
      endRef.current.style.pointerEvents = end > 0.5 ? 'auto' : 'none';
      barRef.current.style.transform = `scaleX(${p})`;
      countRef.current.textContent = `${String(Math.min(photos.length, nearest + 1)).padStart(2, '0')} / ${String(photos.length).padStart(2, '0')}`;

      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onPointer);
    };
  }, [light, active, photos]);

  if (light) {
    return (
      <section className="tunnel tunnel--static u-night" aria-label={title}>
        <div className="wrap tunnel__static">
          {logo && <Logo file={logo} alt={logoAlt} height={40} className="tunnel__logo" />}
          <p className="tunnel__kicker">{kicker}</p>
          <h1 className="tunnel__title">{title}</h1>
          <p className="lead">{leadStatic || lead}</p>
          <div className="tunnel__collage">
            {photos.slice(0, 3).map((p) => (
              <button key={p.id} type="button" onClick={() => onOpen(p.id)} style={{ background: p.color }}>
                <img src={p.sm} alt="" width="640" height="360" />
              </button>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section ref={sectionRef} className="tunnel" style={{ '--n': photos.length }} aria-label={title}>
      <div className="tunnel__stage">
        <div className="tunnel__glow" aria-hidden="true" />
        <div className="tunnel__world" ref={worldRef}>
          {photos.map((p, i) => {
            const { x, y, z, r } = placement(i);
            return (
              <button
                key={p.id}
                type="button"
                ref={(el) => { cardsRef.current[i] = el; }}
                className="tunnel__card"
                style={{
                  transform: `translate(-50%, -50%) translate3d(${x}vw, ${y}vh, ${z}px) rotate(${r}deg)`,
                  backgroundColor: p.color,
                  backgroundImage: `url(${p.blur})`,
                }}
                onClick={() => onOpen(p.id)}
                tabIndex={-1}
                aria-hidden="true"
              >
                {/* React 18 only passes the lowercase attribute through to the DOM. */}
                {/* eslint-disable-next-line react/no-unknown-property */}
                <img src={p.sm} alt="" width="640" height="360" decoding="async" fetchpriority={i < 2 ? 'high' : 'low'} />
                <span className="tunnel__num">{p.id}</span>
              </button>
            );
          })}
        </div>

        <div className="tunnel__intro" ref={introRef}>
          {logo && <Logo file={logo} alt={logoAlt} height={48} className="tunnel__logo" />}
          <p className="tunnel__kicker">{kicker}</p>
          <h1 className="tunnel__title">{title}</h1>
          <p className="tunnel__lead">{lead}</p>
          <p className="tunnel__hint">
            <span className="tunnel__mouse" aria-hidden="true" />
            {hint}
          </p>
        </div>

        <div className="tunnel__end" ref={endRef}>
          {logo && <Logo file={logo} alt="" decorative height={40} className="tunnel__logo" />}
          <h2 className="tunnel__endTitle">{endTitle}</h2>
          <p>{endText}</p>
          <button type="button" className="btn btn--primary" onClick={onEnd}>
            {endCta} <span className="btn__arrow" aria-hidden="true">↓</span>
          </button>
        </div>

        <div className="tunnel__meter" aria-hidden="true">
          <span ref={countRef}>01 / {String(photos.length).padStart(2, '0')}</span>
          <i><b ref={barRef} /></i>
        </div>
      </div>
    </section>
  );
}
