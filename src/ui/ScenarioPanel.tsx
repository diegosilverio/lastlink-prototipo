import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router';
import { FlaskConical, History, MessageSquare, RotateCcw, ShoppingCart, BadgeCheck, X } from 'lucide-react';
import { useApp, emptyOfferDraft } from '../state/store';
import { screenForPath, screens } from '../state/reference';
import { typeLabels } from '../state/status';
import { parseBRL } from '../state/money';
import type { PayMethod, ProductType, WalletStatus } from '../state/types';
import { ComoEraDrawer } from './ComoEra';

const walletOptions: { v: WalletStatus; l: string }[] = [
  { v: 'nao_iniciada', l: 'Não iniciada' },
  { v: 'em_andamento', l: 'Em andamento' },
  { v: 'em_analise', l: 'Em análise' },
  { v: 'aprovada', l: 'Aprovada' },
  { v: 'recusada', l: 'Recusada' },
];

const order = screens.map((s) => s.id);
const idx = (id: string) => order.indexOf(id);

/** Garante os dados mínimos para abrir uma tela pelo "Ir para o step…". Devolve a rota concreta. */
function prepareFor(id: string): string {
  const st = useApp.getState();
  if (idx(id) >= idx('S02') && !st.account) st.setAccount({ name: 'Ana Souza', email: 'ana@exemplo.com', method: 'google' });
  if (idx(id) >= idx('S06') && !st.profile.perfil) st.setProfile({ perfil: 'produtor', jaVende: false, faturamento: 'zero' });
  if (idx(id) >= idx('S08A') && !useApp.getState().productType) st.setProductType('somente_checkout');
  if (['S08', 'S09', 'S10', 'S11', 'S12', 'S13'].includes(id)) {
    const page = ({ S08: 'titular', S09: 'dados', S10: 'endereco', S11: 'documento', S12: 'envio', S13: 'selfie' } as const)[id as 'S08'];
    st.updateWallet({ status: 'em_andamento', page });
  }
  if (id === 'S14' && !['em_analise', 'aprovada'].includes(useApp.getState().wallet.status)) st.submitWallet();
  let product = useApp.getState().products.at(-1);
  if (idx(id) >= idx('S16') && id !== 'S21' && !product) {
    product = st.createProduct({ name: 'Mentoria Express', description: '', hasImage: false }, useApp.getState().productType ?? 'somente_checkout');
  }
  let offer = product && useApp.getState().offers.find((o) => o.productId === product!.id);
  if (['S18', 'S19', 'S20'].includes(id) && product && !offer) {
    offer = st.createOffer(product.id, { ...emptyOfferDraft(), name: 'Oferta principal', modalidade: 'unico' }, 197);
  }
  if (id === 'S21') st.completeOnboarding();
  const s = screens.find((x) => x.id === id)!;
  return s.path.replace(':id', product?.id ?? '').replace(':offerId', offer?.id ?? '');
}

