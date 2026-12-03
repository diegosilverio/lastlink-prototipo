// S17 · Oferta simples com prévia ao vivo — substitui o step 17 da referência (formulário de 12 blocos). Etapa 6 de 7.
import { useEffect, useState, type FormEvent } from 'react';
import { useNavigate, useParams } from 'react-router';
import { ChevronDown, ChevronUp, CreditCard, Lock, QrCode, Repeat, ShieldCheck, Wallet } from 'lucide-react';
import { useApp, emptyOfferDraft } from '../state/store';
import type { Modalidade, OfferDraft } from '../state/types';
import { fee, formatBRL, formatEUR, formatUSD, parseBRL } from '../state/money';
import { Shell } from '../ui/Shell';
import { Card, KV } from '../ui/Card';
import { Button } from '../ui/Button';
import { Input, Select, focusFirstError } from '../ui/Input';
import { RadioGroup } from '../ui/Radio';
import { Toggle } from '../ui/Toggle';
import { Banner } from '../ui/Banner';
import { Modal } from '../ui/Modal';
import { LockBanner } from '../ui/LockBanner';
import { useToast } from '../ui/Toast';
import { Note } from '../ui/Note';
import { NotFound } from './ForaEscopo';

const modalidadeLabel: Record<Modalidade, string> = { unico: 'Pagamento único', assinatura: 'Assinatura' };

/** Mostra o valor digitado na moeda; sem valor válido, só o nome da moeda. */
function extraLabel(raw: string | undefined, fmt: (v: number) => string, name: string) {
  const v = parseBRL(raw ?? '');
  return Number.isFinite(v) && v > 0 ? fmt(v) : name;
}

function Preview({ productName, d, price }: { productName: string; d: OfferDraft; price: number }) {
  const valid = Number.isFinite(price) && price > 0;
  const shown = valid ? price : 0;
  const inst = d.modalidade !== 'assinatura' && d.parcelasMax > 1 && valid ? `ou até ${d.parcelasMax}x de ${formatBRL(shown / d.parcelasMax)}` : null;
  return (
    <div className="preview-frame" aria-label="Prévia do checkout" role="region">
      <div className="preview-frame__bar">
        <span className="preview-frame__dot" />
        <span className="preview-frame__dot" />
        <span className="preview-frame__dot" />
        <span style={{ marginLeft: 6 }}>pay.lastlink.com/…</span>
      </div>
      <div className="preview-frame__body stack">
        <div className="card card--tight row">
          <div className="avatar" aria-hidden>
            {productName.charAt(0).toUpperCase()}
          </div>
          <div className="grow">
            <p style={{ fontWeight: 700 }}>{productName}</p>
            <p className="small muted">{d.name || 'Nome da oferta'}</p>
          </div>
        </div>
        <div className="card card--tight stack-sm">
          <p className="value" style={{ fontSize: 26 }}>
            {formatBRL(shown)}
            {d.modalidade === 'assinatura' && <span className="small muted" style={{ fontWeight: 500 }}> /{d.periodicidade === 'anual' ? 'ano' : 'mês'}</span>}
          </p>
          {inst && <p className="small muted">{inst}</p>}
          {!d.modalidade && <p className="small muted">Modalidade ainda não escolhida</p>}
          <div className="seg">
            <span className="radio-card radio-card--checked" style={{ padding: '8px 10px', cursor: 'default' }}>
              <QrCode size={16} aria-hidden /> Pix
            </span>
            <span className="radio-card" style={{ padding: '8px 10px', cursor: 'default' }}>
              <CreditCard size={16} aria-hidden /> Cartão
            </span>
          </div>
          <div className="input-wrap" style={{ minHeight: 40 }} aria-hidden>
            <span className="small muted">Seu e-mail</span>
          </div>
          <span className="btn btn--primary btn--block" aria-hidden>
            Pagar {formatBRL(shown)}
          </span>
          <p className="small muted row" style={{ gap: 6, justifyContent: 'center' }}>
            <ShieldCheck size={14} aria-hidden /> Compra segura
          </p>
        </div>
        {(d.usd || d.eur) && (
          <p className="small muted">
            Também em:{' '}
            {[d.usd && extraLabel(d.priceUsd, formatUSD, 'dólar'), d.eur && extraLabel(d.priceEur, formatEUR, 'euro')].filter(Boolean).join(' e ')}
          </p>
        )}
      </div>
    </div>
  );
}

