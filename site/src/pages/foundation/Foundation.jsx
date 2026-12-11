import { useI18n } from '../../i18n/I18nContext';
import useSeo from '../../hooks/useSeo';
import PageHero from '../../components/shared/PageHero';
import Section from '../../components/shared/Section';
import Doors from '../../components/shared/Doors';
import Journey from '../../components/home/Journey';
import { ProgramsSection } from '../../components/home/HomeSections';
import Button from '../../components/ui/Button';

export default function Foundation() {
  const { t, path } = useI18n();
  const p = (k) => t(`pages.foundation.${k}`);
  useSeo({ title: p('seoTitle'), description: p('seoDescription') });
  return (
    <>
      <PageHero tone="foundation" logo="abt-foundation_malachite.svg" logoAlt="ABT Foundation" kicker="From Angola to Africa" title={p('title')} lead={p('lead')}>
        <Button to={path('foundation/academy')} arrow track="foundation_start">
          {t('home.programs.items')[0].cta}
        </Button>
      </PageHero>
      <Journey id="caminho" tone="foundation" data={t('home.journeys.foundation')} />
      <ProgramsSection />
      <Section id="impacto" tone="night" title={p('impactTitle')}>
        <div className="stats">
          {p('impact').map((i) => (
            <div className="stats__item" key={i.label}>
              <b>{i.value}</b>
              <span>{i.label}</span>
            </div>
          ))}
        </div>
      </Section>
      <Section id="apoiar" tone="foundation" title={p('support.title')} lead={p('support.text')}>
        <div className="row" style={{ marginTop: 28 }}>
          <Button whatsapp="challenge" arrow track="foundation_challenge">
            {p('support.challenge')}
          </Button>
          <Button whatsapp="partner" variant="secondary" track="foundation_partner">
            {p('support.partner')}
          </Button>
        </div>
      </Section>
      <Doors />
    </>
  );
}
