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
