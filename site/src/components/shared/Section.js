import SplitTitle from '../ui/SplitTitle';
import './Section.css';

/** Standard content band with an animated title. */
export default function Section({ id, tone, title, lead, children, className = '' }) {
  return (
    <section id={id} className={`section band in ${tone ? `u-${tone}` : ''} ${className}`.trim()}>
      <div className="wrap">
        {title && <SplitTitle>{title}</SplitTitle>}
        {lead && <p className="lead section__lead">{lead}</p>}
        {children}
      </div>
    </section>
  );
}
