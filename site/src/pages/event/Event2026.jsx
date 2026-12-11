import { useI18n } from '../../i18n/I18nContext';
import useSeo from '../../hooks/useSeo';
import PageHero from '../../components/shared/PageHero';
import Section from '../../components/shared/Section';
import Pending from '../../components/shared/Pending';
import Doors from '../../components/shared/Doors';
import Journey from '../../components/home/Journey';
import { Numbers, Funnel } from '../../components/home/Stats';
import Button from '../../components/ui/Button';
import GalleryTeaser from '../../components/gallery/GalleryTeaser';
import './Event.css';

export default function Event2026() {
  const { t } = useI18n();
  const p = (k) => t(`pages.event2026.${k}`);
  useSeo({ title: p('seoTitle'), description: p('seoDescription') });
  return (
    <>
      <PageHero tone="event" logo="africa-builds-tech_dark.svg" logoAlt="Africa Builds Tech" kicker="2026" title={p('title')} lead={p('lead')}>
        <Button whatsapp="news2027" arrow track="news_2027">
          {t('home.y2027.news')}
        </Button>
      </PageHero>
      <Section tone="night">
        <div className="event-dates">
          {p('dates').map((d) => (
            <div key={d.title}>
              <span>{d.date}</span>
              <b>{d.title}</b>
              <small>{d.place}</small>
            </div>
          ))}
        </div>
        <Numbers />
      </Section>
      <GalleryTeaser />
      <Journey id="percurso" tone="event" data={t('home.journeys.event')} />
      <Section tone="event" title={t('home.proof.funnelTitle')}>
        <div style={{ marginTop: 32, maxWidth: 720 }}>
          <Funnel />
        </div>
      </Section>
      <Section tone="night" title={p('winnersTitle')}>
        <div style={{ marginTop: 28 }}>
          <Pending>{p('winnersPending')}</Pending>
        </div>
      </Section>
      <Section tone="event" title={p('partnersTitle')}>
        <ul className="partner-names">
          {p('partners').map((n) => (
            <li key={n}>{n}</li>
          ))}
        </ul>
        <p className="note">{p('partnersNote')}</p>
      </Section>
      <Doors />
    </>
  );
}
