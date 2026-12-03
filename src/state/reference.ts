/** Jornada de referência (seção 1) e o que mudou em cada tela do protótipo. Alimenta "Como era" e "Ir para o step…". */

export const referenceSteps: Record<number, { title: string; group: string; text: string }> = {
  0: { group: 'Entrada', title: 'Landing', text: 'Landing escura: hero "O checkout completo que vende mais e paga mais rápido.", CTA "Criar conta grátis".' },
  1: { group: 'Conta', title: 'Criar conta', text: 'Botão do Google em destaque, e-mail, senha sem regras visíveis, checkbox de termos obrigatório.' },
  2: { group: 'Sobre você', title: 'Selecione um perfil', text: 'Tela sem menu lateral, fundo cinza-claro: "Olá, {nome} 👋 · Para começar, selecione um perfil", três linhas clicáveis num card (Produtor digital "Quero vender meu conteúdo na Lastlink", Coprodutor ou agência, Afiliado).' },
  3: { group: 'Sobre você', title: 'WhatsApp e perfil social', text: 'Pede WhatsApp e perfil social, sem dizer para quê; "Continuar" desabilitado sem dizer o que falta.' },
  4: { group: 'Sobre você', title: 'De onde você conhece', text: '"De onde você conhece a Lastlink?"' },
  5: { group: 'Sobre você', title: 'Faturamento', text: 'Faturamento mensal atual (a resposta não muda nada depois).' },
  6: { group: 'Painel', title: 'Produtos vazio', text: 'Painel com menu lateral, página Produtos vazia: card "Crie o seu primeiro produto", texto de apoio, botão largo "Criar novo produto" e, no topo, outro link "Novo produto +" para a mesma ação.' },
  7: { group: 'Tipo', title: 'O que você vai vender?', text: 'Grade 2×4 de cards brancos com ícone, título, descrição e seta (Área de membros, Eventos, Arquivos digitais, Telegram, Instagram, WhatsApp, Discord, Somente checkout).' },
  8: { group: 'Carteira', title: 'Criar carteira (1 de 6)', text: 'Barra superior "1 de 6" com X para sair, item Financeiro ativo no menu: "Criar carteira", campo nome da carteira, rádio pessoa física ou jurídica, aviso de titular irreversível numa caixa cinza de baixo contraste, botão "Continuar".' },
  9: { group: 'Carteira', title: 'Dados pessoais (2 de 6)', text: 'Dados pessoais, CPF com aviso "não pode ser alterado" pequeno à direita, pergunta de Pessoa Exposta Politicamente que depende de "Saiba mais".' },
  10: { group: 'Carteira', title: 'Endereço (3 de 6)', text: 'Endereço com preenchimento pelo CEP e "Não sei meu CEP"; "Continuar" desabilitado sem dizer o que falta.' },
  11: { group: 'Carteira', title: 'Documento (4 de 6)', text: 'Documento com foto, com dicas de como fotografar.' },
  12: { group: 'Carteira', title: 'Envio do documento', text: 'Envio ou foto do documento, "Confirmar" desabilitado sem explicação.' },
  13: { group: 'Carteira', title: 'Selfie (5 de 6)', text: 'Selfie, "Não se preocupe, esta foto não será divulgada", botão "Tirar foto" desalinhado do card.' },
  14: { group: 'Carteira', title: 'Dados enviados (6 de 6)', text: 'Ícone de check, "Seus dados foram enviados para análise", prazo de 1 a 3 dias úteis só aqui e em texto pequeno, botão "Finalizar".' },
  15: { group: 'Produto', title: 'Criar produto', text: '"Criar produto · Vamos começar": card com um único campo "Nome do produto" e botão "Prosseguir"; o produto é criado só com o nome e não mostra o tipo escolhido.' },
  16: { group: 'Produto', title: 'Configurações do produto', text: 'Cabeçalho com imagem e nome; banner amarelo "Para ativar seu produto você precisa criar uma oferta" com botão "Criar oferta"; lista de seções (Área de membros, Turmas e membros, Canais externos, Ofertas com selo "Incompleto", Carteiras esmaecida, Configurações adicionais, Integrações esmaecida), mesmo para Somente checkout.' },
  17: { group: 'Oferta', title: 'Formulário de oferta', text: 'Formulário longo (12 blocos): toggle "Ativar oferta", nome, tipo da oferta, modalidade com "Pagamento único" pré-marcado e o aviso "não poderá ser alterada depois" em texto auxiliar, moedas com Dólar e Euro ligados, parcelamento etc.' },
  18: { group: 'Oferta', title: 'Lista de ofertas', text: 'Abas Ativas e Inativas, botão "Criar oferta", toast "Nova oferta criada com sucesso!", banner amarelo "Para ativar seu produto você precisa vincular uma carteira para recebimento" com "Vincular carteira", mesmo com a carteira já em análise; card "Oferta 1 · Pagamento único · R$ 100,00 · Links de vendas".' },
  19: { group: 'Link', title: 'Modal "Links de venda"', text: 'Checkout e Página de vendas, cada um com URL e "Copiar link", sem aviso de que o link não vende.' },
  20: { group: 'Comprador', title: 'Página do comprador', text: 'Avatar, nome do produto, alerta laranja "O produto … não está aceitando compras no momento", "ALREADY PURCHASED" no topo e "Sell your digital product with Lastlink" no rodapé.' },
};

