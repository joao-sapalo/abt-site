import { useI18n } from '../../i18n/I18nContext';
import useSeo from '../../hooks/useSeo';
import PageHero from '../../components/shared/PageHero';
import Section from '../../components/shared/Section';
import Pending from '../../components/shared/Pending';
import Doors from '../../components/shared/Doors';
import Button from '../../components/ui/Button';
import TeamGallery from '../../components/team/TeamGallery';
import { BOARD, STAFF } from '../../data/team';

export default function Team() {
  const { t, path } = useI18n();
  const p = (k) => t(`pages.team.${k}`);
  useSeo({ title: p('seoTitle'), description: p('seoDescription') });
  return (
    <>
      <PageHero tone="event" kicker="Built in Africa." title={p('title')} lead={p('lead')} />

      <Section tone="night" title={t('pages.about.teamTitle')} lead={p('teamLead')}>
        <TeamGallery members={STAFF} />
        {STAFF.length < 2 && (
          <div style={{ marginTop: 28 }}>
            <Pending>{p('morePending')}</Pending>
          </div>
        )}
      </Section>

      <Section tone="event" title={t('pages.about.boardTitle')}>
        {BOARD.length > 0 ? (
          <TeamGallery members={BOARD} filters={false} />
        ) : (
          <div style={{ marginTop: 28 }}>
            <Pending>{t('pages.about.boardPending')}</Pending>
          </div>
        )}
      </Section>

      <Section tone="night" title={p('joinTitle')} lead={p('joinText')}>
        <div className="row" style={{ marginTop: 28 }}>
          <Button to={path('contacto')} arrow track="team_join">
            {p('joinCta')}
          </Button>
        </div>
      </Section>

      <Doors />
    </>
  );
}
