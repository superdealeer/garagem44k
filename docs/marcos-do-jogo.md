# Marcos do Jogo — proposta 7.6.3 (em homologação)

Em **Eventos → Marcos do Jogo**, o administrador configura até 24 etapas anuais, duas por mês: dia 1 a 16 e dia 16 ao primeiro dia do mês seguinte (horário de Brasília). Uma etapa criada durante a quinzena começa na configuração e não retroage. As etapas iniciadas são imutáveis para evitar recálculo de contribuições ou duplicação de recompensa.

- Individual: o próprio jogador atinge a meta.
- Coletivo por jogadores únicos: cada conta precisa superar o mínimo de operações; matriz e filiais somam, sem aumentar o número de pessoas.
- Coletivo por soma: a contribuição de cada conta compõe o total global.
- Cadastro: somente novos cadastros dentro do período; a contribuição individual para a recompensa é medida por vendas. É possível requerer e-mail verificado.
- Prêmios: utiliza o sistema de recompensas existente, com resgate único pela matriz, após atingir a meta e a contribuição individual.
- Condições: compras, vendas, faturamento, lucro registrado, financiamento, arremates, Marketplace, restaurações; adiciona compras/volume financiados pela concessionária, resgates do Detran, ações adquiridas e dividendos. Filtro único de marca/modelo/categoria/segmento/coleção em compras/vendas/faturamento/lucro.

## Arquivos

- `src/milestones763.js`: calendário, validação, progresso, apuração e resgate.
- `src/milestone-ui763.js`: tela e formulário de administração.
- `src/event-counters763.js`: contadores de operações efetivamente concluídas.
- `src/storage.js`: persistência, resumo por conta e resgate na transação existente.
- `tests/milestones763.test.js`: testes isolados.

## Limitações antes de publicar

Este protótipo reaproveita resumos públicos do Firestore. No Spark e com as regras atuais, os jogadores escrevem seus próprios saves/resumos; isto **não** oferece antifraude inviolável. É necessário homologar no emulador e navegador, endurecer regras/recibos de contribuições e definir auditoria antes de usar recompensas coletivas valiosas. A apuração acompanha o progresso sincronizado, e não consulta todas as contas em cada ação; transações únicas são contabilizadas por perfil, uma conta uma participação. Não há retroatividade anterior à sincronização da etapa. O lucro usa o indicador existente (não uma contabilidade fiscal completa). Os filtros combináveis, streak, trocas, adimplência, sorteios, detalhamento de oficina/logística/Detran e desafios de coleção avançados ainda precisam de instrumentação específica.

## Revisão 7.6.3
A implementação foi movida para src/systems/events/. O estado administrativo de marcos e certificações foi movido para world/current.system70 (protegido exclusivamente para administradores pelas regras existentes). Há condições de carreira e premiação para todo o servidor com confirmação administrativa, além dos filtros combinados e contadores descritos em PATCH-7.6.3.md.

### Continuação
A administração pode definir um prazo em dias dentro da quinzena e uma descrição. Após certificar uma meta para todo o servidor, o jogo concede o prêmio automaticamente na próxima transação normal autenticada de cada conta já existente à data de certificação, incluindo jogadores que estiverem offline. Um recibo na matriz impede duplicação; a caixa postal informa a entrega. Não se escreve em massa nos saves. Metas com contribuição individual continuam a usar resgate individual. O filtro por empresa/serviço/procedimento e os novos contadores exatos começam a ser observados na primeira sincronização da condição.
