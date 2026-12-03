import { useState, type ReactNode } from 'react';
import { ExternalLink, Link2, Megaphone, Package, ShoppingBag, Tag, Users } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { useApp } from '../state/store';
import type { Offer } from '../state/types';
import { Button } from './Button';
import { checkoutUrl } from './LinkBox';
import { LinksModal } from './LinksModal';

interface Tip {
  icon: LucideIcon;
  title: string;
  text: string;
  action?: ReactNode;
}

/** Vendas vazias: em vez de só "Nenhuma venda ainda", caminhos para a primeira venda conforme o que já existe. */
export function SalesEmpty() {
  const s = useApp();
  const [links, setLinks] = useState<Offer | null>(null);
  const offer = s.offers.find((o) => o.status === 'ativa');
  const draft = s.products.find((p) => !s.offers.some((o) => o.productId === p.id && o.status === 'ativa'));

  const audience: Tip = { icon: Users, title: 'Avise quem já confia em você', text: 'Alunos, clientes e sua lista de e-mail são o caminho mais curto para a primeira venda.' };

  const tips: Tip[] = offer
    ? [
        {
          icon: Megaphone,
          title: 'Compartilhe seu link',
          text: 'Coloque na bio, publique nos stories ou mande no WhatsApp.',
          action: (
            <Button size="sm" icon={<Link2 size={16} aria-hidden />} onClick={() => setLinks(offer)}>
              Ver meu link
            </Button>
          ),
        },
        audience,
        {
          icon: ShoppingBag,
          title: 'Veja o que o comprador vê',
          text: 'Abra o checkout e revise nome e preço antes de divulgar.',
          action: (
            <Button size="sm" variant="secondary" icon={<ExternalLink size={16} aria-hidden />} href={checkoutUrl(offer)} target="_blank">
              Abrir checkout
            </Button>
          ),
        },
      ]
    : [
        draft
          ? {
              icon: Tag,
              title: `Crie a oferta de ${draft.name}`,
              text: 'Com nome, preço e modalidade, seu link de venda fica pronto.',
              action: (
                <Button size="sm" to={`/produto/${draft.id}/oferta`}>
                  Criar oferta
                </Button>
              ),
            }
          : {
              icon: Package,
              title: 'Crie seu primeiro produto',
              text: 'Só o nome é obrigatório para começar.',
              action: (
                <Button size="sm" to={s.productType ? '/produto/novo' : '/tipo'}>
                  Criar produto
                </Button>
              ),
            },
        { icon: Megaphone, title: 'Divulgue o link', text: 'Depois da oferta, é só colocar o link na bio, nos stories ou no WhatsApp.' },
        audience,
      ];

  return (
    <>
      <p className="muted" style={{ marginBottom: 16 }}>
        Nenhuma venda ainda. Veja como chegar à primeira:
      </p>
      <ul className="pending-list">
        {tips.map((t) => (
          <li key={t.title} className="pending-item">
            <span className="icon-tile">
              <t.icon size={18} aria-hidden />
            </span>
            <div className="grow stack-sm" style={{ gap: 4 }}>
              <p style={{ fontWeight: 700 }}>{t.title}</p>
              <p className="small muted">{t.text}</p>
              {t.action && <div style={{ marginTop: 6 }}>{t.action}</div>}
            </div>
          </li>
        ))}
      </ul>
      <LinksModal offer={links} onClose={() => setLinks(null)} />
    </>
  );
}