export interface ScreenInfo {
  id: string;
  label: string;
  /** padrão de rota; :id e :offerId são resolvidos pelo cenário */
  path: string;
  ref: number[];
  isNew?: string;
  changes: string[];
}

export const screens: ScreenInfo[] = [
  { id: 'S00', label: 'Landing', path: '/', ref: [0], changes: ['Sem mudanças: réplica da landing atual (www.lastlink.com), mantida como referência.', 'Só os CTAs "Criar conta grátis" levam ao fluxo redesenhado; "Entrar" retoma a sessão do protótipo.', 'Pessoas, fotos, marcas de terceiros e matérias de imprensa viraram placeholders; textos longos resumidos (src/screens/landing/content.ts).'] },
  { id: 'S01', label: 'Criar conta', path: '/criar-conta', ref: [1], changes: ['Google continua em destaque.', 'Regras da senha visíveis antes de digitar, marcadas ao vivo.', 'Aceite dos termos no texto do botão, sem checkbox.', 'Botão nunca desabilitado: ao enviar, aponta o campo que falta.', 'Barra "Etapa 1 de 6" desde o primeiro passo.'] },
  { id: 'S02', label: 'Sobre você', path: '/sobre-voce', ref: [2, 3, 4, 5], changes: ['Quatro telas viram uma, e cada pergunta diz para que serve.', '"De onde conhece" vira "Você já vende em outra plataforma?" e abre o atalho "só preciso do link".', 'Faturamento acima de R$ 30 mil mostra "Fale com um especialista".', 'WhatsApp opcional, com o uso explicado ("para avisos de venda").', 'Perfil social removido: não era usado depois.'] },
  { id: 'S06', label: 'Boas-vindas', path: '/boas-vindas', ref: [6], changes: ['O painel vazio vira boas-vindas com a linha do tempo das 6 etapas.', '"O que ter em mãos" antes de começar.', 'Card escuro anuncia a carteira e o prazo de 1 a 3 dias úteis logo no início (padrão Hotmart).', 'Um único CTA "Começar" (antes, dois CTAs para a mesma ação).'] },
  { id: 'S07', label: 'O que vai vender', path: '/tipo', ref: [7], changes: ['Cada card diz como o comprador recebe.', 'WhatsApp e Eventos mostram "Configuração assistida" com prazo.', 'Tipo sugerido a partir das respostas do Sobre você.', 'Pergunta "Você já tem o conteúdo pronto?".', 'O tipo escolhido acompanha todas as telas seguintes.'] },
  { id: 'S08A', label: 'Recebimento: antes de começar', path: '/recebimento', ref: [8], isNew: 'Tela nova. Na referência, o produtor caía direto no formulário da carteira (step 8), num desvio para o Financeiro, sem saber o que seria pedido nem o prazo.', changes: ['Lista o que será pedido: dados, endereço, documento e selfie.', 'Prazo de 1 a 3 dias úteis antes de começar, não só no fim.', 'Motivo em uma frase: "é aqui que o dinheiro das suas vendas cai".', '"Fazer depois" deixa vender e explica que só recebe após a aprovação.'] },
  { id: 'S08', label: 'Carteira · titular', path: '/carteira/titular', ref: [8], changes: ['Dentro do shell do onboarding (mesma barra de progresso), não num desvio para o Financeiro com X.', 'Aviso de titular irreversível em destaque, com confirmação.', '"Salvar e continuar depois" retoma neste passo.'] },
  { id: 'S09', label: 'Carteira · dados', path: '/carteira/dados', ref: [9], changes: ['"CPF não pode ser alterado" junto do campo, não pequeno à direita.', 'PEP explicado em uma linha, sem depender de "Saiba mais".', 'Botão sempre ativo: ao enviar, aponta o campo.'] },
  { id: 'S10', label: 'Carteira · endereço', path: '/carteira/endereco', ref: [10], changes: ['Mantém CEP com preenchimento e "Não sei meu CEP".', '"Continuar" nunca desabilitado: diz o que falta.'] },
  { id: 'S11', label: 'Carteira · documento', path: '/carteira/documento', ref: [11], changes: ['Mantém as dicas de foto.', '"Continuar pelo celular" com QR.', 'Escolha do documento antes do envio.'] },
  { id: 'S12', label: 'Carteira · envio do documento', path: '/carteira/envio', ref: [12], changes: ['"Confirmar" diz exatamente o que falta (frente ou verso).', 'QR para continuar pelo celular.', 'Ponto de parada natural: "Salvar e continuar depois".'] },
  { id: 'S13', label: 'Carteira · selfie', path: '/carteira/selfie', ref: [13], changes: ['Mantém "esta foto não será divulgada".', 'Botão primário único, alinhado à grade do card.', 'QR para continuar pelo celular.'] },
  { id: 'S14', label: 'Carteira · em análise', path: '/carteira/enviada', ref: [14], changes: ['Prazo em destaque: "até 3 dias úteis", com data.', 'Diz que já dá para vender enquanto isso.', 'CTA "Criar meu produto" segue o fluxo (antes, "Finalizar" jogava para o Financeiro).'] },
  { id: 'S15', label: 'Produto', path: '/produto/novo', ref: [15], changes: ['Tipo escolhido no topo.', 'Rascunho salvo automaticamente.', 'Aviso de nome repetido.', 'Descrição e imagem opcionais.'] },
  { id: 'S16', label: 'Configurações do produto', path: '/produto/:id', ref: [16], changes: ['Banner "precisa criar uma oferta" vira "Pronto para vender 1 de 2" + "Pronto para receber" com o estado real da carteira.', 'Seções geradas pelo tipo: Somente checkout esconde Área de membros, Turmas e Canais e mostra "Entrega externa".', 'Selo em cada seção: obrigatório para vender, para receber ou opcional.', 'Carteiras não aparece esmaecida: mostra o status.'] },
  { id: 'S17', label: 'Oferta', path: '/produto/:id/oferta', ref: [17], changes: ['12 blocos viram 3 decisões: nome, preço e modalidade.', 'Modalidade sem pré-seleção e com confirmação do irreversível.', 'Prévia do checkout ao vivo (padrão Hubla).', 'Simulação "Você recebe" (6,99% + R$ 2,49).', 'Opções avançadas recolhidas; Dólar e Euro desligados.'] },
  { id: 'S18', label: 'Ofertas', path: '/produto/:id/ofertas', ref: [18], changes: ['Toast "Oferta criada. Seu link já está vendendo."', 'Banner "vincular carteira" substituído pelo estado real da carteira.', 'Oferta mostra o status único do produto.'] },
  { id: 'S19', label: 'Seu link', path: '/produto/:id/link', ref: [19], changes: ['O modal vira a tela de conclusão (o modal segue disponível na lista).', 'Estado sempre explícito: vende agora, recebe após a aprovação.', 'Saldo retido visível desde R$ 0,00.', '"Abrir checkout" para testar como comprador.'] },
  { id: 'S20', label: 'Checkout do comprador', path: '/checkout/:offerId', ref: [20], changes: ['Checkout funcional igual em qualquer estado da carteira: a trava é do produtor, nunca do comprador.', 'Sem "não está aceitando compras".', 'Nada em inglês: "Já comprei" e "Venda seu produto digital com a Lastlink".'] },
  { id: 'S21', label: 'Painel', path: '/painel', ref: [], isNew: 'Tela nova. Na referência não havia painel com pendências: só o painel vazio (step 6) e banners que pediam uma coisa de cada vez.', changes: ['"Continue de onde parou" e pendências por produto no topo.', 'Carteira com saldo Retido e Disponível.', 'Produtos com o status único e "Continuar configuração".', 'Notificações com histórico (venda, análise, aprovação com "R$ X liberados").'] },
];

export function screenForPath(pathname: string): ScreenInfo | undefined {
  return screens.find((s) => {
    const re = new RegExp('^' + s.path.replace(/:[a-zA-Z]+/g, '[^/]+') + '/?$');
    return re.test(pathname);
  });
}
