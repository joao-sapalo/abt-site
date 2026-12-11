import { useI18n } from '../../i18n/I18nContext';
import useSeo from '../../hooks/useSeo';
import PageHero from '../../components/shared/PageHero';
import Section from '../../components/shared/Section';
import Pending from '../../components/shared/Pending';

/** Legal pages keep the current site's texts; they are integrated verbatim later. */
function LegalPage({ kind }) {
  const { t } = useI18n();
  useSeo({ title: t(`pages.legal.${kind}.seoTitle`) });
  return (
    <>
      <PageHero tone="night" title={t(`pages.legal.${kind}.title`)} />
      <Section tone="event">
        <div className="stack">
          <Pending>{t('pages.legal.pending')}</Pending>
          <p>{t('pages.legal.dataLaw')}</p>
        </div>
      </Section>
    </>
  );
}

export const Privacy = () => <LegalPage kind="privacy" />;
export const Terms = () => <LegalPage kind="terms" />;
export const LegalNotice = () => <LegalPage kind="notice" />;
