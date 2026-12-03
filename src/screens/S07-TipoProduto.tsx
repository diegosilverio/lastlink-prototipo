// S07 · O que você vai vender — substitui o step 7 da referência. Etapa 3 de 7.
import { useState } from 'react';
import { useNavigate } from 'react-router';
import { AtSign, CalendarDays, CreditCard, FileDown, Gamepad2, GraduationCap, MessageCircle, Send, Sparkles, Truck } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { useApp } from '../state/store';
import type { ProductType } from '../state/types';
import { assistedTypes, typeDelivery, typeLabels } from '../state/status';
import { Shell } from '../ui/Shell';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import { Card } from '../ui/Card';
import { RadioGroup } from '../ui/Radio';
import { Note } from '../ui/Note';

const types: { id: ProductType; icon: LucideIcon; desc: string }[] = [
  { id: 'membros', icon: GraduationCap, desc: 'Cursos e aulas em vídeo' },
  { id: 'eventos', icon: CalendarDays, desc: 'Ingressos para eventos presenciais ou online' },
  { id: 'arquivos', icon: FileDown, desc: 'E-books, planilhas e materiais' },
  { id: 'telegram', icon: Send, desc: 'Grupos e canais pagos' },
  { id: 'instagram', icon: AtSign, desc: 'Perfil privado ou Close Friends' },
  { id: 'whatsapp', icon: MessageCircle, desc: 'Comunidades e grupos pagos' },
  { id: 'discord', icon: Gamepad2, desc: 'Servidores e cargos pagos' },
  { id: 'somente_checkout', icon: CreditCard, desc: 'Você já entrega por fora e só precisa cobrar' },
];

export function S07TipoProduto() {
  const nav = useNavigate();
  const s = useApp();
  const [error, setError] = useState('');
  const suggested: ProductType = s.profile.atalhoSoLink || s.profile.jaVende ? 'somente_checkout' : 'membros';

  const next = () => {
    if (!s.productType) {
      setError('Escolha um tipo para continuar. Você pode mudar depois, enquanto não criar a oferta.');
      document.getElementById('tipo-grid')?.querySelector<HTMLElement>('button')?.focus();
      return;
    }
    const w = s.wallet.status;
    nav(w === 'nao_iniciada' || w === 'em_andamento' ? '/recebimento' : s.products.length ? `/produto/${s.products.at(-1)!.id}` : '/produto/novo');
  };

  return (
    <Shell step={3} back="/boas-vindas">
      <div>
        <h1 className="page-title">O que você vai vender?</h1>
        <p className="page-sub">Cada tipo muda como o comprador recebe o que comprou.</p>
      </div>
      <div className="type-grid" id="tipo-grid" role="group" aria-label="Tipos de produto" aria-describedby={error ? 'tipo-erro' : undefined}>
        {types.map((t) => {
          const selected = s.productType === t.id;
          return (
            <button
              key={t.id}
              type="button"
              className={`type-card ${selected ? 'type-card--selected' : ''}`}
              aria-pressed={selected}
              onClick={() => {
                s.setProductType(t.id);
                setError('');
              }}
            >
              <span className="row-between" style={{ alignItems: 'flex-start' }}>
                <span className={`icon-tile ${selected ? 'icon-tile--green' : ''}`}>
                  <t.icon size={20} aria-hidden />
                </span>
                <span className="row wrap" style={{ gap: 6, justifyContent: 'flex-end' }}>
                  {suggested === t.id && (
                    <Badge tone="dark" icon={<Sparkles size={12} aria-hidden />}>
                      Sugerido para você
                    </Badge>
                  )}
                  {assistedTypes.includes(t.id) && <Badge tone="info" noIcon>Assistida</Badge>}
                </span>
              </span>
              <span className="card-title">{typeLabels[t.id]}</span>
              <span className="small muted">{t.desc}</span>
              <span className="type-card__deliver">
                <Truck size={14} aria-hidden style={{ marginTop: 3, flexShrink: 0 }} />
                <span>
                  <strong>Comprador:</strong> {typeDelivery[t.id].charAt(0).toLowerCase() + typeDelivery[t.id].slice(1)}
                  {assistedTypes.includes(t.id) && '. Configuração assistida: nosso time deixa tudo pronto em até 2 dias úteis.'}
                </span>
              </span>
            </button>
          );
        })}
      </div>
      {error && (
        <p className="field__error" id="tipo-erro" role="alert">
          {error}
        </p>
      )}
      <p className="small muted row" style={{ gap: 6 }}>
        <Note code="A12">A resposta "já vende" do Sobre você vira a sugestão de tipo.</Note>
        {s.profile.jaVende ? 'Sugerimos Somente checkout porque você já vende e tem onde entregar.' : 'Sugerimos Área de membros porque é sua primeira venda: a entrega fica toda aqui.'}
      </p>

      <Card title="Você já tem o conteúdo pronto?">
        <RadioGroup<'sim' | 'parcial' | 'nao'>
          legend="Você já tem o conteúdo pronto?"
          hideLegend
          legendHint="Para que serve: se ainda não tem, você pode criar a oferta e vender em pré-venda."
          name="conteudo"
          row
          value={s.conteudoPronto}
          onChange={s.setConteudoPronto}
          options={[
            { value: 'sim', label: 'Sim, está pronto' },
            { value: 'parcial', label: 'Em parte' },
            { value: 'nao', label: 'Ainda não' },
          ]}
        />
      </Card>

      <Button size="lg" block onClick={next}>
        Continuar{s.productType ? ` com ${typeLabels[s.productType]}` : ''}
      </Button>
    </Shell>
  );
}
