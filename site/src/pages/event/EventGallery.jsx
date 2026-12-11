import { useCallback, useEffect, useState } from 'react';
import { useI18n } from '../../i18n/I18nContext';
import { useMotion } from '../../context/MotionContext';
import useSeo from '../../hooks/useSeo';
import { trackCta } from '../../lib/events';
import DepthTunnel from '../../components/gallery/DepthTunnel';
import GalleryChapter from '../../components/gallery/GalleryChapter';
import Lightbox from '../../components/gallery/Lightbox';
import Button from '../../components/ui/Button';
import { CHAPTERS, PHOTOS, SEQUENCE, TUNNEL, indexOf } from '../../data/gallery2026';
import './Gallery.css';

const HASH = /^#foto-(\d{2})$/;

/**
 * Event gallery, 1st edition: fly-through opening, four chapters and a
 * full-screen viewer. Each photo has its own link (#foto-07).
 */
export default function EventGallery() {
  const { t, path } = useI18n();
  const { scrollTo } = useMotion();
  const g = (k) => t(`pages.gallery.${k}`);
  useSeo({ title: g('seoTitle'), description: g('seoDescription'), image: PHOTOS[0]?.src });

  const [open, setOpen] = useState(null); // index in SEQUENCE
  const [autoplay, setAutoplay] = useState(false);

  // Deep link: /evento/2026/galeria#foto-07 opens that photo.
  useEffect(() => {
    const m = HASH.exec(window.location.hash);
    if (m && indexOf(m[1]) >= 0) setOpen(indexOf(m[1]));
  }, []);

  useEffect(() => {
    if (open == null) return;
    const url = `${window.location.pathname}${window.location.search}#foto-${SEQUENCE[open].id}`;
    window.history.replaceState(window.history.state, '', url);
  }, [open]);

  const openId = useCallback((id, play = false) => {
    setAutoplay(play);
    setOpen(indexOf(id));
    trackCta(play ? 'gallery_projection' : 'gallery_open');
  }, []);

  const close = useCallback(() => {
    setOpen(null);
    window.history.replaceState(window.history.state, '', `${window.location.pathname}${window.location.search}`);
  }, []);

  const chapterTitle = (key) => t(`pages.gallery.chapters.${key}.title`);

  return (
    <div className="gallery">
      <DepthTunnel
        photos={TUNNEL}
        logo="africa-builds-tech_dark.svg"
        logoAlt="Africa Builds Tech"
        kicker={g('kicker')}
        title={g('title')}
        lead={g('lead')}
        leadStatic={g('leadStatic')}
        hint={g('hint')}
        endTitle={g('endTitle')}
        endText={g('endText')}
        endCta={g('endCta')}
        onOpen={(id) => openId(id)}
        onEnd={() => scrollTo('momentos', { offset: -20 })}
      />

      <nav id="momentos" className="gallery__index" aria-label={g('indexLabel')}>
        <div className="gallery__indexInner">
          <p className="gallery__stat">
            <b>{PHOTOS.length}</b> {g('photos')} · <b>{CHAPTERS.length}</b> {g('chaptersLabel')}
          </p>
          <ul>
            {CHAPTERS.map((c, i) => (
              <li key={c.key}>
                <a
                  href={`#cap-${c.key}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo(`cap-${c.key}`, { offset: -80 });
                  }}
                >
                  <span>{String(i + 1).padStart(2, '0')}</span> {chapterTitle(c.key)}
                </a>
              </li>
            ))}
          </ul>
          <button type="button" className="btn btn--secondary gallery__play" onClick={() => openId(SEQUENCE[0].id, true)}>
            ▶ {g('projection')}
          </button>
        </div>
      </nav>

      {CHAPTERS.map((c, i) => (
        <GalleryChapter
          key={c.key}
          id={`cap-${c.key}`}
          number={String(i + 1).padStart(2, '0')}
          title={chapterTitle(c.key)}
          text={t(`pages.gallery.chapters.${c.key}.text`)}
          photos={c.photos}
          openLabel={g('photos')}
          onOpen={(id) => openId(id)}
        />
      ))}

      <section className="gallery__outro">
        <div className="wrap">
          <p className="gallery__note">{g('note')}</p>
          <h2 className="gallery__outroTitle">{g('outroTitle')}</h2>
          <div className="gallery__ctas">
            <Button whatsapp="news2027" arrow track="gallery_news_2027">
              {t('home.y2027.news')}
            </Button>
            <Button to={path('evento/2027')} variant="secondary">
              {g('to2027')}
            </Button>
            <Button to={path('evento/2026')} variant="secondary">
              {g('to2026')}
            </Button>
          </div>
        </div>
      </section>

      {open != null && (
        <Lightbox
          photos={SEQUENCE}
          index={open}
          onIndex={setOpen}
          onClose={close}
          autoplay={autoplay}
          chapterTitle={chapterTitle}
          labels={{
            dialog: g('title'),
            play: g('play'),
            pause: g('pause'),
            close: g('close'),
            prev: g('prev'),
            next: g('next'),
            fullscreen: g('fullscreen'),
            thumbs: g('thumbs'),
            keys: g('keys'),
            alt: (n) => `${g('alt')} ${n} / ${SEQUENCE.length}`,
          }}
        />
      )}
    </div>
  );
}
