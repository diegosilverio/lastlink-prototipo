# Lastlink · Protótipo de onboarding do produtor

Protótipo navegável para o case de Product Design: a jornada de um produtor novo na Lastlink, **da landing até a oferta criada e o link de venda visível**, com a validação da carteira dentro do fluxo.

Dados mockados, sem backend, sem rede, sem coleta real de dados. O estado fica no `localStorage` do navegador.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # typecheck + build de produção
```

## Roteiro de demonstração (menos de 3 minutos)

1. **Landing** → "Criar conta grátis" → "Continuar com o Google" → **Sobre você**: Produtor digital, "Não, é minha primeira vez", "Ainda não faturo" → Continuar.
2. **Boas-vindas**: linha do tempo das 6 etapas, "O que ter em mãos" e o card escuro anunciando a carteira → "Começar".
3. **O que vai vender**: escolha **Somente checkout** → Continuar.
4. **Recebimento: antes de começar** → "Criar carteira agora". Preencha titular (confirme no modal), dados (CPF, nascimento, PEP), CEP (preenche sozinho), documento (RG). No envio, tire só a frente e toque "Confirmar documento" para ver o erro apontando o verso. Toque **"Salvar e continuar depois"** → painel mostra "Continue de onde parou" (recarregue a página para provar a persistência) → "Continuar carteira" → verso → selfie → **"Enviar para análise"**.
5. **Carteira em análise** → "Criar meu produto" → nome → **Configurações em checklist**: "Pronto para vender 1 de 2" e "Pronto para receber: em análise".
6. **Criar oferta**: digite nome e preço e veja a **prévia ao vivo**; escolha a modalidade (nada vem marcado) → "Salvar e começar a vender" → confirme a modalidade → toast **"Oferta criada. Seu link já está vendendo."** → "Ver meu link de venda".
7. **Seu link** → "Abrir checkout como comprador" (abre em nova aba) → preencha e pague com Pix (confirma sozinho em ~3 s) → volte à aba do produtor: toast **"valor retido"** e saldo retido sobe.
8. "Ir para o painel" → **Cenário → "Aprovar carteira agora"** → notificação "Carteira aprovada. R$ X liberados.", saldo passa de Retido para Disponível, produto vira "Vendendo".
9. Em qualquer tela, **Cenário → "Como era"** mostra o step original e o que mudou. "Mostrar anotações" liga os balões A02…A24, HOT e HUB.

### Painel de cenário (canto inferior esquerdo)

Estado da carteira (5 estados), "Aprovar carteira agora", "Simular venda" (Pix, cartão ou boleto, com valor), tipo de produto, "já vende em outra plataforma", "Ir para o step…" (cria dados mínimos se faltarem), "Como era", "Mostrar anotações" e "Resetar protótipo".

## Step de referência → tela do protótipo

| Step | Tela de referência | Tela no protótipo | Rota | Arquivo |
|---|---|---|---|---|
| 0 | Landing escura | S00 Landing (réplica da atual, sem alterações) | `/` | `S00-Landing.tsx` |
| 1 | Criar conta | S01 Criar conta · Etapa 1 | `/criar-conta` | `S01-CriarConta.tsx` |
| 2–5 | Perfil, WhatsApp, "de onde conhece", faturamento | S02 Sobre você (uma tela) · Etapa 2 | `/sobre-voce` | `S02-SobreVoce.tsx` |
| 6 | Painel Produtos vazio | S06 Boas-vindas e visão geral | `/boas-vindas` | `S06-BoasVindas.tsx` |
| 7 | O que você vai vender | S07 O que vai vender · Etapa 3 | `/tipo` | `S07-TipoProduto.tsx` |
| — (novo, antes do 8) | — | S08A Recebimento: antes de começar · Etapa 4 | `/recebimento` | `S08A-Recebimento.tsx` |
| 8 | Criar carteira 1 de 6 | S08 Carteira · titular | `/carteira/titular` | `S08-CarteiraTitular.tsx` |
| 9 | Dados pessoais 2 de 6 | S09 Carteira · dados | `/carteira/dados` | `S09-CarteiraDados.tsx` |
| 10 | Endereço 3 de 6 | S10 Carteira · endereço | `/carteira/endereco` | `S10-CarteiraEndereco.tsx` |
| 11 | Documento 4 de 6 | S11 Carteira · documento | `/carteira/documento` | `S11-CarteiraDocumento.tsx` |
| 12 | Envio do documento | S12 Carteira · envio | `/carteira/envio` | `S12-CarteiraEnvio.tsx` |
| 13 | Selfie 5 de 6 | S13 Carteira · selfie | `/carteira/selfie` | `S13-CarteiraSelfie.tsx` |
| 14 | Dados enviados 6 de 6 | S14 Carteira em análise | `/carteira/enviada` | `S14-CarteiraEnviada.tsx` |
| 15 | Criar produto | S15 Produto · Etapa 5 | `/produto/novo` | `S15-Produto.tsx` |
| 16 | Configurações do produto | S16 Configurações como checklist | `/produto/:id` | `S16-ConfigProduto.tsx` |
| 17 | Formulário de oferta (12 blocos) | S17 Oferta com prévia ao vivo | `/produto/:id/oferta` | `S17-Oferta.tsx` |
| 18 | Lista de ofertas | S18 Ofertas | `/produto/:id/ofertas` | `S18-Ofertas.tsx` |
| 19 | Modal Links de venda | S19 Seu link · Etapa 6 (modal segue na lista) | `/produto/:id/link` | `S19-SeuLink.tsx` |
| 20 | Página do comprador bloqueada | S20 Checkout do comprador | `/checkout/:offerId` | `S20-Checkout.tsx` |
| — (novo) | — | S21 Painel depois do onboarding | `/painel` | `S21-Painel.tsx` |

Cada arquivo de tela abre com um comentário indicando o step que substitui; o mesmo mapeamento alimenta "Como era" (`src/state/reference.ts`).

## Estrutura

```
src/
  theme.css          tokens (fonte única de cor, raio e tipografia) + contraste conferido
  app.css            layout e componentes, só consome tokens
  state/
    types.ts         WalletStatus, ProductType, OfferStatus, ProductStatus…
    store.ts         Zustand + persist (localStorage) + sincronização entre abas
    status.ts        getProductStatus() — ÚNICA fonte do status do produto; saldos; metas de status
    copy.ts          texto da trava por local e estado da carteira (seção 7)
    money.ts         BRL, taxa 6,99% + R$ 2,49, máscaras, dias úteis
    reference.ts     21 steps de referência, telas, "o que mudou"
    annotations.ts   achados A02…A24, HOT, HUB
  ui/                Button Card Input Radio Toggle Stepper Checklist Badge Banner Modal Toast Sidebar PageHeader
                     Shell WalletStep LockBanner WalletCard LinkBox LinksModal ProductsCard Notifications Note QrMock
                     ScenarioPanel ComoEra
  screens/           uma por tela, com o step no nome