export function S17Oferta() {
  const { id } = useParams();
  const nav = useNavigate();
  const toast = useToast();
  const s = useApp();
  const product = s.products.find((p) => p.id === id);
  const [d, setD] = useState<OfferDraft>(() => (id && s.drafts.offers[id]) || emptyOfferDraft());
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [advanced, setAdvanced] = useState(false);
  const [confirm, setConfirm] = useState(false);
  const [tab, setTab] = useState<'form' | 'preview'>('form');
  const price = parseBRL(d.price);
  const f = fee(Number.isFinite(price) ? price : 0);

  // Rascunho automático a cada alteração.
  useEffect(() => {
    if (!id) return;
    const t = setTimeout(() => s.saveOfferDraft(id, d), 300);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [d, id]);

  if (!product) return <NotFound />;
  const set = (p: Partial<OfferDraft>) => {
    setD((x) => ({ ...x, ...p }));
    setErrors((e) => {
      const n = { ...e };
      Object.keys(p).forEach((k) => delete n[k]);
      return n;
    });
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const err: Record<string, string> = {};
    if (!d.name.trim()) err.name = 'Dê um nome à oferta (ex.: Oferta de lançamento). O comprador vê esse nome.';
    if (!Number.isFinite(price)) err.price = 'Escreva o preço, por exemplo 97,00.';
    else if (price < 5) err.price = 'O preço mínimo é R$ 5,00.';
    const usdPrice = parseBRL(d.priceUsd ?? '');
    const eurPrice = parseBRL(d.priceEur ?? '');
    if (d.usd && !(Number.isFinite(usdPrice) && usdPrice >= 1)) err.priceUsd = 'Escreva o preço em dólar, por exemplo 19,00 (mínimo US$ 1,00).';
    if (d.eur && !(Number.isFinite(eurPrice) && eurPrice >= 1)) err.priceEur = 'Escreva o preço em euro, por exemplo 17,00 (mínimo € 1,00).';
    if (err.priceUsd || err.priceEur) setAdvanced(true);
    if (!d.modalidade) err.modalidade = 'Escolha a modalidade: pagamento único ou assinatura.';
    setErrors(err);
    if (Object.keys(err).length) {
      setTab('form');
      return focusFirstError();
    }
    setConfirm(true);
  };

  const save = () => {
    const offer = s.createOffer(product.id, d, price);
    setConfirm(false);
    toast({ title: 'Oferta criada. Seu link já está vendendo.', body: `${offer.name} · ${formatBRL(offer.price)}` });
    nav(`/produto/${product.id}/ofertas`);
  };

  return (
    <Shell step={6} back={`/produto/${product.id}`} width="wide" title="Nova oferta">
      <div>
        <p className="eyebrow">{product.name}</p>
        <h1 className="page-title row wrap" style={{ gap: 10, marginTop: 4 }}>
          Crie sua oferta <Note code="A05">12 blocos viram 3 decisões. O resto fica em "Opções avançadas", recolhido.</Note>
        </h1>
        <p className="page-sub">Três decisões: nome, preço e modalidade. Ao salvar, seu link já começa a vender.</p>
      </div>
      <LockBanner phase="build" />

      <div className="tabs offer-tabs" role="tablist" aria-label="Formulário ou prévia">
        <button type="button" role="tab" className="tab" aria-selected={tab === 'form'} onClick={() => setTab('form')}>
          Formulário
        </button>
        <button type="button" role="tab" className="tab" aria-selected={tab === 'preview'} onClick={() => setTab('preview')}>
          Prévia do checkout
        </button>
      </div>

      <div className="offer-layout" data-tab={tab}>
        <form className="offer-form stack" onSubmit={submit} noValidate>
          <Card eyebrow="1 de 3" title="Nome da oferta">
            <Input
              label="Nome"
              placeholder="Ex.: Oferta de lançamento"
              value={d.name}
              onChange={(e) => set({ name: e.target.value })}
              error={errors.name}
              hint="Aparece no checkout, abaixo do nome do produto."
            />
          </Card>

          <Card eyebrow="2 de 3" title="Preço">
            <div className="stack">
              <Input label="Preço" prefix="R$" inputMode="decimal" placeholder="97,00" value={d.price} onChange={(e) => set({ price: e.target.value })} error={errors.price} />
              {d.modalidade !== 'assinatura' && (
                <Select label="Parcelamento no cartão" value={d.parcelasMax} onChange={(e) => set({ parcelasMax: Number(e.target.value) })} hint="Os juros do parcelamento são pagos pelo comprador.">
                  {[1, 2, 3, 6, 10, 12].map((n) => (
                    <option key={n} value={n}>
                      {n === 1 ? 'Só à vista' : `Até ${n}x`}
                      {Number.isFinite(price) && price > 0 && n > 1 ? ` de ${formatBRL(price / n)}` : ''}
                    </option>
                  ))}
                </Select>
              )}
              <div>
                <p className="field__label" style={{ marginBottom: 4 }}>
                  Simulação por venda
                </p>
                <div className="sim-table">
                  <KV
                    rows={[
                      { label: 'Venda', value: formatBRL(Number.isFinite(price) ? price : 0) },
                      { label: 'Taxa Lastlink (6,99%)', value: `− ${formatBRL(f.pct)}` },
                      { label: 'Taxa fixa', value: `− ${formatBRL(f.fixed)}` },
                      { label: 'Você recebe', value: <span className="text-green">{formatBRL(f.net)}</span>, total: true },
                    ]}
                  />
                </div>
              </div>
            </div>
          </Card>

          <Card
            eyebrow="3 de 3"
            title={
              <span className="row wrap" style={{ gap: 8 }}>
                Modalidade <Note code="A06">Nada pré-marcado; aviso visível antes de escolher e confirmação ao salvar.</Note>
              </span>
            }
          >
            <div className="stack">
              <Banner variant="warning" title="A modalidade não pode ser alterada depois de salvar.">
                Se quiser vender das duas formas, crie uma oferta para cada.
              </Banner>
              <RadioGroup<Modalidade>
                legend="Como o comprador paga?"
                name="modalidade"
                value={d.modalidade}
                onChange={(v) => set({ modalidade: v })}
                error={errors.modalidade}
                options={[
                  { value: 'unico', label: 'Pagamento único', description: 'Paga uma vez, à vista ou parcelado.', icon: <Wallet size={20} aria-hidden style={{ marginTop: 2 }} /> },
                  {
                    value: 'assinatura',
                    label: 'Assinatura',
                    description: 'Cobrança automática todo mês ou todo ano.',
                    icon: <Repeat size={20} aria-hidden style={{ marginTop: 2 }} />,
                  },
                ]}
              />
              {d.modalidade === 'assinatura' && (
                <Select label="Cobrança da assinatura" value={d.periodicidade} onChange={(e) => set({ periodicidade: e.target.value as 'mensal' | 'anual' })}>
                  <option value="mensal">Mensal</option>
                  <option value="anual">Anual</option>
                </Select>
              )}
            </div>
          </Card>

          <Card>
            <button type="button" className="toggle" aria-expanded={advanced} aria-controls="avancadas" onClick={() => setAdvanced((v) => !v)}>
              <span className="grow">
                <span className="card-title" style={{ display: 'block' }}>
                  Opções avançadas
                </span>
                <span className="small muted">Moedas, cupons, order bump e afiliados. Tudo desligado; você liga depois, se quiser.</span>
              </span>
              {advanced ? <ChevronUp size={20} aria-hidden /> : <ChevronDown size={20} aria-hidden />}
            </button>
            {advanced && (
              <div id="avancadas" className="stack-sm" style={{ marginTop: 8, borderTop: '1px solid var(--border-subtle)', paddingTop: 8 }}>
                <Toggle label="Vender também em dólar" description="Para compradores fora do Brasil." checked={d.usd} onChange={(v) => set({ usd: v, ...(v ? {} : { priceUsd: '' }) })} />
                {d.usd && (
                  <div className="currency-extra">
                    <Input
                      label="Preço em dólar"
                      prefix="US$"
                      inputMode="decimal"
                      placeholder="19,00"
                      value={d.priceUsd ?? ''}
                      onChange={(e) => set({ priceUsd: e.target.value })}
                      error={errors.priceUsd}
                      hint="É o valor que o comprador vê quando paga em dólar."
                    />
                  </div>
                )}
                <Toggle label="Vender também em euro" description="Para compradores fora do Brasil." checked={d.eur} onChange={(v) => set({ eur: v, ...(v ? {} : { priceEur: '' }) })} />
                {d.eur && (
                  <div className="currency-extra">
                    <Input
                      label="Preço em euro"
                      prefix="€"
                      inputMode="decimal"
                      placeholder="17,00"
                      value={d.priceEur ?? ''}
                      onChange={(e) => set({ priceEur: e.target.value })}
                      error={errors.priceEur}
                      hint="É o valor que o comprador vê quando paga em euro."
                    />
                  </div>
                )}
                <Toggle label="Cupons de desconto" description="Fora do escopo do protótipo." checked={d.cupons} onChange={(v) => set({ cupons: v })} />
                <Toggle label="Order bump" description="Oferta extra no checkout. Fora do escopo do protótipo." checked={d.orderBump} onChange={(v) => set({ orderBump: v })} />
                <Toggle label="Programa de afiliados" description="Fora do escopo do protótipo." checked={d.afiliados} onChange={(v) => set({ afiliados: v })} />
              </div>
            )}
          </Card>

          <Button type="submit" size="lg" block>
            Salvar e começar a vender
          </Button>
          <p className="small muted" style={{ textAlign: 'center' }}>
            Rascunho salvo automaticamente.
          </p>
        </form>

        <aside className="offer-preview stack-sm" aria-label="Prévia ao vivo">
          <p className="eyebrow row" style={{ gap: 8 }}>
            Prévia do checkout · atualiza enquanto você digita <Note code="HUB" right>Prévia ao vivo, como a Hubla.</Note>
          </p>
          <Preview productName={product.name} d={d} price={price} />
        </aside>
      </div>

      <Modal
        open={confirm}
        onClose={() => setConfirm(false)}
        title="Confirme a modalidade"
        footer={
          <>
            <Button variant="secondary" onClick={() => setConfirm(false)}>
              Revisar
            </Button>
            <Button onClick={save}>Confirmar e salvar</Button>
          </>
        }
      >
        <div className="stack">
          <KV
            rows={[
              { label: 'Oferta', value: d.name },
              { label: 'Preço', value: formatBRL(price) + (d.modalidade === 'assinatura' ? (d.periodicidade === 'anual' ? ' /ano' : ' /mês') : '') },
              ...(d.usd ? [{ label: 'Preço em dólar', value: formatUSD(parseBRL(d.priceUsd ?? '')) }] : []),
              ...(d.eur ? [{ label: 'Preço em euro', value: formatEUR(parseBRL(d.priceEur ?? '')) }] : []),
              { label: 'Modalidade', value: d.modalidade ? modalidadeLabel[d.modalidade] : '' },
              { label: 'Você recebe por venda', value: formatBRL(f.net), total: true },
            ]}
          />
          <p className="row" style={{ gap: 8, alignItems: 'flex-start', color: 'var(--warning-text)', fontWeight: 500 }}>
            <Lock size={16} aria-hidden style={{ marginTop: 3, flexShrink: 0 }} />
            Depois de salvar, a modalidade "{d.modalidade ? modalidadeLabel[d.modalidade] : ''}" não pode ser alterada. Nome e preço você muda quando quiser.
          </p>
        </div>
      </Modal>
    </Shell>
  );
}
