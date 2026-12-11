import { useI18n } from '../../i18n/I18nContext';
import useSeo from '../../hooks/useSeo';
import PageHero from '../../components/shared/PageHero';
import Section from '../../components/shared/Section';
import Pending from '../../components/shared/Pending';
import Doors from '../../components/shared/Doors';
import { Edition2027 } from '../../components/home/HomeSections';
import Button from '../../components/ui/Button';
import './Event.css';

export default function Event2027() {
  const { t } = useI18n();
  const p = (k) => t(`pages.event2027.${k}`);
  useSeo({ title: p('seoTitle'), description: p('seoDescription') });
  return (
    <>
      <PageHero tone="event" logo="africa-builds-tech_evenement-2027_dark.svg" logoAlt={t('home.y2027.logoAlt')} title={p('title')} lead={p('lead')}>
        <Button whatsapp="news2027" arrow track="news_2027">
          {t('home.y2027.news')}
        </Button>
        <Button whatsapp="partner" variant="secondary" track="partner">
          {t('home.y2027.partner')}
        </Button>
      </PageHero>
      <Section tone="night">
        <div className="cards" style={{ '--cols': 2, '--card-bg': 'var(--abt-nuit-2)' }}>
          {p('structure').map((s) => (
            <div className="card" key={s.title}>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </div>
          ))}
        </div>
      </Section>
      <Section tone="event" title={p('momentsTitle')}>
        <ol className="moments">
          {p('moments').map((m) => (
            <li key={m}>{m}</li>
          ))}
        </ol>
        <div style={{ marginTop: 28 }}>
          <Pending>{p('programPending')}</Pending>
        </div>
      </Section>
      <Section tone="night">
        <div style={{ maxWidth: 640 }}>
          <Edition2027 />
        </div>
      </Section>
      <Doors />
    </>
  );
}
