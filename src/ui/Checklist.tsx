import type { ReactNode } from 'react';
import { Link } from 'react-router';
import { AlertCircle, Check, Clock, AlertTriangle } from 'lucide-react';
import { useApp } from '../state/store';
import { getProductStatus, productStatusMeta, walletNextRoute, walletStatusMeta } from '../state/status';
import { Badge } from './Badge';

type Mark = 'done' | 'current' | 'todo' | 'warning' | 'info' | 'error';
interface Item {
  label: string;
  sub?: string;
  mark: Mark;
  to?: string;
}

function MarkIcon({ m }: { m: Mark }) {
  const content: Record<Mark, ReactNode> = {
    done: <Check size={13} strokeWidth={3} aria-hidden />,
    current: null,
    todo: null,
    warning: <AlertTriangle size={12} aria-hidden />,
    info: <Clock size={12} aria-hidden />,
    error: <AlertCircle size={12} aria-hidden />,
  };
  const label: Record<Mark, string> = { done: 'feito', current: 'etapa atual', todo: 'a fazer', warning: 'pendente', info: 'em análise', error: 'precisa de correção' };
  return (
    <span className={`checklist__mark checklist__mark--${m}`}>
      {content[m]}
      <span className="sr-only">{label[m]}</span>
    </span>
  );
}

export function useChecklist(step?: number) {
  const s = useApp();
  const product = s.products[s.products.length - 1];
  const offer = product && s.offers.find((o) => o.productId === product.id);
  const cur = (n: number, done: boolean): Mark => (done ? 'done' : step === n ? 'current' : 'todo');
  const sell: Item[] = [
    { label: 'Conta', mark: cur(1, !!s.account) },
    { label: 'Sobre você', mark: cur(2, !!s.profile.perfil), to: s.account ? '/sobre-voce' : undefined },
    { label: 'O que vai vender', mark: cur(3, !!s.productType), to: s.profile.perfil ? '/tipo' : undefined, sub: s.productType ? undefined : undefined },
    { label: 'Produto', mark: cur(5, !!product), to: product ? `/produto/${product.id}` : s.productType ? '/produto/novo' : undefined },
    { label: 'Oferta', mark: cur(5, !!offer), to: product ? `/produto/${product.id}/oferta` : undefined, sub: offer ? 'Link vendendo' : undefined },
    { label: 'Seu link', mark: cur(6, !!offer && s.onboardingDone), to: offer && product ? `/produto/${product.id}/link` : undefined },
  ];
  const w = s.wallet;
  const wm: Record<typeof w.status, Mark> = { nao_iniciada: step === 4 ? 'current' : 'warning', em_andamento: 'warning', em_analise: 'info', aprovada: 'done', recusada: 'error' };
  const receive: Item = { label: 'Carteira', sub: walletStatusMeta[w.status].label, mark: wm[w.status], to: walletNextRoute(w) };
  const doneCount = sell.filter((i) => i.mark === 'done').length;
  const status = product ? getProductStatus(product, s.offers, w) : null;
  return { sell, receive, doneCount, status };
}

function Row({ i }: { i: Item }) {
  const body = (
    <>
      <MarkIcon m={i.mark} />
      <span className="grow">
        <span style={{ display: 'block', fontWeight: i.mark === 'current' ? 700 : 500 }}>{i.label}</span>
        {i.sub && <span className="small muted">{i.sub}</span>}
      </span>
    </>
  );
  return (
    <li>
      {i.to && i.mark !== 'current' ? (
        <Link to={i.to} className="checklist__item" style={{ color: 'inherit', textDecoration: 'none' }}>
          {body}
        </Link>
      ) : (
        <div className="checklist__item" aria-current={i.mark === 'current' ? 'step' : undefined}>
          {body}
        </div>
      )}
    </li>
  );
}

export function ChecklistBody({ step }: { step?: number }) {
  const { sell, receive, status } = useChecklist(step);
  return (
    <div>
      <div className="checklist__group">
        <div className="row-between">
          <h3 className="eyebrow">Obrigatório para vender</h3>
          <span className="small muted">
            {sell.filter((i) => i.mark === 'done').length} de {sell.length}
          </span>
        </div>
        <ul style={{ listStyle: 'none', margin: '6px 0 0', padding: 0 }}>
          {sell.map((i) => (
            <Row key={i.label} i={i} />
          ))}
        </ul>
      </div>
      <div className="checklist__group">
        <h3 className="eyebrow">Obrigatório para receber</h3>
        <ul style={{ listStyle: 'none', margin: '6px 0 0', padding: 0 }}>
          <Row i={receive} />
        </ul>
        <p className="small muted" style={{ marginTop: 4 }}>
          Você pode vender antes da aprovação. O valor fica retido até a carteira ser aprovada.
        </p>
      </div>
      {status && (
        <div className="checklist__group">
          <Badge tone={productStatusMeta[status].tone}>{productStatusMeta[status].label}</Badge>
        </div>
      )}
    </div>
  );
}
