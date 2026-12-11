import { useI18n } from '../../i18n/I18nContext';
import useSeo from '../../hooks/useSeo';
import PageHero from '../../components/shared/PageHero';
import Section from '../../components/shared/Section';
import Pending from '../../components/shared/Pending';
import Doors from '../../components/shared/Doors';

export default function News() {
  const { t } = useI18n();
  const p = (k) => t(`pages.news.${k}`);
  useSeo({ title: p('seoTitle') });
  return (
    <>
      <PageHero tone="night" title={p('title')} lead={p('lead')} />
      <Section tone="event">
        <Pending>{p('empty')}</Pending>
      </Section>
      <Doors />
    </>
  );
}
