// S08A · Recebimento: antes de começar — tela NOVA, antes do step 8 da referência. Etapa 4 de 6.
import { useNavigate } from 'react-router';
import { Camera, Clock, IdCard, MapPin, UserRound, Wallet } from 'lucide-react';
import { useApp } from '../state/store';
import { walletNextRoute, walletSubStep } from '../state/status';
import { Shell } from '../ui/Shell';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { ContinueOnPhone } from '../ui/QrMock';
import { Note } from '../ui/Note';
import { Badge } from '../ui/Badge';

export function S08ARecebimento() {
  const nav = useNavigate();
  const wallet = useApp((s) => s.wallet);
  const updateWallet = useApp((s) => s.updateWallet);
  const products = useApp((s) => s.products);
  const inProgress = wallet.status === 'em_andamento';

  const later = () => {
    updateWallet({ adiada: true });
    nav(products.length ? `/produto/${products.at(-1)!.id}` : '/produto/novo');
  };

  return (
    <Shell step={4} back="/tipo">
      <div>
        <p className="eyebrow">Recebimento</p>
        <h1 className="page-title" style={{ marginTop: 4 }}>
          Agora, sua carteira
        </h1>
        <p className="page-sub">É aqui que o dinheiro das suas vendas cai. Você preenche uma vez e nós analisamos.</p>
      </div>

      <Card
        title={
          <span className="row wrap" style={{ gap: 8 }}>
            O que vamos pedir <Note code="A02">Tudo o que será pedido, antes de começar.</Note>
          </span>
        }
        actions={<Badge tone="neutral" noIcon>cerca de 5 min</Badge>}
      >
        <ol className="timeline">
          {[
            { icon: UserRound, t: 'Titular e dados pessoais', d: 'Nome, CPF ou CNPJ e data de nascimento.' },
            { icon: MapPin, t: 'Endereço', d: 'Preenchemos pelo CEP.' },
            { icon: IdCard, t: 'Documento com foto', d: 'RG, CNH ou RNE, frente e verso.' },
            { icon: Camera, t: 'Selfie', d: 'Para confirmar que é você. Não é divulgada.' },
          ].map((x, i) => (
            <li key={x.t} className="timeline__item">
              <span className={`timeline__num ${inProgress && walletSubStep[wallet.page] > i + 1 ? 'timeline__num--done' : ''}`}>
                <x.icon size={14} aria-hidden />
              </span>
              <div>
                <p style={{ fontWeight: 700 }}>{x.t}</p>
                <p className="small muted">{x.d}</p>
              </div>
            </li>
          ))}
        </ol>
      </Card>

      <Card dark>
        <div className="row" style={{ alignItems: 'flex-start', gap: 14 }}>
          <span className="icon-tile icon-tile--green">
            <Clock size={20} aria-hidden />
          </span>
          <div className="stack-sm">
            <p className="card-title">A análise leva de 1 a 3 dias úteis</p>
            <p className="muted">Enquanto isso, você cria o produto e a oferta e já pode vender. O valor das vendas fica retido e é liberado na aprovação.</p>
          </div>
        </div>
      </Card>

      <ContinueOnPhone what="faça o documento e a selfie com a câmera" />

      <div className="stack-sm">
        <Button size="lg" block onClick={() => nav(inProgress ? walletNextRoute(wallet) : '/carteira/titular')} icon={<Wallet size={18} aria-hidden />}>
          {inProgress ? `Continuar carteira (passo ${walletSubStep[wallet.page]} de 6)` : 'Criar carteira agora'}
        </Button>
        <Button variant="secondary" size="lg" block onClick={later}>
          Fazer depois
        </Button>
        <p className="small muted" style={{ textAlign: 'center' }}>
          Se fizer depois, você vai poder vender, mas só recebe depois da aprovação.
        </p>
      </div>
    </Shell>
  );
}
