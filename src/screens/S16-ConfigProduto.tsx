// S16 · Configurações do produto como checklist — substitui o step 16 da referência. Etapa 5 de 6.
import { useState, type ReactNode } from 'react';
import { useNavigate, useParams } from 'react-router';
import { CalendarDays, Check, ChevronRight, Circle, FileDown, GraduationCap, MessagesSquare, Plug, Settings, Tag, Truck, Users, Wallet } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { useApp } from '../state/store';
import type { ProductType } from '../state/types';
import { getProductStatus, productStatusMeta, typeLabels, walletDeadline, walletNextRoute, walletStatusMeta } from '../state/status';
import { Shell } from '../ui/Shell';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import { LockBanner } from '../ui/LockBanner';
import { Modal } from '../ui/Modal';
import { Note } from '../ui/Note';
import { NotFound } from './ForaEscopo';

type Req = 'vender' | 'receber' | 'opcional';
interface Section {
  key: string;
  icon: LucideIcon;
  title: string;
  desc: string;
  req: Req;
  state?: ReactNode;
  onClick: () => void;
}

const reqBadge: Record<Req, ReactNode> = {
  vender: <Badge tone="dark" noIcon>Obrigatório para vender</Badge>,
  receber: <Badge tone="info" noIcon>Obrigatório para receber</Badge>,
  opcional: <Badge outline noIcon>Opcional</Badge>,
};

/** Seções de entrega geradas pelo tipo (Somente checkout não mostra Área de membros, Turmas nem Canais). */
function deliverySections(type: ProductType): { key: string; icon: LucideIcon; title: string; desc: string }[] {
  switch (type) {
    case 'somente_checkout':
      return [{ key: 'entrega', icon: Truck, title: 'Entrega externa', desc: 'Você entrega por fora. O comprador recebe a confirmação de pagamento por e-mail.' }];
    case 'membros':
      return [
        { key: 'area', icon: GraduationCap, title: 'Área de membros', desc: 'Módulos e aulas que o comprador acessa.' },
        { key: 'turmas', icon: Users, title: 'Turmas e membros', desc: 'Quem tem acesso e por quanto tempo.' },
      ];
    case 'eventos':
      return [{ key: 'evento', icon: CalendarDays, title: 'Evento e ingressos', desc: 'Configuração assistida: nosso time ajuda em até 2 dias úteis.' }];
    case 'arquivos':
      return [{ key: 'arquivos', icon: FileDown, title: 'Arquivos para download', desc: 'O comprador recebe o link de download por e-mail.' }];
    case 'whatsapp':
      return [{ key: 'canais', icon: MessagesSquare, title: 'Canais externos · WhatsApp', desc: 'Configuração assistida: nosso time conecta seu grupo em até 2 dias úteis.' }];
    default:
      return [{ key: 'canais', icon: MessagesSquare, title: `Canais externos · ${typeLabels[type]}`, desc: 'Conecte o grupo ou canal para o acesso ser automático.' }];
  }
}

