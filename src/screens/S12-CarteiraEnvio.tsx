// S12 · Carteira: envio do documento — substitui o step 12 da referência ("Confirmar" desabilitado sem explicação). Etapa 4 de 7.
import { useState } from 'react';
import { useNavigate } from 'react-router';
import { AlertCircle, Camera, CheckCircle2, Upload } from 'lucide-react';
import { useApp } from '../state/store';
import { WalletStep } from '../ui/WalletStep';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { ContinueOnPhone } from '../ui/QrMock';
import { Note } from '../ui/Note';

const docName = { rg: 'RG', cnh: 'CNH', rne: 'RNE' } as const;

function Side({ id, label, done, error, onDone }: { id: string; label: string; done: boolean; error?: string; onDone: (v: boolean) => void }) {
  return (
    <div className="stack-sm">
      <p className="field__label" id={`${id}-label`}>
        {label}
      </p>
      <div
        id={id}
        className={`dropzone ${done ? 'dropzone--done' : ''} ${error ? 'dropzone--error' : ''}`}
        tabIndex={-1}
        aria-labelledby={`${id}-label`}
        aria-describedby={error ? `${id}-err` : undefined}
        aria-invalid={error ? true : undefined}
      >
        {done ? (
          <>
            <div className="doc-thumb" role="img" aria-label={`Foto da ${label.toLowerCase()} enviada (ilustração)`} />
            <p className="row" style={{ gap: 6, color: 'var(--success-text)', fontWeight: 700 }}>
              <CheckCircle2 size={16} aria-hidden /> Foto enviada
            </p>
            <Button variant="ghost" size="sm" onClick={() => onDone(false)}>
              Trocar foto
            </Button>
          </>
        ) : (
          <>
            <p className="small muted">Arquivo JPG, PNG ou PDF, até 10 MB.</p>
            <div className="row wrap" style={{ justifyContent: 'center' }}>
              <Button variant="secondary" size="sm" icon={<Camera size={16} aria-hidden />} onClick={() => onDone(true)}>
                Tirar foto
              </Button>
              <Button variant="secondary" size="sm" icon={<Upload size={16} aria-hidden />} onClick={() => onDone(true)}>
                Enviar arquivo
              </Button>
            </div>
          </>
        )}
      </div>
      {error && (
        <p className="field__error" id={`${id}-err`}>
          <AlertCircle size={14} aria-hidden style={{ marginTop: 3 }} /> {error}
        </p>
      )}
    </div>
  );
}

export function S12CarteiraEnvio() {
  const nav = useNavigate();
  const w = useApp((s) => s.wallet);
  const up = useApp((s) => s.updateWallet);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const doc = docName[w.docTipo ?? 'rg'];

  const submit = () => {
    const err: Record<string, string> = {};
    if (!w.docFrente) err.frente = `Falta a foto da frente do ${doc}.`;
    if (!w.docVerso) err.verso = `Falta a foto do verso do ${doc}.`;
    setErrors(err);
    if (err.frente || err.verso) {
      document.getElementById(err.frente ? 'doc-frente' : 'doc-verso')?.focus();
      return;
    }
    up({ page: 'selfie' });
    nav('/carteira/selfie');
  };

  return (
    <WalletStep
      page="envio"
      back="/carteira/documento"
      title={`Envie o ${doc}`}
      sub="Frente e verso. Pode tirar a foto agora ou enviar um arquivo."
      onSubmit={submit}
      submitLabel="Confirmar documento"
      note={<Note code="A02">"Confirmar" nunca fica desabilitado: ao tocar, diz exatamente o que falta (frente ou verso).</Note>}
    >
      <Card>
        <div className="grid-2">
          <Side id="doc-frente" label="Frente" done={w.docFrente} error={errors.frente} onDone={(v) => up({ docFrente: v })} />
          <Side id="doc-verso" label="Verso" done={w.docVerso} error={errors.verso} onDone={(v) => up({ docVerso: v })} />
        </div>
      </Card>
      <ContinueOnPhone what="fotografe frente e verso" />
    </WalletStep>
  );
}
