// S10 · Carteira: endereço — substitui o step 10 da referência ("3 de 6"). Etapa 4 de 6.
import { useState } from 'react';
import { useNavigate } from 'react-router';
import { CheckCircle2, Loader2 } from 'lucide-react';
import { useApp } from '../state/store';
import { maskCEP, onlyDigits } from '../state/money';
import { WalletStep } from '../ui/WalletStep';
import { Card } from '../ui/Card';
import { Input, focusFirstError } from '../ui/Input';

export function S10CarteiraEndereco() {
  const nav = useNavigate();
  const w = useApp((s) => s.wallet);
  const up = useApp((s) => s.updateWallet);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [manual, setManual] = useState(false);
  const found = !!w.rua && !manual;

  const onCep = (v: string) => {
    const cep = maskCEP(v);
    up({ cep });
    if (onlyDigits(cep).length === 8) {
      setLoading(true);
      // Preenchimento mockado pelo CEP (sem rede).
      setTimeout(() => {
        up({ rua: 'Rua das Palmeiras', bairro: 'Vila Mariana', cidade: 'São Paulo', uf: 'SP' });
        setLoading(false);
      }, 500);
    }
  };

  const submit = () => {
    const err: Record<string, string> = {};
    if (!manual && onlyDigits(w.cep).length !== 8) err.cep = 'O CEP tem 8 números. Se não souber, toque em "Não sei meu CEP".';
    if (!w.rua.trim()) err.rua = 'Escreva a rua ou avenida.';
    if (!w.numero.trim()) err.numero = 'Escreva o número. Se não tiver, escreva "s/n".';
    if (!w.bairro.trim()) err.bairro = 'Escreva o bairro.';
    if (!w.cidade.trim()) err.cidade = 'Escreva a cidade.';
    if (w.uf.trim().length !== 2) err.uf = 'Use a sigla do estado, com 2 letras (ex.: SP).';
    setErrors(err);
    if (Object.keys(err).length) return focusFirstError();
    up({ page: 'documento' });
    nav('/carteira/documento');
  };

  return (
    <WalletStep page="endereco" back="/carteira/dados" title="Seu endereço" sub="Onde você mora hoje. Não precisa enviar comprovante." onSubmit={submit}>
      <Card>
        <div className="stack">
          {!manual && (
            <div className="stack-sm">
              <Input
                label="CEP"
                inputMode="numeric"
                autoComplete="postal-code"
                placeholder="00000-000"
                value={w.cep}
                onChange={(e) => onCep(e.target.value)}
                error={errors.cep}
                suffix={loading ? <Loader2 size={18} className="spin" aria-label="Buscando endereço" /> : found ? <CheckCircle2 size={18} color="var(--success-text)" aria-label="Endereço encontrado" /> : null}
              />
              <div>
                <button
                  type="button"
                  className="link-btn"
                  onClick={() => {
                    setManual(true);
                    up({ cep: '' });
                  }}
                >
                  Não sei meu CEP
                </button>
              </div>
            </div>
          )}
          {manual && (
            <p className="small muted">
              Sem problema: preencha o endereço abaixo.{' '}
              <button type="button" className="link-btn" onClick={() => setManual(false)}>
                Usar CEP
              </button>
            </p>
          )}
          {(found || manual || w.rua) && (
            <>
              <Input label="Rua ou avenida" autoComplete="address-line1" value={w.rua} onChange={(e) => up({ rua: e.target.value })} error={errors.rua} />
              <div className="grid-2">
                <Input label="Número" inputMode="numeric" value={w.numero} onChange={(e) => up({ numero: e.target.value })} error={errors.numero} />
                <Input label="Complemento" optional value={w.complemento} onChange={(e) => up({ complemento: e.target.value })} placeholder="Apto, bloco…" />
              </div>
              <Input label="Bairro" value={w.bairro} onChange={(e) => up({ bairro: e.target.value })} error={errors.bairro} />
              <div className="grid-2">
                <Input label="Cidade" autoComplete="address-level2" value={w.cidade} onChange={(e) => up({ cidade: e.target.value })} error={errors.cidade} />
                <Input label="Estado (UF)" maxLength={2} value={w.uf} onChange={(e) => up({ uf: e.target.value.toUpperCase() })} error={errors.uf} placeholder="SP" />
              </div>
            </>
          )}
        </div>
      </Card>
    </WalletStep>
  );
}