export function S16ConfigProduto() {
  const { id } = useParams();
  const nav = useNavigate();
  const s = useApp();
  const [modal, setModal] = useState<{ title: string; text: string } | null>(null);
  const product = s.products.find((p) => p.id === id);
  if (!product) return <NotFound />;
  const offers = s.offers.filter((o) => o.productId === product.id);
  const status = getProductStatus(product, s.offers, s.wallet);
  const sellDone = offers.length > 0 ? 2 : 1;
  const w = s.wallet;
  const wm = walletStatusMeta[w.status];

  const sections: Section[] = [
    ...deliverySections(product.type).map((d) => ({
      ...d,
      req: 'opcional' as Req,
      onClick: () =>
        setModal({
          title: d.title,
          text:
            product.type === 'somente_checkout'
              ? 'Como você já entrega por fora, não há nada para configurar aqui. Se quiser, personalize o e-mail que o comprador recebe depois de pagar.'
              : `${d.desc} No protótipo, esta configuração aparece de forma resumida (fora do escopo).`,
        }),
    })),
    {
      key: 'ofertas',
      icon: Tag,
      title: 'Ofertas',
      desc: offers.length ? `${offers.length} ${offers.length > 1 ? 'ofertas ativas' : 'oferta ativa'}. O link já está vendendo.` : 'Preço e modalidade. É o que gera seu link de venda.',
      req: 'vender',
      state: offers.length ? <Badge tone="success">Feito</Badge> : <Badge tone="warning">Falta criar</Badge>,
      onClick: () => nav(offers.length ? `/produto/${product.id}/ofertas` : `/produto/${product.id}/oferta`),
    },
    {
      key: 'carteiras',
      icon: Wallet,
      title: 'Carteiras',
      desc: w.status === 'em_analise' ? `${w.nome || 'Minha carteira'} · prazo até ${walletDeadline(w)}` : w.nome || 'Onde o dinheiro das vendas cai.',
      req: 'receber',
      state: <Badge tone={wm.tone}>{wm.label}</Badge>,
      onClick: () => nav(walletNextRoute(w)),
    },
    { key: 'config', icon: Settings, title: 'Configurações adicionais', desc: 'Suporte, e-mails e política de reembolso.', req: 'opcional', onClick: () => setModal({ title: 'Configurações adicionais', text: 'Fora do escopo do protótipo.' }) },
    { key: 'integracoes', icon: Plug, title: 'Integrações', desc: 'Pixel, ferramentas de e-mail e automações.', req: 'opcional', onClick: () => setModal({ title: 'Integrações', text: 'Fora do escopo do protótipo.' }) },
  ];

  return (
    <Shell step={5} back="/painel" title="Configurações do produto">
      <Card tight>
        <div className="row">
          <div className="avatar" aria-hidden>
            {product.name.charAt(0).toUpperCase()}
          </div>
          <div className="grow">
            <h1 className="card-title" style={{ fontSize: 20 }}>
              {product.name}
            </h1>
            <div className="row wrap" style={{ gap: 6, marginTop: 4 }}>
              <Badge outline noIcon>
                {typeLabels[product.type]}
              </Badge>
              <Badge tone={productStatusMeta[status].tone}>{productStatusMeta[status].label}</Badge>
              <Note code="A18">Um único status, calculado em getProductStatus(), igual em todas as telas.</Note>
            </div>
          </div>
        </div>
      </Card>

      <div className="grid-2">
        <Card tight>
          <div className="stack-sm">
            <div className="row-between">
              <p className="eyebrow">Pronto para vender</p>
              <span className="value" style={{ fontSize: 17 }}>
                {sellDone} de 2
              </span>
            </div>
            <ul style={{ listStyle: 'none', margin: 0, padding: 0 }} className="stack-sm">
              <li className="row" style={{ gap: 8 }}>
                <span className="checklist__mark checklist__mark--done">
                  <Check size={13} strokeWidth={3} aria-hidden />
                </span>
                Produto criado
              </li>
              <li className="row" style={{ gap: 8 }}>
                <span className={`checklist__mark ${offers.length ? 'checklist__mark--done' : ''}`}>
                  {offers.length ? <Check size={13} strokeWidth={3} aria-hidden /> : <Circle size={8} aria-hidden />}
                </span>
                {offers.length ? 'Oferta criada · link vendendo' : 'Criar a oferta'}
              </li>
            </ul>
            {offers.length ? (
              <Button size="sm" variant="secondary" onClick={() => nav(`/produto/${product.id}/link`)}>
                Ver meu link
              </Button>
            ) : (
              <Button size="sm" onClick={() => nav(`/produto/${product.id}/oferta`)}>
                Criar oferta
              </Button>
            )}
          </div>
        </Card>
        <Card tight>
          <div className="stack-sm">
            <p className="eyebrow">Pronto para receber</p>
            <div>
              <Badge tone={wm.tone}>{wm.label}</Badge>
            </div>
            <p className="small muted">
              {w.status === 'em_analise'
                ? `Até ${walletDeadline(w)}. Você vende normalmente enquanto isso.`
                : w.status === 'aprovada'
                  ? 'Tudo certo: o dinheiro das vendas cai na sua carteira.'
                  : w.status === 'recusada'
                    ? w.motivoRecusa
                    : 'Sem carteira aprovada, as vendas ficam retidas.'}
            </p>
            {w.status !== 'em_analise' && w.status !== 'aprovada' && (
              <Button size="sm" variant="secondary" onClick={() => nav(walletNextRoute(w))}>
                {w.status === 'recusada' ? 'Corrigir dados' : w.status === 'em_andamento' ? 'Continuar carteira' : 'Criar carteira'}
              </Button>
            )}
          </div>
        </Card>
      </div>

      <div className="row" style={{ alignItems: 'flex-start' }}>
        <div className="grow">
          <LockBanner phase="build" />
        </div>
        <Note code="A13" right>
          O banner "precisa vincular carteira" vira o estado real da carteira, dizendo o que trava (receber, não vender).
        </Note>
      </div>

      <Card title="Seções do produto">
        <div className="section-list">
          {sections.map((sec) => (
            <button key={sec.key} type="button" className="section-row" onClick={sec.onClick}>
              <span className="icon-tile">
                <sec.icon size={18} aria-hidden />
              </span>
              <span className="grow">
                <span className="row wrap" style={{ gap: 8 }}>
                  <span style={{ fontWeight: 700 }}>{sec.title}</span>
                  {reqBadge[sec.req]}
                </span>
                <span className="small muted" style={{ display: 'block' }}>
                  {sec.desc}
                </span>
              </span>
              {sec.state}
              <ChevronRight size={18} aria-hidden />
            </button>
          ))}
        </div>
      </Card>

      {!offers.length && (
        <Button size="lg" block onClick={() => nav(`/produto/${product.id}/oferta`)}>
          Criar oferta
        </Button>
      )}

      <Modal
        open={!!modal}
        onClose={() => setModal(null)}
        title={modal?.title}
        footer={
          <Button size="sm" onClick={() => setModal(null)}>
            Entendi
          </Button>
        }
      >
        <p className="muted">{modal?.text}</p>
      </Modal>
    </Shell>
  );
}
