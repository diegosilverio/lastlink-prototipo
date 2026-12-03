import { useState, type ReactNode } from 'react';
import { MessageSquare } from 'lucide-react';
import { useApp } from '../state/store';
import { findings } from '../state/annotations';

/** Balão de anotação (só aparece com "Mostrar anotações" ligado no painel de cenário). */
export function Note({ code, children, right }: { code: keyof typeof findings | string; children: ReactNode; right?: boolean }) {
  const on = useApp((s) => s.annotations);
  const [open, setOpen] = useState(false);
  if (!on) return null;
  return (
    <span className={`note ${right ? 'note--right' : ''}`}>
      <button type="button" className="note__btn" aria-expanded={open} onClick={() => setOpen((v) => !v)} aria-label={`Anotação ${code}`}>
        <MessageSquare size={12} aria-hidden /> {code}
      </button>
      {open && (
        <span className="note__pop" role="note">
          <strong>Achado {code}.</strong> {findings[code]}
          <br />
          <strong>Decisão:</strong> {children}
        </span>
      )}
    </span>
  );
}
