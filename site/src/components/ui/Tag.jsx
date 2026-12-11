import './Tag.css';

/** The ABT "bandeau": spaced uppercase label on sand. */
export default function Tag({ children, tone = 'sable' }) {
  return <span className={`tag tag--${tone}`}>{children}</span>;
}

export function Tags({ items = [], tone }) {
  return (
    <div className="tags">
      {items.map((t) => (
        <Tag key={t} tone={tone}>
          {t}
        </Tag>
      ))}
    </div>
  );
}
