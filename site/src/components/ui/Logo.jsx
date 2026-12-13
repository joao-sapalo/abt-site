import SIZES from '../../data/logoSizes.json';

/** Intrinsic width/height attributes for a logo at a given CSS height (avoids layout shift). */
export function logoSize(file, height) {
  const size = SIZES[file];
  if (!size) return {};
  const [w, h] = size;
  if (typeof height !== 'number') return { width: w, height: h };
  return { width: Math.round((height * w) / h), height };
}

/**
 * Official logo from /public/logos. Never recolour or recompose:
 * pick the file made for the background (_dark, _light, _malachite...).
 */
export default function Logo({ file, alt, height = 44, className = '', decorative = false }) {
  return (
    <img
      className={className}
      src={`${import.meta.env.BASE_URL}logos/${file}`}
      {...logoSize(file, height)}
      alt={decorative ? '' : alt}
      aria-hidden={decorative || undefined}
      style={{ height, width: 'auto' }}
      decoding="async"
    />
  );
}
