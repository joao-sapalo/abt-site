import useInView from '../../hooks/useInView';
import Logo from '../ui/Logo';
import SonaGrid from '../ui/SonaGrid';
import './PageHero.css';

/**
 * Hero for internal pages, coloured by universe. Title lines rise in;
 * the sona trellis sits on the flat colour (never on photos).
 */
export default function PageHero({ tone = 'night', logo, logoAlt, kicker, title, lead, children }) {
  const [ref, inView] = useInView({ threshold: 0.1 });
  return (
    <section ref={ref} className={`phero phero--${tone} in ${inView ? 'is-in' : ''}`}>
      <SonaGrid className="sona--clear-left" />
      <div className="wrap phero__inner">
        {logo && <Logo file={logo} alt={logoAlt} height={56} className="phero__logo" />}
        {kicker && <span className="phero__kicker">{kicker}</span>}
        <h1 className="phero__title">{title}</h1>
        {lead && <p className="lead phero__lead">{lead}</p>}
        {children && <div className="row phero__cta">{children}</div>}
      </div>
    </section>
  );
}
