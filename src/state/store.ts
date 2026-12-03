import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type {
  Account,
  AppNotification,
  Offer,
  OfferDraft,
  PayMethod,
  Product,
  ProductDraft,
  ProductType,
  Profile,
  Sale,
  Wallet,
  WalletStatus,
} from './types';
import { addBusinessDays, addDays, fee, formatBRL, parseBRL, round2, slugify, uid } from './money';

export const STORAGE_KEY = 'lastlink-prototipo-v1';

export const emptyWallet = (): Wallet => ({
  status: 'nao_iniciada',
  page: 'titular',
  adiada: false,
  nome: '',
  tipoPessoa: null,
  titularConfirmado: false,
  nomeCompleto: '',
  cpf: '',
  nascimento: '',
  cnpj: '',
  razaoSocial: '',
  pep: null,
  cep: '',
  rua: '',
  numero: '',
  complemento: '',
  bairro: '',
  cidade: '',
  uf: '',
  docTipo: null,
  docFrente: false,
  docVerso: false,
  selfie: false,
});

export const emptyOfferDraft = (): OfferDraft => ({
  name: '',
  price: '',
  modalidade: null, // nada irreversível pré-marcado
  periodicidade: 'mensal',
  parcelasMax: 12,
  usd: false, // moedas extras desligadas
  eur: false,
  priceUsd: '',
  priceEur: '',
  cupons: false,
  orderBump: false,
  afiliados: false,
});

interface Data {
  account: Account | null;
  profile: Profile;
  productType: ProductType | null;
  conteudoPronto: 'sim' | 'parcial' | 'nao' | null;
  wallet: Wallet;
  products: Product[];
  offers: Offer[];
  sales: Sale[];
  notifications: AppNotification[];
  drafts: { product: ProductDraft | null; offers: Record<string, OfferDraft> };
  lastRoute: string | null;
  onboardingDone: boolean;
  annotations: boolean;
}

interface Actions {
  setAccount: (a: Account) => void;
  setProfile: (p: Partial<Profile>) => void;
  setProductType: (t: ProductType) => void;
  setConteudoPronto: (v: Data['conteudoPronto']) => void;
  updateWallet: (p: Partial<Wallet>) => void;
  submitWallet: () => void;
  approveWallet: () => void;
  setWalletStatus: (s: WalletStatus) => void;
  saveProductDraft: (d: ProductDraft | null) => void;
  createProduct: (d: ProductDraft, type: ProductType) => Product;
  deleteProduct: (id: string) => void;
  saveOfferDraft: (productId: string, d: OfferDraft | null) => void;
  createOffer: (productId: string, d: OfferDraft, price: number) => Offer;
  recordSale: (input: { offerId: string; method: PayMethod; amount?: number; buyerName?: string }) => Sale | null;
  markNotificationsRead: () => void;
  setLastRoute: (r: string) => void;
  completeOnboarding: () => void;
  toggleAnnotations: () => void;
  reset: () => void;
}

export type AppState = Data & Actions;

const initial = (): Data => ({
  account: null,
  profile: { perfil: null, jaVende: null, atalhoSoLink: false, faturamento: null, whatsapp: '' },
  productType: null,
  conteudoPronto: null,
  wallet: emptyWallet(),
  products: [],
  offers: [],
  sales: [],
  notifications: [],
  drafts: { product: null, offers: {} },
  lastRoute: null,
  onboardingDone: false,
  annotations: false,
});

const now = () => new Date().toISOString();

const notif = (n: Omit<AppNotification, 'id' | 'createdAt' | 'read'>): AppNotification => ({
  id: uid(),
  createdAt: now(),
  read: false,
  ...n,
});

/** Na aprovação, cada venda retida é liberada no prazo do meio de pagamento (FAQ da landing). */
function releaseDate(method: PayMethod, from = new Date()) {
  if (method === 'pix') return from.toISOString();
  if (method === 'boleto') return addBusinessDays(from, 2).toISOString();
  return addDays(from, 14).toISOString();
}

