import { useId, type ReactNode } from 'react';
import { AlertCircle } from 'lucide-react';

export interface RadioOption<T extends string> {
  value: T;
  label: ReactNode;
  description?: ReactNode;
  icon?: ReactNode;
  extra?: ReactNode;
}

interface Props<T extends string> {
  legend: ReactNode;
  legendHint?: ReactNode;
  name: string;
  value: T | null;
  options: RadioOption<T>[];
  onChange: (v: T) => void;
  error?: string;
  row?: boolean;
  hideLegend?: boolean;
}

export function RadioGroup<T extends string>({ legend, legendHint, name, value, options, onChange, error, row, hideLegend }: Props<T>) {
  const id = useId();
  const errId = error ? `${id}-err` : undefined;
  const hintId = legendHint ? `${id}-hint` : undefined;
  return (
    <fieldset className="radio-group" aria-describedby={[errId, hintId].filter(Boolean).join(' ') || undefined}>
      <legend className={hideLegend ? 'sr-only' : undefined}>{legend}</legend>
      {legendHint && (
        <p className="field__hint" id={hintId} style={{ marginTop: -4, marginBottom: 4 }}>
          {legendHint}
        </p>
      )}
      <div className={row ? 'radio-group radio-group--row' : 'radio-group'}>
        {options.map((o, i) => {
          const checked = value === o.value;
          return (
            <label key={o.value} className={`radio-card ${checked ? 'radio-card--checked' : ''}`}>
              <input
                type="radio"
                name={name}
                value={o.value}
                checked={checked}
                onChange={() => onChange(o.value)}
                aria-invalid={error && i === 0 ? true : undefined}
              />
              <span className="radio-card__dot" aria-hidden />
              {o.icon}
              <span className="grow">
                <span className="radio-card__title" style={{ display: 'block' }}>
                  {o.label}
                </span>
                {o.description && (
                  <span className="radio-card__desc" style={{ display: 'block' }}>
                    {o.description}
                  </span>
                )}
                {checked && o.extra}
              </span>
            </label>
          );
        })}
      </div>
      {error && (
        <p className="field__error" id={errId}>
          <AlertCircle size={14} aria-hidden style={{ marginTop: 3, flexShrink: 0 }} />
          <span>{error}</span>
        </p>
      )}
    </fieldset>
  );
}
