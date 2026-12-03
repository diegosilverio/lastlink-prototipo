// S15 · Produto — substitui o step 15 da referência ("Criar produto · Vamos começar"). Etapa 5 de 7.
import { useEffect, useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router';
import { CheckCircle2, ImagePlus, Link2, X } from 'lucide-react';
import { Link } from 'react-router';
import { useApp } from '../state/store';
import { typeLabels } from '../state/status';
import { Shell } from '../ui/Shell';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { Input, Textarea, focusFirstError } from '../ui/Input';
import { Banner } from '../ui/Banner';

export function S15Produto() {
  const nav = useNavigate();
  const s = useApp();
  const type = s.productType ?? 'somente_checkout';
  const [draft, setDraft] = useState(s.drafts.product ?? { name: '', description: '', hasImage: false });
  const [error, setError] = useState('');
  const [savedAt, setSavedAt] = useState<string | null>(s.drafts.product ? 'agora' : null);
  const duplicate = draft.name.trim() && s.products.some((p) => p.name.toLowerCase() === draft.name.trim().toLowerCase());

  // Rascunho automático
  useEffect(() => {
    const t = setTimeout(() => {
      if (draft.name || draft.description || draft.hasImage) {
        s.saveProductDraft(draft);
        setSavedAt(new Intl.DateTimeFormat('pt-BR', { hour: '2-digit', minute: '2-digit' }).format(new Date()));
      }
    }, 400);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [draft]);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (draft.name.trim().length < 3) {
      setError('Dê um nome ao produto, com pelo menos 3 letras. Você pode mudar depois.');
      return focusFirstError();
    }
    const p = s.createProduct(draft, type);
    nav(`/produto/${p.id}`);
  };

  return (
    <Shell step={5} back={s.wallet.status === 'em_analise' ? '/carteira/enviada' : '/recebimento'}>
      <div>
        <h1 className="page-title">Vamos começar</h1>
        <p className="page-sub">Só o nome é obrigatório. O resto você completa quando quiser.</p>
      </div>
      {s.profile.atalhoSoLink && (
        <Banner variant="info" title="Atalho ligado: você só precisa do link">
          Depois do nome, vamos direto para a oferta e para o seu link de venda.
        </Banner>
      )}
      <Card>
        <form className="stack" onSubmit={submit} noValidate>
          <div className="field">
            <p className="field__label" id="tipo-produto-label">
              Tipo do produto
            </p>
            <div className="input-wrap" role="group" aria-labelledby="tipo-produto-label" style={{ justifyContent: 'space-between', background: 'var(--bg)' }}>
              <span style={{ fontWeight: 500 }}>{typeLabels[type]}</span>
              <Link to="/tipo" className="small">
                Trocar tipo
              </Link>
            </div>
          </div>
          <Input
            label="Nome do produto"
            placeholder="Ex.: Mentoria Express"
            value={draft.name}
            onChange={(e) => {
              setDraft({ ...draft, name: e.target.value });
              setError('');
            }}
            error={error}
            hint={duplicate ? '⚠ Você já tem um produto com esse nome. Pode continuar, mas fica mais difícil de achar depois.' : 'É assim que o comprador vê no checkout.'}
          />
          <Textarea
            label="Descrição"
            optional
            placeholder="Em uma ou duas frases, o que o comprador recebe."
            value={draft.description}
            onChange={(e) => setDraft({ ...draft, description: e.target.value })}
          />
          <div className="stack-sm">
            <p className="field__label">
              Imagem <span className="opt" style={{ fontWeight: 400, color: 'var(--text-muted)' }}>(opcional)</span>
            </p>
            {draft.hasImage ? (
              <div className="row">
                <div className="avatar" aria-hidden>
                  {draft.name.charAt(0).toUpperCase() || 'P'}
                </div>
                <span className="grow small muted">capa-produto.png (ilustração)</span>
                <Button variant="ghost" size="sm" icon={<X size={16} aria-hidden />} onClick={() => setDraft({ ...draft, hasImage: false })}>
                  Remover
                </Button>
              </div>
            ) : (
              <div>
                <Button variant="secondary" size="sm" icon={<ImagePlus size={16} aria-hidden />} onClick={() => setDraft({ ...draft, hasImage: true })}>
                  Adicionar imagem
                </Button>
              </div>
            )}
          </div>
          <Button type="submit" size="lg" block iconRight={s.profile.atalhoSoLink ? <Link2 size={18} aria-hidden /> : undefined}>
            Salvar e continuar
          </Button>
          <p className="small muted row" style={{ gap: 6, justifyContent: 'center' }} aria-live="polite">
            {savedAt && (
              <>
                <CheckCircle2 size={14} aria-hidden /> Rascunho salvo automaticamente {savedAt === 'agora' ? '' : `às ${savedAt}`}
              </>
            )}
          </p>
        </form>
      </Card>
    </Shell>
  );
}
