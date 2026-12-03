/**
 * Conteúdo da réplica da landing (www.lastlink.com) — S00.
 *
 * Estrutura, ordem das seções, rótulos curtos, preços e prazos seguem a landing atual.
 * Textos longos estão resumidos com outras palavras, e pessoas, fotos, logos de terceiros e
 * matérias de imprensa foram trocados por placeholders fictícios (não copiamos imagens nem
 * depoimentos reais). Para a banca, troque os textos aqui pelos originais, se quiser:
 * todo o texto da página sai deste arquivo.
 */

export const nav = ['Produto', 'Para quem', 'Preços'];

export const hero = {
  title: 'O checkout completo que vende mais e paga mais rápido.',
  sub: 'Feito para quem vende produto digital com direct response, do low ticket ao high ticket.',
  cta: 'Criar conta grátis',
  saldo: 'R$ 1.809.970,15',
  checkout: { seller: 'Produtora Exemplo', tag: 'DIRECT RESPONSE', product: 'E-book + Order Bump', price: 'R$ 54,90' },
  access: ['E-book liberado para download', 'Bônus do order bump entregue junto'],
};

export const investors = { label: 'Investida por', names: ['Investidor A', 'Investidor B', 'Investidor C', 'Investidor D'] };

export const promo = {
  eyebrow: 'Black Friday Lastlink',
  title: 'Suas vendas viram uma viagem de experiência.',
  cta: 'Garanta sua vaga',
};

export const creators = {
  kicker: 'Junte-se a milhares de produtores na plataforma de conteúdos e eventos.',
  titleA: 'De estrategistas a especialistas: somos escolhidos pelos ',
  titleB: 'melhores',
  people: [
    ['Produtor 1', 'Agência & Estrategista'],
    ['Produtora 2', 'Empreendedorismo Feminino'],
    ['Produtor 3', 'Mentoria High-ticket'],
    ['Produtora 4', 'Comunidade Feminina'],
    ['Produtor 5', 'Mercado Financeiro'],
    ['Produtora 6', 'Empreendedorismo'],
    ['Produtor 7', 'Estrategista'],
    ['Produtora 8', 'Empreendedorismo Digital'],
    ['Produtor 9', 'Aplicativo · Assinatura recorrente'],
    ['Produtora 10', 'Fitness'],
    ['Produtor 11', 'Direct Response'],
    ['Produtora 12', 'Marketing'],
  ],
};

export const platform = {
  eyebrow: 'Plataforma',
  titleA: 'Onde negócios digitais encontram a infraestrutura que ',
  titleB: 'escala',
  tabs: [
    { id: 'Checkout', title: 'Mais conversão em cada etapa, sem atrito.', text: 'O comprador clica, paga e pronto. Tentativa de aprovação em mais de uma adquirente, order bump no momento certo, tela limpa e pensada para o celular.' },
    { id: 'Funil de vendas', title: 'Upsell e downsell sem sair do fluxo.', text: 'Monte a sequência de ofertas depois da compra, com um clique para aceitar.' },
    { id: 'Assinaturas', title: 'Receita recorrente no mesmo motor.', text: 'Cobrança automática, retentativa e controle de inadimplência.' },
    { id: 'Área de membros', title: 'Seu conteúdo com a sua cara.', text: 'Módulos, aulas e certificados, com acesso liberado na hora.' },
    { id: 'Grupos Pagos', title: 'Pagou entrou, cancelou saiu.', text: 'WhatsApp, Telegram, Discord e Instagram com porta automática.' },
    { id: 'Analytics', title: 'Os números que importam, em tempo real.', text: 'Vendas, conversão e recorrência no mesmo painel.' },
    { id: 'Tracking', title: 'Atribuição que bate com o seu anúncio.', text: 'Pixels e eventos de servidor configurados por oferta.' },
    { id: 'Integrações', title: 'Conecta com o que você já usa.', text: 'Ferramentas de e-mail, CRM e automação.' },
    { id: 'Afiliados', title: 'Seu exército de vendas.', text: 'Programa nativo com comissão e links rastreados.' },
    { id: 'Co-produção', title: 'Divida a receita sem planilha.', text: 'Split automático entre sócios a cada venda.' },
  ],
};

export const support = {
  eyebrow: 'Suporte',
  title: 'Gerente de contas exclusivo e atendimento todos os dias, para você e seus clientes.',
  items: [
    ['Todos os dias, 9h–22h', 'Gente de verdade respondendo, inclusive em feriado.'],
    ['Gerente de contas exclusivo', 'Para quem fatura acima de R$ 30 mil/mês.'],
    ['Lançamento acompanhado', 'Avise a data e o time acompanha seu pico.'],
  ],
  faqLink: 'Ainda com dúvidas? Veja o FAQ →',
  quote: 'Depoimento de produtora cliente sobre o acompanhamento da gerente de contas (placeholder).',
  quoteBy: ['Produtora cliente', 'Cliente Lastlink'],
};

export const journey = {
  eyebrow: 'Experiências e networking desenhados para você',
  title: 'Jornada de experiência & Lastlink Club.',
  text: 'Conforme você vende, desbloqueia acesso a uma comunidade com grandes nomes do mercado e experiências como jantares, eventos e viagens.',
  levels: ['Até R$ 10 mil', 'R$ 10 mil', 'R$ 50 mil', 'R$ 100 mil', 'R$ 500 mil', 'R$ 1 mi', 'R$ 5 mi', 'R$ 10 mi', 'R$ 25 mi'],
  levelNames: ['Starter', 'Bronze', 'Prata', 'Ouro', 'Platina', 'Club', 'Club', 'Club', 'Club'],
  clubFrom: 5,
  clubTitle: 'Lastlink Club',
  clubText: 'Uma comunidade que reúne grandes nomes do mercado em conexões e experiências únicas.',
};

