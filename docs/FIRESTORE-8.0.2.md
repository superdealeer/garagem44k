# Firestore · organização e manutenção 8.0.2

A migração é incremental, sem apagar os documentos existentes. Não é necessário Blaze.
O jogador continua sendo um agregado atômico: separar saldo, estoque e custódia em documentos independentes aumentaria leituras e criaria risco de venda/entrega duplicada.
A configuração global já existente passa a ser a única fonte dos campos de configuração duplicados nos saves. No primeiro salvamento, os campos legados duplicados são removidos; eventos concluídos, direitos, temporizadores, inventário, histórico e recibos permanecem.

## Onde consultar e editar pelo Firebase Console

| Coleção/documento | Campos e função |
|---|---|
| players/{UID} | state.cash (inteiro), state.pistons, state.fragments, state.level, state.xp, state.capacity, state.bills; state.inventory (veículos), state.empire.salvage (restauros), state.transportTrips (entregas), state.branchProfiles750.{ID} (dados de cada filial); state.operationReceipts (recibos). |
| roles/{UID} | role, banned. Não confundir com dados de progressão. |
| world/current | catalog (modelos e configurações), events, eventRewardOverrides, launchCampaigns, missionRewards, salesGoal744, theme.content.salvage; system70.pausedSystems764, system70.auctionSchedule769, system70.marketClock769; maintenance. |
| leaderboard/{UID} | Resumo público derivado, incluindo rank802.sales, bestProfit, profit, wealth, level, google; branches750. NÃO editar para corrigir saldo, XP, propriedade ou vendas: corrigir a fonte em players. Google é atualizado a partir do vínculo de Authentication, não do console de Firestore. |
| companies762/{rodada}-{empresa} | Rodadas de ações, preços, receitas, donos e governança. Não remover uma rodada com direitos pendentes. |
| listings/{ID}, offers/{ID} | Custódia, anúncios, leilões e ofertas compartilhadas. Não editar isoladamente patrimônio/custódia. |
| audit/{ID} | Histórico das operações administrativas executadas pelo painel. |
| world/current.system70 | Administração global dos módulos e relógios. |

O restante das coleções/IDs continua compatível. Para edição direta: faça backup/exportação disponível ou guarde o valor anterior, prefira uma conta desconectada/pausada, altere apenas o campo desejado (tipo correto) e confirme ao entrar novamente. Edição direta pelo console não passa pela auditoria interna do jogo; operações com custódia e recursos encadeados devem ser feitas pelo painel, que valida e audita.

## Gravação e ranking

- Operações locais de restauro/oficina são agrupadas em uma transação de até 40 alvos. As etapas são validadas pelo estado atual; falhas de negócio são individualizadas. O motor mantém recibos de idempotência.
- Gravações normais usam máscaras de campos modificados; a migração de campos removidos substitui o mapa de estado atomicamente. Firestore cobra por documento escrito, não por tamanho; o ganho de quantidade é principalmente o lote e a supressão de publicações que só mudariam patrimônio.
- Resumo público usa quatro métricas, não os 9 antigos rankings com NPCs; o cache de consultas serve por 15 minutos, acesso ao ranking e comunidade sob demanda. Cálculo legado de economia global/missões continua separado.
- As quatro métricas pesam igualmente: percentil de cada indicador frente às matrizes reais, soma dos quatro percentis, e posição comparada apenas às contas reais. Empates não contam como jogadores superados; filiais figuram no ranking, sem inflar a população. Sem vendas: Sem Classificação; Bronze abaixo de 20%; Prata 20–39%; Ouro 40–59%; Platina 60–74%; Diamante 75%+; Global 75%+ com Google vinculado e nível da matriz >=50. Histórico anterior é lido pelo adaptador; elegibilidade Google/nível fica disponível após o próximo salvamento da conta.
- Patrimônio público é atualizado na publicação periódica ou junto de alterações públicas relevantes; a visão própria reflete o saldo atual. Ranking não realiza gravações de resultados a cada abertura.
- No Spark, operações dependem de clientes conectados e transações autorizadas. Sem servidor confiável não existe execução autônoma quando todos estão desconectados nem proteção integral contra alterações no próprio cliente; prazos são reconciliados ao voltar.
