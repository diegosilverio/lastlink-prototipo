// S02 · Sobre você — condensa os steps 2, 3, 4 e 5 da referência numa tela só. Etapa 2 de 7.
import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router';
import { Headset, Link2 } from 'lucide-react';
import { useApp } from '../state/store';
import { maskPhone } from '../state/money';
import type { Faturamento, Perfil } from '../state/types';
import { Shell } from '../ui/Shell';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { RadioGroup } from '../ui/Radio';
import { Input, focusFirstError } from '../ui/Input';
import { Toggle } from '../ui/Toggle';
import { Note } from '../ui/Note';
import { Modal } from '../ui/Modal';

export function S02SobreVoce() {
  const nav = useNavigate();
  const account = useApp((s) => s.account);
  const profile = useApp((s) => s.profile);
  const setProfile = useApp((s) => s.setProfile);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [especialista, setEspecialista] = useState(false);
  const first = account?.name.split(' ')[0] ?? 'você';

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const err: Record<string, string> = {};
    if (!profile.perfil) err.perfil = 'Escolha como você vai usar a Lastlink.';
    if (profile.jaVende === null) err.jaVende = 'Responda se você já vende em outra plataforma.';
    if (!profile.faturamento) err.faturamento = 'Escolha uma faixa de faturamento (pode ser "ainda não faturo").';
    setErrors(err);
    if (Object.keys(err).length) return focusFirstError();
    nav('/boas-vindas');
  };

  return (
    <Shell mode="bare" step={2} back="/criar-conta">
      <div>
        <h1 className="page-title">Olá, {first} 👋</h1>
        <p className="page-sub">Três perguntas rápidas. Cada uma muda alguma coisa no seu caminho, e a gente diz o quê.</p>
      </div>
      <form className="stack" onSubmit={submit} noValidate>
        <Card title="Para começar, como você vai usar a Lastlink?">
          <RadioGroup<Perfil>
            legend="Perfil"
            hideLegend
            name="perfil"
            value={profile.perfil}
            onChange={(v) => setProfile({ perfil: v })}
            error={errors.perfil}
            options={[
              { value: 'produtor', label: 'Produtor digital', description: 'Quero vender meu conteúdo na Lastlink' },
              { value: 'coprodutor', label: 'Coprodutor ou agência', description: 'Ajudo outros produtores a vender' },
              { value: 'afiliado', label: 'Afiliado', description: 'Divulgo produtos de outras pessoas e ganho comissão' },
            ]}
          />
        </Card>

        <Card
          title={
            <span className="row wrap" style={{ gap: 8 }}>
              Você já vende em outra plataforma? <Note code="A12">"De onde você conhece a Lastlink?" (não mudava nada) vira uma pergunta que abre um atalho.</Note>
            </span>
          }
        >
          <div className="stack">
            <RadioGroup<'sim' | 'nao'>
              legend="Você já vende em outra plataforma?"
              hideLegend
              legendHint="Para que serve: se você já tem produto e página de vendas, pulamos o que você já tem pronto."
              name="ja-vende"
              row
              value={profile.jaVende === null ? null : profile.jaVende ? 'sim' : 'nao'}
              onChange={(v) => setProfile({ jaVende: v === 'sim', atalhoSoLink: v === 'sim' ? profile.atalhoSoLink : false })}
              error={errors.jaVende}
              options={[
                { value: 'sim', label: 'Sim, já vendo' },
                { value: 'nao', label: 'Não, é minha primeira vez' },
              ]}
            />
            {profile.jaVende && (
              <div className="card card--tight" style={{ background: 'var(--bg)' }}>
                <Toggle
                  label={
                    <span className="row" style={{ gap: 8 }}>
                      <Link2 size={16} aria-hidden /> Já tenho produto e página de vendas, só preciso do link
                    </span>
                  }
                  description="Sugerimos o tipo Somente checkout e vamos direto ao produto, à oferta e ao link."
                  checked={profile.atalhoSoLink}
                  onChange={(v) => setProfile({ atalhoSoLink: v })}
                />
              </div>
            )}
          </div>
        </Card>

        <Card title="Quanto você fatura por mês hoje?">
          <div className="stack">
            <RadioGroup<Faturamento>
              legend="Quanto você fatura por mês hoje?"
              hideLegend
              legendHint="Para que serve: acima de R$ 30 mil, você ganha atendimento com um especialista e condições de taxa sob medida."
              name="faturamento"
              value={profile.faturamento}
              onChange={(v) => setProfile({ faturamento: v })}
              error={errors.faturamento}
              options={[
                { value: 'zero', label: 'Ainda não faturo' },
                { value: 'ate5', label: 'Até R$ 5 mil' },
                { value: '5a30', label: 'De R$ 5 mil a R$ 30 mil' },
                { value: 'acima30', label: 'Acima de R$ 30 mil' },
              ]}
            />
            {profile.faturamento === 'acima30' && (
              <div className="card card--dark stack-sm">
                <p className="row" style={{ gap: 8, fontWeight: 700 }}>
                  <Headset size={18} aria-hidden /> Fale com um especialista
                </p>
                <p className="muted">Para quem já fatura mais de R$ 30 mil por mês: migração assistida, taxa negociada e gerente de conta.</p>
                <div>
                  <Button size="sm" onClick={() => setEspecialista(true)}>
                    Quero falar com um especialista
                  </Button>
                </div>
              </div>
            )}
          </div>
        </Card>

        <Card title="Qual é seu WhatsApp?">
          <Input
            label="WhatsApp"
            optional
            inputMode="tel"
            autoComplete="tel"
            placeholder="(11) 91234-5678"
            value={profile.whatsapp}
            onChange={(e) => setProfile({ whatsapp: maskPhone(e.target.value) })}
            hint="Para que serve: avisos de venda e da sua carteira. Nada de spam, e você desliga quando quiser."
          />
        </Card>

        <Button type="submit" size="lg" block>
          Continuar
        </Button>
      </form>
      <Modal
        open={especialista}
        onClose={() => setEspecialista(false)}
        title="Pedido enviado"
        footer={
          <Button onClick={() => setEspecialista(false)} size="sm">
            Entendi
          </Button>
        }
      >
        <p className="muted">Um especialista vai chamar você no WhatsApp em até 1 dia útil. Enquanto isso, siga o cadastro normalmente. (Simulado no protótipo.)</p>
      </Modal>
    </Shell>
  );
}
