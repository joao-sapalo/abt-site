import { useI18n } from '../../i18n/I18nContext';
import useSeo from '../../hooks/useSeo';
import PageHero from '../../components/shared/PageHero';
import Section from '../../components/shared/Section';
import Pending from '../../components/shared/Pending';
import PhoneDemo from '../../components/home/PhoneDemo';
import Doors from '../../components/shared/Doors';

export default function StudioDemos() {
  const { t } = useI18n();
  const p = (k) => t(`pages.studio.demosPage.${k}`);
  useSeo({ title: p('seoTitle') });
  return (
    <>
      <PageHero tone="studio" logo="abt-studio_dark.svg" logoAlt="ABT Studio" title={p('title')} lead={p('lead')} />
      <Section tone="studio">
        <PhoneDemo />
        <div style={{ marginTop: 48 }}>
          <Pending>{p('pending')}</Pending>
        </div>
      </Section>
      <Doors title={t('pages.studio.doors.title')} items={t('pages.studio.doors.items')} />
    </>
  );
}
