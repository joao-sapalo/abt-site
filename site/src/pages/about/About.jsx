import { Link } from 'react-router-dom';
import { useI18n } from '../../i18n/I18nContext';
import useSeo from '../../hooks/useSeo';
import PageHero from '../../components/shared/PageHero';
import Section from '../../components/shared/Section';
import Pending from '../../components/shared/Pending';
import Doors from '../../components/shared/Doors';
import { AboutTeaser } from '../../components/home/HomeSections';
import Logo from '../../components/ui/Logo';
import Button from '../../components/ui/Button';
import { Numbers } from '../../components/home/Stats';
import TeamGallery from '../../components/team/TeamGallery';
import { STAFF } from '../../data/team';
import './About.css';

export default function About() {
  const { t, path } = useI18n();
  const p = (k) => t(`pages.about.${k}`);
  useSeo({ title: p('seoTitle'), description: p('seoDescription') });
  return (
    <>
      <PageHero tone="event" kicker="Built in Africa." title={p('title')} lead={t('home.about.manifesto')}>
        <Button to={path('contacto')} arrow track="about_talk">
          {p('talk')}
        </Button>
        <Button whatsapp="partner" variant="secondary" track="partner">
          {p('partner')}
        </Button>
      </PageHero>
      <AboutTeaser />
      <Section tone="night">
        <Pending>{p('bioPending')}</Pending>
      </Section>
      <Section tone="event" title={p('storyTitle')}>
        <ol className="story">
          {p('story').map((s, i) => (
            <li key={s.when} className="story__step" style={{ '--i': i }}>
              <span className="story__when">{s.when}</span>
              <h3 className="story__title">{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </Section>
      <Section tone="night" title={p('numbersTitle')}>
        <Numbers />
      </Section>
      <Section tone="event" title={p('teamTitle')}>
        <TeamGallery members={STAFF.slice(0, 4)} filters={false} />
        <div className="row" style={{ marginTop: 28 }}>
          <Link className="link-underline" to={path('sobre/equipa')}>
            {p('teamLink')} →
          </Link>
        </div>
      </Section>
      <Section tone="night" title={p('orgTitle')}>
        <div className="org">
          {p('org').map((o) => (
            <Link key={o.name} to={path(o.to)} className={`org__item org__item--${o.tone}`}>
              <Logo file={o.logo} alt={o.name} height={40} />
              <p>{o.text}</p>
              <span aria-hidden="true">→</span>
            </Link>
          ))}
        </div>
        <p className="lead" style={{ marginTop: 32 }}>
          {p('intellico')}
        </p>
      </Section>
      <Section tone="event" title={p('partnersTitle')}>
        <ul className="partner-names">
          {t('pages.event2026.partners').map((n) => (
            <li key={n}>{n}</li>
          ))}
        </ul>
        <p className="note">{t('pages.event2026.partnersNote')}</p>
        <div className="row" style={{ marginTop: 28 }}>
          <Link className="link-underline" to={path('sobre/equipa')}>
            {t('pages.team.title')} →
          </Link>
          <Link className="link-underline" to={path('sobre/imprensa')}>
            {t('pages.press.title')} →
          </Link>
          <Link className="link-underline" to={path('sobre/parceiros')}>
            {t('pages.partners.title')} →
          </Link>
        </div>
      </Section>
      <Doors />
    </>
  );
}
