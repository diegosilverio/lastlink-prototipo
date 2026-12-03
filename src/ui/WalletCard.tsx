import { Lock, Unlock, Wallet as WalletIcon } from 'lucide-react';
import { useApp } from '../state/store';
import { formatBRL } from '../state/money';
import { getBalances, walletDeadline, walletNextRoute, walletStatusMeta, walletSubStep } from '../state/status';
import { Badge } from './Badge';
import { Button } from './Button';
import { Card } from './Card';

export function Balances() {
  const sales = useApp((s) => s.sales);
  const b = getBalances(sales);
  return (
    <div className="stack-sm">
      <div className="balances">
        <div className="balance balance--held">
          <p className="balance__label">
            <Lock size={14} aria-hidden /> Retido
          </p>
          <p className="value" aria-live="polite">
            {formatBRL(b.retido)}
          </p>
          <p className="small muted">Libera quando a carteira for aprovada</p>
        </div>
        <div className="balance balance--free">
          <p className="balance__label">
            <Unlock size={14} aria-hidden /> Disponível
          </p>
          <p className="value" aria-live="polite">
            {formatBRL(b.disponivel)}
          </p>
          <p className="small muted">Pronto para sacar</p>
        </div>
      </div>
      {b.aLiberar > 0 && (
        <p className="small muted">
          + {formatBRL(b.aLiberar)} a caminho (boleto em cerca de 2 dias úteis, cartão em até 14 dias).
        </p>
      )}
    </div>
  );
}

export function WalletCard() {
  const wallet = useApp((s) => s.wallet);
  const meta = walletStatusMeta[wallet.status];
  const statusLine: Record<typeof wallet.status, string> = {
    nao_iniciada: 'Você já pode vender. Para receber, crie sua carteira (leva cerca de 5 minutos).',
    em_andamento: `Você parou no passo ${walletSubStep[wallet.page]} de 6. Termine para a análise começar.`,
    em_analise: `Análise em andamento. Prazo: até ${walletDeadline(wallet)}.`,
    aprovada: 'Tudo certo. O dinheiro das suas vendas cai aqui.',
    recusada: wallet.motivoRecusa ?? 'Um dado precisa ser corrigido.',
  };
  const cta: Partial<Record<typeof wallet.status, string>> = {
    nao_iniciada: 'Criar carteira',
    em_andamento: 'Continuar carteira',
    recusada: 'Corrigir dados',
  };
  return (
    <Card
      id="carteira"
      eyebrow="Carteira"
      title={
        <span className="row" style={{ gap: 8 }}>
          <WalletIcon size={18} aria-hidden /> {wallet.nome || 'Minha carteira'}
        </span>
      }
      actions={<Badge tone={meta.tone}>{meta.label}</Badge>}
    >
      <div className="stack">
        <p className="muted">{statusLine[wallet.status]}</p>
        <Balances />
        {cta[wallet.status] && (
          <Button to={walletNextRoute(wallet)} variant={wallet.status === 'recusada' ? 'primary' : 'secondary'}>
            {cta[wallet.status]}
          </Button>
        )}
        {wallet.status === 'em_analise' && (
          <p className="small muted">
            Demo: para testar a aprovação, use <strong>Cenário → Aprovar carteira agora</strong>, no canto inferior esquerdo.
          </p>
        )}
      </div>
    </Card>
  );
}
