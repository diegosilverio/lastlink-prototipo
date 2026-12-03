import type { HTMLAttributes, ReactNode } from 'react';

interface Props extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  title?: ReactNode;
  eyebrow?: ReactNode;
  actions?: ReactNode;
  dark?: boolean;
  tight?: boolean;
  as?: 'section' | 'div' | 'article';
}

export function Card({ title, eyebrow, actions, dark, tight, as: Tag = 'section', className = '', children, ...rest }: Props) {
  const cls = ['card', dark && 'card--dark', tight && 'card--tight', className].filter(Boolean).join(' ');
  return (
    <Tag className={cls} {...rest}>
      {(title || eyebrow || actions) && (
        <div className={`card__head ${children ? '' : 'card__head--flush'}`}>
          <div className="stack-sm" style={{ gap: 4 }}>
            {eyebrow && <div className="eyebrow">{eyebrow}</div>}
            {title && <h2 className="card-title">{title}</h2>}
          </div>
          {actions}
        </div>
      )}
      {children}
    </Tag>
  );
}

export function KV({ rows }: { rows: { label: ReactNode; value: ReactNode; total?: boolean }[] }) {
  return (
    <dl className="kv" style={{ margin: 0 }}>
      {rows.map((r, i) => (
        <div key={i} className={`kv__row ${r.total ? 'kv__row--total' : ''}`}>
          <dt className="kv__label">{r.label}</dt>
          <dd className="kv__value" style={{ margin: 0 }}>
            {r.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}
