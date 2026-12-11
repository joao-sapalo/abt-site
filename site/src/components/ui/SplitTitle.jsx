import useInView from '../../hooks/useInView';
import { useLightMode } from '../../context/LightModeContext';
import './SplitTitle.css';

/**
 * Heading revealed word by word when it enters the viewport.
 * The full text is always in the DOM (SEO, screen readers, light mode).
 */
export default function SplitTitle({ as: Tag = 'h2', children, className = '', id }) {
  const { light } = useLightMode();
  const [ref, inView] = useInView({ threshold: 0.3 });
  const text = String(children);
  const words = text.split(' ');
  const shown = light || inView;

  return (
    <Tag ref={ref} id={id} className={`split ${shown ? 'is-in' : ''} ${className}`.trim()} aria-label={text}>
      {words.map((w, i) => (
        <span key={`${w}-${i}`} className="split__w" style={{ '--i': i }} aria-hidden="true">
          {w}
          {i < words.length - 1 ? ' ' : ''}
        </span>
      ))}
    </Tag>
  );
}
