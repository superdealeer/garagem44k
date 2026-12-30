# 7.6.2 — Operação e economia (rascunho, NÃO PUBLICAR)

Base de produção: `285aed9b2c5db727785c496334e06943919a9d60` (7.6.1).
Esta branch documenta uma etapa parcial do pedido de 30/12/2026, não uma versão homologada.
Manter a main intacta até toda a suíte de testes, Firebase e smoke passarem.

## Implementação candidata e como configurar
- **Showroom**: fornecedores, pátio e busca usam a vista de catálogo por padrão, com destaque individual opcional. CSS em `src/presentation/cockpit758.css`, opções de vista em `src/app.js`, cards em `src/vehicle-cards.js`. Comparação monetária com a referência em `src/price762-ui.js`, usada em diferentes canais.
- **Progressão**: constantes em `src/progression762.js`: pintura Nv. 10, Stage 1/2/3 Nv. 15/45/75, filiais Nv. 15/30/50/75/100 com intervalo de 7 dias para expansões novas. Funcionários liberados por cargo; contratados legados mantidos. Ferro-velho de 1 a 10 vagas até Nv. 73, depois redução gradual de duração. Financiamento de cliente desde Nv. 15 (50%, 3 parcelas) até Nv. 100 (90%, 14). A tabela é uma proposta de balanceamento; validar com jogadores em carreiras reais.
- **Clientes**: `src/customer762.js` limita trocas de 22% a 72% do valor do modelo alvo e próxima compra de cliente identificado entre 70% e 165% do antigo (no máximo 3 anos mais antigo). Regras candidatas, não dados reais do mercado.
- **Oficina e Estética**: `src/workshop761.js` e `src/workshop761-ui.js`. Preparação, pintura, custo e pedido de entrega na negoc. `src/deal-ui.js`, `src/negotiation.js` e `src/engine.js`: proposta pode incluir pintura, estágio e frete do próprio lojista. Frete acrescenta cinco pontos percentuais antes dos limites e ocupa a cegonha. Custo deduzido no aceite.
- **Transporte**: `src/transport.js` propõe duas a cinco vagas após 0/100/400/1000 compras; fila de três cargas; Mercado usa frota própria da loja virtual com cinco lugares, entrega de 90 s após janela de carregamento. `buyBatch762` em `src/engine.js` valida a compra inteira antes de substituir a cópia do save. A UI de compra permite quantidade do mesmo modelo; carrinho multimodelo ainda pendente.
- **Leilão**: `src/house73.js` horários de Brasília 08–11h30 e 13h30–18h, catálogo restrito, relógio, lotes da casa e simulação de lances. `src/storage.js` e `src/engine.js` adicionam controles. Não remover reservas históricas de jogadores nem impedir sua liquidação.
- **Apresentação**: `src/views.js` e `src/beta.js` melhoram visual de eventos/visão geral, não descartam automaticamente campanha avançada só por atingir limite legado de lançamentos. `src/presentation/rail.js` consulta lista de jogadores reais e mostra apenas atividade recente. HUD expande rótulos de Compra/Vendas.
- **Obsoletos**: comando IPO desativado, dado legado removido em avanço de perfil; Megafone descontinuado no cliente e comandos do adaptador; revisar regras e todos os emissores antigos antes de lançar.

## Decisões aprovadas pelo proprietário
1. Ações de cada empresa são **globais**, 100% do total dividido entre todos os jogadores. Não criar saldo de 100% por perfil.
2. Veículos restritos ao leilão, mesmo quando apreendidos pelo Detran, **não poderão ser revendidos** pelo Detran; precisam continuar resgatáveis pelo dono.

## Pendências que impedem publicação
- Bolsa e compra do próprio Garagem 44K: novos documentos compartilhados para oferta e posse, transferência de caixa e ações na mesma transação, contabilização idempotente de eventos confiáveis, revisão de regras Firestore. Não migrar carteira fictícia automaticamente para propriedade global. Integrar 44K Log, Banco, Ferro-velho, Casa de Leilões, Oficina e Estética, Detran; dividendos e descontos, propriedade única; exclusividade de eventos para acionistas elegíveis; fórmula da propriedade do Garagem 44K com piso de R$ 250 milhões e aumentos posteriores conforme pedido. A bolsa antiga ainda existe nesta branch.
- Detran: documentação por exemplar, encargos/parcelas, relógio de apreensão, pátio, resgate e leilão de elegíveis. Proteger CarPass/VIP/eventos/supermarcas/outros restritos de alienação. Apreensão e transferência de posse precisam ser idempotentes inclusive em duas sessões. Taxas de importação a cada 12h e ligação com Detran/banco ainda não implementadas.
- Financiamento de compra para lojista em todos os canais, estatísticas de seguro, movimentos econômicos confiáveis das empresas, limite e benefícios do dono do ferro-velho; sorteios por tickets, quadro completo de três vagas por cargo, marketing, margens individualizadas, salário a cada hora e suspensão com 24h em atraso.
- Filtros de marca e quantidade de etapa dos eventos, revisão completa da edição do Le Mans e eventos agendados; teste ponta a ponta em contas existentes.
- Revisar todos os caminhos de pintura/tuning fora da Oficina, finalize a desativação do megafone nos dados/regras e migração do IPO; validar que nenhuma funcionalidade essencial foi perdida.
- Carrinho multimodelo visual com validação de cotas, saldo, estoque, fragmentos e fila.
- Homologar layout 320/360/390/1024/1440px, identidade DOM de swipe, tutorial e navegação.

