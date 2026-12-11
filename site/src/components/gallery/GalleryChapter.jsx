import useInView from '../../hooks/useInView';
import './GalleryChapter.css';

/** Editorial rhythm of the mosaic, repeated: one hero tile, then smaller ones. */
const PATTERN = ['xl', 's', 's', 'm', 'm', 's', 's', 's', 'wide'];

/**
 * One chapter of the gallery: a sticky title column and a mosaic.
 * Tiles reveal in a cascade, tilt towards the pointer and open the viewer.
 */
export default function GalleryChapter({ id, number, title, text, photos, onOpen, openLabel }) {
  const [ref, inView] = useInView({ threshold: 0.05 });

  const tilt = (e) => {
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    el.style.setProperty('--mx', `${x * 100}%`);
    el.style.setProperty('--my', `${y * 100}%`);
    el.style.setProperty('--ry', `${(x - 0.5) * 8}deg`);
    el.style.setProperty('--rx', `${(0.5 - y) * 8}deg`);
  };
  const reset = (e) => {
    e.currentTarget.style.setProperty('--ry', '0deg');
    e.currentTarget.style.setProperty('--rx', '0deg');
  };

  return (
    <section id={id} className={`chapter ${inView ? 'is-in' : ''}`} ref={ref} aria-labelledby={`${id}-title`}>
      <div className="chapter__head">
        <span className="chapter__num" aria-hidden="true">{number}</span>
        <h2 id={`${id}-title`} className="chapter__title">{title}</h2>
        <p className="chapter__text">{text}</p>
        <p className="chapter__count">{photos.length} · {openLabel}</p>
      </div>
      <div className="chapter__body">
      <ul className="chapter__grid">
        {photos.map((p, i) => (
          <li key={p.id} className={`tile tile--${PATTERN[i % PATTERN.length]}`} style={{ '--i': i }}>
            <button
              type="button"
              className="tile__btn"
              onClick={() => onOpen(p.id)}
              onPointerMove={tilt}
              onPointerLeave={reset}
              style={{ backgroundColor: p.color, backgroundImage: `url(${p.blur})` }}
              aria-label={`${title}, ${p.id}`}
            >
              <img
                src={p.sm}
                srcSet={`${p.sm} 640w, ${p.src} 1280w`}
                sizes="(max-width: 700px) 100vw, 50vw"
                alt=""
                width="640"
                height="360"
                loading="lazy"
                decoding="async"
              />
              <span className="tile__num">{p.id}</span>
            </button>
          </li>
        ))}
      </ul>
      </div>
    </section>
  );
}