export function ScenarioPanel() {
  const [open, setOpen] = useState(false);
  const [comoEra, setComoEra] = useState(false);
  const [method, setMethod] = useState<PayMethod>('pix');
  const [amount, setAmount] = useState('');
  const [msg, setMsg] = useState('');
  const s = useApp();
  const nav = useNavigate();
  const { pathname } = useLocation();
  const screen = screenForPath(pathname);
  const offer = s.offers.at(-1);

  const flash = (m: string) => {
    setMsg(m);
    setTimeout(() => setMsg(''), 2500);
  };

  return (
    <>
      <button type="button" className="scenario-fab" onClick={() => setOpen((v) => !v)} aria-expanded={open} aria-controls="cenario">
        <FlaskConical size={16} aria-hidden /> Cenário {screen && <span className="muted">· {screen.id}</span>}
      </button>
      {open && (
        <div className="scenario" id="cenario" role="dialog" aria-label="Painel de cenário da demonstração">
          <div className="row-between">
            <p style={{ fontWeight: 700 }}>Cenário da demo</p>
            <button type="button" className="icon-btn" onClick={() => setOpen(false)} aria-label="Fechar painel de cenário">
              <X size={18} aria-hidden />
            </button>
          </div>

          <div className="row wrap" style={{ gap: 8 }}>
            <button type="button" className="btn btn--secondary btn--sm" onClick={() => setComoEra(true)} disabled={!screen}>
              <History size={16} aria-hidden /> Como era
            </button>
            <button type="button" className="btn btn--secondary btn--sm" aria-pressed={s.annotations} onClick={s.toggleAnnotations}>
              <MessageSquare size={16} aria-hidden /> {s.annotations ? 'Ocultar anotações' : 'Mostrar anotações'}
            </button>
          </div>

          <section>
            <h3>Carteira</h3>
            <div className="chips" role="group" aria-label="Estado da carteira">
              {walletOptions.map((o) => (
                <button key={o.v} type="button" className="chip" aria-pressed={s.wallet.status === o.v} onClick={() => s.setWalletStatus(o.v)}>
                  {o.l}
                </button>
              ))}
            </div>
            <button
              type="button"
              className="btn btn--primary btn--sm btn--block"
              style={{ marginTop: 8 }}
              onClick={() => {
                s.approveWallet();
                flash('Carteira aprovada.');
              }}
              disabled={s.wallet.status === 'aprovada'}
            >
              <BadgeCheck size={16} aria-hidden /> Aprovar carteira agora
            </button>
          </section>

          <section>
            <h3>Simular venda</h3>
            {offer ? (
              <div className="stack-sm">
                <div className="chips" role="group" aria-label="Meio de pagamento">
                  {(['pix', 'cartao', 'boleto'] as PayMethod[]).map((m) => (
                    <button key={m} type="button" className="chip" aria-pressed={method === m} onClick={() => setMethod(m)}>
                      {m === 'pix' ? 'Pix' : m === 'cartao' ? 'Cartão' : 'Boleto'}
                    </button>
                  ))}
                </div>
                <label className="small muted" htmlFor="sim-valor">
                  Valor (vazio = preço da oferta)
                </label>
                <input id="sim-valor" inputMode="decimal" placeholder={String(offer.price).replace('.', ',')} value={amount} onChange={(e) => setAmount(e.target.value)} />
                <button
                  type="button"
                  className="btn btn--secondary btn--sm"
                  onClick={() => {
                    const v = parseBRL(amount);
                    s.recordSale({ offerId: offer.id, method, amount: Number.isFinite(v) && v > 0 ? v : undefined });
                  }}
                >
                  <ShoppingCart size={16} aria-hidden /> Simular venda
                </button>
              </div>
            ) : (
              <p className="small muted">Crie uma oferta para simular vendas.</p>
            )}
          </section>

          <section>
            <h3>Perfil e produto</h3>
            <div className="stack-sm">
              <label className="small muted" htmlFor="sim-tipo">
                Tipo de produto
              </label>
              <select id="sim-tipo" value={s.productType ?? ''} onChange={(e) => s.setProductType(e.target.value as ProductType)}>
                <option value="" disabled>
                  Escolher…
                </option>
                {Object.entries(typeLabels).map(([k, l]) => (
                  <option key={k} value={k}>
                    {l}
                  </option>
                ))}
              </select>
              <div className="chips" role="group" aria-label="Já vende em outra plataforma">
                <span className="small muted" style={{ alignSelf: 'center' }}>
                  Já vende em outra plataforma?
                </span>
                <button type="button" className="chip" aria-pressed={s.profile.jaVende === true} onClick={() => s.setProfile({ jaVende: true })}>
                  Sim
                </button>
                <button type="button" className="chip" aria-pressed={s.profile.jaVende === false} onClick={() => s.setProfile({ jaVende: false, atalhoSoLink: false })}>
                  Não
                </button>
              </div>
            </div>
          </section>

          <section>
            <h3>Ir para o step…</h3>
            <select
              aria-label="Ir para o step"
              value=""
              onChange={(e) => {
                if (!e.target.value) return;
                nav(prepareFor(e.target.value));
              }}
            >
              <option value="">Escolher tela…</option>
              {screens.map((x) => (
                <option key={x.id} value={x.id}>
                  {x.id} · {x.label}
                  {x.ref.length ? ` (ref. ${x.ref.join(', ')})` : ''}
                </option>
              ))}
            </select>
          </section>

          <button
            type="button"
            className="btn btn--danger btn--sm"
            onClick={() => {
              s.reset();
              setOpen(false);
              nav('/');
            }}
          >
            <RotateCcw size={16} aria-hidden /> Resetar protótipo
          </button>
          <p className="small" role="status" style={{ minHeight: 20, color: 'var(--success-text)' }}>
            {msg}
          </p>
        </div>
      )}
      <ComoEraDrawer open={comoEra} onClose={() => setComoEra(false)} screen={screen} />
    </>
  );
}
