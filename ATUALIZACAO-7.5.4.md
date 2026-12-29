# Garagem 44K 7.5.4 — Império comercial

- Catálogo canônico separado em seis JSONs, 407 modelos/variantes, IDs preservados. Os comandos `npm run catalog:export` e `npm run catalog:import -- arquivo.json` facilitam a revisão em massa.
- Seleção visual com filtros, paginação de 12 veículos e confirmação em formulários de veículos, recompensas e entregas. Carregamento sob demanda.
- Admin pode entregar qualquer veículo no inventário imediatamente ou usar o transporte, inclusive exclusivos de eventos, sem mudar a regra de compra dos jogadores. Administradores podem autorizar reutilização de exclusivos em eventos com a opção do editor; os resgates permanecem idempotentes por evento/etapa. Segurança de conta, papéis e custódia permanecem.
- Economia compartilhada calculada no corte diário usando as estatísticas semanais de negociações existentes. Ajustes limitados por modelo, marca e região. Sem nova coleção ou consultas por venda. As estatísticas começam neste patch; o índice comunitário pode aguardar o próximo corte.
- Especializações de importadoras, luxo e superesportivos, foco mais presente nas propostas das filiais, clientes com histórico, volume, preferências e pedidos VIP recorrentes.
- Coleções temáticas, certificados de raridade e bônus em exposições competitivas. Metas de carreira ganham marcos crescentes até o nível 100.
- Temporadas semanais rotativas, objetivos individuais e comunitários, prêmios graduados pelo nível. A comunidade é contabilizada pelo último corte diário.
- Redução de gravações de ranking sem alterações, mantendo presença em até 60 segundos e salvamento transacional das ações importantes. Compatível com Auth e Firestore Spark.
- Linha autoral Street 44K Heritage, exclusiva de eventos: os identificadores anteriores permanecem válidos. Nenhuma associação oficial com outro jogo.
