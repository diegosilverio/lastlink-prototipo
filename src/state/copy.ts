/**
 * Comunicação da trava (seção 7 do brief). Sempre: o que está travado (receber, não vender),
 * por quê e qual o próximo passo. O comprador nunca vê nada disto.
 */
import type { WalletStatus } from './types';

export type BannerVariant = 'info' | 'warning' | 'success' | 'error';
export interface LockCopy {
  variant: BannerVariant;
  title: string;
  text: string;
  cta?: string;
}

/** S16 e S17 — antes/durante a criação da oferta. */
export function lockCopyBuild(status: WalletStatus, deadline: string, motivo?: string): LockCopy | null {
  switch (status) {
    case 'nao_iniciada':
    case 'em_andamento':
      return {
        variant: 'warning',
        title: 'Você vai poder vender. Para receber, conclua a carteira.',
        text:
          status === 'em_andamento'
            ? 'Sua carteira está pela metade. Termine para a análise começar (até 3 dias úteis).'
            : 'A análise leva até 3 dias úteis. Quanto antes você enviar, antes recebe.',
        cta: status === 'em_andamento' ? 'Continuar carteira' : 'Concluir carteira',
      };
    case 'em_analise':
      return {
        variant: 'info',
        title: 'Carteira em análise. Pode vender normalmente.',
        text: `As vendas ficam retidas até a aprovação. Prazo: até ${deadline}.`,
      };
    case 'recusada':
      return {
        variant: 'error',
        title: 'Corrija um dado da carteira para receber.',
        text: `${motivo ?? 'Um dos documentos não passou na análise.'} Suas vendas continuam acontecendo e ficam retidas.`,
        cta: 'Corrigir dados',
      };
    default:
      return null;
  }
}

/** S18, S19 e painel — o link já existe e vende. */
export function lockCopySelling(status: WalletStatus, deadline: string, motivo?: string): LockCopy {
  switch (status) {
    case 'aprovada':
      return { variant: 'success', title: 'Seu link está vendendo e o dinheiro cai na sua carteira.', text: 'Pix na hora, boleto em cerca de 2 dias úteis e cartão em até 14 dias.' };
    case 'em_analise':
      return {
        variant: 'info',
        title: 'Seu link já está vendendo. O valor das vendas fica retido até sua carteira ser aprovada.',
        text: `Carteira em análise. Prazo: até ${deadline}. Avisamos você assim que for aprovada.`,
      };
    case 'recusada':
      return {
        variant: 'error',
        title: 'Seu link já está vendendo. O valor fica retido até você corrigir a carteira.',
        text: `Motivo: ${motivo ?? 'um dos documentos não passou na análise.'}`,
        cta: 'Corrigir dados',
      };
    default:
      return {
        variant: 'warning',
        title: 'Seu link já está vendendo. O valor das vendas fica retido até sua carteira ser aprovada.',
        text: 'Conclua sua carteira para receber. A análise leva até 3 dias úteis.',
        cta: status === 'em_andamento' ? 'Continuar carteira' : 'Concluir carteira',
      };
  }
}
