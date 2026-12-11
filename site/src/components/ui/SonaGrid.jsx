import { useId } from 'react';
import './SonaGrid.css';

/**
 * The sona trellis as a background texture (15%) with a single lit line
 * travelling along the grid, as the charte asks. Never placed over photos.
 * `intensity`: 'texture' (15%) or 'presence' (30%, never under text).
 */
export default function SonaGrid({ color = 'var(--abt-sable)', intensity = 'texture', line = true, className = '' }) {
  const id = useId().replace(/:/g, '');
  const m = 64;
  return (
    <svg className={`sona sona--${intensity} ${className}`.trim()} aria-hidden="true" focusable="false">
      <defs>
        <pattern id={`sona-${id}`} width={m} height={m} patternUnits="userSpaceOnUse">
          <path d={`M0 ${m / 2} L${m / 2} 0 L${m} ${m / 2} L${m / 2} ${m} Z`} fill="none" stroke={color} strokeWidth="1" />
          <circle cx={m / 2} cy={m / 2} r="2.2" fill={color} />
        </pattern>
      </defs>
      <rect className="sona__grid" width="100%" height="100%" fill={`url(#sona-${id})`} />
      {line && (
        <path
          className="sona__line"
          d={`M${-m} ${m * 4.5} l${m * 2} ${-m * 2} l${m * 2} ${m * 2} l${m * 2} ${-m * 2} l${m * 2} ${m * 2} l${m * 2} ${-m * 2} l${m * 2} ${m * 2} l${m * 2} ${-m * 2} l${m * 2} ${m * 2} l${m * 2} ${-m * 2} l${m * 2} ${m * 2} l${m * 2} ${-m * 2} l${m * 2} ${m * 2}`}
          fill="none"
          stroke="var(--abt-orange)"
          strokeWidth="2"
          strokeLinecap="round"
          pathLength="1"
        />
      )}
    </svg>
  );
}
