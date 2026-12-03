// S11 · Carteira: documento — substitui o step 11 da referência ("4 de 6", dicas de foto). Etapa 4 de 6.
import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Check, X } from 'lucide-react';
import { useApp } from '../state/store';
import { WalletStep } from '../ui/WalletStep';
import { Card } from '../ui/Card';
import { RadioGroup } from '../ui/Radio';
import { ContinueOnPhone } from '../ui/QrMock';
import { focusFirstError } from '../ui/Input';
import { Banner } from '../ui/Banner';

export function S11CarteiraDocumento() {
  const nav = useNavigate();
  const w = useApp((s) => s.wallet);
  const up = useApp((s) => s.updateWallet);
  const [error, setError] = useState('');

  const submit = () => {
    if (!w.docTipo) {
      setError('Escolha qual documento você vai enviar.');
      return focusFirstError();
    }
    up({ page: 'envio' });
    nav('/carteira/envio');
  };

  return (
    <WalletStep page="documento" back="/carteira/endereco" title="Documento com foto" sub="Vamos conferir se os dados batem com os que você preencheu." onSubmit={submit}>
      {w.status === 'recusada' && (
        <Banner variant="error" title="Envie uma nova foto do documento">
          {w.motivoRecusa} Suas vendas continuam acontecendo e ficam retidas até a correção.
        </Banner>
      )}
      <Card>
        <RadioGroup<'rg' | 'cnh' | 'rne'>
          legend="Qual documento você vai usar?"
          name="doc"
          value={w.docTipo}
          onChange={(v) => {
            up({ docTipo: v });
            setError('');
          }}
          error={error}
          options={[
            { value: 'rg', label: 'RG', description: 'Carteira de identidade, frente e verso' },
            { value: 'cnh', label: 'CNH', description: 'Carteira de motorista, física ou digital' },
            { value: 'rne', label: 'RNE ou CRNM', description: 'Para estrangeiros residentes no Brasil' },
          ]}
        />
      </Card>
      <Card title="Como tirar uma boa foto">
        <ul className="stack-sm" style={{ listStyle: 'none', margin: 0, padding: 0 }}>
          {[
            [true, 'Lugar bem iluminado, sem flash'],
            [true, 'Documento inteiro na foto, com as 4 pontas aparecendo'],
            [true, 'Tire o documento do plástico'],
            [false, 'Nada de foto da foto, cópia ou print'],
          ].map(([ok, t]) => (
            <li key={String(t)} className="row" style={{ gap: 10 }}>
              <span className={`checklist__mark ${ok ? 'checklist__mark--done' : 'checklist__mark--error'}`}>
                {ok ? <Check size={13} strokeWidth={3} aria-hidden /> : <X size={13} aria-hidden />}
                <span className="sr-only">{ok ? 'Faça' : 'Evite'}</span>
              </span>
              {t as string}
            </li>
          ))}
        </ul>
      </Card>
      <ContinueOnPhone what="fotografe o documento" />
    </WalletStep>
  );
}
