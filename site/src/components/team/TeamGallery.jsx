import { useMemo, useState } from 'react';
import { useI18n } from '../../i18n/I18nContext';
import { AREAS, localized } from '../../data/team';
import TeamCard from './TeamCard';
import TeamProfile from './TeamProfile';
import './Team.css';

/**
 * Team grid with area filters and a profile view.
 * Filters only appear when there are at least two areas to choose from.
 */
export default function TeamGallery({ members, filters = true }) {
  const { t, lang } = useI18n();
  const [area, setArea] = useState('all');
  const [open, setOpen] = useState(-1);

  const areas = useMemo(() => AREAS.filter((a) => members.some((m) => m.area === a)), [members]);
  const shown = area === 'all' ? members : members.filter((m) => m.area === area);
  const areaLabel = (a) => t(`pages.team.areas.${a}`);

  return (
    <div className="team">
      {filters && areas.length > 1 && (
        <div className="team__filters" role="group" aria-label={t('pages.team.filterLabel')}>
          {['all', ...areas].map((a) => (
            <button
              key={a}
              type="button"
              className="team__filter"
              aria-pressed={area === a}
              onClick={() => setArea(a)}
            >
              {a === 'all' ? t('pages.team.all') : areaLabel(a)}
              <span className="team__count">{a === 'all' ? members.length : members.filter((m) => m.area === a).length}</span>
            </button>
          ))}
        </div>
      )}

      <ul className="team__grid" aria-live="polite">
        {shown.map((m, i) => (
          <li key={m.id} style={{ '--i': i }}>
            <TeamCard
              member={m}
              role={localized(m.role, lang)}
              area={areaLabel(m.area)}
              cta={t('pages.team.profile')}
              onOpen={() => setOpen(i)}
            />
          </li>
        ))}
      </ul>

      {open >= 0 && shown[open] && (
        <TeamProfile
          members={shown}
          index={open}
          onIndex={setOpen}
          onClose={() => setOpen(-1)}
          areaLabel={areaLabel}
        />
      )}
    </div>
  );
}
