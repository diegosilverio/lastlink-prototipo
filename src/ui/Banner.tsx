import type { ReactNode } from 'react';
import { AlertCircle, AlertTriangle, CheckCircle2, Info } from 'lucide-react';
import type { BannerVariant } from '../state/copy';

const icons: Record<BannerVariant, ReactNode> = {
  info: <Info size={20} aria-hidden />,
  warning: <AlertTriangle size={20} aria-hidden />,
  success: <CheckCircle2 size={20} aria-hidden />,
  error: <AlertCircle size={20} aria-hidden />,
};

/** Substitui o banner amarelo da referência (steps 16 e 18). Cor sempre acompanhada de ícone e texto. */
export function Banner({ variant = 'info', title, children, action, role }: { variant?: BannerVariant; title?: ReactNode; children?: ReactNode; action?: ReactNode; role?: 'status' | 'alert' }) {
  return (
    <div className={`banner banner--${variant}`} role={role}>
      <span className="banner__icon">{icons[variant]}</span>
      <div className="banner__body">
        {title && <p className="banner__title">{title}</p>}
        {children && <div className="banner__text">{children}</div>}
      </div>
      {action && <div className="banner__action">{action}</div>}
    </div>
  );
}
