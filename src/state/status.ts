import type { Offer, Product, ProductStatus, ProductType, Sale, Wallet, WalletPage, WalletStatus } from './types';
import { addBusinessDays, formatDate, round2 } from './money';

/**
 * ÚNICA fonte do status do produto. Usado na lista de produtos, nas configurações do produto,
 * na lista de ofertas, no modal/tela de links e no checklist.
 */
export function getProductStatus(product: Product, offers: Offer[], wallet: Wallet): ProductStatus {
  const hasActiveOffer = offers.some((o) => o.productId === product.id && o.status === 'ativa');
  if (!hasActiveOffer) return 'rascunho';
  return wallet.status === 'aprovada' ? 'vendendo' : 'vendendo_recebimento_pendente';
}

export type Tone = 'neutral' | 'success' | 'warning' | 'error' | 'info' | 'dark';

export const productStatusMeta: Record<ProductStatus, { label: string; tone: Tone; hint: string }> = {
  rascunho: { label: 'Rascunho', tone: 'neutral', hint: 'Falta criar a oferta para começar a vender.' },
  vendendo_recebimento_pendente: {
    label: 'Vendendo · recebimento pendente',
    tone: 'warning',
    hint: 'O link vende normalmente. O valor fica retido até a carteira ser aprovada.',
  },
  vendendo: { label: 'Vendendo', tone: 'success', hint: 'O link vende e o dinheiro cai na sua carteira.' },
};

export const walletStatusMeta: Record<WalletStatus, { label: string; tone: Tone }> = {
  nao_iniciada: { label: 'Recebimento: pendente', tone: 'warning' },
  em_andamento: { label: 'Carteira incompleta', tone: 'warning' },
  em_analise: { label: 'Em análise · até 3 dias úteis', tone: 'info' },
  aprovada: { label: 'Carteira aprovada', tone: 'success' },
  recusada: { label: 'Corrigir dados', tone: 'error' },
};

export const walletPages: WalletPage[] = ['titular', 'dados', 'endereco', 'documento', 'envio', 'selfie', 'enviada'];
export const walletRoute = (p: WalletPage) => `/carteira/${p}`;
/** Subprogresso "Carteira X de 6" (documento e envio são o mesmo passo, como na referência). */
export const walletSubStep: Record<WalletPage, number> = {
  titular: 1,
  dados: 2,
  endereco: 3,
  documento: 4,
  envio: 4,
  selfie: 5,
  enviada: 6,
};

/** Para onde leva o CTA "Concluir carteira" em qualquer tela. */
export function walletNextRoute(w: Wallet) {
  if (w.status === 'nao_iniciada') return '/recebimento';
  if (w.status === 'recusada') return walletRoute('documento');
  if (w.status === 'em_andamento') return walletRoute(w.page === 'enviada' ? 'titular' : w.page);
  return walletRoute('enviada');
}

export function walletDeadline(w: Wallet) {
  const base = w.enviadaEm ? new Date(w.enviadaEm) : new Date();
  return formatDate(addBusinessDays(base, 3).toISOString());
}

export function getBalances(sales: Sale[], at = new Date()) {
  let retido = 0;
  let disponivel = 0;
  let aLiberar = 0;
  for (const s of sales) {
    if (s.status === 'retido') retido += s.net;
    else if (s.liberaEm && new Date(s.liberaEm) > at) aLiberar += s.net;
    else disponivel += s.net;
  }
  return { retido: round2(retido), disponivel: round2(disponivel), aLiberar: round2(aLiberar) };
}

export const typeLabels: Record<ProductType, string> = {
  membros: 'Área de membros',
  eventos: 'Eventos',
  arquivos: 'Arquivos digitais',
  telegram: 'Telegram',
  instagram: 'Instagram',
  whatsapp: 'WhatsApp',
  discord: 'Discord',
  somente_checkout: 'Somente checkout',
};

export const typeDelivery: Record<ProductType, string> = {
  membros: 'Recebe login para as aulas na área de membros',
  eventos: 'Recebe o ingresso por e-mail, com QR para a entrada',
  arquivos: 'Recebe o link de download por e-mail',
  telegram: 'Entra no grupo ou canal com convite automático',
  instagram: 'Ganha acesso ao perfil privado ou Close Friends',
  whatsapp: 'Entra na comunidade ou grupo de WhatsApp',
  discord: 'Recebe o cargo no servidor do Discord',
  somente_checkout: 'Você entrega por fora: só o pagamento passa aqui',
};

export const assistedTypes: ProductType[] = ['whatsapp', 'eventos'];
