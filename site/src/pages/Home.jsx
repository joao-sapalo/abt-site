import { useI18n } from '../i18n/I18nContext';
import useSeo from '../hooks/useSeo';
import SignatureHero from '../components/home/SignatureHero';
import Journey from '../components/home/Journey';
import { StudioDemoSection, ProgramsSection, ProofSection, AboutTeaser } from '../components/home/HomeSections';
import Doors from '../components/shared/Doors';

export default function Home() {
  const { t } = useI18n();
  useSeo();
  return (
    <>
      <SignatureHero />
      <Journey id="studio" tone="studio" data={t('home.journeys.studio')} />
      <StudioDemoSection />
      <Journey id="foundation" tone="foundation" data={t('home.journeys.foundation')} />
      <ProgramsSection />
      <Journey id="evento" tone="event" data={t('home.journeys.event')} />
      <ProofSection />
      <AboutTeaser />
      <Doors />
    </>
  );
}