const BUYERS = ['Carla Mendes', 'João Pedro Lima', 'Fernanda Rocha', 'Rafael Nunes', 'Beatriz Alves', 'Lucas Martins'];

export const useApp = create<AppState>()(
  persist(
    (set, get) => ({
      ...initial(),

      setAccount: (account) => set({ account }),
      setProfile: (p) => set((s) => ({ profile: { ...s.profile, ...p } })),
      setProductType: (productType) => set({ productType }),
      setConteudoPronto: (conteudoPronto) => set({ conteudoPronto }),

      updateWallet: (p) =>
        set((s) => {
          const next = { ...s.wallet, ...p };
          // Qualquer dado preenchido tira a carteira de "não iniciada".
          if (s.wallet.status === 'nao_iniciada' && !p.status && p.adiada === undefined) next.status = 'em_andamento';
          return { wallet: next };
        }),

      submitWallet: () =>
        set((s) => ({
          wallet: { ...s.wallet, status: 'em_analise', page: 'enviada', enviadaEm: now(), motivoRecusa: undefined, adiada: false },
          notifications: [
            notif({
              kind: 'carteira_analise',
              title: 'Carteira em análise',
              body: 'Recebemos seus dados. A análise leva até 3 dias úteis. Você já pode vender enquanto isso.',
            }),
            ...s.notifications,
          ],
        })),

      approveWallet: () =>
        set((s) => {
          const at = new Date();
          const held = s.sales.filter((x) => x.status === 'retido');
          const total = round2(held.reduce((acc, x) => acc + x.net, 0));
          const sales = s.sales.map((x) =>
            x.status === 'retido' ? { ...x, status: 'liberado' as const, liberaEm: releaseDate(x.method, at) } : x,
          );
          return {
            wallet: { ...s.wallet, status: 'aprovada', aprovadaEm: at.toISOString(), motivoRecusa: undefined, adiada: false },
            sales,
            notifications: [
              notif({
                kind: 'carteira_aprovada',
                title: total > 0 ? `Carteira aprovada. ${formatBRL(total)} liberados.` : 'Carteira aprovada.',
                body:
                  total > 0
                    ? 'Pix cai na hora, boleto em cerca de 2 dias úteis e cartão em até 14 dias.'
                    : 'Daqui em diante, o dinheiro das suas vendas cai direto na sua carteira.',
                email: true,
              }),
              ...s.notifications,
            ],
          };
        }),

      setWalletStatus: (status) => {
        const s = get();
        if (status === 'aprovada') return get().approveWallet();
        if (status === 'em_analise') return get().submitWallet();
        if (status === 'recusada') {
          return set({
            wallet: {
              ...s.wallet,
              status: 'recusada',
              page: 'documento',
              docFrente: false,
              docVerso: false,
              motivoRecusa: 'A foto do documento ficou desfocada e não deu para ler o número do RG.',
            },
            notifications: [
              notif({
                kind: 'carteira_recusada',
                title: 'Precisamos que você corrija um dado da carteira',
                body: 'A foto do documento ficou desfocada. Envie uma nova foto para liberar seu saldo.',
                email: true,
              }),
              ...s.notifications,
            ],
          });
        }
        if (status === 'nao_iniciada') return set({ wallet: emptyWallet() });
        // em_andamento: volta para o passo atual (ou o primeiro) sem perder o preenchido
        set({ wallet: { ...s.wallet, status: 'em_andamento', page: s.wallet.page === 'enviada' ? 'documento' : s.wallet.page } });
      },

      saveProductDraft: (d) => set((s) => ({ drafts: { ...s.drafts, product: d } })),

      createProduct: (d, type) => {
        const p: Product = {
          id: uid(),
          name: d.name.trim(),
          type,
          description: d.description,
          hasImage: d.hasImage,
          createdAt: now(),
        };
        set((s) => ({ products: [...s.products, p], drafts: { ...s.drafts, product: null } }));
        return p;
      },

      deleteProduct: (id) =>
        set((s) => {
          const offers = { ...s.drafts.offers };
          delete offers[id];
          return {
            products: s.products.filter((p) => p.id !== id),
            offers: s.offers.filter((o) => o.productId !== id),
            drafts: { ...s.drafts, offers },
          };
        }),

      saveOfferDraft: (productId, d) =>
        set((s) => {
          const offers = { ...s.drafts.offers };
          if (d) offers[productId] = d;
          else delete offers[productId];
          return { drafts: { ...s.drafts, offers } };
        }),

      createOffer: (productId, d, price) => {
        const product = get().products.find((p) => p.id === productId);
        const o: Offer = {
          id: uid(),
          productId,
          name: d.name.trim(),
          price,
          modalidade: d.modalidade ?? 'unico',
          periodicidade: d.modalidade === 'assinatura' ? d.periodicidade : undefined,
          parcelasMax: d.parcelasMax,
          // Regra: salvou a oferta, o link fica ativo para vendas, qualquer que seja o estado da carteira.
          status: 'ativa',
          moedasExtras: { usd: d.usd, eur: d.eur },
          precosExtras: {
            usd: d.usd ? parseBRL(d.priceUsd ?? '') : undefined,
            eur: d.eur ? parseBRL(d.priceEur ?? '') : undefined,
          },
          slug: slugify(product?.name ?? d.name),
          createdAt: now(),
        };
        set((s) => {
          const offers = { ...s.drafts.offers };
          delete offers[productId];
          return { offers: [...s.offers, o], drafts: { ...s.drafts, offers } };
        });
        return o;
      },

      recordSale: ({ offerId, method, amount, buyerName }) => {
        const s = get();
        const offer = s.offers.find((o) => o.id === offerId);
        if (!offer) return null;
        const value = round2(amount ?? offer.price);
        const approved = s.wallet.status === 'aprovada';
        const sale: Sale = {
          id: uid(),
          offerId,
          productId: offer.productId,
          amount: value,
          net: fee(value).net,
          method,
          buyerName: buyerName || BUYERS[s.sales.length % BUYERS.length],
          createdAt: now(),
          status: approved ? 'liberado' : 'retido',
          liberaEm: approved ? releaseDate(method) : undefined,
        };
        const n = approved
          ? notif({ kind: 'venda', title: `Nova venda de ${formatBRL(value)}.`, body: `${sale.buyerName} comprou ${offer.name}.` })
          : notif({
              kind: 'venda_retida',
              title: `Nova venda de ${formatBRL(value)}. Valor retido até a carteira ser aprovada.`,
              body:
                s.wallet.status === 'recusada'
                  ? `${sale.buyerName} comprou ${offer.name}. Corrija os dados da carteira para liberar.`
                  : `${sale.buyerName} comprou ${offer.name}. O comprador já recebeu o acesso.`,
            });
        set({ sales: [sale, ...s.sales], notifications: [n, ...s.notifications] });
        return sale;
      },

      markNotificationsRead: () => set((s) => ({ notifications: s.notifications.map((n) => ({ ...n, read: true })) })),
      setLastRoute: (lastRoute) => set({ lastRoute }),
      completeOnboarding: () => set({ onboardingDone: true }),
      toggleAnnotations: () => set((s) => ({ annotations: !s.annotations })),
      reset: () => set(initial()),
    }),
    { name: STORAGE_KEY, version: 1 },
  ),
);

// O checkout aberto em outra aba grava a venda; esta aba re-hidrata e mostra o toast.
if (typeof window !== 'undefined') {
  window.addEventListener('storage', (e) => {
    if (e.key === STORAGE_KEY) useApp.persist.rehydrate();
  });
}
