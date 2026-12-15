import { initials } from '../../data/team';
import Logo from '../ui/Logo';

/** Portrait, or the person's initials on the trellis while the photo is pending. */
export function Portrait({ member, size = 'sm', eager = false }) {
  const { photo, name } = member;
  if (!photo) {
    return (
      <div className="portrait portrait--mono" aria-hidden="true">
        <span className="portrait__initials">{initials(name)}</span>
        <Logo file="africa-builds-tech_symbole_sombre.svg" alt="" height={26} decorative className="portrait__mark" />
      </div>
    );
  }
  const big = size === 'lg';
  return (
    <div className="portrait" style={{ backgroundColor: photo.color, backgroundImage: `url(${photo.blur})` }}>
      <img
        src={big ? photo.src : photo.sm}
        width={big ? 960 : 480}
        height={big ? 1200 : 600}
        alt=""
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
      />
    </div>
  );
}

export default function TeamCard({ member, role, area, cta, onOpen }) {
  return (
    <button type="button" className="tcard" onClick={onOpen} aria-haspopup="dialog">
      <Portrait member={member} />
      <span className="tcard__shade" aria-hidden="true" />
      <span className="tcard__text">
        <span className="tcard__area">{area}</span>
        <span className="tcard__name">{member.name}</span>
        <span className="tcard__role">{role}</span>
        <span className="tcard__cta" aria-hidden="true">
          {cta} →
        </span>
      </span>
    </button>
  );
}
