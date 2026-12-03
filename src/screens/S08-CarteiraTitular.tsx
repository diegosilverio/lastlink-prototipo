// S08 · Carteira: titular — substitui o step 8 da referência ("Criar carteira 1 de 6"). Etapa 4 de 7.
import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Building2, Lock, UserRound } from 'lucide-react';
import { useApp } from '../state/store';
import { WalletStep } from '../ui/WalletStep';
import { Card, KV } from '../ui/Card';
import { Input, focusFirstError } from '../ui/Input';
import { RadioGroup } from '../ui/Radio';
import { Banner } from '../ui/Banner';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';
import { Note } from '../ui/Note';

export function S08CarteiraTitular() {
  const nav = useNavigate();
  const wallet = useApp((s) => s.wallet);
  const account = useApp((s) => s.account);
  const updateWallet = useApp((s) => s.updateWallet);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [confirm, setConfirm] = useState(false);
  const locked = wallet.titularConfirmado;
  const tipo = wallet.tipoPessoa === 'pj' ? 'pessoa jurídica (CNPJ)' : 'pessoa física (CPF)';

  const submit = () => {
    const err: Record<string, string> = {};
    if (!wallet.nome.trim()) err.nome = 'Dê um nome para a carteira. Só você vê (ex.: Minha carteira).';
    if (!wallet.tipoPessoa) err.tipo = 'Escolha se você recebe como pessoa física ou jurídica.';
    setErrors(err);
    if (Object.keys(err).length) return focusFirstError();
    if (locked) {
      updateWallet({ page: 'dados' });
      return nav('/carteira/dados');
    }
    setConfirm(true);
  };

  return (
    <WalletStep
      page="titular"
      back="/recebimento"
      title="Quem vai receber o dinheiro?"
      sub="Escolha o titular da carteira. É para essa pessoa ou empresa que as vendas são pagas."
      onSubmit={submit}
    >
      <Card>
        <div className="stack">
          <Input
            label="Nome da carteira"
            placeholder="Minha carteira"
            value={wallet.nome}
            onChange={(e) => updateWallet({ nome: e.target.value })}
            error={errors.nome}
            hint="Só você vê. Ajuda se um dia tiver mais de uma."
          />
          {locked ? (
            <div className="stack-sm">
              <p className="field__label">Titular</p>
              <div className="radio-card radio-card--checked" style={{ cursor: 'default' }}>
                <Lock size={18} aria-hidden style={{ marginTop: 2 }} />
                <span>
                  <span className="radio-card__title" style={{ display: 'block' }}>
                    {wallet.tipoPessoa === 'pj' ? 'Pessoa jurídica' : 'Pessoa física'}
                  </span>
                  <span className="radio-card__desc">Confirmado. O titular não pode ser trocado.</span>
                </span>
              </div>
            </div>
          ) : (
            <RadioGroup<'pf' | 'pj'>
              legend="Você vai receber como"
              name="tipo-pessoa"
              value={wallet.tipoPessoa}
              onChange={(v) => updateWallet({ tipoPessoa: v })}
              error={errors.tipo}
              options={[
                { value: 'pf', label: 'Pessoa física', description: 'Recebo no meu CPF', icon: <UserRound size={20} aria-hidden style={{ marginTop: 2 }} /> },
                { value: 'pj', label: 'Pessoa jurídica', description: 'Recebo no CNPJ da minha empresa', icon: <Building2 size={20} aria-hidden style={{ marginTop: 2 }} /> },
              ]}
            />
          )}
          {!locked && (
            <div className="row" style={{ alignItems: 'flex-start' }}>
              <p className="small muted grow">
                <strong style={{ display: 'block' }}>O titular não pode ser trocado depois.</strong>
                Todo o dinheiro das vendas vai para a pessoa física ou jurídica que você escolher aqui. Se tiver CNPJ e quiser receber nele, escolha pessoa jurídica agora.
              </p>
              <Note code="A13" right>
                O aviso irreversível sai da caixa cinza de baixo contraste: fica junto da escolha e ganha destaque na confirmação.
              </Note>
            </div>
          )}
        </div>
      </Card>

      <Modal
        open={confirm}
        onClose={() => setConfirm(false)}
        title="Confirme o titular"
        footer={
          <>
            <Button variant="secondary" onClick={() => setConfirm(false)}>
              Revisar
            </Button>
            <Button
              onClick={() => {
                updateWallet({ titularConfirmado: true, page: 'dados' });
                setConfirm(false);
                nav('/carteira/dados');
              }}
            >
              Confirmar titular
            </Button>
          </>
        }
      >
        <div className="stack">
          <KV
            rows={[
              { label: 'Carteira', value: wallet.nome },
              { label: 'Titular', value: tipo },
              { label: 'Conta', value: account?.name ?? '—' },
            ]}
          />
          <Banner variant="warning" title="Depois de confirmar, não dá para trocar.">
            Para receber em outro CPF ou CNPJ, seria preciso criar outra conta.
          </Banner>
        </div>
      </Modal>
    </WalletStep>
  );
}
