import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Link2, Plus, Search, Trash2 } from 'lucide-react';
import { useApp } from '../state/store';
import type { Offer, Product } from '../state/types';
import { getProductStatus, productStatusMeta, typeLabels } from '../state/status';
import { Card } from './Card';
import { Button } from './Button';
import { Badge } from './Badge';
import { Modal } from './Modal';
import { LinksModal } from './LinksModal';

/**
 * Lista de produtos com o status único. Busca só aparece com 5 produtos ou mais.
 * asPage (tela Produtos): título maior e botão "Novo produto" ficam fora do card.
 */
export function ProductsCard({ asPage = false }: { asPage?: boolean }) {
  const s = useApp();
  const nav = useNavigate();
  const [q, setQ] = useState('');
  const [del, setDel] = useState<Product | null>(null);
  const [links, setLinks] = useState<Offer | null>(null);
  const list = s.products.filter((p) => p.name.toLowerCase().includes(q.toLowerCase()));

  const newButton = (
    <Button variant="secondary" size="sm" icon={<Plus size={16} aria-hidden />} onClick={() => nav(s.productType ? '/produto/novo' : '/tipo')}>
      Novo produto
    </Button>
  );

  const card = (
    <Card id="produtos" title={asPage ? undefined : 'Produtos'} actions={asPage ? undefined : newButton}>
      {s.products.length >= 5 && (
        <div className="input-wrap" style={{ marginBottom: 12 }}>
          <Search size={16} aria-hidden />
          <input aria-label="Buscar produto" placeholder="Buscar produto" value={q} onChange={(e) => setQ(e.target.value)} />
        </div>
      )}
      {s.products.length === 0 ? (
        <div className="stack-sm">
          <p className="muted">Você ainda não tem produtos. O primeiro link de venda fica pronto em cerca de 10 minutos.</p>
          <div>
            <Button onClick={() => nav(s.productType ? '/produto/novo' : '/tipo')}>Criar meu produto</Button>
          </div>
        </div>
      ) : (
        <ul className="section-list" style={{ listStyle: 'none', margin: 0, padding: 0 }}>
          {list.map((p) => {
            const st = getProductStatus(p, s.offers, s.wallet);
            const offer = s.offers.find((o) => o.productId === p.id && o.status === 'ativa');
            return (
              <li key={p.id} className="section-row" style={{ cursor: 'default', flexWrap: 'wrap' }}>
                <div className="avatar" style={{ width: 40, height: 40, fontSize: 15 }} aria-hidden>
                  {p.name.charAt(0).toUpperCase()}
                </div>
                <div className="grow" style={{ flexBasis: 170 }}>
                  <p style={{ fontWeight: 700 }}>{p.name}</p>
                  <p className="small muted">{typeLabels[p.type]}</p>
                  <div style={{ marginTop: 6 }}>
                    {st === 'rascunho' ? <Badge tone={productStatusMeta[st].tone}>{productStatusMeta[st].label}</Badge> : <Badge tone="success">Ativo</Badge>}
                  </div>
                </div>
                <div className="row" style={{ gap: 4 }}>
                  {st === 'rascunho' ? (
                    <>
                      <Button size="sm" onClick={() => nav(`/produto/${p.id}`)}>
                        Continuar configuração
                      </Button>
                      <button type="button" className="icon-btn" aria-label={`Excluir rascunho ${p.name}`} onClick={() => setDel(p)}>
                        <Trash2 size={18} aria-hidden />
                      </button>
                    </>
                  ) : (
                    <>
                      <Button size="sm" variant="secondary" icon={<Link2 size={16} aria-hidden />} onClick={() => setLinks(offer ?? null)}>
                        Links
                      </Button>
                      <Button size="sm" variant="ghost" onClick={() => nav(`/produto/${p.id}`)}>
                        Configurar
                      </Button>
                    </>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      )}
      {s.products.length > 0 && s.products.length < 5 && (
        <button type="button" className="add-product" onClick={() => nav(s.productType ? '/produto/novo' : '/tipo')}>
          <span className="add-product__icon">
            <Plus size={18} aria-hidden />
          </span>
          <span className="grow">
            <span style={{ display: 'block', fontWeight: 700 }}>Venda mais de um produto</span>
            <span className="small muted">Um curso, uma mentoria, um e-book: cada produto ganha o próprio link. A carteira é a mesma para todos.</span>
          </span>
        </button>
      )}
      <Modal
        open={!!del}
        onClose={() => setDel(null)}
        title="Excluir rascunho?"
        footer={
          <>
            <Button variant="secondary" onClick={() => setDel(null)}>
              Cancelar
            </Button>
            <Button
              variant="danger"
              onClick={() => {
                if (del) s.deleteProduct(del.id);
                setDel(null);
              }}
            >
              Excluir rascunho
            </Button>
          </>
        }
      >
        <p className="muted">"{del?.name}" ainda não tem oferta nem vendas. Excluir não afeta mais nada na sua conta.</p>
      </Modal>
      <LinksModal offer={links} onClose={() => setLinks(null)} />
    </Card>
  );

  if (!asPage) return card;
  return (
    <>
      <div className="row-between" style={{ flexWrap: 'wrap', gap: 12 }}>
        <h2 className="page-title">Produtos</h2>
        {newButton}
      </div>
      {card}
    </>
  );
}
