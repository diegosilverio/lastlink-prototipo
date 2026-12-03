// S18 · Ofertas — substitui o step 18 da referência (lista de ofertas + banner "vincular carteira"). Etapa 6 de 7.
import { useState } from 'react';
import { useNavigate, useParams } from 'react-router';
import { ArrowRight, Link2, Plus } from 'lucide-react';
import { useApp } from '../state/store';
import type { Offer } from '../state/types';
import { formatBRL } from '../state/money';
import { getProductStatus, productStatusMeta } from '../state/status';
import { Shell } from '../ui/Shell';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import { LockBanner } from '../ui/LockBanner';
import { LinksModal } from '../ui/LinksModal';
import { Note } from '../ui/Note';
import { NotFound } from './ForaEscopo';

export function S18Ofertas() {
  const { id } = useParams();
  const nav = useNavigate();
  const s = useApp();
  const [tab, setTab] = useState<'ativas' | 'inativas'>('ativas');
  const [linksFor, setLinksFor] = useState<Offer | null>(null);
  const product = s.products.find((p) => p.id === id);
  if (!product) return <NotFound />;
  const offers = s.offers.filter((o) => o.productId === product.id);
  const active = offers.filter((o) => o.status === 'ativa');
  const inactive = offers.filter((o) => o.status !== 'ativa');
  const status = getProductStatus(product, s.offers, s.wallet);
  const list = tab === 'ativas' ? active : inactive;

  return (
    <Shell step={6} back={`/produto/${product.id}`} title="Ofertas">
      <div className="row-between wrap">
        <div>
          <p className="eyebrow">{product.name}</p>
          <h1 className="page-title" style={{ marginTop: 4 }}>
            Ofertas
          </h1>
        </div>
        <Button variant="secondary" size="sm" icon={<Plus size={16} aria-hidden />} onClick={() => nav(`/produto/${product.id}/oferta`)}>
          Criar oferta
        </Button>
      </div>

      <div className="row" style={{ alignItems: 'flex-start' }}>
        <div className="grow">
          <LockBanner phase="selling" />
        </div>
        <Note code="A18" right>
          No lugar de "vincule uma carteira" (mesmo com ela em análise), o estado real: vende, valor retido, prazo.
        </Note>
      </div>

      <div className="tabs" role="tablist" aria-label="Ofertas">
        <button type="button" role="tab" className="tab" aria-selected={tab === 'ativas'} onClick={() => setTab('ativas')}>
          Ativas ({active.length})
        </button>
        <button type="button" role="tab" className="tab" aria-selected={tab === 'inativas'} onClick={() => setTab('inativas')}>
          Inativas ({inactive.length})
        </button>
      </div>

      {list.length === 0 ? (
        <Card>
          <p className="muted">{tab === 'ativas' ? 'Nenhuma oferta ativa. Crie uma para gerar seu link de venda.' : 'Nenhuma oferta inativa.'}</p>
        </Card>
      ) : (
        list.map((o) => (
          <Card key={o.id} tight>
            <div className="row-between wrap" style={{ alignItems: 'flex-start' }}>
              <div className="stack-sm" style={{ gap: 4 }}>
                <p className="card-title">{o.name}</p>
                <p className="muted small">
                  {o.modalidade === 'unico' ? 'Pagamento único' : `Assinatura ${o.periodicidade === 'anual' ? 'anual' : 'mensal'}`}
                  {o.modalidade === 'unico' && o.parcelasMax > 1 ? ` · até ${o.parcelasMax}x` : ''}
                </p>
                <p className="value">{formatBRL(o.price)}</p>
                <div>
                  <Badge tone={productStatusMeta[status].tone}>{productStatusMeta[status].label}</Badge>
                </div>
              </div>
              <Button variant="secondary" size="sm" icon={<Link2 size={16} aria-hidden />} onClick={() => setLinksFor(o)}>
                Links de venda
              </Button>
            </div>
          </Card>
        ))
      )}

      {active.length > 0 && (
        <Card dark>
          <div className="stack-sm">
            <p className="eyebrow">Etapa 7 de 7</p>
            <p className="card-title">Seu link está pronto e já está vendendo</p>
            <p className="muted">Copie, teste como comprador e veja como o dinheiro chega até você.</p>
            <div>
              <Button onClick={() => nav(`/produto/${product.id}/link`)} iconRight={<ArrowRight size={18} aria-hidden />}>
                Ver meu link de venda
              </Button>
            </div>
          </div>
        </Card>
      )}

      <LinksModal offer={linksFor} onClose={() => setLinksFor(null)} />
    </Shell>
  );
}
