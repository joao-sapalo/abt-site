import { useI18n } from '../../i18n/I18nContext';
import useSeo from '../../hooks/useSeo';
import PageHero from '../../components/shared/PageHero';
import Section from '../../components/shared/Section';
import Pending from '../../components/shared/Pending';
import Button from '../../components/ui/Button';
import Doors from '../../components/shared/Doors';

export default function StudioPortfolio() {
  const { t } = useI18n();
  const p = (k) => t(`pages.studio.portfolioPage.${k}`);
  useSeo({ title: p('seoTitle') });
  return (
    <>
      <PageHero tone="studio" logo="abt-studio_dark.svg" logoAlt="ABT Studio" title={p('title')} lead={p('lead')}>
        <Button whatsapp="quote" arrow track="portfolio_quote">
          {t('common.quote')}
        </Button>
      </PageHero>
      <Section tone="studio">
        <Pending>{p('lead')}</Pending>
      </Section>
      <Doors title={t('pages.studio.doors.title')} items={t('pages.studio.doors.items')} />
    </>
  );
}
