import { useI18n } from '../../i18n/I18nContext';
import useSeo from '../../hooks/useSeo';
import PageHero from '../../components/shared/PageHero';
import Section from '../../components/shared/Section';
import Doors from '../../components/shared/Doors';
import Button from '../../components/ui/Button';
import '../event/Event.css';

export default function Partners() {
  const { t } = useI18n();
  const p = (k) => t(`pages.partners.${k}`);
  useSeo({ title: p('seoTitle') });
  return (
    <>
      <PageHero tone="event" title={p('title')} lead={p('lead')}>
        <Button whatsapp="partner" arrow track="partner">
          {t('home.y2027.partner')}
        </Button>
      </PageHero>
      <Section tone="night" title={t('pages.event2026.partnersTitle')}>
        <ul className="partner-names">
          {t('pages.event2026.partners').map((n) => (
            <li key={n}>{n}</li>
          ))}
        </ul>
        <p className="lead">{p('official')}</p>
        <p className="note" style={{ marginTop: 12 }}>
          {p('note')}
        </p>
      </Section>
      <Doors />
    </>
  );
}
