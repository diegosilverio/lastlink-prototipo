// S16 · Configurações do produto como checklist — substitui o step 16 da referência. Etapa 5 de 7.
import { useState, type ReactNode } from 'react';
import { useNavigate, useParams } from 'react-router';
import { AlertCircle, CalendarDays, Check, ChevronRight, Circle, Clock, FileDown, GraduationCap, MessagesSquare, Plug, Settings, Tag, Truck, Users, Wallet } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { useApp } from '../state/store';
import type { ProductType } from '../state/types';
import { getProductStatus, productStatusMeta, typeLabels, walletDeadline, walletNextRoute, walletStatusMeta } from '../state/status';
import { Shell } from '../ui/Shell';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import { lockCopyBuild } from '../state/copy';
import { Modal } from '../ui/Modal';
import { Note } from '../ui/Note';
import { NotFound } from './ForaEscopo';

interface Section {
  key: string;
  icon: LucideIcon;
  title: string;
  desc: string;
  tag?: ReactNode;
  state?: ReactNode;
  onClick: () => void;
}

const optionalTag = <Badge outline noIcon>Opcional</Badge>;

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
  // "Pronto para receber" segue o mesmo desenho de "Pronto para vender": duas etapas e uma explicação.
  const walletSent = w.status === 'em_analise' || w.status === 'aprovada' || w.status === 'recusada';
  const receiveDone = w.status === 'aprovada' ? 2 : w.status === 'em_analise' ? 1 : 0;
  const lock = lockCopyBuild(w.status, walletDeadline(w), w.motivoRecusa);
  const approval = {
    mark: w.status === 'aprovada' ? 'done' : w.status === 'em_analise' ? 'info' : w.status === 'recusada' ? 'error' : 'todo',
    icon: w.status === 'aprovada' ? <Check size={13} strokeWidth={3} aria-hidden /> : w.status === 'em_analise' ? <Clock size={12} aria-hidden /> : w.status === 'recusada' ? <AlertCircle size={12} aria-hidden /> : <Circle size={8} aria-hidden />,
    label: w.status === 'aprovada' ? 'Carteira aprovada' : w.status === 'em_analise' ? `Em análise até ${walletDeadline(w)}` : w.status === 'recusada' ? 'Corrigir um dado' : 'Aprovação em até 3 dias úteis',
  };

  const sections: Section[] = [
    {
      key: 'ofertas',
      icon: Tag,
      title: 'Ofertas',
      desc: offers.length ? `${offers.length} ${offers.length > 1 ? 'ofertas ativas' : 'oferta ativa'}. O link já está vendendo.` : 'Preço e modalidade. É o que gera seu link de venda.',
      state: offers.length ? <Badge tone="success">Feito</Badge> : undefined,
      onClick: () => nav(offers.length ? `/produto/${product.id}/ofertas` : `/produto/${product.id}/oferta`),
    },
    {
      key: 'carteiras',
      icon: Wallet,
      title: 'Carteiras',
      desc: w.status === 'em_analise' ? `${w.nome || 'Minha carteira'} · prazo até ${walletDeadline(w)}` : w.nome || 'Onde o dinheiro das vendas cai.',
      state: <Badge tone={wm.tone}>{w.status === 'em_analise' ? 'Em análise' : wm.label}</Badge>,
      onClick: () => nav(walletNextRoute(w)),
    },
    ...deliverySections(product.type).map((d) => ({
      ...d,
      tag: optionalTag,
      onClick: () =>
        setModal({
          title: d.title,
          text:
            product.type === 'somente_checkout'
              ? 'Como você já entrega por fora, não há nada para configurar aqui. Se quiser, personalize o e-mail que o comprador recebe depois de pagar.'
              : `${d.desc} No protótipo, esta configuração aparece de forma resumida (fora do escopo).`,
        }),
    })),
    { key: 'config', icon: Settings, title: 'Configurações adicionais', desc: 'Suporte, e-mails e política de reembolso.', tag: optionalTag, onClick: () => setModal({ title: 'Configurações adicionais', text: 'Fora do escopo do protótipo.' }) },
    { key: 'integracoes', icon: Plug, title: 'Integrações', desc: 'Pixel, ferramentas de e-mail e automações.', tag: optionalTag, onClick: () => setModal({ title: 'Integrações', text: 'Fora do escopo do protótipo.' }) },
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
            <p className="small muted" style={{ marginTop: 4 }}>
              Tipo: {typeLabels[product.type]}
            </p>
            <div className="row wrap small muted" style={{ gap: 6 }}>
              <span>{productStatusMeta[status].label}</span>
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
            <div className="row-between">
              <p className="eyebrow">Pronto para receber</p>
              <span className="value" style={{ fontSize: 17 }}>
                {receiveDone} de 2
              </span>
            </div>
            <ul style={{ listStyle: 'none', margin: 0, padding: 0 }} className="stack-sm">
              <li className="row" style={{ gap: 8 }}>
                <span className={`checklist__mark ${walletSent ? 'checklist__mark--done' : ''}`}>
                  {walletSent ? <Check size={13} strokeWidth={3} aria-hidden /> : <Circle size={8} aria-hidden />}
                </span>
                {walletSent ? 'Carteira enviada' : w.status === 'em_andamento' ? 'Concluir a carteira' : 'Criar a carteira'}
              </li>
              <li className="row" style={{ gap: 8 }}>
                <span className={`checklist__mark checklist__mark--${approval.mark}`}>{approval.icon}</span>
                {approval.label}
              </li>
            </ul>
            <div className="row" style={{ alignItems: 'flex-start' }}>
              <p className="small muted grow">
                {w.status === 'em_analise'
                  ? 'Pode vender normalmente. As vendas ficam retidas até a aprovação.'
                  : lock
                    ? `${lock.title} ${lock.text}`
                    : 'Tudo certo: o dinheiro das vendas cai na sua carteira.'}
              </p>
              <Note code="A13" right>
                O banner "precisa vincular carteira" vira o estado real da carteira, dizendo o que trava (receber, não vender).
              </Note>
            </div>
            {lock?.cta && (
              <Button size="sm" variant="secondary" onClick={() => nav(walletNextRoute(w))}>
                {lock.cta}
              </Button>
            )}
          </div>
        </Card>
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
                  {sec.tag}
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
