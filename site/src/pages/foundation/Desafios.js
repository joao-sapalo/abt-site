import { useI18n } from '../../i18n/I18nContext';
import useSeo from '../../hooks/useSeo';
import PageHero from '../../components/shared/PageHero';
import Section from '../../components/shared/Section';
import Pending from '../../components/shared/Pending';
import Doors from '../../components/shared/Doors';
import Tag from '../../components/ui/Tag';
import Button from '../../components/ui/Button';

export default function Desafios() {
  const { t } = useI18n();
  const p = (k) => t(`pages.desafios.${k}`);
  useSeo({ title: p('seoTitle'), description: p('seoDescription') });
  const steps = p('steps');
  return (
    <>
      <PageHero tone="foundation" logo="abt-desafios_malachite.svg" logoAlt="ABT Desafios" title={p('title')} lead={p('lead')}>
        <Button whatsapp="challenge" arrow track="desafios_propose">
          {p('forCompanies.cta')}
        </Button>
      </PageHero>
      <Section tone="foundation">
        <div className="steps" aria-label="Etapas">
          {steps.map((s, i) => (
            <span key={s} className="row">
              <Tag tone={i === steps.length - 1 ? 'orange' : 'sable'}>{s}</Tag>
              {i < steps.length - 1 && (
                <span className="steps__arrow" aria-hidden="true">
                  →
                </span>
              )}
            </span>
          ))}
        </div>
        <div className="cards" style={{ '--cols': 2, '--card-bg': 'var(--abt-malachite-dark)' }}>
          {['forCompanies', 'forStudents'].map((k) => (
            <div className="card" key={k}>
              <h3>{p(`${k}.title`)}</h3>
              <p>{p(`${k}.text`)}</p>
              <Button whatsapp={k === 'forCompanies' ? 'challenge' : 'Olá! Quero participar no ABT Desafios.'} arrow track={`desafios_${k}`}>
                {p(`${k}.cta`)}
              </Button>
            </div>
          ))}
        </div>
      </Section>
      <Section tone="night" title={p('currentTitle')}>
        <div style={{ marginTop: 28 }}>
          <Pending>{p('currentPending')}</Pending>
        </div>
      </Section>
      <Doors />
    </>
  );
}
