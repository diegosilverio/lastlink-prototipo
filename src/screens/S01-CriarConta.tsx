// S01 · Criar conta — substitui o step 1 da referência. Etapa 1 de 6.
import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router';
import { Check, Circle, Eye, EyeOff } from 'lucide-react';
import { useApp } from '../state/store';
import { Shell } from '../ui/Shell';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { Input, focusFirstError } from '../ui/Input';
import { Note } from '../ui/Note';

const rules = [
  { id: 'len', label: 'Pelo menos 8 caracteres', test: (s: string) => s.length >= 8 },
  { id: 'num', label: 'Um número', test: (s: string) => /\d/.test(s) },
  { id: 'up', label: 'Uma letra maiúscula', test: (s: string) => /[A-Z]/.test(s) },
  { id: 'low', label: 'Uma letra minúscula', test: (s: string) => /[a-z]/.test(s) },
];

function GoogleMark() {
  return (
    <svg width="18" height="18" viewBox="0 0 48 48" aria-hidden>
      <path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9 3.6l6.7-6.7C35.6 2.5 30.2 0 24 0 14.6 0 6.6 5.4 2.7 13.3l7.8 6.1C12.4 13.6 17.7 9.5 24 9.5z" />
      <path fill="#4285F4" d="M46.1 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.4c-.5 2.9-2.2 5.3-4.6 6.9l7.4 5.7c4.3-4 6.9-9.9 6.9-17.1z" />
      <path fill="#FBBC05" d="M10.5 28.6c-.5-1.4-.8-2.9-.8-4.6s.3-3.2.8-4.6l-7.8-6.1C1 16.6 0 20.2 0 24s1 7.4 2.7 10.7l7.8-6.1z" />
      <path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.4-5.7c-2.1 1.4-4.8 2.3-8.5 2.3-6.3 0-11.6-4.1-13.5-9.9l-7.8 6.1C6.6 42.6 14.6 48 24 48z" />
    </svg>
  );
}

export function S01CriarConta() {
  const nav = useNavigate();
  const setAccount = useApp((s) => s.setAccount);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [pass, setPass] = useState('');
  const [show, setShow] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const google = () => {
    setAccount({ name: 'Ana Souza', email: 'ana.souza@gmail.com', method: 'google' });
    nav('/sobre-voce');
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const err: Record<string, string> = {};
    if (name.trim().split(' ').length < 2) err.name = 'Escreva nome e sobrenome.';
    if (!/^\S+@\S+\.\S+$/.test(email)) err.email = 'Confira o e-mail: falta o @ ou o domínio (ex.: nome@gmail.com).';
    const missing = rules.filter((r) => !r.test(pass)).map((r) => r.label.toLowerCase());
    if (missing.length) err.pass = `Falta na senha: ${missing.join(', ')}.`;
    setErrors(err);
    if (Object.keys(err).length) return focusFirstError();
    setAccount({ name: name.trim(), email: email.trim(), method: 'email' });
    nav('/sobre-voce');
  };

  return (
    <Shell mode="bare" step={1} back="/">
      <div>
        <h1 className="page-title">Crie sua conta grátis</h1>
        <p className="page-sub">Leva 1 minuto. Você só paga quando vende.</p>
      </div>
      <Card>
        <form className="stack" onSubmit={submit} noValidate>
          <Button variant="secondary" size="lg" block icon={<GoogleMark />} onClick={google}>
            Continuar com o Google
          </Button>
          <p className="divider-text">ou com seu e-mail</p>
          <Input label="Nome completo" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} error={errors.name} placeholder="Ana Souza" />
          <Input label="E-mail" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} error={errors.email} placeholder="nome@gmail.com" />
          <div className="stack-sm">
            <Input
              label="Senha"
              type={show ? 'text' : 'password'}
              autoComplete="new-password"
              value={pass}
              onChange={(e) => setPass(e.target.value)}
              error={errors.pass}
              hint="Veja as regras abaixo. Elas ficam verdes conforme você digita."
              suffix={
                <button type="button" className="icon-btn" style={{ width: 36, height: 36 }} onClick={() => setShow((v) => !v)} aria-label={show ? 'Ocultar senha' : 'Mostrar senha'}>
                  {show ? <EyeOff size={18} aria-hidden /> : <Eye size={18} aria-hidden />}
                </button>
              }
            />
            <div className="row" style={{ alignItems: 'flex-start' }}>
              <ul className="rules grow" id="regras-senha" aria-label="Regras da senha">
                {rules.map((r) => {
                  const ok = r.test(pass);
                  return (
                    <li key={r.id} className={ok ? 'ok' : ''}>
                      {ok ? <Check size={14} aria-hidden /> : <Circle size={12} aria-hidden />} {r.label}
                      <span className="sr-only">{ok ? ' (cumprida)' : ' (pendente)'}</span>
                    </li>
                  );
                })}
              </ul>
              <Note code="A02" right>
                Regras da senha visíveis antes de digitar e marcadas ao vivo.
              </Note>
            </div>
          </div>
          <Button type="submit" size="lg" block>
            Aceitar os termos e criar conta
          </Button>
          <p className="small muted" style={{ textAlign: 'center' }}>
            Ao criar a conta, você aceita os <a href="#termos">Termos de uso</a> e a <a href="#privacidade">Política de privacidade</a>.
          </p>
        </form>
      </Card>
      <p className="muted" style={{ textAlign: 'center' }}>
        Já tem conta? <Link to="/painel">Entrar</Link>
      </p>
    </Shell>
  );
}
