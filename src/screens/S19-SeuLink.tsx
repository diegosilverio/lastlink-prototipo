// S19 · Seu link — o modal "Links de venda" do step 19 da referência vira a tela de conclusão. Etapa 6 de 6.
import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router';
import { ExternalLink, PartyPopper } from 'lucide-react';
import { useApp } from '../state/store';
import { getProductStatus, productStatusMeta } from '../state/status';
import { Shell } from '../ui/Shell';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import { LockBanner } from '../ui/LockBanner';
import { LinkBox, checkoutUrl } from '../ui/LinkBox';
import { Balances } from '../ui/WalletCard';
import { Note } from '../ui/Note';
import { NotFound } from './ForaEscopo';

export function S19SeuLink() {
  const { id } = useParams();
  const nav = useNavigate();
  const s = useApp();
  // Chegar ao link conclui o onboarding; a tela mantém o progresso visível enquanto estiver aberta.
  const [wasDone] = useState(s.onboardingDone);
  const completeOnboarding = s.completeOnboarding;
  useEffect(() => {
    completeOnboarding();
  }, [completeOnboarding]);

  const product = s.products.find((p) => p.id === id);
  const offer = product && s.offers.find((o) => o.productId === product.id && o.status === 'ativa');
  if (!product) return <NotFound />;
  if (!offer) {
    return (
      <Shell step={6} mode={wasDone ? 'app' : 'onboarding'} title="Seu link" back={`/produto/${product.id}`}>
        <Card title="Falta a oferta">
          <p className="muted">O link de venda nasce da oferta. Crie a oferta e ele já começa a vender.</p>
          <Button style={{ marginTop: 16 }} onClick={() => nav(`/produto/${product.id}/oferta`)}>
            Criar oferta
          </Button>
        </Card>
      </Shell>
    );
  }
  const status = getProductStatus(product, s.offers, s.wallet);
  const approved = s.wallet.status === 'aprovada';

  return (
    <Shell step={6} mode={wasDone ? 'app' : 'onboarding'} title="Seu link" back={`/produto/${product.id}/ofertas`}>
      <Card>
        <div className="stack" style={{ alignItems: 'flex-start' }}>
          <span className="icon-tile icon-tile--green icon-tile--lg">
            <PartyPopper size={28} aria-hidden />
          </span>
          <div>
            <p className="eyebrow">{product.name} · {offer.name}</p>
            <h1 className="page-title row wrap" style={{ marginTop: 4, gap: 10 }}>
              {approved ? 'Seu link está vendendo' : 'Seu link já está vendendo'}
              <Note code="A03">O link entregue vende de verdade. A trava é só do recebimento, e está explícita.</Note>
            </h1>
          </div>
          <Badge tone={productStatusMeta[status].tone}>{productStatusMeta[status].label}</Badge>
        </div>
      </Card>

      <LockBanner phase="selling" />

      <Card title="Seus links">
        <div className="stack">
          <LinkBox label="Checkout" display={`pay.lastlink.com/${offer.slug}`} offer={offer} />
          <LinkBox label="Página de vendas" display={`lastlink.com/p/${offer.slug}`} offer={offer} />
          <Button variant="secondary" block href={checkoutUrl(offer)} target="_blank" icon={<ExternalLink size={16} aria-hidden />}>
            Abrir checkout como comprador
          </Button>
        </div>
      </Card>

      <Card title="Seu saldo">
        <Balances />
      </Card>

      <Card title="Como funciona">
        <ol className="timeline">
          <li className="timeline__item">
            <span className="timeline__num">1</span>
            <p>Você compartilha o link. O comprador paga com Pix ou cartão.</p>
          </li>
          <li className="timeline__item">
            <span className="timeline__num">2</span>
            <p>O comprador recebe o acesso na hora, sem esperar nada da sua parte.</p>
          </li>
          <li className="timeline__item">
            <span className="timeline__num timeline__num--key">3</span>
            <p>
              {approved
                ? 'O valor cai na sua carteira: Pix na hora, boleto em cerca de 2 dias úteis, cartão em até 14 dias.'
                : 'O valor fica retido até sua carteira ser aprovada. Na aprovação, avisamos você e liberamos o saldo.'}
            </p>
          </li>
        </ol>
      </Card>

      <Button size="lg" block onClick={() => nav('/painel')}>
        Ir para o painel
      </Button>
    </Shell>
  );
}
