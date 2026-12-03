import type { ReactNode } from 'react';

export function Toggle({ label, description, checked, onChange }: { label: ReactNode; description?: ReactNode; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <button type="button" role="switch" aria-checked={checked} className="toggle" onClick={() => onChange(!checked)}>
      <span className="grow">
        <span style={{ display: 'block', fontWeight: 700 }}>{label}</span>
        {description && (
          <span className="small muted" style={{ display: 'block' }}>
            {description}
          </span>
        )}
      </span>
      <span className="toggle__track" aria-hidden />
    </button>
  );
}
