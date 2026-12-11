import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { useI18n } from '../../i18n/I18nContext';
import { useMotion } from '../../context/MotionContext';
import useSeo from '../../hooks/useSeo';
import PageHero from '../../components/shared/PageHero';
import Section from '../../components/shared/Section';
import Doors from '../../components/shared/Doors';
import Journey from '../../components/home/Journey';
import { StudioDemoSection } from '../../components/home/HomeSections';
import Button from '../../components/ui/Button';
import { Tags } from '../../components/ui/Tag';
import Tag from '../../components/ui/Tag';
import './Studio.css';

const STORY_KEYS = ['restaurante', 'loja', 'hotel', 'empresa'];

export default function Studio() {
  const { t } = useI18n();
  const { scrollTo } = useMotion();
  const { hash } = useLocation();
  const p = (k) => t(`pages.studio.${k}`);
  const initial = STORY_KEYS.includes(hash.slice(1)) ? hash.slice(1) : 'restaurante';
  const [story, setStory] = useState(initial);

  useSeo({ title: p('seoTitle'), description: p('seoDescription') });

  useEffect(() => {
    if (STORY_KEYS.includes(hash.slice(1))) setStory(hash.slice(1));
  }, [hash]);

  const stories = p('stories');
  const s = stories[story];
  const journeyData = {
    label: s.kicker,
    kicker: s.kicker,
    logo: 'abt-studio_dark.svg',
    logoAlt: 'ABT Studio',
    kind: 'ai',
    frames: s.frames,
    cta: s.cta,
  };

  const small = p('small');
  const ent = p('enterprise');
  const method = p('method');

  return (
    <>
      <PageHero tone="studio" logo="abt-studio_dark.svg" logoAlt="ABT Studio" title={p('title')} lead={p('lead')}>
        <Button whatsapp="quote" arrow track="studio_quote">
          {t('common.quote')}
        </Button>
        <Button
          variant="secondary"
          href="#historia"
          onClick={(e) => {
            e.preventDefault();
            scrollTo('historia');
          }}
        >
          {p('ctaStory')}
        </Button>
      </PageHero>

      <div className="story-tabs in">
        <div className="wrap story-tabs__inner" role="tablist" aria-label={p('storyLabel')}>
          <b>{p('storyLabel')}</b>
          {STORY_KEYS.map((k) => (
            <button
              key={k}
              type="button"
              role="tab"
              aria-selected={story === k}
              aria-controls="historia"
              className="story-tab"
              onClick={() => {
                setStory(k);
                scrollTo('historia');
              }}
            >
              {stories[k].tab}
              {stories[k].tabSub && <small>{stories[k].tabSub}</small>}
            </button>
          ))}
        </div>
      </div>

      <Journey key={story} id="historia" tone="studio" data={journeyData} />

      <StudioDemoSection />

      <Section id="ofertas" tone="studio" title={small.title}>
        <p className="note">{small.sectors}</p>
        <div className="products">
          {small.products.map((pr) => (
            <div key={pr.tag}>
              <Tag>{pr.tag}</Tag>
              <p>{pr.text}</p>
            </div>
          ))}
        </div>
        <div className="cards packs" style={{ '--cols': 4, '--card-bg': 'var(--abt-graphite)' }}>
          {small.packs.map((pk) => (
            <div className="card" key={pk.name}>
              <h3>{pk.name}</h3>
              <span className="card__meta">{pk.time}</span>
              <p>{pk.text}</p>
            </div>
          ))}
        </div>
        <p className="note studio__price">{small.price}</p>
        <p className="note">{small.appNote}</p>
      </Section>

      <Section id="empresas" tone="night" title={ent.title}>
        <div className="cards" style={{ '--card-bg': 'var(--abt-nuit-2)' }}>
          {ent.items.map((it) => (
            <div className="card" key={it.title}>
              <h3>{it.title}</h3>
              <p>{it.text}</p>
              {it.tags && <Tags items={it.tags} />}
              {it.kpis && (
                <div className="kpis">
                  {it.kpis.map((k) => (
                    <div key={k.label}>
                      <b>{k.value}</b>
                      <span>{k.label}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
        <p className="note studio__price">{ent.note}</p>
      </Section>

      <Section id="metodo" tone="studio" title={method.title}>
        <div className="rule-list">
          {method.items.map((m) => (
            <div key={m.title}>
              <b>{m.title}</b>
              <p>{m.text}</p>
            </div>
          ))}
        </div>
        <div className="studio__portfolio" id="portfolio">
          <b>{p('portfolio.title')}</b> · {p('portfolio.text')}
        </div>
      </Section>

      <Doors id="contacto-studio" title={p('doors.title')} items={p('doors.items')} />
    </>
  );
}
