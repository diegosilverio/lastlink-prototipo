import { useState } from 'react';
import { Check, Copy, ExternalLink } from 'lucide-react';
import type { Offer } from '../state/types';
import { useToast } from './Toast';

export function checkoutUrl(offer: Offer) {
  return `${window.location.origin}/checkout/${offer.id}`;
}

async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const ta = document.createElement('textarea');
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand('copy');
    ta.remove();
    return ok;
  }
}

/** Link de venda com "Copiar link" e "Abrir checkout". O endereço exibido é o de produção; o copiado abre o checkout do protótipo. */
export function LinkBox({ label, display, offer }: { label: string; display: string; offer: Offer }) {
  const toast = useToast();
  const [copied, setCopied] = useState(false);
  const url = checkoutUrl(offer);
  return (
    <div className="stack-sm">
      <p className="field__label">{label}</p>
      <div className="link-box">
        <code title={display}>{display}</code>
        <button
          type="button"
          className="btn btn--secondary btn--sm"
          onClick={async () => {
            await copyText(url);
            setCopied(true);
            toast({ title: 'Link copiado', body: 'Ele já está vendendo. Cole na bio, no WhatsApp ou na sua página.' });
            setTimeout(() => setCopied(false), 2000);
          }}
        >
          {copied ? <Check size={16} aria-hidden /> : <Copy size={16} aria-hidden />} {copied ? 'Copiado' : 'Copiar link'}
        </button>
        <a className="btn btn--ghost btn--sm" href={url} target="_blank" rel="noreferrer" aria-label={`Abrir checkout de ${label} em nova aba`}>
          <ExternalLink size={16} aria-hidden /> <span className="hide-xs">Abrir checkout</span>
        </a>
      </div>
    </div>
  );
}
