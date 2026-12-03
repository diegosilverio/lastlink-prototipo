// S14 · Carteira em análise — substitui o step 14 da referência ("6 de 6", botão "Finalizar"). Etapa 4 de 7.
import { useNavigate } from 'react-router';
import { Bell, CheckCircle2, Clock } from 'lucide-react';
import { useApp } from '../state/store';
import { walletDeadline, walletStatusMeta } from '../state/status';
import { Shell } from '../ui/Shell';
import { Card, KV } from '../ui/Card';
import { Button } from '../ui/Button';
import { SubProgress } from '../ui/Stepper';
import { Badge } from '../ui/Badge';
import { Note } from '../ui/Note';

export function S14CarteiraEnviada() {
  const nav = useNavigate();
  const w = useApp((s) => s.wallet);
  const products = useApp((s) => s.products);
  const meta = walletStatusMeta[w.status];
  const product = products.at(-1);

  return (
    <Shell step={4}>
      <SubProgress label="Carteira" current={6} total={6} />
      <Card>
        <div className="stack" style={{ alignItems: 'flex-start' }}>
          <span className="icon-tile icon-tile--green icon-tile--lg">
            <CheckCircle2 size={28} aria-hidden />
          </span>
          <div>
            <h1 className="page-title">{w.status === 'aprovada' ? 'Carteira aprovada' : 'Carteira em análise'}</h1>
            <p className="value row" style={{ gap: 8, marginTop: 8, fontSize: 16 }}>
              <Clock size={18} aria-hidden /> Prazo: até 3 dias úteis
            </p>
            <p className="muted">Até {walletDeadline(w)}. Normalmente sai antes.</p>
          </div>
          <p style={{ fontSize: 15 }} className="row wrap">
            <span>
              Enquanto isso, crie seu produto e sua oferta: <strong>você já pode vender.</strong>
            </span>
            <Note code="A13">A espera da análise não trava o produtor: ele segue para o produto e já vende.</Note>
          </p>
        </div>
      </Card>
      <Card title="Resumo">
        <KV
          rows={[
            { label: 'Carteira', value: w.nome || 'Minha carteira' },
            { label: 'Titular', value: w.tipoPessoa === 'pj' ? 'Pessoa jurídica' : 'Pessoa física' },
            { label: 'Documento', value: (w.docTipo ?? 'rg').toUpperCase() + ' + selfie' },
            { label: 'Status', value: <Badge tone={meta.tone}>{meta.label}</Badge> },
          ]}
        />
        <p className="small muted row" style={{ gap: 6, marginTop: 12 }}>
          <Bell size={14} aria-hidden /> Avisamos por e-mail e aqui no painel assim que for aprovada.
        </p>
      </Card>
      <Button size="lg" block onClick={() => nav(product ? `/produto/${product.id}` : '/produto/novo')}>
        {product ? 'Voltar para meu produto' : 'Criar meu produto'}
      </Button>
    </Shell>
  );
}
