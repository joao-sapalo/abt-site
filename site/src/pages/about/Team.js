import { useI18n } from '../../i18n/I18nContext';
import useSeo from '../../hooks/useSeo';
import PageHero from '../../components/shared/PageHero';
import Section from '../../components/shared/Section';
import Pending from '../../components/shared/Pending';
import Doors from '../../components/shared/Doors';
import { AboutTeaser } from '../../components/home/HomeSections';

export default function Team() {
  const { t } = useI18n();
  useSeo({ title: t('pages.team.seoTitle') });
  return (
    <>
      <PageHero tone="event" title={t('pages.team.title')} lead={t('pages.team.lead')} />
      <AboutTeaser />
      <Section tone="night" title={t('pages.about.boardTitle')}>
        <div style={{ marginTop: 28 }}>
          <Pending>{t('pages.about.boardPending')}</Pending>
        </div>
      </Section>
      <Section tone="event" title={t('pages.about.teamTitle')}>
        <div style={{ marginTop: 28 }}>
          <Pending>{t('pages.about.teamPending')}</Pending>
        </div>
      </Section>
      <Doors />
    </>
  );
}
