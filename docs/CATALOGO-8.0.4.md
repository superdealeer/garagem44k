# Catálogo e logística 8.0.4

## Catálogo
- `segment`: somente carroceria (lista em `src/vehicle-taxonomy804.js`).
- `category`: canal de aquisição; Mercado, Fragmentos, CarPass, VIP, Exclusivo de eventos, Leilão, Supercoleção, Coleção ou Em breve.
- `collections`: múltiplas coleções temáticas; `collection` é a primeira/primária mantida por compatibilidade. `marketClass` e `legacy*` mantêm as regras antigas de eventos e economia.
- Restauros e origens de leilão são tags calculadas no exemplar. Monopostos de Fórmula 1 usam Roadster como aproximação dentro da lista fornecida, com descrição de carroceria específica.
- O código normaliza catálogo dinâmico em memória; no painel administrativo → Desempenho, “Sanitizar os ajustes de catálogo do Firestore” persiste as correções nas definições e configurações cadastradas, com auditoria. Não altera os exemplares.

## Estoque (Spark)
Após publicar `firestore.rules` da versão 8.0.4 (inclui as regras 8.0.3), no painel administrativo → Desempenho, ative “Estoque compartilhado”. O teste de leitura em `stockSchemas804/available` impede habilitar com as regras anteriores. O botão de pausa preserva os documentos.

A coleção `supplierStock804/{idRaiz}` é criada sob demanda, sem cron ou varredura. Cada documento tem slot, capacidade, unidades restantes e último ator. As duas reposições virtuais são calculadas às 00:00 e 12:00 UTC−03; próxima compra ou consulta utiliza o novo máximo. Variantes compartilham a raiz. A capacidade é determinada por raridade (36/18/8/3 antes de ajustes de nível/valor); o limite individual diário por modelo é 6/4/2/1, global por conta, incluindo filiais. Escassez linear sobre o valor unitário (até 20%). As compras feitas de uma vez verificam cada unidade; lotes parciais autorizados não cobram recusas. A cotação consulta apenas o modelo escolhido, e a transação atualiza apenas os modelos adquiridos. Encomendas antecipadas pagas são reservadas no ciclo da compra e aguardam a data de lançamento antes da viagem; não ocupam vaga de viagem ativa.

O motor é cliente-autoritativo (Firebase Spark): regras impedem aumento do estoque no mesmo ciclo por jogadores comuns, mas não provam o catálogo estático, a honestidade da economia ou a origem de todos os valores. Não há agendador servidor executando quando todos estão offline. O restock é calculado por datas absolutas. A aquisição automática de fornecedores fica pausada temporariamente quando o estoque está ativo. Os fretes efetivamente pagos são contabilizados; fretes simulados de reabastecimento e sua participação nos dividendos ainda precisam de integração com um fundo do sistema, para evitar emissão artificial.

## 44K Log
Vagas base por rota: Mercado 5, Fragmentos 3, CarPass 4, VIP 3, Eventos 2; limite de fila de três viagens por rota. Multiplicadores de tempo respectivamente 1/1,2/1,15/1,3/1,5; de frete 1/1,1/1,05/1,15/1,2. Benefícios de acionistas existentes aplicam-se como antes. Viagens antigas continuam; retirada do Detran usa frota própria. Benefícios CarPass aguardam o nível necessário sem consumir concessão.
