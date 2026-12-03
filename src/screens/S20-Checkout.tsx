// S20 · Checkout do comprador — substitui a página bloqueada do step 20 da referência.
// Igual em QUALQUER estado da carteira: a trava é do produtor, nunca do comprador. Nada em inglês.
import { useEffect, useState, type FormEvent } from 'react';
import { useParams } from 'react-router';
import { CheckCircle2, Copy, CreditCard, Loader2, Lock, Mail, QrCode, ShieldCheck } from 'lucide-react';
import { useApp } from '../state/store';
import type { PayMethod } from '../state/types';
import { formatBRL, maskCPF, onlyDigits } from '../state/money';
import { typeLabels } from '../state/status';
import { Card, KV } from '../ui/Card';
import { Button } from '../ui/Button';
import { Input, Select, focusFirstError } from '../ui/Input';
import { Modal } from '../ui/Modal';
import { Qr } from '../ui/QrMock';
import { Note } from '../ui/Note';

type Stage = 'form' | 'pix' | 'paid';

export function S20Checkout() {
  const { offerId } = useParams();
  const offers = useApp((s) => s.offers);
  const products = useApp((s) => s.products);
  const recordSale = useApp((s) => s.recordSale);
  const offer = offers.find((o) => o.id === offerId);
  const product = offer && products.find((p) => p.id === offer.productId);

  const [method, setMethod] = useState<Extract<PayMethod, 'pix' | 'cartao'>>('pix');
  const [f, setF] = useState({ nome: '', email: '', cpf: '', card: '', validade: '', cvv: '', parcelas: '1' });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [stage, setStage] = useState<Stage>('form');
  const [busy, setBusy] = useState(false);
  const [jaComprei, setJaComprei] = useState(false);
  const [order] = useState(() => String(Math.floor(100000 + Math.random() * 899999)));

  useEffect(() => {
    document.title = product ? `${product.name} · Checkout` : 'Checkout';
  }, [product]);

  // Pix: confirma sozinho depois de alguns segundos (simulado).
  useEffect(() => {
    if (stage !== 'pix' || !offer) return;
    const t = setTimeout(() => {
      recordSale({ offerId: offer.id, method: 'pix', buyerName: f.nome });
      setStage('paid');
    }, 3500);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stage]);

  if (!offer || !product) {
    return (
      <div className="checkout">
        <div className="checkout__grid" style={{ gridTemplateColumns: '1fr', maxWidth: 520 }}>
          <Card title="Não encontramos esta oferta">
            <p className="muted">Confira se o link está completo. Se o problema continuar, fale com quem enviou o link para você.</p>
          </Card>
        </div>
      </div>
    );
  }

  const set = (p: Partial<typeof f>) => setF((x) => ({ ...x, ...p }));
  const parcelas = Number(f.parcelas);

  const pay = (e: FormEvent) => {
    e.preventDefault();
    const err: Record<string, string> = {};
    if (f.nome.trim().split(' ').length < 2) err.nome = 'Escreva nome e sobrenome.';
    if (!/^\S+@\S+\.\S+$/.test(f.email)) err.email = 'Confira o e-mail. É para ele que enviamos seu acesso.';
    if (onlyDigits(f.cpf).length !== 11) err.cpf = 'O CPF tem 11 números.';
    if (method === 'cartao') {
      if (onlyDigits(f.card).length < 16) err.card = 'O número do cartão tem 16 dígitos.';
      if (!/^\d{2}\/\d{2}$/.test(f.validade)) err.validade = 'Use mês/ano, ex.: 08/29.';
      if (onlyDigits(f.cvv).length < 3) err.cvv = 'São os 3 números no verso.';
    }
    setErrors(err);
    if (Object.keys(err).length) return focusFirstError();
    if (method === 'pix') return setStage('pix');
    setBusy(true);
    setTimeout(() => {
      recordSale({ offerId: offer.id, method: 'cartao', buyerName: f.nome });
      setBusy(false);
      setStage('paid');
    }, 1200);
  };

  const summary = (
    <Card tight className="checkout__summary">
      <div className="row" style={{ alignItems: 'flex-start' }}>
        <div className="avatar" aria-hidden>
          {product.name.charAt(0).toUpperCase()}
        </div>
        <div className="grow">
          <p style={{ fontWeight: 700 }}>{product.name}</p>
          <p className="small muted">{offer.name}</p>
        </div>
      </div>
      <div style={{ marginTop: 12 }}>
        <KV
          rows={[
            { label: offer.modalidade === 'assinatura' ? `Assinatura ${offer.periodicidade === 'anual' ? 'anual' : 'mensal'}` : 'Pagamento único', value: formatBRL(offer.price) },
            ...(method === 'cartao' && parcelas > 1 ? [{ label: 'Parcelamento', value: `${parcelas}x de ${formatBRL(offer.price / parcelas)}` }] : []),
            { label: 'Total', value: formatBRL(offer.price), total: true },
          ]}
        />
      </div>
      <p className="small muted row" style={{ gap: 6, marginTop: 8 }}>
        <ShieldCheck size={14} aria-hidden /> Pagamento seguro e acesso enviado na hora para o seu e-mail.
      </p>
    </Card>
  );

  return (
    <div className="checkout">
      <header className="checkout__top">
        <div className="checkout__top-inner">
          <span className="row" style={{ gap: 6, fontWeight: 700 }}>
            <Lock size={16} aria-hidden /> Checkout seguro
          </span>
          <button type="button" className="link-btn" onClick={() => setJaComprei(true)}>
            Já comprei
          </button>
        </div>
      </header>

      <main className="checkout__grid" id="conteudo">
        {stage === 'paid' ? (
          <Card>
            <div className="stack" style={{ alignItems: 'flex-start' }} role="status">
              <span className="icon-tile icon-tile--green icon-tile--lg">
                <CheckCircle2 size={28} aria-hidden />
              </span>
              <h1 className="page-title">Pagamento confirmado</h1>
              <p style={{ fontSize: 17 }}>
                <strong>Acesso liberado.</strong>{' '}
                {product.type === 'somente_checkout'
                  ? `Enviamos a confirmação para ${f.email}. O produtor entrega o produto por lá.`
                  : `Enviamos o acesso de ${typeLabels[product.type]} para ${f.email}.`}
              </p>
              <KV
                rows={[
                  { label: 'Pedido', value: `#${order}` },
                  { label: 'Produto', value: product.name },
                  { label: 'Pago com', value: method === 'pix' ? 'Pix' : `Cartão${parcelas > 1 ? ` em ${parcelas}x` : ''}` },
                  { label: 'Valor', value: formatBRL(offer.price) },
                ]}
              />
              <p className="small muted row" style={{ gap: 6 }}>
                <Mail size={14} aria-hidden /> Não chegou? Confira o spam ou use "Já comprei", no topo.
              </p>
              {product.type !== 'somente_checkout' && <Button>Acessar meu conteúdo</Button>}
            </div>
          </Card>
        ) : stage === 'pix' ? (
          <Card title="Pague com Pix">
            <div className="stack" style={{ alignItems: 'center', textAlign: 'center' }}>
              <Qr seed={offer.price} label="QR code Pix ilustrativo" />
              <p className="value">{formatBRL(offer.price)}</p>
              <Button variant="secondary" size="sm" icon={<Copy size={16} aria-hidden />}>
                Copiar código Pix
              </Button>
              <p className="row muted" style={{ gap: 8 }} role="status">
                <Loader2 size={16} className="spin" aria-hidden /> Aguardando o pagamento… (no protótipo, confirma sozinho)
              </p>
            </div>
          </Card>
        ) : (
          <form className="stack" onSubmit={pay} noValidate>
            <div className="row" style={{ gap: 10 }}>
              <h1 className="page-title" style={{ fontSize: 24 }}>
                Finalize sua compra
              </h1>
              <Note code="A19">Checkout funcional em qualquer estado da carteira, sem "não está aceitando compras" e sem inglês.</Note>
            </div>
            <Card title="Seus dados">
              <div className="stack">
                <Input label="Nome completo" autoComplete="name" value={f.nome} onChange={(e) => set({ nome: e.target.value })} error={errors.nome} />
                <Input label="E-mail" type="email" autoComplete="email" value={f.email} onChange={(e) => set({ email: e.target.value })} error={errors.email} hint="Enviamos o acesso para este e-mail." />
                <Input label="CPF" inputMode="numeric" value={f.cpf} onChange={(e) => set({ cpf: maskCPF(e.target.value) })} error={errors.cpf} placeholder="000.000.000-00" />
              </div>
            </Card>
            <Card title="Pagamento">
              <div className="stack">
                <div className="seg" role="radiogroup" aria-label="Forma de pagamento">
                  {(['pix', 'cartao'] as const).map((m) => (
                    <button
                      key={m}
                      type="button"
                      role="radio"
                      aria-checked={method === m}
                      className={`radio-card ${method === m ? 'radio-card--checked' : ''}`}
                      onClick={() => setMethod(m)}
                      style={{ alignItems: 'center' }}
                    >
                      {m === 'pix' ? <QrCode size={18} aria-hidden /> : <CreditCard size={18} aria-hidden />}
                      <span className="radio-card__title">{m === 'pix' ? 'Pix' : 'Cartão'}</span>
                    </button>
                  ))}
                </div>
                {method === 'pix' ? (
                  <p className="muted small">Aprovação na hora. O código Pix aparece depois de tocar em "Pagar".</p>
                ) : (
                  <>
                    <Input label="Número do cartão" inputMode="numeric" autoComplete="cc-number" value={f.card} onChange={(e) => set({ card: onlyDigits(e.target.value).slice(0, 16).replace(/(\d{4})(?=\d)/g, '$1 ') })} error={errors.card} placeholder="0000 0000 0000 0000" />
                    <div className="grid-2">
                      <Input label="Validade" inputMode="numeric" autoComplete="cc-exp" value={f.validade} onChange={(e) => set({ validade: onlyDigits(e.target.value).slice(0, 4).replace(/(\d{2})(\d)/, '$1/$2') })} error={errors.validade} placeholder="mm/aa" />
                      <Input label="CVV" inputMode="numeric" autoComplete="cc-csc" value={f.cvv} onChange={(e) => set({ cvv: onlyDigits(e.target.value).slice(0, 4) })} error={errors.cvv} placeholder="123" />
                    </div>
                    {offer.modalidade === 'unico' && offer.parcelasMax > 1 && (
                      <Select label="Parcelas" value={f.parcelas} onChange={(e) => set({ parcelas: e.target.value })}>
                        {Array.from({ length: offer.parcelasMax }, (_, i) => i + 1).map((n) => (
                          <option key={n} value={n}>
                            {n}x de {formatBRL(offer.price / n)}
                          </option>
                        ))}
                      </Select>
                    )}
                  </>
                )}
                <Button type="submit" size="lg" block disabled={busy} aria-busy={busy}>
                  {busy ? 'Processando…' : `Pagar ${formatBRL(offer.price)}`}
                </Button>
              </div>
            </Card>
          </form>
        )}
        {summary}
      </main>

      <footer className="checkout__foot">
        Venda seu produto digital com a <strong>Lastlink</strong>
      </footer>

      <Modal
        open={jaComprei}
        onClose={() => setJaComprei(false)}
        title="Já comprei"
        footer={
          <Button size="sm" onClick={() => setJaComprei(false)}>
            Entendi
          </Button>
        }
      >
        <p className="muted">Enviamos o acesso para o e-mail usado na compra, logo depois da confirmação. Não achou? Procure na caixa de spam ou promoções. Se mesmo assim não encontrar, fale com quem vendeu o produto.</p>
      </Modal>
    </div>
  );
}