## Homologação local desta etapa
- `npm run catalog:check`: 498 registros, 8 arquivos, passou.
- `node --test tests/patch762.test.js`: 6/6 passaram.
- `npm test`: 224/249 passaram, 25 falharam (ainda há contratos antigos de testes que conflitam com novas regras e regressões a investigar, não assumir sucesso).
- `npm run test:firebase`: indisponível, CLI firebase não instalada.
- `tests/browser-smoke.py`: iniciado, Chromium local sem executável; validação responsiva não concluída.
- Não alterar regras de produção nem abrir manutenção automaticamente por esta branch.

## Roteiro de retomada
1. Reconciliar testes antigos com produto, mantendo todas as garantias de domínio e cobertura do tutorial; fixar relógio nos casos de leilão. Verificar PR e CI.
2. Separar por departamentos e executar migrações versionadas, mantendo IDs e saves. Ações financeiras compartilhadas devem ser atômicas, com recibo de idempotência. Não confiar em totais enviados livremente pelo cliente.
3. Testar concorrência de dois jogadores tentando adquirir a mesma última ação ou último exemplar, resgate durante leilão, retry e desconexão. Somente então ativar novos sistemas.
4. Depois de homologação completa, revisar manutenção via controle existente do admin e decidir abertura.

## Segunda etapa — retomada após o rascunho

As pendências da seção histórica acima **não representam o estado atual**.
A revisão seguinte acrescenta:

| Área | Implementação candidata |
|---|---|
| Bolsa | `src/exchange762.js`, `src/storage.js` e `firestore.rules`: sete empresas, emissão global de 100 pontos percentuais, compra e resgate de dividendos em transação, recibos idempotentes, preços por atividade, descontos; carteira simulada anterior liquidada em dinheiro virtual sem fabricar propriedade. O administrador inaugura a Bolsa pelo Banco Central. |
| Detran | `src/detran762.js` e `src/detran762-ui.js`: etapas por exemplar, custos e duração por canal; IPVA 0,3% e importação 0,1% por 12h; aviso após 3 parcelas, apreensão após 13h, oferta de resgate e taxa de pátio; leilão a partir de 36h para modelos elegíveis, lance inicial de 40% e regularização adicional exibida antes do lance. Compras/negociações/oficina excluem exemplares pendentes. Oferecer 1–3 custos ao cliente soma 3 p.p. por etapa e deduz o custo da margem. Estoque existente recebe registro inicial regular para evitar apreensão retroativa. |
| Funcionários | `src/staff-management.js`, `src/staff762-ui.js`: três vagas na maior parte dos cargos; progressão da primeira vaga, diferenças por nível; gerente operacional adicional aos níveis 75/100; salário por hora e paralisação com 24h em atraso; margem, modelo, remuneração e pausa por contrato; marketing Nv. 5/50/100 e despachante após 50% do Detran. |
| Crédito e seguros | `src/dealer-credit762.js`: entrada, juros e parcelas por nível/reputação para Fornecedores e negociação com NPC vendedor. Estatística de ocorrências, danos e indenizações estimadas da cobertura do pátio. |
| Compras | Carrinho transitório de múltiplos modelos (`src/app.js`, `src/vehicle-cards.js`), máximo de 15 e limitadores do domínio, despacho atômico por uma única operação. |
| Ferro-velho | `src/salvage.js`: propriedade completa libera projetos de modelos 2020+ e limite de restauros ilimitado, respeitada a capacidade de pátio. |
| Eventos | `src/event-goals743.js`, `src/vehicle-picker743.js`: ao escolher filtro de marca/segmento para veículos expostos, sugerir a quantidade de modelos disponíveis no catálogo. Campanhas de estreia continuam visíveis mesmo quando a categoria Em breve é reservada a acionistas. |

