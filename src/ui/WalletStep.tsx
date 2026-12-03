import { useEffect, type FormEvent, type ReactNode } from 'react';
import { useNavigate } from 'react-router';
import { Save } from 'lucide-react';
import { useApp } from '../state/store';
import type { WalletPage } from '../state/types';
import { walletSubStep } from '../state/status';
import { Shell } from './Shell';
import { SubProgress } from './Stepper';
import { Button } from './Button';
import { useToast } from './Toast';

interface Props {
  page: WalletPage;
  title: ReactNode;
  sub?: ReactNode;
  back: string;
  onSubmit: () => void;
  submitLabel?: string;
  children: ReactNode;
  note?: ReactNode;
}

/** Passo da carteira DENTRO do shell do onboarding (Etapa 4 de 6), com subprogresso e "Salvar e continuar depois". */
export function WalletStep({ page, title, sub, back, onSubmit, submitLabel = 'Continuar', children, note }: Props) {
  const nav = useNavigate();
  const toast = useToast();
  const updateWallet = useApp((s) => s.updateWallet);
  const status = useApp((s) => s.wallet.status);

  // Guarda o passo atual para "Continue de onde parou".
  useEffect(() => {
    if (status !== 'em_analise' && status !== 'aprovada') updateWallet({ page });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page]);

  const saveLater = () => {
    updateWallet({ page, status: status === 'recusada' ? 'recusada' : 'em_andamento' });
    toast({ title: 'Carteira salva', body: `Você continua do passo ${walletSubStep[page]} de 6 quando quiser. Enquanto isso, já pode criar seu produto.` });
    nav('/painel');
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    onSubmit();
  };

  return (
    <Shell step={4} back={back}>
      <SubProgress label="Carteira" current={walletSubStep[page]} total={6} />
      <div>
        <h1 className="page-title row wrap" style={{ gap: 10 }}>
          {title} {note}
        </h1>
        {sub && <p className="page-sub">{sub}</p>}
      </div>
      <form className="stack" onSubmit={submit} noValidate>
        {children}
        <Button type="submit" size="lg" block>
          {submitLabel}
        </Button>
        <Button variant="ghost" block onClick={saveLater} icon={<Save size={16} aria-hidden />}>
          Salvar e continuar depois
        </Button>
      </form>
    </Shell>
  );
}