export const pricing = {
  eyebrow: 'Preços',
  title: 'Só paga quando vende.',
  sub: 'Sem taxa escondida.',
  rate: '6,99%',
  fixed: '+ R$ 2,49',
  per: 'por venda aprovada.',
  bullets: ['Pix disponível na hora', 'Cartão em até 14 dias (ou ~2 dias, com taxa de antecipação)', 'Boleto em ~2 dias', 'Tudo incluso na mesma taxa'],
  cta: 'Criar conta grátis',
  calcTitle: 'Transparência Lastlink',
  calcSub: 'Faça a conta da sua venda e veja, linha a linha, o que fica com você.',
};

export const enterprise = {
  title: 'Seu faturamento é acima de R$ 30 mil por mês?',
  sub: 'Migre para a Lastlink e aumente seu lucro em 24h.',
  cta: 'Fale com nossos especialistas',
  cols: [
    ['Gerente de contas exclusivo', 'apoiando sua operação 7 dias por semana, das 9h às 22h.'],
    ['Onboarding e migração', 'com time dedicado, de ponta a ponta.'],
    ['Taxas especiais', 'para o seu volume, com mais lucro no caixa.'],
  ],
};

export const solutions = {
  eyebrow: 'Soluções',
  title: 'O que você vende, do jeito que você vende.',
  text: 'Lançamento, perpétuo, marca própria ou direct response: você escolhe a estratégia e a Lastlink entrega a infraestrutura certa para cada formato.',
  tabs: [
    { id: 'Comunidades', title: 'Sua comunidade paga no WhatsApp, Telegram ou Instagram.', bullets: ['Porta automática: pagou entrou, cancelou saiu', 'Cobrança recorrente no mesmo motor de pagamento', 'Membros gerenciados sem planilha'] },
    { id: 'Cursos', title: 'Cursos com área de membros pronta.', bullets: ['Acesso liberado na hora da compra', 'Módulos, aulas e certificados', 'Turmas e prazos de acesso'] },
    { id: 'E-books e arquivos', title: 'Arquivos entregues no e-mail do comprador.', bullets: ['Link de download automático', 'Order bump com bônus', 'Ticket baixo com checkout rápido'] },
    { id: 'Mentorias', title: 'Mentorias com agenda e turma.', bullets: ['Parcelamento para ticket alto', 'Grupo exclusivo para mentorados', 'Renovação automática'] },
    { id: 'Eventos', title: 'Ingressos com QR na entrada.', bullets: ['Lotes e virada automática', 'Check-in no celular', 'Configuração assistida'] },
    { id: 'SaaS e Apps', title: 'Assinatura para o seu software.', bullets: ['Webhooks de acesso', 'Planos mensais e anuais', 'Retentativa de cobrança'] },
    { id: 'High-ticket', title: 'Venda de alto valor sem perder aprovação.', bullets: ['Dois cartões na mesma compra', 'Pix parcelado', 'Gerente de contas'] },
  ],
};

export const faq = {
  eyebrow: 'Perguntas frequentes',
  title: 'Perguntas que quem vende de verdade faz.',
  items: [
    ['Qual é a taxa da Lastlink?', '6,99% + R$ 2,49 por venda aprovada, sem mensalidade.'],
    ['Em quanto tempo eu recebo?', 'Pix na hora, boleto em cerca de 2 dias e cartão em até 14 dias (ou ~2 dias com antecipação).'],
    ['Serve para low ticket e lançamento ao mesmo tempo?', 'Sim, com ofertas e checkouts diferentes no mesmo produto.'],
    ['Tem programa de afiliados nativo?', 'Sim, com comissão configurável e links rastreados.'],
    ['Preciso de contrato ou fidelidade?', 'Não. Você paga só quando vende.'],
    ['É difícil migrar?', 'Quem fatura acima de R$ 30 mil/mês tem time de migração dedicado.'],
    ['O que acontece com o acesso quando o cliente cancela?', 'O acesso é removido automaticamente.'],
    ['A Lastlink aguenta meu volume quando eu escalar?', 'Sim, a infraestrutura é preparada para picos de lançamento.'],
    ['O que é o Lastlink Club?', 'A comunidade de produtores que atingem os maiores marcos de venda.'],
    ['Existe jornada de premiação?', 'Sim, com experiências desbloqueadas por marco de faturamento.'],
  ],
};

export const press = {
  title: 'A Lastlink na mídia.',
  items: ['Veículo de negócios', 'Revista de economia', 'Portal de startups'].map((v, i) => ({
    outlet: v,
    headline: ['Matéria sobre a rodada de investimento da Lastlink.', 'Perfil sobre transformar criadores em empreendedores.', 'Reportagem sobre o crescimento da Lastlink no último ano.'][i],
  })),
};

export const finalCta = { title: 'Sua operação inteira num lugar só: vende, entrega e o dinheiro cai.', cta: 'Criar conta grátis' };

export const footer = {
  company: ['© Lastlink Tecnologia SA', 'Nova Lima, Minas Gerais'],
  cols: [
    ['Plataforma', ['Produto', 'Para quem', 'Preços']],
    ['Programas', ['Afiliados', 'Co-produção', 'Lastlink Club']],
    ['Utilidades', ['Central de ajuda', 'Reembolso', 'Canal de denúncias']],
    ['Institucional', ['Termos de uso', 'Carreiras', 'Regulamento experiências de jornada']],
  ] as [string, string[]][],
  app: 'App para produtores',
  social: 'Siga a gente nas redes sociais:',
};
