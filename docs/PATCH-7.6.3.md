# Garagem 44K — 7.6.3: Marcos, departamentos e manutenção
Data: 30/12/2026. Candidato à publicação, sujeito à homologação do GitHub Pages.

## Desempenho e organização
- Rotina genérica de sincronização e relógio compartilhado a cada oito horas; operações do jogador continuam transacionais. Prazos de propostas, entregas, documentação, garantias, cotas e serviços continuam disparando no instante necessário. O relógio desenhado na interface não grava no banco.
- Salários acumulados em lotes de 8h mantendo o valor horário e teto de 24 horas; marketing, cuidados da equipe e vendas automáticas de filiais legadas em ciclos de 8h. Sorteios legados têm três janelas BRT por dia. IPVA/taxa de importação continuam a cada 12h e Bolsa a cada 48h, conforme solicitado anteriormente.
- Cotação da Bolsa atualiza ao cruzar a rodada, ao pedir atualização manual ou após oito horas. Compra e liquidação revalidam a empresa dentro da transação.
- Código de 11 departamentos realocado para `src/systems/`, com exportações de compatibilidade nos caminhos antigos. Marcos, Oficina, galpão e trilhas têm carregamento de interface sob demanda. O núcleo ainda importa parte das regras necessárias à consistência e à liquidação simultânea de sistemas; não é uma separação total em serviços independentes.
- Administração: seção Manutenção individual de departamentos; estado em `world/current.system70.pausedSystems764`, escritura protegida por admin nas regras existentes. Gate antes de novas operações, sem bloquear recibos existentes, resgate de apreensão, pagamento de contas e liquidação. Administradores podem testar. A manutenção não apaga saves.
- Histórico de atualizações em `docs/releases/`. Caminhos de código na tabela do guia.
- CI sem job unitário duplicado para cada push; homologação completa ainda precede publicação. Reload do PWA tem revisão nova.

## Auditoria dos 24 itens do documento
| Item | Estado no código candidato |
|---|---|
| 1 Showroom | Catálogo é a vista padrão; cards e filtros compartilhados, destaque individual opcional. Falta validar a experiência visual na produção. |
| 2 Indicadores | Comparativo de valor-base em cards/canais via price762-ui.js. |
| 3 Progressão | Stage 1/2/3: Nv. 15/45/75; pintura Nv. 10; filiais, cargos, crédito, restauro e cegonha escalonados. Balanceamento real ainda exige telemetry de jogadores. |
| 4 Clientes | Trocas e próxima compra limitadas pela faixa de preço/ano; não garante perfeito ajuste de todo NPC. |
| 5 Agendamento | Eventos avançados e agendados preservam ID; validação específica em produção pendente. |
| 6 Eventos | Layout adaptado, Marcos e editor de filtros novos; homologação visual mobile pendente. |
| 7 Rivais | Rail usa jogadores reais recentes, ranking segue separado. |
| 8 Leilão | Duas janelas 08–11:30 e 13:30–18 BRT; lances e lotes NPC. |
| 9 Restrições | Bloqueio de canais, supermarcas, supercarros e coleções restritas; Detran preserva resgate. |
| 10 Oficina | Tuning e pintura por serviço, oferta na negociação. |
| 11 Entrega | Preparação, custo e frete da concessionária, tempo de cegonha. |
| 12 Bolsa | Ações globais, descontos e dividendos, rodada 48h sem devolução do principal. Spark ainda não é um motor financeiro autoritativo. |
| 13 Subsistemas | Crédito progressivo para fornecedor/NPC, transporte, restauro, funcionários, seguros e retirada IPO. **Parcial:** financiamento ainda não cobre todos os canais de compra; sorteios ainda não têm três tipos/bilhetes; leilão exclusivo de acionistas não implementado. |
| 14 Atualizações | Notícia pública descreve recursos, sem expor logs de commits. |
| 15 Garagem44K na Bolsa | Fórmula de preço e pisos, descontos e acesso por participação. |
| 16 Eventos | Filtros AND de catálogo, faixa de ano/preço, canal e margem positiva; condições e resgate por etapa. Novos contadores de crédito, serviços, Detran, ações e dividendos. **Parcial:** filtros de origem por troca/estado completo, streak, antifarm por NPC, adimplência e sorteios ainda exigem instrumentação. |
| 17 Megafone | Fluxos principais desativados, revisão de resíduos históricos ainda recomendada. |
| 18 Cotas | Rótulos Compra/Vendas expandidos. |
| 19 Detran | Processos, custos e apreensão, resgate, leilão elegível, descontos de ações. |
| 20 Marketing | Vagas Nv. 5/50/100; geração e preferência de procura por estoque; periodicidade de oito horas. |
| 21 Funcionários | Vagas, salário, pausa, margem e modelo por contrato; refinamento de eficiência por canal pendente. |
| 22 Importação | Encargos por 12h e apreensão; despachante e cobranças. |
| 23 Salários | Lote 8h preserva valor horário e suspensão após 24h. |
| 24 Compra em lote | Carrinho multimodelo com limite e validação atômica. |

Marcos: 24 etapas anuais, escopo individual, jogadores únicos ou soma. Para metas de carreira, por exemplo “5 jogadores atingiram R$ 5 milhões de lucro total”, selecione “Lucro total da carreira”, “Jogadores únicos”, meta 5 e 5.000.000 por conta. Com público Todos os jogadores, admin confirma a meta e cada conta existente até a conclusão resgata uma vez. A certificação no documento protegido impede distribuição antes de aprovação, mas os indicadores vindos de resumos do Firestore continuam sujeitos ao limite de confiança do Spark. Não é um sistema antifraude completo.

## Homologação
- `npm test`: 271 testes locais (inclui catálogo), incluindo cenários de manutenção, combinação de filtros e recompensa coletiva.
- `npm run test:firebase`: CLI Firebase não instalada neste executor.
- `tests/browser-smoke.py`: o wrapper Chromium existe, mas o executável /usr/lib/chromium/chromium não está disponível neste ambiente. O smoke e o navegador autenticado devem passar no Actions antes de publicar.
- Regras Firestore já publicadas na etapa 7.6.2; esta revisão usa o campo protegido `system70` sem alterar Security Rules.
- Não forçar abertura de manutenção administrativa nem alterar permissões do Firebase para contornar a homologação.
