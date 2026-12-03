import { useEffect, useRef, useState, type ReactNode } from 'react';
import { useLocation } from 'react-router';
import { Bell, ChevronDown, ChevronUp, ListChecks, PanelRightClose } from 'lucide-react';
import { useApp } from '../state/store';
import { Sidebar } from './Sidebar';
import { PageHeader } from './PageHeader';
import { ChecklistBody, useChecklist } from './Checklist';
import { NotificationsDrawer } from './Notifications';
import { useToast } from './Toast';

interface Props {
  /** bare = steps 1 a 5 (sem menu lateral, como na referência) */
  mode?: 'bare' | 'onboarding' | 'app';
  step?: number;
  title?: ReactNode;
  back?: string | (() => void);
  width?: 'narrow' | 'mid' | 'wide';
  children: ReactNode;
}

const CHECKLIST_KEY = 'lastlink-checklist-collapsed';
const readCollapsed = () => {
  try {
    return localStorage.getItem(CHECKLIST_KEY) === '1';
  } catch {
    return false;
  }
};

/** Toasts de notificações novas (vendas, carteira) — inclusive as geradas no checkout aberto em outra aba. */
const seen = new Set<string>();
let seeded = false;
function useNotificationToasts() {
  const notifications = useApp((s) => s.notifications);
  const toast = useToast();
  useEffect(() => {
    if (!seeded) {
      notifications.forEach((n) => seen.add(n.id));
      seeded = true;
      return;
    }
    const fresh = notifications.filter((n) => !seen.has(n.id)).reverse();
    fresh.forEach((n) => {
      seen.add(n.id);
      if (n.kind === 'carteira_analise') return; // já há tela de confirmação
      toast({ title: n.title, body: n.body, tone: n.kind === 'venda_retida' || n.kind === 'carteira_recusada' ? 'warning' : 'success' });
    });
  }, [notifications, toast]);
}

export function Shell({ mode, step, title, back, width = 'narrow', children }: Props) {
  const done = useApp((s) => s.onboardingDone);
  const setLastRoute = useApp((s) => s.setLastRoute);
  const unread = useApp((s) => s.notifications.filter((n) => !n.read).length);
  const m = mode ?? (done ? 'app' : 'onboarding');
  const showStep = m !== 'app' && step;
  const [menuOpen, setMenuOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(readCollapsed);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useLocation();
  const { sell } = useChecklist(step);
  const mainRef = useRef<HTMLElement>(null);
  useNotificationToasts();

  // "Continue de onde parou": guarda a última tela do onboarding.
  useEffect(() => {
    if (m !== 'app') setLastRoute(pathname);
    setMenuOpen(false);
  }, [pathname, m, setLastRoute]);

  useEffect(() => {
    try {
      localStorage.setItem(CHECKLIST_KEY, collapsed ? '1' : '0');
    } catch {
      /* sem storage: segue sem lembrar */
    }
  }, [collapsed]);

  const colCls = width === 'wide' ? 'column column--wide' : width === 'mid' ? 'column column--mid' : 'column';
  const showChecklist = m !== 'app' && !!step;

  return (
    <div className="shell">
      <a href="#conteudo" className="skip-link">
        Pular para o conteúdo
      </a>
      {m !== 'bare' && <Sidebar rail={m === 'onboarding'} open={menuOpen} onClose={() => setMenuOpen(false)} />}
      <div className="shell__main">
        <PageHeader
          back={back}
          title={title}
          step={showStep ? step : undefined}
          onMenu={m !== 'bare' ? () => setMenuOpen(true) : undefined}
          right={
            m !== 'bare' && (
              <button type="button" className="icon-btn" onClick={() => setNotifOpen(true)} aria-label={`Notificações${unread ? `, ${unread} novas` : ''}`}>
                <Bell size={20} aria-hidden />
                {unread > 0 && <span className="notif-dot">{unread}</span>}
              </button>
            )
          }
        />
        {showChecklist && (
          <div className="checklist-mobile">
            <button type="button" className="checklist-mobile__btn" aria-expanded={mobileOpen} onClick={() => setMobileOpen((v) => !v)}>
              <span className="row" style={{ gap: 8 }}>
                <ListChecks size={18} aria-hidden /> Checklist · {sell.filter((i) => i.mark === 'done').length} de {sell.length} para vender
              </span>
              {mobileOpen ? <ChevronUp size={18} aria-hidden /> : <ChevronDown size={18} aria-hidden />}
            </button>
            {mobileOpen && (
              <div className="checklist-mobile__panel">
                <ChecklistBody step={step} />
              </div>
            )}
          </div>
        )}
        <div className="shell__body">
          <main id="conteudo" ref={mainRef} className={colCls} tabIndex={-1}>
            {children}
          </main>
          {showChecklist &&
            (collapsed ? (
              <button type="button" className="btn btn--secondary btn--sm checklist-open-btn" onClick={() => setCollapsed(false)} aria-expanded={false}>
                <ListChecks size={16} aria-hidden /> Checklist
              </button>
            ) : (
              <aside className="checklist" aria-label="Checklist do cadastro">
                <div className="checklist__card">
                  <div className="row-between" style={{ marginBottom: 4 }}>
                    <h2 className="card-title">Seu caminho até vender</h2>
                    <button type="button" className="icon-btn" onClick={() => setCollapsed(true)} aria-label="Recolher checklist" aria-expanded>
                      <PanelRightClose size={18} aria-hidden />
                    </button>
                  </div>
                  <ChecklistBody step={step} />
                </div>
              </aside>
            ))}
        </div>
      </div>
      <NotificationsDrawer open={notifOpen} onClose={() => setNotifOpen(false)} />
    </div>
  );
}