As taxas, tetos, níveis, frete, remuneração e preços da Bolsa são **parâmetros de simulação**, não cotações do mundo real. A taxa de importação de 0,1% foi escolhida provisoriamente porque o pedido não definia o valor. Dividendos de serviços correspondem a 20% da receita contabilizada, distribuída conforme a participação e o período de posse. Compras de ações do Garagem44K seguem o piso global multiplicado por 1,3 e exigência de faturamento individual. O caixa das filiais e da matriz permanece separado; a operação de ações é na matriz.

### Segurança e publicação

A arquitetura Spark atual permite ao cliente escrever seu próprio save. As novas regras validam emissão global, débito/crédito em transação e titular, mas **não tornam os faturamentos/benefícios imunes a saves modificados**, nem demonstram que todos os serviços faturados foram efetivamente usados. A cópia de cotações é um cache, não autoridade de titularidade. É necessário homologar as regras no emulador e publicar as regras separadamente no Firebase somente quando o proprietário decidir ativar o patch. Em nenhum momento publicar diretamente em main ou exigir Blaze.

### Restante a concluir antes de liberar

- Sorteios de bilhetes com resultado justo e auditável, três ciclos de 8h, e extinção do sorteio automático anterior. Não há mecanismo confiável de aleatoriedade no cliente para uma competição global sem revisão de confiança.
- Leilão exclusivo de eventos para o proprietário da Casa de Leilões, incluindo regra de elegibilidade compatível com emissão global (somente um dono pode ter 100%).
- Crédito de compra no Marketplace e leilão compartilhados (reserva, cancelamento e devolução financiada); configuração individual completa dos compradores; mensuração exata do aumento de 60% no marketing, divulgação multicanal e contabilidade de automações.
- Completar contabilidade de todas as origens de receita, benefícios de todas as empresas e estatísticas por categoria de seguro; revisar importação em cada ponto de recebimento e cobrança pelo banco.
- Rever fluxos reais de edição de eventos e Le Mans, interface de atualizações não técnica, responsividade, tutorial e identidade do swipe em navegador.
- Validar efeitos em saves grandes e carga de Firestore, além de definir proteção contra manipulação do próprio save antes de confiar recursos globais a jogadores comuns.

### Testes desta revisão

- `npm test`: 258 testes aprovados no ambiente local (inclui `catalog:check`, 498 veículos em 8 arquivos).
- Novos testes de emissão, dividendos, exigência de faturamento, regularização e apreensão, salários, financiamento, atomicidade de lote, hub de gerenciamento e corrida pela última participação.
- `npm run test:firebase`: tentativa bloqueada porque a CLI Firebase não está instalada; adicionada cobertura para disputa de emissão no teste do emulador.
- `python tests/browser-smoke.py`: tentativa bloqueada por falta do Chromium do Playwright. Os asserts foram ajustados ao showroom padrão e à inclusão do Detran; a prova visual continua pendente.
- Não declarar homologação ou alterar manutenção com base somente na suíte local.

### Revisão de homologação seguinte
- Ajustado o cenário do emulador que inicialmente falhou por variável duplicada; sintaxe verificada com `node --check`.
- Compradores individuais passam a obedecer modelo, canal, teto de preço e intervalo próprio, mantendo a antiga estratégia por listas para funcionários sem modelo individual.
- A chance de gerar pedido com exemplar do estoque foi balanceada de 60% para 96% quando o marketing está ativo (+60% relativo, sem ultrapassar 100%). A automação de campanhas ainda precisa abranger todos os canais e custos.
- Expandidas as descrições ao jogador em Atualizações para Bolsa, Detran e Ranking.

## Bolsa de Valores: temporada permanente de 48 horas
- Calendário global com âncora à meia-noite de Brasília (UTC−03); cada empresa volta a oferecer 100 pontos percentuais na rodada seguinte.
- A compra é um investimento temporário **sem devolução do principal**. Os descontos cessam na virada; os dividendos acumulados permanecem resgatáveis uma única vez.
- Eventos apresenta a abertura, o relógio de encerramento e os controladores de 100% da rodada anterior. A Bolsa carrega automaticamente a rodada vigente ao entrar e ao cruzar o limite.
- src/exchange762.js contém preço, calendário, benefícios e dividendos; src/storage.js coordena as transações; firestore.rules impede mudar a oferta de rodadas encerradas ou resgatar duas vezes. Uma empresa faz parte de cada rodada sob a chave {rodada}-{empresa}. Não se apagam os documentos anteriores.
- O lançamento exige publicar as regras Firestore atuais **antes** de liberar a atualização; GitHub Pages não publica regras do Firebase. Faça a validação no emulador e mantenha a manutenção administrativa habilitada até confirmar o funcionamento em produção.
- Limitação Spark: o motor contabiliza serviços enviados pelo cliente; valores que ainda não foram consolidados ao virar a rodada não são transferidos à nova. Não há tarefa agendada de servidor nem garantia contra adulteração do próprio save.
