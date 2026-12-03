import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AlertCircle, BadgeCheck, Clock, Mail, ShoppingCart, X } from 'lucide-react';
import { useApp } from '../state/store';
import { formatDateTime } from '../state/money';
import type { AppNotification } from '../state/types';
import { Modal } from './Modal';

const icon = (n: AppNotification) => {
  switch (n.kind) {
    case 'venda':
    case 'venda_retida':
      return <ShoppingCart size={18} aria-hidden />;
    case 'carteira_aprovada':
      return <BadgeCheck size={18} aria-hidden />;
    case 'carteira_recusada':
      return <AlertCircle size={18} aria-hidden />;
    default:
      return <Clock size={18} aria-hidden />;
  }
};

export function NotificationList({ limit }: { limit?: number }) {
  const items = useApp((s) => s.notifications);
  const account = useApp((s) => s.account);
  const [email, setEmail] = useState<AppNotification | null>(null);
  const list = limit ? items.slice(0, limit) : items;
  if (!list.length) return <p className="muted">Nenhuma notificação ainda. Vendas e atualizações da carteira aparecem aqui.</p>;
  return (
    <>
      <ul style={{ listStyle: 'none', margin: 0, padding: 0 }}>
        {list.map((n) => (
          <li key={n.id} className="notif-item">
            <span className={`icon-tile ${n.kind === 'carteira_aprovada' ? 'icon-tile--green' : ''}`}>{icon(n)}</span>
            <div className="grow">
              <p style={{ fontWeight: n.read ? 500 : 700 }}>{n.title}</p>
              <p className="small muted">{n.body}</p>
              <p className="small muted" style={{ marginTop: 2 }}>
                {formatDateTime(n.createdAt)}
                {n.email && (
                  <>
                    {' · '}
                    <button type="button" className="link-btn small" onClick={() => setEmail(n)}>
                      Ver e-mail enviado
                    </button>
                  </>
                )}
              </p>
            </div>
          </li>
        ))}
      </ul>
      <Modal open={!!email} onClose={() => setEmail(null)} title="E-mail enviado (mockado)">
        {email && (
          <div className="email-mock">
            <div className="email-mock__head">
              <p>
                <strong>De:</strong> Lastlink &lt;avisos@lastlink.com&gt;
              </p>
              <p>
                <strong>Para:</strong> {account?.email ?? 'voce@exemplo.com'}
              </p>
              <p>
                <strong>Assunto:</strong> {email.title}
              </p>
            </div>
            <div className="email-mock__body stack-sm">
              <p className="wordmark" style={{ fontSize: 18 }}>
                <span className="wordmark__dot" aria-hidden /> Lastlink
              </p>
              <p>Olá, {account?.name.split(' ')[0] ?? 'produtor'}.</p>
              <p style={{ fontWeight: 700 }}>{email.title}</p>
              <p className="muted">{email.body}</p>
              <p className="row small muted">
                <Mail size={14} aria-hidden /> Você recebeu este e-mail porque tem uma conta de produtor na Lastlink.
              </p>
            </div>
          </div>
        )}
      </Modal>
    </>
  );
}

export function NotificationsDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const markRead = useApp((s) => s.markNotificationsRead);
  const closeRef = useRef(onClose);
  closeRef.current = onClose;
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && closeRef.current();
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      markRead(); // ao fechar, tudo lido
    };
  }, [open, markRead]);
  if (!open) return null;
  return createPortal(
    <>
      <div className="drawer-backdrop" onClick={onClose} aria-hidden />
      <div className="drawer" role="dialog" aria-modal="true" aria-label="Notificações">
        <div className="row-between">
          <h2 className="page-title" style={{ fontSize: 22 }}>
            Notificações
          </h2>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Fechar notificações" autoFocus>
            <X size={20} aria-hidden />
          </button>
        </div>
        <NotificationList />
      </div>
    </>,
    document.body,
  );
}
