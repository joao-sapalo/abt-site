import { useI18n } from '../../i18n/I18nContext';
import useSeo from '../../hooks/useSeo';
import PageHero from '../../components/shared/PageHero';
import Section from '../../components/shared/Section';
import Pending from '../../components/shared/Pending';
import Doors from '../../components/shared/Doors';
import Tag from '../../components/ui/Tag';
import Button from '../../components/ui/Button';
import { Funnel } from '../../components/home/Stats';
import './Programmes.css';

export default function Accelerator() {
  const { t, path } = useI18n();
  const p = (k) => t(`pages.accelerator.${k}`);
  useSeo({ title: p('seoTitle'), description: p('seoDescription') });
  return (
    <>
      <PageHero tone="foundation" logo="abt-accelerator_malachite.svg" logoAlt="ABT Accelerator" title={p('title')} lead={p('lead')}>
        <Button to={path('contacto')} arrow track="accelerator_contact">
          {t('nav.contact')}
        </Button>
      </PageHero>
      <Section tone="foundation">
        <div className="journey-steps">
          {p('steps').map((s) => (
            <div key={s.tag}>
              <Tag>{s.tag}</Tag>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </div>
          ))}
        </div>
      </Section>
      <Section tone="night" title={t('home.proof.funnelTitle')}>
        <div style={{ marginTop: 32, maxWidth: 720 }}>
          <Funnel />
        </div>
      </Section>
      <Section tone="night" title={p('projectsTitle')}>
        <div style={{ marginTop: 28 }} className="stack">
          <Pending>{p('projectsPending')}</Pending>
          <p className="lead">{p('june')}</p>
          <p className="note">{p('note')}</p>
        </div>
      </Section>
      <Doors />
    </>
  );
}
