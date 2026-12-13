import { useEffect, useRef } from 'react';
import { useLightMode } from '../../context/LightModeContext';
import { logoSize } from './Logo';
import './MediaSlot.css';

/**
 * A photo/video slot. Until real media arrives (conteudos/medias.csv),
 * it renders an honest, art-directed placeholder with a caption.
 * When `video` is provided, the clip plays only while `active` and visible.
 * `logo` (a file in /public/logos) fills the empty slot with an official logo.
 */
export default function MediaSlot({
  tone = 'night',
  kind = 'ai',
  label,
  caption,
  video,
  poster,
  image,
  alt = '',
  logo,
  logoAlt = '',
  active = true,
  showCaption = true,
  className = '',
}) {
  const { light } = useLightMode();
  const videoRef = useRef(null);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    if (active && !light) {
      const p = v.play();
      if (p && p.catch) p.catch(() => {});
    } else {
      v.pause();
    }
  }, [active, light]);

  const hasVideo = video && !light;

  return (
    <figure className={`media media--${tone} media--${kind} ${className}`.trim()}>
      {image && <img className="media__asset" src={image} alt={alt} loading="lazy" decoding="async" />}
      {hasVideo && (
        <video
          ref={videoRef}
          className="media__asset"
          muted
          playsInline
          loop
          preload="none"
          poster={poster}
          aria-hidden="true"
        >
          {video.webm && <source src={video.webm} type="video/webm" />}
          {video.mp4 && <source src={video.mp4} type="video/mp4" />}
        </video>
      )}
      {!image && !hasVideo && <div className="media__art" aria-hidden="true" />}
      {logo && !image && !hasVideo && (
        <div className="media__logo">
          <img src={`${import.meta.env.BASE_URL}logos/${logo}`} {...logoSize(logo)} alt={logoAlt} aria-hidden={logoAlt ? undefined : true} decoding="async" />
        </div>
      )}
      {showCaption && caption && !image && !hasVideo && (
        <figcaption className="media__caption">
          {label && <b>{label}</b>}
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
