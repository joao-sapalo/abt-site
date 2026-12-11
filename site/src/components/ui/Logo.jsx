/**
 * Official logo from /public/logos. Never recolour or recompose:
 * pick the file made for the background (_dark, _light, _malachite...).
 */
export default function Logo({ file, alt, height = 44, className = '', decorative = false }) {
  return (
    <img
      className={className}
      src={`${import.meta.env.BASE_URL}logos/${file}`}
      alt={decorative ? '' : alt}
      aria-hidden={decorative || undefined}
      style={{ height, width: 'auto' }}
      decoding="async"
    />
  );
}
