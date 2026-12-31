# Arquitetura do Garagem 44K — 7.6.5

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


### Banco Central e Bolsa 7.6.5
- `bank-ui.js`: navegação, estatísticas e abas de crédito/contas.
- `exchange767.js`: cálculo puro de preço, escassez, dividendos ponderados pelo tempo, tomada, governança. `exchange762.js` preserva compatibilidade e fornece benefícios para os outros departamentos.
- `lottery767.js`: regras, sorteios, cotas, horários BRT, resultado; `lottery-storage.js`: transações, resgate e Firestore; `lottery-ui.js`: apresentação.
- Novos documentos versionados da Bolsa convivem com rodadas v1. As receitas consolidadas, sem atividade NPC fictícia como arrecadação real, limitam o pool; cotas não compradas e tempo não possuído não recebem dividendos.
- `lotteries767` contém rodada e bilhetes; `lotteryHeads767` contém ponteiros e acúmulo por modalidade. Não há cron Spark. Sessão de administrador fecha com aleatoriedade local e permissões Firestore; ausência de administrador adia liquidação. Bilhetes e valores são apenas virtuais. Não é um sistema para apostas reais.
- Publicação: validar e instalar o arquivo de regras em Firebase antes do GitHub Pages. Não substituir versão do jogo sem instalar regras ou novas operações falharão.
