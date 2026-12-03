// S09 · Carteira: dados — substitui o step 9 da referência ("2 de 6"). Etapa 4 de 6.
import { useState } from 'react';
import { useNavigate } from 'react-router';
import { useApp } from '../state/store';
import { maskCNPJ, maskCPF, maskDate, onlyDigits } from '../state/money';
import { WalletStep } from '../ui/WalletStep';
import { Card } from '../ui/Card';
import { Input, focusFirstError } from '../ui/Input';
import { RadioGroup } from '../ui/Radio';
import { Note } from '../ui/Note';

function validBirth(s: string) {
  const [d, m, y] = s.split('/').map(Number);
  if (!d || !m || !y || y < 1900) return 'Use o formato dia/mês/ano (ex.: 14/03/1990).';
  const date = new Date(y, m - 1, d);
  if (date.getDate() !== d) return 'Essa data não existe. Confira o dia e o mês.';
  const age = (Date.now() - date.getTime()) / (365.25 * 864e5);
  if (age < 18) return 'Para ter uma carteira, você precisa ter 18 anos ou mais.';
  return '';
}

export function S09CarteiraDados() {
  const nav = useNavigate();
  const w = useApp((s) => s.wallet);
  const account = useApp((s) => s.account);
  const up = useApp((s) => s.updateWallet);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const pj = w.tipoPessoa === 'pj';
  const nome = w.nomeCompleto || '';

  const submit = () => {
    const err: Record<string, string> = {};
    if ((nome || account?.name || '').trim().split(' ').length < 2) err.nome = 'Escreva o nome completo, como está no documento.';
    if (onlyDigits(w.cpf).length !== 11) err.cpf = `O CPF tem 11 números. Faltam ${11 - onlyDigits(w.cpf).length}.`;
    const b = validBirth(w.nascimento);
    if (b) err.nasc = b;
    if (pj && onlyDigits(w.cnpj).length !== 14) err.cnpj = 'O CNPJ tem 14 números.';
    if (pj && !w.razaoSocial.trim()) err.razao = 'Escreva a razão social, como está no cartão CNPJ.';
    if (!w.pep) err.pep = 'Responda se você é uma Pessoa Exposta Politicamente. A maioria das pessoas responde "Não".';
    setErrors(err);
    if (Object.keys(err).length) return focusFirstError();
    if (!w.nomeCompleto && account) up({ nomeCompleto: account.name });
    up({ page: 'endereco' });
    nav('/carteira/endereco');
  };

  return (
    <WalletStep page="dados" back="/carteira/titular" title="Seus dados" sub="Precisam ser iguais aos do documento que você vai enviar." onSubmit={submit}>
      {pj && (
        <Card title="Dados da empresa">
          <div className="stack">
            <Input
              label="CNPJ"
              inputMode="numeric"
              placeholder="00.000.000/0000-00"
              value={w.cnpj}
              onChange={(e) => up({ cnpj: maskCNPJ(e.target.value) })}
              error={errors.cnpj}
              lockHint="O CNPJ não pode ser alterado depois. Confira antes de continuar."
            />
            <Input label="Razão social" value={w.razaoSocial} onChange={(e) => up({ razaoSocial: e.target.value })} error={errors.razao} />
          </div>
        </Card>
      )}
      <Card title={pj ? 'Responsável legal' : 'Dados pessoais'}>
        <div className="stack">
          <Input
            label="Nome completo"
            autoComplete="name"
            value={nome || account?.name || ''}
            onChange={(e) => up({ nomeCompleto: e.target.value })}
            error={errors.nome}
          />
          <div className="row" style={{ alignItems: 'flex-start' }}>
            <div className="grow">
              <Input
                label="CPF"
                inputMode="numeric"
                placeholder="000.000.000-00"
                value={w.cpf}
                onChange={(e) => up({ cpf: maskCPF(e.target.value) })}
                error={errors.cpf}
                lockHint="O CPF não pode ser alterado depois. Confira antes de continuar."
              />
            </div>
            <div style={{ paddingTop: 30 }}>
              <Note code="A02" right>
                "Não pode ser alterado" fica junto do campo, em âmbar e com cadeado, não pequeno à direita.
              </Note>
            </div>
          </div>
          <Input
            label="Data de nascimento"
            inputMode="numeric"
            placeholder="dd/mm/aaaa"
            autoComplete="bday"
            value={w.nascimento}
            onChange={(e) => up({ nascimento: maskDate(e.target.value) })}
            error={errors.nasc}
          />
        </div>
      </Card>
      <Card>
        <RadioGroup<'sim' | 'nao'>
          legend="Você é uma Pessoa Exposta Politicamente (PEP)?"
          legendHint="PEP é quem tem ou teve, nos últimos 5 anos, cargo público relevante (como prefeito, deputado ou juiz), ou é parente próximo de alguém assim."
          name="pep"
          row
          value={w.pep}
          onChange={(v) => up({ pep: v })}
          error={errors.pep}
          options={[
            { value: 'nao', label: 'Não' },
            { value: 'sim', label: 'Sim' },
          ]}
        />
      </Card>
    </WalletStep>
  );
}
