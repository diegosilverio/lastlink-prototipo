import { forwardRef, useId, type InputHTMLAttributes, type ReactNode, type SelectHTMLAttributes, type TextareaHTMLAttributes } from 'react';
import { AlertCircle, Lock } from 'lucide-react';

interface FieldProps {
  label: ReactNode;
  hint?: ReactNode;
  /** dica de campo irreversível: aparece junto do campo, em âmbar, com cadeado */
  lockHint?: ReactNode;
  error?: string;
  optional?: boolean;
  prefix?: ReactNode;
  suffix?: ReactNode;
}

function useFieldIds(error?: string, hint?: ReactNode, lockHint?: ReactNode) {
  const id = useId();
  const hintId = hint ? `${id}-hint` : undefined;
  const lockId = lockHint ? `${id}-lock` : undefined;
  const errId = error ? `${id}-err` : undefined;
  const describedBy = [errId, lockId, hintId].filter(Boolean).join(' ') || undefined;
  return { id, hintId, lockId, errId, describedBy };
}

function FieldShell({ ids, label, hint, lockHint, error, optional, prefix, suffix, children }: FieldProps & { ids: ReturnType<typeof useFieldIds>; children: ReactNode }) {
  return (
    <div className="field">
      <label className="field__label" htmlFor={ids.id}>
        {label} {optional && <span className="opt">(opcional)</span>}
      </label>
      <div className={`input-wrap ${error ? 'input-wrap--error' : ''}`}>
        {prefix && <span className="input-prefix">{prefix}</span>}
        {children}
        {suffix}
      </div>
      {lockHint && (
        <p className="field__hint field__hint--lock" id={ids.lockId}>
          <Lock size={14} aria-hidden style={{ marginTop: 3, flexShrink: 0 }} />
          <span>{lockHint}</span>
        </p>
      )}
      {error && (
        <p className="field__error" id={ids.errId}>
          <AlertCircle size={14} aria-hidden style={{ marginTop: 3, flexShrink: 0 }} />
          <span>{error}</span>
        </p>
      )}
      {hint && (
        <p className="field__hint" id={ids.hintId}>
          {hint}
        </p>
      )}
    </div>
  );
}

type InputProps = FieldProps & Omit<InputHTMLAttributes<HTMLInputElement>, 'prefix'>;
export const Input = forwardRef<HTMLInputElement, InputProps>(function Input({ label, hint, lockHint, error, optional, prefix, suffix, ...rest }, ref) {
  const ids = useFieldIds(error, hint, lockHint);
  return (
    <FieldShell ids={ids} {...{ label, hint, lockHint, error, optional, prefix, suffix }}>
      <input ref={ref} id={ids.id} aria-invalid={error ? true : undefined} aria-describedby={ids.describedBy} {...rest} />
    </FieldShell>
  );
});

type TextareaProps = FieldProps & TextareaHTMLAttributes<HTMLTextAreaElement>;
export function Textarea({ label, hint, error, optional, ...rest }: TextareaProps) {
  const ids = useFieldIds(error, hint);
  return (
    <FieldShell ids={ids} {...{ label, hint, error, optional }}>
      <textarea id={ids.id} aria-invalid={error ? true : undefined} aria-describedby={ids.describedBy} {...rest} />
    </FieldShell>
  );
}

type SelectProps = FieldProps & SelectHTMLAttributes<HTMLSelectElement>;
export function Select({ label, hint, error, optional, children, ...rest }: SelectProps) {
  const ids = useFieldIds(error, hint);
  return (
    <FieldShell ids={ids} {...{ label, hint, error, optional }}>
      <select id={ids.id} aria-invalid={error ? true : undefined} aria-describedby={ids.describedBy} {...rest}>
        {children}
      </select>
    </FieldShell>
  );
}

/** Foca e rola até o primeiro campo com erro. Chame após setErrors. */
export function focusFirstError() {
  requestAnimationFrame(() => {
    const el = document.querySelector<HTMLElement>('[aria-invalid="true"]');
    el?.focus();
    el?.scrollIntoView({ block: 'center', behavior: 'smooth' });
  });
}
