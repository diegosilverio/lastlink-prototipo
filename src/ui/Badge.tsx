import type { ReactNode } from 'react';
import { AlertCircle, AlertTriangle, CheckCircle2, Clock, Info } from 'lucide-react';
import type { Tone } from '../state/status';

const icons: Partial<Record<Tone, ReactNode>> = {
  success: <CheckCircle2 size={13} aria-hidden />,
  warning: <AlertTriangle size={13} aria-hidden />,
  error: <AlertCircle size={13} aria-hidden />,
  info: <Clock size={13} aria-hidden />,
};

export function Badge({ tone = 'neutral', icon, noIcon, outline, children }: { tone?: Tone; icon?: ReactNode; noIcon?: boolean; outline?: boolean; children: ReactNode }) {
  return (
    <span className={`badge badge--${outline ? 'outline' : tone}`}>
      {!noIcon && (icon ?? icons[tone])}
      {children}
    </span>
  );
}

export const InfoIcon = Info;
