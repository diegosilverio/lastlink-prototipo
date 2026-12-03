export const TAXA_PERCENTUAL = 0.0699;
export const TAXA_FIXA = 2.49;

const brl = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });
export const formatBRL = (v: number) => brl.format(Number.isFinite(v) ? v : 0);
const usd = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'USD' });
const eur = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'EUR' });
export const formatUSD = (v: number) => usd.format(Number.isFinite(v) ? v : 0);
export const formatEUR = (v: number) => eur.format(Number.isFinite(v) ? v : 0);

const dateFmt = new Intl.DateTimeFormat('pt-BR', { day: 'numeric', month: 'long' });
const dateTimeFmt = new Intl.DateTimeFormat('pt-BR', {
  day: '2-digit',
  month: 'short',
  hour: '2-digit',
  minute: '2-digit',
});
export const formatDate = (iso: string) => dateFmt.format(new Date(iso));
export const formatDateTime = (iso: string) => dateTimeFmt.format(new Date(iso));

export function fee(amount: number) {
  const pct = round2(amount * TAXA_PERCENTUAL);
  const total = round2(pct + TAXA_FIXA);
  return { pct, fixed: TAXA_FIXA, total, net: round2(Math.max(0, amount - total)) };
}

export const round2 = (v: number) => Math.round(v * 100) / 100;

/** "97,50" | "97.5" | "R$ 1.234,56" → número. */
export function parseBRL(input: string): number {
  const clean = input.replace(/[^\d,.-]/g, '');
  if (!clean) return NaN;
  const normalized = clean.includes(',') ? clean.replace(/\./g, '').replace(',', '.') : clean;
  return Number(normalized);
}

/** Adiciona dias úteis (seg–sex) a uma data. */
export function addBusinessDays(from: Date, days: number) {
  const d = new Date(from);
  let left = days;
  while (left > 0) {
    d.setDate(d.getDate() + 1);
    const wd = d.getDay();
    if (wd !== 0 && wd !== 6) left--;
  }
  return d;
}

export function addDays(from: Date, days: number) {
  const d = new Date(from);
  d.setDate(d.getDate() + days);
  return d;
}

export const onlyDigits = (s: string) => s.replace(/\D/g, '');

export function maskCPF(v: string) {
  const d = onlyDigits(v).slice(0, 11);
  return d
    .replace(/(\d{3})(\d)/, '$1.$2')
    .replace(/(\d{3})(\d)/, '$1.$2')
    .replace(/(\d{3})(\d{1,2})$/, '$1-$2');
}
export function maskCNPJ(v: string) {
  const d = onlyDigits(v).slice(0, 14);
  return d
    .replace(/(\d{2})(\d)/, '$1.$2')
    .replace(/(\d{3})(\d)/, '$1.$2')
    .replace(/(\d{3})(\d)/, '$1/$2')
    .replace(/(\d{4})(\d{1,2})$/, '$1-$2');
}
export function maskCEP(v: string) {
  const d = onlyDigits(v).slice(0, 8);
  return d.replace(/(\d{5})(\d)/, '$1-$2');
}
export function maskPhone(v: string) {
  const d = onlyDigits(v).slice(0, 11);
  if (d.length <= 2) return d ? `(${d}` : '';
  if (d.length <= 7) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
}
export function maskDate(v: string) {
  const d = onlyDigits(v).slice(0, 8);
  return d.replace(/(\d{2})(\d)/, '$1/$2').replace(/(\d{2})(\d)/, '$1/$2');
}

export const uid = () => Math.random().toString(36).slice(2, 9);
export const slugify = (s: string) =>
  s
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
    .slice(0, 32) || 'oferta';
