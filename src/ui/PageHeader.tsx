import type { ReactNode } from 'react';
import { useNavigate } from 'react-router';
import { ArrowLeft, Menu } from 'lucide-react';
import { Stepper } from './Stepper';

interface Props {
  back?: string | (() => void);
  title?: ReactNode;
  step?: number;
  onMenu?: () => void;
  right?: ReactNode;
}

/** Barra superior da referência: seta de voltar + título ou progresso. */
export function PageHeader({ back, title, step, onMenu, right }: Props) {
  const nav = useNavigate();
  return (
    <header className="topbar">
      {onMenu && (
        <button type="button" className="icon-btn topbar__menu" onClick={onMenu} aria-label="Abrir menu">
          <Menu size={20} aria-hidden />
        </button>
      )}
      {back && (
        <button type="button" className="icon-btn" onClick={() => (typeof back === 'string' ? nav(back) : back())} aria-label="Voltar">
          <ArrowLeft size={20} aria-hidden />
        </button>
      )}
      <div className="topbar__center">{step ? <Stepper step={step} /> : <h1 className="topbar__title">{title}</h1>}</div>
      {right}
    </header>
  );
}
