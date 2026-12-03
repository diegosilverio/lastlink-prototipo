// S06 · Boas-vindas e visão geral — substitui o painel vazio do step 6 da referência. Fim da Etapa 2 de 7.
import { useNavigate } from 'react-router';
import { Camera, Clock, CreditCard, IdCard, Package, Wallet } from 'lucide-react';
import { useApp } from '../state/store';
import { Shell } from '../ui/Shell';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { ONBOARDING_STEPS } from '../ui/Stepper';
import { Note } from '../ui/Note';

const times = ['1 min', '1 min', '1 min', '5 min', '2 min', '1 min', 'na hora'];

export function S06BoasVindas() {
  const nav = useNavigate();
  const account = useApp((s) => s.account);
  const atalho = useApp((s) => s.profile.atalhoSoLink);
  const first = account?.name.split(' ')[0] ?? '';

  return (
    <Shell step={2} back="/sobre-voce">
      <div>
        <p className="eyebrow">Boas-vindas{first && `, ${first}`}</p>
        <h1 className="page-title" style={{ marginTop: 4 }}>
          Seu primeiro link de venda fica pronto em cerca de 10 minutos
        </h1>
        {atalho && <p className="page-sub">Como você já tem produto e página de vendas, o caminho fica ainda mais curto.</p>}
      </div>

      <Card
        title={
          <span className="row wrap" style={{ gap: 8 }}>
            O caminho até vender <Note code="A24">O painel vazio vira a visão do caminho: 7 etapas, com tempo de cada uma.</Note>
          </span>
        }
      >
        <ol className="timeline">
          {ONBOARDING_STEPS.map((s, i) => (
            <li key={s} className="timeline__item">
              <span className={`timeline__num ${i < 2 ? 'timeline__num--done' : i === 3 ? 'timeline__num--key' : ''}`}>{i + 1}</span>
              <div className="grow row-between" style={{ alignItems: 'flex-start' }}>
                <div>
                  <p style={{ fontWeight: 700 }}>{s}</p>
                  {i === 3 && <p className="small muted">Análise em 1 a 3 dias úteis. Você vende enquanto isso.</p>}
                  {i === 4 && <p className="small muted">Só o nome é obrigatório.</p>}
                  {i === 5 && <p className="small muted">Só 3 decisões: nome, preço e modalidade.</p>}
                </div>
                <span className="small muted">{i < 2 ? 'Feito' : times[i]}</span>
              </div>
            </li>
          ))}
        </ol>
      </Card>

      <Card
        title={
          <span className="row wrap" style={{ gap: 8 }}>
            O que ter em mãos <Note code="A02">Requisitos antes de começar, não no meio do caminho.</Note>
          </span>
        }
      >
        <ul className="stack-sm" style={{ listStyle: 'none', margin: 0, padding: 0 }}>
          {[
            { icon: CreditCard, t: 'CPF ou CNPJ', d: 'De quem vai receber o dinheiro das vendas.' },
            { icon: IdCard, t: 'Documento com foto', d: 'RG, CNH ou RNE, frente e verso.' },
            { icon: Camera, t: 'Celular ou câmera', d: 'Para a selfie. Dá para continuar pelo celular.' },
            { icon: Package, t: 'Nome e preço do produto', d: 'O resto você ajusta depois.' },
          ].map((x) => (
            <li key={x.t} className="row" style={{ alignItems: 'flex-start' }}>
              <span className="icon-tile">
                <x.icon size={18} aria-hidden />
              </span>
              <div>
                <p style={{ fontWeight: 700 }}>{x.t}</p>
                <p className="small muted">{x.d}</p>
              </div>
            </li>
          ))}
        </ul>
      </Card>

      <Card dark>
        <div className="row" style={{ alignItems: 'flex-start', gap: 14 }}>
          <span className="icon-tile icon-tile--green">
            <Wallet size={20} aria-hidden />
          </span>
          <div className="stack-sm">
            <p className="row wrap" style={{ gap: 8 }}>
              <span className="eyebrow">Antes de começar</span>
              <Note code="HOT">Aviso cedo da verificação e do prazo, como a Hotmart.</Note>
              <Note code="A13">A carteira deixa de ser um muro: vende antes, recebe depois da aprovação.</Note>
            </p>
            <p style={{ fontSize: 17 }}>
              Você já pode vender assim que criar a oferta. Para <strong>receber</strong>, sua carteira precisa ser aprovada.
            </p>
            <p className="muted row" style={{ gap: 6 }}>
              <Clock size={16} aria-hidden /> A análise leva de 1 a 3 dias úteis, por isso ela vem logo no começo.
            </p>
          </div>
        </div>
      </Card>

      <Button size="lg" block onClick={() => nav('/tipo')}>
        Começar
      </Button>
    </Shell>
  );
}
