export const ONBOARDING_STEPS = ['Conta', 'Sobre você', 'O que vai vender', 'Carteira', 'Produto', 'Oferta', 'Seu link'] as const;

export function Stepper({ step }: { step: number }) {
  return (
    <div className="stepper">
      <p className="stepper__label" aria-live="polite">
        Etapa {step} de {ONBOARDING_STEPS.length} <span>· {ONBOARDING_STEPS[step - 1]}</span>
      </p>
      <div
        className="stepper__bar"
        role="progressbar"
        aria-label="Progresso do cadastro"
        aria-valuemin={1}
        aria-valuemax={ONBOARDING_STEPS.length}
        aria-valuenow={step}
        aria-valuetext={`Etapa ${step} de ${ONBOARDING_STEPS.length}, ${ONBOARDING_STEPS[step - 1]}`}
      >
        {ONBOARDING_STEPS.map((s, i) => (
          <span key={s} className={`stepper__seg ${i + 1 < step ? 'stepper__seg--done' : i + 1 === step ? 'stepper__seg--current' : ''}`} />
        ))}
      </div>
    </div>
  );
}

export function SubProgress({ current, total, label }: { current: number; total: number; label: string }) {
  return (
    <div className="subprogress">
      <span>
        {label} {current} de {total}
      </span>
      <span className="subprogress__track" aria-hidden>
        <span className="subprogress__fill" style={{ width: `${(current / total) * 100}%`, display: 'block' }} />
      </span>
    </div>
  );
}
