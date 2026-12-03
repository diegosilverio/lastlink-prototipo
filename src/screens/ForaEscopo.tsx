// Telas auxiliares do menu lateral (fora do escopo do protótipo) + Produtos e Financeiro, que reaproveitam os cards do painel.
import { useParams } from 'react-router';
import { Construction } from 'lucide-react';
import { useApp } from '../state/store';
import { formatBRL, formatDateTime } from '../state/money';
import { NAV } from '../ui/Sidebar';
import { Shell } from '../ui/Shell';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import { WalletCard } from '../ui/WalletCard';
import { ProductsCard } from '../ui/ProductsCard';
import { SalesEmpty } from '../ui/SalesEmpty';

export function ForaEscopo() {
  const { area } = useParams();
  const item = NAV.find((n) => n.to.endsWith(`/${area}`));
  return (
    <Shell mode="app" title={item?.label ?? 'Página'} back="/painel">
      <Card>
        <div className="stack" style={{ alignItems: 'flex-start' }}>
          <span className="icon-tile icon-tile--lg">
            <Construction size={24} aria-hidden />
          </span>
          <h1 className="page-title">{item?.label ?? 'Página'} está fora do escopo do protótipo</h1>
          <p className="muted">Este protótipo cobre o caminho da landing até o link de venda, com a carteira no meio. As demais áreas do menu aparecem, mas não foram desenhadas.</p>
          <Button to="/painel">Voltar ao painel</Button>
        </div>
      </Card>
    </Shell>
  );
}

export function NotFound() {
  return (
    <Shell mode="app" title="Não encontrado" back="/painel">
      <Card title="Não encontramos esta página">
        <p className="muted">O produto pode ter sido excluído, ou o protótipo foi resetado.</p>
        <Button style={{ marginTop: 16 }} to="/painel">
          Ir para o painel
        </Button>
      </Card>
    </Shell>
  );
}

export function Produtos() {
  return (
    <Shell mode="app" title="Produtos" width="mid">
      <ProductsCard asPage />
    </Shell>
  );
}

export function Financeiro() {
  const sales = useApp((s) => s.sales);
  const offers = useApp((s) => s.offers);
  return (
    <Shell mode="app" title="Financeiro" width="mid">
      <WalletCard />
      <Card title="Vendas">
        {sales.length === 0 ? (
          <SalesEmpty />
        ) : (
          <ul className="section-list" style={{ listStyle: 'none', margin: 0, padding: 0 }}>
            {sales.map((v) => (
              <li key={v.id} className="section-row" style={{ cursor: 'default' }}>
                <div className="grow">
                  <p style={{ fontWeight: 700 }}>{v.buyerName}</p>
                  <p className="small muted">
                    {offers.find((o) => o.id === v.offerId)?.name} · {v.method === 'pix' ? 'Pix' : v.method === 'cartao' ? 'Cartão' : 'Boleto'} · {formatDateTime(v.createdAt)}
                  </p>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <p style={{ fontWeight: 700 }}>{formatBRL(v.net)}</p>
                  {v.status === 'retido' ? <Badge tone="warning">Retido</Badge> : <Badge tone="success">Liberado</Badge>}
                </div>
              </li>
            ))}
          </ul>
        )}
      </Card>
    </Shell>
  );
}
