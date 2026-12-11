import { useI18n } from '../../i18n/I18nContext';
import useSeo from '../../hooks/useSeo';
import PageHero from '../../components/shared/PageHero';
import Section from '../../components/shared/Section';
import Pending from '../../components/shared/Pending';
import Doors from '../../components/shared/Doors';
import Button from '../../components/ui/Button';
import Tag from '../../components/ui/Tag';
import './Programmes.css';

const ACADEMY_URL = import.meta.env.REACT_APP_ACADEMY_URL || '';

export default function Academy() {
  const { t } = useI18n();
  const p = (k) => t(`pages.academy.${k}`);
  useSeo({ title: p('seoTitle'), description: p('seoDescription') });
  const cta = ACADEMY_URL ? (
    <Button href={ACADEMY_URL} arrow track="academy_portal">
      {p('cta')}
    </Button>
  ) : null;
  return (
    <>
      <PageHero tone="foundation" logo="abt-academy_malachite.svg" logoAlt="ABT Academy" title={p('title')} lead={p('lead')}>
        {cta}
      </PageHero>
      <Section tone="night" title={p('pathsTitle')}>
        <div className="cards" style={{ '--card-bg': 'var(--abt-malachite-dark)' }}>
          {p('paths').map((path) => (
            <div className="card prog-card" key={path.name}>
              <Tag tone="orange">{path.tag}</Tag>
              <h3>{path.name}</h3>
            </div>
          ))}
        </div>
      </Section>
      <Section tone="foundation" title={p('certsTitle')}>
        <div className="certs">
          {p('certs').map((c) => (
            <div key={c.name} className={`cert cert--${c.tone}`}>
              <span className="cert__diamond" aria-hidden="true" />
              <b>{c.name}</b>
            </div>
          ))}
        </div>
        <div className="row" style={{ marginTop: 32 }}>
          {cta || <Pending>{p('portalPending')}</Pending>}
        </div>
        <p className="note" style={{ marginTop: 18 }}>
          {t('pages.foundation.program')}
        </p>
      </Section>
      <Doors />
    </>
  );
}
