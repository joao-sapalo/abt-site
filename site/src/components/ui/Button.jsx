import { Link } from 'react-router-dom';
import { trackCta } from '../../lib/analytics';
import { whatsappLink } from '../../lib/whatsapp';
import './Button.css';

/**
 * Brand button. Orange (`primary`) is reserved for actions.
 * - `to`: internal route (react-router)
 * - `whatsapp`: key from lib/whatsapp or free text
 * - `href`: any other URL
 */
export default function Button({
  children,
  to,
  href,
  whatsapp,
  variant = 'primary',
  arrow = false,
  track,
  className = '',
  onClick,
  ...rest
}) {
  const cls = `btn btn--${variant} ${className}`.trim();
  const handle = (e) => {
    if (track) trackCta(track);
    if (onClick) onClick(e);
  };
  const content = (
    <>
      {children}
      {arrow && (
        <span className="btn__arrow" aria-hidden="true">
          →
        </span>
      )}
    </>
  );

  if (to) {
    return (
      <Link className={cls} to={to} onClick={handle} {...rest}>
        {content}
      </Link>
    );
  }
  const url = whatsapp ? whatsappLink(whatsapp) : href;
  if (url) {
    const external = /^https?:/.test(url);
    return (
      <a className={cls} href={url} onClick={handle} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})} {...rest}>
        {content}
      </a>
    );
  }
  return (
    <button type="button" className={cls} onClick={handle} {...rest}>
      {content}
    </button>
  );
}
