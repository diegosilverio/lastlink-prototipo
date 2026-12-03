import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { ArrowRight, X } from 'lucide-react';
import { referenceSteps, type ScreenInfo } from '../state/reference';

/** "Como era": step de referência da tela atual + o que mudou. */
export function ComoEraDrawer({ open, onClose, screen }: { open: boolean; onClose: () => void; screen?: ScreenInfo }) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, onClose]);
  if (!open || !screen) return null;
  return createPortal(
    <>
      <div className="drawer-backdrop" onClick={onClose} aria-hidden />
      <div className="drawer" role="dialog" aria-modal="true" aria-labelledby="como-era-title">
        <div className="row-between">
          <div>
            <p className="eyebrow">
              {screen.id} · {screen.label}
            </p>
            <h2 id="como-era-title" className="page-title" style={{ fontSize: 24 }}>
              Como era
            </h2>
          </div>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Fechar" autoFocus>
            <X size={20} aria-hidden />
          </button>
        </div>
        {screen.isNew && <p className="before">{screen.isNew}</p>}
        {screen.ref.map((n) => (
          <div key={n} className="before">
            <p className="small" style={{ fontWeight: 700 }}>
              Step {n} · {referenceSteps[n].group} · {referenceSteps[n].title}
            </p>
            <p style={{ marginTop: 4 }}>{referenceSteps[n].text}</p>
          </div>
        ))}
        <div>
          <h3 className="card-title" style={{ marginBottom: 8 }}>
            O que mudou
          </h3>
          <ul className="changes">
            {screen.changes.map((c) => (
              <li key={c}>
                <ArrowRight size={16} aria-hidden style={{ marginTop: 4, flexShrink: 0, color: 'var(--primary-text)' }} />
                <span>{c}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>,
    document.body,
  );
}
