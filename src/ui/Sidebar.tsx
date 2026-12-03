import { Link, useLocation } from 'react-router';
import {
  BarChart3,
  ChevronDown,
  CircleHelp,
  CircleUser,
  Handshake,
  LayoutDashboard,
  Package,
  Plug,
  Repeat,
  ShoppingCart,
  Ticket,
  Undo2,
  UserPlus,
  Users,
  Users2,
  Wallet,
  X,
} from 'lucide-react';

export const NAV = [
  { label: 'Dashboard', icon: LayoutDashboard, to: '/painel' },
  { label: 'Produtos', icon: Package, to: '/produtos' },
  { label: 'Vendas', icon: ShoppingCart, to: '/fora-do-escopo/vendas' },
  { label: 'Assinaturas', icon: Repeat, to: '/fora-do-escopo/assinaturas' },
  { label: 'Reembolsos', icon: Undo2, to: '/fora-do-escopo/reembolsos' },
  { label: 'Membros', icon: Users, to: '/fora-do-escopo/membros' },
  { label: 'Relatórios', icon: BarChart3, to: '/fora-do-escopo/relatorios' },
  { label: 'Financeiro', icon: Wallet, to: '/financeiro' },
  { label: 'Cupons', icon: Ticket, to: '/fora-do-escopo/cupons' },
  { label: 'Afiliados', icon: Handshake, to: '/fora-do-escopo/afiliados' },
  { label: 'Coprodutores', icon: UserPlus, to: '/fora-do-escopo/coprodutores' },
  { label: 'Colaboradores', icon: Users2, to: '/fora-do-escopo/colaboradores' },
  { label: 'Integrações', icon: Plug, to: '/fora-do-escopo/integracoes' },
  { label: 'Ajuda', icon: CircleHelp, to: '/fora-do-escopo/ajuda' },
  { label: 'Minha conta', icon: CircleUser, to: '/fora-do-escopo/minha-conta' },
];

function activeFor(pathname: string) {
  if (pathname.startsWith('/carteira') || pathname === '/recebimento' || pathname === '/financeiro') return 'Financeiro';
  if (pathname.startsWith('/produto') || pathname === '/tipo') return 'Produtos';
  if (pathname === '/painel' || pathname === '/boas-vindas') return 'Dashboard';
  return NAV.find((n) => pathname === n.to)?.label;
}

export function Sidebar({ rail, open, onClose }: { rail?: boolean; open: boolean; onClose: () => void }) {
  const { pathname } = useLocation();
  const active = activeFor(pathname);
  return (
    <>
      {open && <div className="sidebar-backdrop" onClick={onClose} aria-hidden />}
      <aside className={`sidebar ${rail ? 'sidebar--rail' : ''} ${open ? 'sidebar--open' : ''}`} aria-label="Menu principal">
        <div className="sidebar__brand">
          <Link to="/painel" className="wordmark" aria-label="Lastlink, ir para o painel">
            <span className="wordmark__dot" aria-hidden />
            {!rail && 'Lastlink'}
          </Link>
          <button type="button" className="icon-btn topbar__menu" onClick={onClose} aria-label="Fechar menu">
            <X size={20} aria-hidden />
          </button>
        </div>
        {!rail && (
          <div className="sidebar__profile">
            Produtor <ChevronDown size={16} aria-hidden />
          </div>
        )}
        {rail && <p className="sidebar__rail-note">Menu em pausa durante o cadastro</p>}
        <nav className="sidebar__nav">
          {NAV.map((n) => (
            <Link
              key={n.label}
              to={n.to}
              className={`sidebar__item ${active === n.label ? 'sidebar__item--active' : ''}`}
              aria-current={active === n.label ? 'page' : undefined}
              title={rail ? n.label : undefined}
              onClick={onClose}
            >
              <n.icon size={18} aria-hidden />
              <span className={rail ? 'sr-only rail-label' : undefined}>{n.label}</span>
            </Link>
          ))}
        </nav>
      </aside>
    </>
  );
}
