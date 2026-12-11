import { useEffect, useState } from 'react';

const fmt = (n, sep) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, sep);

/**
 * Counts from 0 to `to` once `start` is true (ease-out cubic, 1.2s).
 * Returns the formatted final value immediately when disabled, so the
 * real figure is always what screen readers and crawlers get.
 */
export default function useCountUp(to, { start, disabled, duration = 1200, separator = ' ' } = {}) {
  const [value, setValue] = useState(() => (disabled ? to : 0));

  useEffect(() => {
    if (disabled || typeof to !== 'number') {
      setValue(to);
      return undefined;
    }
    if (!start) return undefined;
    let raf;
    const t0 = performance.now();
    const step = (t) => {
      const q = Math.min(1, (t - t0) / duration);
      setValue(Math.round(to * (1 - Math.pow(1 - q, 3))));
      if (q < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [to, start, disabled, duration]);

  return typeof value === 'number' ? fmt(value, separator) : value;
}

export { fmt as formatThousands };
