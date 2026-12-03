export type WalletStatus = 'nao_iniciada' | 'em_andamento' | 'em_analise' | 'aprovada' | 'recusada';
export type ProductType =
  | 'membros'
  | 'eventos'
  | 'arquivos'
  | 'telegram'
  | 'instagram'
  | 'whatsapp'
  | 'discord'
  | 'somente_checkout';
export type OfferStatus = 'rascunho' | 'ativa';
/** Calculado só em getProductStatus() (state/status.ts). */
export type ProductStatus = 'rascunho' | 'vendendo_recebimento_pendente' | 'vendendo';

export type Perfil = 'produtor' | 'coprodutor' | 'afiliado';
export type Faturamento = 'zero' | 'ate5' | '5a30' | 'acima30';
export type PayMethod = 'pix' | 'cartao' | 'boleto';
export type Modalidade = 'unico' | 'assinatura';
export type WalletPage = 'titular' | 'dados' | 'endereco' | 'documento' | 'envio' | 'selfie' | 'enviada';

export interface Account {
  name: string;
  email: string;
  method: 'google' | 'email';
}

export interface Profile {
  perfil: Perfil | null;
  jaVende: boolean | null;
  atalhoSoLink: boolean;
  faturamento: Faturamento | null;
  whatsapp: string;
}

export interface Wallet {
  status: WalletStatus;
  page: WalletPage;
  adiada: boolean;
  nome: string;
  tipoPessoa: 'pf' | 'pj' | null;
  titularConfirmado: boolean;
  nomeCompleto: string;
  cpf: string;
  nascimento: string;
  cnpj: string;
  razaoSocial: string;
  pep: 'sim' | 'nao' | null;
  cep: string;
  rua: string;
  numero: string;
  complemento: string;
  bairro: string;
  cidade: string;
  uf: string;
  docTipo: 'rg' | 'cnh' | 'rne' | null;
  docFrente: boolean;
  docVerso: boolean;
  selfie: boolean;
  enviadaEm?: string;
  aprovadaEm?: string;
  motivoRecusa?: string;
}

export interface Product {
  id: string;
  name: string;
  type: ProductType;
  description: string;
  hasImage: boolean;
  createdAt: string;
}

export interface Offer {
  id: string;
  productId: string;
  name: string;
  price: number;
  modalidade: Modalidade;
  periodicidade?: 'mensal' | 'anual';
  parcelasMax: number;
  status: OfferStatus;
  moedasExtras: { usd: boolean; eur: boolean };
  /** Preço em cada moeda extra ligada. */
  precosExtras?: { usd?: number; eur?: number };
  slug: string;
  createdAt: string;
}

export interface Sale {
  id: string;
  offerId: string;
  productId: string;
  amount: number;
  net: number;
  method: PayMethod;
  buyerName: string;
  createdAt: string;
  status: 'retido' | 'liberado';
  liberaEm?: string;
}

export type NotificationKind =
  | 'venda'
  | 'venda_retida'
  | 'carteira_analise'
  | 'carteira_aprovada'
  | 'carteira_recusada'
  | 'oferta';

export interface AppNotification {
  id: string;
  kind: NotificationKind;
  title: string;
  body: string;
  createdAt: string;
  read: boolean;
  email?: boolean;
}

export interface ProductDraft {
  name: string;
  description: string;
  hasImage: boolean;
}

export interface OfferDraft {
  name: string;
  price: string;
  modalidade: Modalidade | null;
  periodicidade: 'mensal' | 'anual';
  parcelasMax: number;
  usd: boolean;
  eur: boolean;
  /** Opcionais: rascunhos salvos antes deste campo não os têm. */
  priceUsd?: string;
  priceEur?: string;
  cupons: boolean;
  orderBump: boolean;
  afiliados: boolean;
}
