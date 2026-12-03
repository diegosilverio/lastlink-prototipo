// S21 · Painel depois do onboarding — tela NOVA que fecha o ciclo (layout do painel da referência).
import { useNavigate } from 'react-router';
import { AlertCircle, ArrowRight, CheckCircle2, Play, Tag, Wallet } from 'lucide-react';
import { useApp } from '../state/store';
import { screenForPath } from '../state/reference';
import { getProductStatus, walletDeadline, walletNextRoute, walletSubStep } from '../state/status';
import { Shell } from '../ui/Shell';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { Banner } from '../ui/Banner';
import { WalletCard } from '../ui/WalletCard';
import { ProductsCard } from '../ui/ProductsCard';
import { NotificationList } from '../ui/Notifications';
import { Note } from '../ui/Note';

interface Pending {
  key: string;
  title: string;
  text: string;
  cta: string;
  to: string;
  tone: 'warning' | 'error' | 'info';
}

export function S21Painel() {
  const nav = useNavigate();
  const s = useApp();
  const first = s.account?.name.split(' ')[0];
  const w = s.wallet;
  const resume = !s.onboardingDone && s.lastRoute && s.lastRoute !== '/painel' ? s.lastRoute : null;

  const pending: Pending[] = [];
  if (w.status === 'nao_iniciada')
    pending.push({ key: 'w', tone: 'warning', title: 'Crie sua carteira para receber', text: 'Você já pode vender, mas o valor fica retido até a carteira ser aprovada (análise em até 3 dias úteis).', cta: 'Criar carteira', to: walletNextRoute(w) });
  if (w.status === 'em_andamento')
    pending.push({ key: 'w', tone: 'warning', title: `Carteira: continue do passo ${walletSubStep[w.page]} de 6`, text: 'Tudo o que você preencheu está salvo. Falta pouco para a análise começar.', cta: 'Continuar carteira', to: walletNextRoute(w) });
  if (w.status === 'recusada') pending.push({ key: 'w', tone: 'error', title: 'Corrija os dados da carteira', text: w.motivoRecusa ?? '', cta: 'Corrigir dados', to: walletNextRoute(w) });
  s.products.forEach((p) => {
    if (getProductStatus(p, s.offers, w) === 'rascunho')
      pending.push({ key: p.id, tone: 'info', title: `${p.name}: falta criar a oferta`, text: 'Sem oferta, ainda não há link de venda. São só 3 decisões.', cta: 'Continuar configuração', to: `/produto/${p.id}` });
  });

  return (
    <Shell mode="app" title="Dashboard" width="wide">
      <div className="row wrap" style={{ gap: 10 }}>
        <h1 className="page-title">Olá{first ? `, ${first}` : ''}</h1>
        <Note code="A24">No topo, o que falta para vender e receber, não banners de novidades.</Note>
      </div>

      {resume && (
        <Banner
          variant="info"
          title="Continue de onde parou"
          action={
            <Button size="sm" variant="secondary" icon={<Play size={14} aria-hidden />} onClick={() => nav(resume)}>
              Continuar
            </Button>
          }
        >
          Você estava em: {screenForPath(resume)?.label ?? 'cadastro'}. Tudo o que preencheu está salvo.
        </Banner>
      )}

      <div className="dash-grid">
        <div className="stack">
          <Card title="Pendências">
            {pending.length === 0 ? (
              <p className="row" style={{ gap: 8, color: 'var(--success-text)', fontWeight: 500 }}>
                <CheckCircle2 size={18} aria-hidden />
                {w.status === 'em_analise' ? `Nada pendente da sua parte. Carteira em análise até ${walletDeadline(w)}.` : 'Tudo certo por aqui.'}
              </p>
            ) : (
              <ul className="pending-list">
                {pending.map((p) => {
                  const Icon = p.tone === 'error' ? AlertCircle : p.key === 'w' ? Wallet : Tag;
                  return (
                    <li key={p.key} className="pending-item">
                      <span className={`icon-tile ${p.tone === 'error' ? 'pending-item__icon--error' : ''}`}>
                        <Icon size={18} aria-hidden />
                      </span>
                      <div className="grow stack-sm" style={{ gap: 4 }}>
                        <p style={{ fontWeight: 700 }}>{p.title}</p>
                        <p className="small muted">{p.text}</p>
                        <div style={{ marginTop: 6 }}>
                          <Button size="sm" variant="secondary" iconRight={<ArrowRight size={14} aria-hidden />} onClick={() => nav(p.to)}>
                            {p.cta}
                          </Button>
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}
          </Card>
          <ProductsCard />
        </div>
        <div className="stack">
          <WalletCard />
          <Card title="Notificações">
            <NotificationList limit={5} />
          </Card>
        </div>
      </div>
    </Shell>
  );
}