```

### Regras de estado

- Salvou a oferta → oferta `ativa` → o link vende, qualquer que seja a carteira.
- Venda com carteira não aprovada → `retido`. Na aprovação, cada venda vira `liberado` no prazo do meio de pagamento (Pix na hora, boleto 2 dias úteis, cartão 14 dias); notificação + e-mail mockado "Carteira aprovada. R$ X liberados."
- `recusada` mantém as vendas retidas, mostra o motivo e leva direto ao documento.
- `getProductStatus()` → `rascunho` | `vendendo_recebimento_pendente` | `vendendo`, usado na lista de produtos, configurações, ofertas, modal/tela de links e checklist.

## O que ficou simplificado ou mockado

- **Landing (S00):** réplica da www.lastlink.com, com a mesma estrutura, ordem das seções e visual dark, sem alterações de design. Pessoas, fotos, logos de investidores e parceiros e matérias de imprensa viraram placeholders, e os textos longos estão resumidos. Todo o texto fica em `src/screens/landing/content.ts`, para trocar pelos originais se quiser.

- **Conta:** "Continuar com o Google" cria a conta fictícia "Ana Souza"; "Entrar" só retoma a sessão salva. Sem autenticação.
- **Carteira:** CEP preenche sempre o mesmo endereço; câmera, upload e QR "Continuar pelo celular" são ilustrativos; a análise só muda pelo painel de cenário.
- **Checkout:** Pix confirma sozinho após ~3 s; cartão aprova sempre. Sem boleto no checkout (boleto existe no "Simular venda"). A página de vendas abre o mesmo checkout.
- **Links:** o endereço exibido é `pay.lastlink.com/…`; o copiado abre o checkout local.
- **Tipos além de Somente checkout:** funcionam até a escolha; a seção de entrega no S16 é resumida (modal "fora do escopo").
- **Opções avançadas** da oferta (moedas, cupons, order bump, afiliados) são só interruptores, sem efeito além da prévia.
- **Fale com um especialista**, Configurações adicionais, Integrações e as áreas do menu lateral (exceto Dashboard, Produtos e Financeiro) levam a telas ou modais "fora do escopo".
- **Parcelamento:** a simulação mostra o valor sem juros; o texto informa que os juros ficam com o comprador.
- **Nome e preço** da oferta não são editáveis depois (só a regra é comunicada).
- **Responsivo:** conferido de 375px a 1440px; menu lateral vira gaveta, checklist vira cabeçalho recolhível e a prévia da oferta vira aba.

## Hipóteses a validar (fora do código)

Vender antes da carteira aprovada é a hipótese mais forte e mais arriscada (Risco, PLD/KYC, chargeback). Guarda-corpos sugeridos: teto de saldo retido, prazo para concluir a carteira antes de pausar novas vendas, estorno automático se a carteira for recusada em definitivo.
