// S13 · Carteira: selfie — substitui o step 13 da referência ("5 de 6"). Etapa 4 de 6.
import { useState } from 'react';
import { useNavigate } from 'react-router';
import { AlertCircle, Camera, EyeOff, RotateCcw } from 'lucide-react';
import { useApp } from '../state/store';
import { WalletStep } from '../ui/WalletStep';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { ContinueOnPhone } from '../ui/QrMock';

export function S13CarteiraSelfie() {
  const nav = useNavigate();
  const w = useApp((s) => s.wallet);
  const up = useApp((s) => s.updateWallet);
  const submitWallet = useApp((s) => s.submitWallet);
  const [error, setError] = useState('');

  const submit = () => {
    if (!w.selfie) {
      setError('Falta a selfie. Toque em "Tirar foto" ou continue pelo celular.');
      document.getElementById('btn-selfie')?.focus();
      return;
    }
    submitWallet();
    nav('/carteira/enviada');
  };

  return (
    <WalletStep page="selfie" back="/carteira/envio" title="Agora, uma selfie" sub="Para confirmar que quem está criando a carteira é você." onSubmit={submit} submitLabel="Enviar para análise">
      <Card>
        <div className="stack">
          <div className="camera" role="img" aria-label={w.selfie ? 'Selfie capturada (ilustração)' : 'Visor da câmera (ilustração)'}>
            <div className={`camera__oval ${w.selfie ? 'camera__oval--done' : ''}`} />
            <p className="camera__label">{w.selfie ? 'Selfie capturada' : 'Centralize o rosto no contorno'}</p>
          </div>
          <p className="row muted" style={{ gap: 8 }}>
            <EyeOff size={16} aria-hidden /> Não se preocupe, esta foto não será divulgada.
          </p>
          {w.selfie ? (
            <Button
              variant="secondary"
              block
              icon={<RotateCcw size={16} aria-hidden />}
              onClick={() => {
                up({ selfie: false });
              }}
            >
              Tirar outra
            </Button>
          ) : (
            <Button
              id="btn-selfie"
              variant="secondary"
              block
              icon={<Camera size={16} aria-hidden />}
              aria-describedby={error ? 'selfie-err' : undefined}
              onClick={() => {
                up({ selfie: true });
                setError('');
              }}
            >
              Tirar foto
            </Button>
          )}
          {error && (
            <p className="field__error" id="selfie-err" role="alert">
              <AlertCircle size={14} aria-hidden style={{ marginTop: 3 }} /> {error}
            </p>
          )}
        </div>
      </Card>
      <ContinueOnPhone what="tire a selfie" />
    </WalletStep>
  );
}
