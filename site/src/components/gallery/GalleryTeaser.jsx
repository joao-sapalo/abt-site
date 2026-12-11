import { useI18n } from '../../i18n/I18nContext';
import Button from '../ui/Button';
import Logo from '../ui/Logo';
import { PHOTOS } from '../../data/gallery2026';
import './GalleryTeaser.css';

const ROW_A = ['01', '19', '26', '08', '18', '31', '24', '13', '35'];
const ROW_B = ['22', '36', '06', '15', '28', '33', '12', '27', '29'];
const byId = Object.fromEntries(PHOTOS.map((p) => [p.id, p]));

function Reel({ ids, reverse }) {
  const list = ids.map((id) => byId[id]).filter(Boolean);
  // Rendered twice so the loop is seamless.
  return (
    <div className={`reel ${reverse ? 'reel--reverse' : ''}`} aria-hidden="true">
      <div className="reel__track">
        {[...list, ...list].map((p, i) => (
          <img key={`${p.id}-${i}`} src={p.sm} alt="" width="640" height="360" loading="lazy" decoding="async" style={{ backgroundColor: p.color }} />
        ))}
      </div>
    </div>
  );
}

/** Two film reels drifting in opposite directions, leading to the gallery. */
export default function GalleryTeaser() {
  const { t, path } = useI18n();
  return (
    <section className="gteaser">
      <div className="wrap gteaser__head">
        <div>
          <Logo file="africa-builds-tech_dark.svg" alt="Africa Builds Tech" height={36} className="gteaser__logo" />
          <h2 className="gteaser__title">{t('pages.event2026.galleryTitle')}</h2>
          <p className="lead">{t('pages.event2026.galleryLead')}</p>
        </div>
        <Button to={path('evento/2026/galeria')} arrow track="gallery_teaser">
          {t('pages.event2026.galleryCta')}
        </Button>
      </div>
      <a className="gteaser__reels" href={path('evento/2026/galeria')} tabIndex={-1} aria-hidden="true">
        <Reel ids={ROW_A} />
        <Reel ids={ROW_B} reverse />
      </a>
    </section>
  );
}
