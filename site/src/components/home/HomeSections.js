import { Link } from 'react-router-dom';
import { useI18n } from '../../i18n/I18nContext';
import SplitTitle from '../ui/SplitTitle';
import Logo from '../ui/Logo';
import Button from '../ui/Button';
import MediaSlot from '../ui/MediaSlot';
import PhoneDemo from './PhoneDemo';
import { Numbers, Funnel } from './Stats';
import './HomeSections.css';

export function StudioDemoSection() {
  const { t, path } = useI18n();
  return (
    <section className="band in u-studio" id="studio-demo">
      <div className="wrap">
        <SplitTitle>{t('home.demo.title')}</SplitTitle>
        <p className="lead section-lead">{t('home.demo.text')}</p>
        <PhoneDemo
          moreLink={
            <Link className="link-underline" to={path('studio')}>
              {t('home.demo.more')} →
            </Link>
          }
        />
        <div className="enterprise">
          <div>
            <b>{t('home.enterprise.title')}</b>
            <p>{t('home.enterprise.text')}</p>
          </div>
          <div className="kpis">
            {t('home.enterprise.kpis').map((k) => (
              <div key={k.label}>
                <b>{k.value}</b>
                <span>{k.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function ProgramsSection() {
  const { t, path } = useI18n();
  return (
    <section className="band in u-foundation" id="programas">
      <div className="wrap">
        <SplitTitle>{t('home.programs.title')}</SplitTitle>
        <div className="programs">
          {t('home.programs.items').map((p) => (
            <Link key={p.alt} className="program" to={path(p.to)}>
              <Logo file={p.logo} alt={p.alt} height={42} />
              <p>{p.text}</p>
              <span className="program__go">
                {p.cta} <span aria-hidden="true">→</span>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Edition2027({ compact = false }) {
  const { t } = useI18n();
  return (
    <div className={`y27 ${compact ? 'y27--compact' : ''}`}>
      <div className="y27__logo">
        <Logo file="africa-builds-tech_evenement-2027_dark.svg" alt={t('home.y2027.logoAlt')} height="auto" className="y27__img" />
      </div>
      <p className="y27__camp">
        {t('home.y2027.line1')}
        <br />
        <em>{t('home.y2027.line2')}</em>
      </p>
      <p>{t('home.y2027.intro')}</p>
      <ul>
        {t('home.y2027.moments').map((m) => (
          <li key={m}>{m}</li>
        ))}
      </ul>
      <small>{t('home.y2027.note')}</small>
      <div className="row">
        <Button whatsapp="news2027" arrow track="news_2027">
          {t('home.y2027.news')}
        </Button>
        <Button whatsapp="partner" variant="secondary" track="partner">
          {t('home.y2027.partner')}
        </Button>
      </div>
    </div>
  );
}

export function ProofSection() {
  const { t, path } = useI18n();
  return (
    <section className="band in" id="prova">
      <div className="wrap">
        <SplitTitle>{t('home.proof.title')}</SplitTitle>
        <p className="section-lead proof__partners">{t('home.proof.partners')}</p>
        <Numbers />
        <div className="proof__grid">
          <div className="stack">
            <Funnel title={t('home.proof.funnelTitle')} />
            <Link className="link-underline" to={path('foundation/accelerator')}>
              {t('home.proof.accelerator')} →
            </Link>
            <Link className="link-underline" to={path('evento/2026')}>
              {t('home.proof.full')} →
            </Link>
          </div>
          <Edition2027 />
        </div>
      </div>
    </section>
  );
}

export function AboutTeaser() {
  const { t, path } = useI18n();
  return (
    <section className="band in u-event" id="sobre">
      <div className="wrap">
        <SplitTitle>{t('home.about.title')}</SplitTitle>
        <div className="who">
          <MediaSlot tone="event" kind="real" label="FOTO REAL · RETRATO" caption={t('home.about.portrait')} className="who__photo" />
          <div className="who__text">
            <p className="who__manifesto">{t('home.about.manifesto')}</p>
            <b className="who__name">{t('home.about.name')}</b>
            <span>{t('home.about.role')}</span>
            <div className="slot">{t('home.about.quote')}</div>
            <Link className="link-underline" to={path('sobre/equipa')}>
              {t('home.about.team')} →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
