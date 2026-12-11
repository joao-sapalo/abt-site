import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useMotion } from '../../context/MotionContext';
import './Lightbox.css';

const AUTOPLAY_MS = 5000;
const SWIPE_PX = 60;

/**
 * Full-screen photo viewer.
 * Keys: ← → to move, Space to play or pause, F for full screen, Esc to close.
 * Touch: swipe left or right; the photo follows the finger.
 */
export default function Lightbox({ photos, index, onIndex, onClose, autoplay = false, labels, chapterTitle }) {
  const { lenis } = useMotion();
  const dialogRef = useRef(null);
  const closeRef = useRef(null);
  const thumbsRef = useRef(null);
  const drag = useRef({ x: 0, active: false, dx: 0 });
  const [playing, setPlaying] = useState(autoplay);
  const [dx, setDx] = useState(0);
  const [dir, setDir] = useState(1);
  const total = photos.length;
  const photo = photos[index];

  const go = useCallback(
    (step) => {
      setDir(step);
      onIndex((index + step + total) % total);
    },
    [index, total, onIndex]
  );

  // Lock page scroll, remember focus, restore both on close.
  useEffect(() => {
    const previous = document.activeElement;
    const root = document.documentElement;
    const smooth = lenis?.current;
    root.classList.add('lb-open');
    smooth?.stop();
    closeRef.current?.focus();
    return () => {
      root.classList.remove('lb-open');
      smooth?.start();
      if (previous && previous.focus) previous.focus({ preventScroll: true });
    };
  }, [lenis]);

  // Keyboard, with a simple focus trap.
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowRight') go(1);
      else if (e.key === 'ArrowLeft') go(-1);
      else if (e.key === ' ') {
        // Space always toggles projection (it would otherwise press the focused button).
        e.preventDefault();
        setPlaying((v) => !v);
      } else if (e.key.toLowerCase() === 'f' && !e.ctrlKey && !e.metaKey) toggleFullscreen(dialogRef.current);
      else if (e.key === 'Tab') {
        const nodes = dialogRef.current.querySelectorAll('button');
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
  }, [go, onClose]);

  // Projection mode.
  useEffect(() => {
    if (!playing) return undefined;
    const id = setTimeout(() => go(1), AUTOPLAY_MS);
    return () => clearTimeout(id);
  }, [playing, index, go]);

  // Preload neighbours; keep the active thumbnail in view.
  useEffect(() => {
    [1, -1, 2].forEach((s) => {
      const img = new Image();
      img.src = photos[(index + s + total) % total].src;
    });
    const thumb = thumbsRef.current?.querySelector('[aria-current="true"]');
    thumb?.scrollIntoView?.({ block: 'nearest', inline: 'center', behavior: 'smooth' });
  }, [index, photos, total]);

  const onPointerDown = (e) => {
    if (e.button !== 0) return;
    drag.current = { x: e.clientX, active: true, dx: 0 };
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };
  const onPointerMove = (e) => {
    if (!drag.current.active) return;
    drag.current.dx = e.clientX - drag.current.x;
    setDx(drag.current.dx);
  };
  const onPointerUp = () => {
    if (!drag.current.active) return;
    const moved = drag.current.dx;
    drag.current.active = false;
    setDx(0);
    if (moved <= -SWIPE_PX) go(1);
    else if (moved >= SWIPE_PX) go(-1);
  };

  if (!photo) return null;

  return createPortal(
    <div className="lb" ref={dialogRef} role="dialog" aria-modal="true" aria-label={labels.dialog}>
      <div className="lb__ambient" aria-hidden="true">
        <img key={photo.id} src={photo.sm} alt="" />
      </div>

      <header className="lb__bar">
        <p className="lb__count">
          <b>{photo.id}</b>
          <span>
            {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
          </span>
          {chapterTitle && <em>{chapterTitle(photo.chapter)}</em>}
        </p>
        <div className="lb__actions">
          <button type="button" className="lb__btn" onClick={() => setPlaying((v) => !v)} aria-pressed={playing}>
            {playing ? labels.pause : labels.play}
          </button>
          <button type="button" className="lb__btn lb__btn--icon lb__fs" onClick={() => toggleFullscreen(dialogRef.current)} aria-label={labels.fullscreen}>
            ⤢
          </button>
          <button type="button" className="lb__btn lb__btn--icon" ref={closeRef} onClick={onClose} aria-label={labels.close}>
            ✕
          </button>
        </div>
      </header>

      <div
        className={`lb__stage ${dx ? 'is-dragging' : ''}`}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
      >
        <div className="lb__drag" style={{ transform: dx ? `translateX(${dx}px)` : undefined }}>
        <figure
          key={photo.id}
          className={`lb__figure ${playing ? 'is-playing' : ''}`}
          style={{ '--dir': dir, backgroundColor: photo.color, backgroundImage: `url(${photo.blur})` }}
        >
          <img src={photo.src} alt={labels.alt(index + 1)} width={photo.w} height={photo.h} draggable="false" />
        </figure>
        </div>
        {playing && <i className="lb__timer" key={`t${photo.id}`} style={{ animationDuration: `${AUTOPLAY_MS}ms` }} aria-hidden="true" />}
      </div>

      <button type="button" className="lb__nav lb__nav--prev" onClick={() => go(-1)} aria-label={labels.prev}>
        ←
      </button>
      <button type="button" className="lb__nav lb__nav--next" onClick={() => go(1)} aria-label={labels.next}>
        →
      </button>

      <nav className="lb__thumbs" ref={thumbsRef} aria-label={labels.thumbs}>
        {photos.map((p, i) => (
          <button
            key={p.id}
            type="button"
            aria-current={i === index ? 'true' : undefined}
            aria-label={labels.alt(i + 1)}
            onClick={() => {
              setDir(i > index ? 1 : -1);
              onIndex(i);
            }}
          >
            <img src={p.sm} alt="" loading="lazy" width="96" height="54" />
          </button>
        ))}
      </nav>

      <p className="lb__keys" aria-hidden="true">{labels.keys}</p>
    </div>,
    document.body
  );
}

function toggleFullscreen(el) {
  if (!el || !document.fullscreenEnabled) return;
  if (document.fullscreenElement) document.exitFullscreen?.();
  else el.requestFullscreen?.().catch(() => {});
}
