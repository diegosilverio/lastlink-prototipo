import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import { AlertTriangle, CheckCircle2, X } from 'lucide-react';

interface ToastItem {
  id: number;
  title: string;
  body?: string;
  tone?: 'success' | 'warning';
}
const Ctx = createContext<(t: Omit<ToastItem, 'id'>) => void>(() => {});
export const useToast = () => useContext(Ctx);

let seq = 0;

export function ToastProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<ToastItem[]>([]);
  const push = useCallback((t: Omit<ToastItem, 'id'>) => setItems((xs) => [...xs, { ...t, id: ++seq }].slice(-3)), []);
  const remove = useCallback((id: number) => setItems((xs) => xs.filter((x) => x.id !== id)), []);
  return (
    <Ctx.Provider value={push}>
      {children}
      <div className="toast-region" role="status" aria-live="polite">
        {items.map((t) => (
          <ToastView key={t.id} item={t} onDone={() => remove(t.id)} />
        ))}
      </div>
    </Ctx.Provider>
  );
}

/** O tempo só corre com a aba visível: o toast de venda feita em outra aba espera você voltar. */
function ToastView({ item, onDone }: { item: ToastItem; onDone: () => void }) {
  const timer = useRef<number | undefined>(undefined);
  const done = useRef(onDone);
  done.current = onDone;
  useEffect(() => {
    const start = () => {
      if (document.visibilityState === 'visible' && !timer.current) timer.current = window.setTimeout(() => done.current(), 6500);
    };
    start();
    document.addEventListener('visibilitychange', start);
    return () => {
      document.removeEventListener('visibilitychange', start);
      window.clearTimeout(timer.current);
      timer.current = undefined;
    };
  }, []);
  return (
    <div className="toast">
      <span className={`toast__icon ${item.tone === 'warning' ? 'toast__icon--warning' : ''}`}>
        {item.tone === 'warning' ? <AlertTriangle size={18} aria-hidden /> : <CheckCircle2 size={18} aria-hidden />}
      </span>
      <div className="toast__body">
        <p className="toast__title">{item.title}</p>
        {item.body && <p style={{ color: 'var(--on-accent-dark-muted)' }}>{item.body}</p>}
      </div>
      <button type="button" className="icon-btn" onClick={onDone} aria-label="Fechar aviso">
        <X size={16} aria-hidden />
      </button>
    </div>
  );
}
