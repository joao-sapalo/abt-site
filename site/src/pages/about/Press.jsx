import { useI18n } from '../../i18n/I18nContext';
import useSeo from '../../hooks/useSeo';
import PageHero from '../../components/shared/PageHero';
import Section from '../../components/shared/Section';
import Pending from '../../components/shared/Pending';
import Doors from '../../components/shared/Doors';
import { logoSize } from '../../components/ui/Logo';
import './About.css';

const KIT = [
  { file: 'africa-builds-tech_dark.svg', bg: '' },
  { file: 'africa-builds-tech_light.svg', bg: 'is-light' },
  { file: 'africa-builds-tech_evenement-2027_dark.svg', bg: '' },
  { file: 'abt-studio_dark.svg', bg: '' },
  { file: 'abt-foundation_malachite.svg', bg: 'is-malachite' },
  { file: 'abt-academy_malachite.svg', bg: 'is-malachite' },
  { file: 'abt-accelerator_malachite.svg', bg: 'is-malachite' },
  { file: 'abt-desafios_malachite.svg', bg: 'is-malachite' },
];

export default function Press() {
  const { t } = useI18n();
  const p = (k) => t(`pages.press.${k}`);
  useSeo({ title: p('seoTitle') });
  return (
    <>
      <PageHero tone="event" title={p('title')} lead={p('lead')} />
      <Section tone="night" title={p('logosTitle')} lead={p('logosNote')}>
        <div className="press-logos">
          {KIT.map((k) => (
            <a key={k.file} className={k.bg} href={`${import.meta.env.BASE_URL}logos/${k.file}`} target="_blank" rel="noopener noreferrer">
              <img src={`${import.meta.env.BASE_URL}logos/${k.file}`} {...logoSize(k.file)} alt={k.file.replace('.svg', '')} loading="lazy" />
              <span>{k.file}</span>
            </a>
          ))}
        </div>
      </Section>
      <Section tone="event">
        <div className="stack">
          <Pending>{p('photosPending')}</Pending>
          <Pending>{p('contactPending')}</Pending>
        </div>
      </Section>
      <Doors />
    </>
  );
}
