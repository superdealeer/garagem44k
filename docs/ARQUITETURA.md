# Arquitetura do Garagem 44K — 7.6.4

O jogo continua estático, ES modules, Firebase Authentication + Firestore Spark.
Não requer Cloud Functions, servidores de pagamento ou Blaze.

| Área | Implementação | Responsabilidade |
|---|---|---|
| Entrada | index.html, src/app.js | Navegação, montagem, eventos de UI. |
| Motor | src/engine.js, src/domain-commands.js | Regras de domínio e despacho de ações. |
| Persistência | src/storage.js, firestore.rules | Transações, recibos, estado e sincronização. |
| Relógio global | src/systems/scheduler.js, offline.js | Relógios absolutos, manutenção em ciclos de 8h, reconciliação offline. |
| Registro | src/systems/registry.js | IDs e bloqueio de novas operações por departamento. |
| Logística | src/systems/transport/ | Carga, etapas, fila, cálculo, UI carregada por navegação. |
| Detran | src/systems/detran/ | Regularização, pátio, impostos, apreensão, resgate. |
| Bolsa e banco | src/systems/bank/ | Ações, descontos, créditos, sorteios, UI. |
| Leilões | src/systems/auctions/ e src/shared-trade.js | Calendário, custódia, lances, liquidação compartilhada. |
| Vendas | src/systems/sales/ e src/negotiation.js | Perfil de cliente, gesto, compatibilidade e negociação. |
| Coleções | src/systems/collections/ | Interface de modelos, progresso e resgate. |
| Oficina | src/systems/workshop/ | Serviços, custos e evolução. |
| Eventos e Marcos | src/systems/events/ | Esquemas, medição, etapas, condições e recompensas. |
| Staff / Ferro-velho / Progressão | src/systems/staff/, salvage/, progression/ | Regras por departamento. |
| Catálogo | src/catalog-data/ | Dados segmentados, IDs estáveis. |
| Arte | assets/ | Recursos locais otimizados e referências do catálogo. |
| Interface | src/presentation/ | Layout, elementos comuns, rotas e estilos específicos. |

Os módulos pequenos da raiz de src/ exportam a implementação real para preservar imports e saves antigos. Código de regras necessário à liquidação de operações permanece acessível globalmente; UI pesada pode ser importada por demanda. Outras interfaces e app.js ainda têm dependências estáticas; a separação física completa é uma migração incremental, não uma garantia de isolamento automático.

**Manutenção:** use o painel administrativo de módulos. O registro bloqueia novas operações; uma rota em curso, pagamento, dívida, custódia ou resgate já contratado não deve ser confiscado. Não apague arquivos importados: desative pelo registro, depois remova dependências e migre saves antes de excluir código. Firestore não roda cron com todos os browsers fechados; prazos absolutos são acertados ao voltar. A aba de leilão do Detran consulta diretamente os lotes abertos, além da lista compartilhada recente.

**Notas de economia:** frete normal usa a fórmula existente de entrega; a retirada própria usa metade do frete/duração, com benefícios ativos. Documentação e tributos seguem o Detran existente. Valores são virtuais e ajustes devem ser feitos no módulo de domínio, não só no HTML.

**Testes:** npm test; npm run test:firebase (emuladores locais); testes/browser-smoke.py (Chromium) e tests/browser-firebase.py. Revisar branch/PR antes de publicar. Histórico único em [CHANGELOG.md](../CHANGELOG.md).
