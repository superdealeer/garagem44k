# Garagem 44K — 7.4.3: Le Mans, editor de eventos e cotas progressivas

## Editor de eventos (Administração, Eventos e Studio)
- Eventos próprios e automáticos, inclusive o modelo global “7 dias de Le Mans”, aceitam até 12 etapas.
- Cada etapa aceita de uma a cinco condições, com meta e filtro independente: marca, modelo exato, coleção, segmento ou categoria. Compras, vendas, faturamento, lucro, vendas sem calote, estoque, exposição e coleções completas aceitam filtros. A coleção completa conta modelos distintos já lançados, não todas as cores.
- Duração em horas por etapa: 24 para um dia, 0 para a janela restante do evento. Etapas com duração positiva têm janelas sucessivas. A primeira sincronização na janela estabelece o ponto de partida; comprar/vender antes do início não conta. Metas de estoque/exposição medem o estado real.
- Cada condição pode ter prêmio opcional; o prêmio da etapa depende de todas as condições. O prêmio final é opcional (meta principal 0 = apenas etapas).
- Campanhas de estreia têm opção “Usar editor completo com etapas”; o modo original de partes continua disponível até a conversão. Conversão não modifica a estreia, mantém peças/prêmios já obtidos e inicia os requisitos novos na sincronização. Depois de converter, use o editor completo para preservar os IDs das etapas.
- Eventos exclusivos mantêm a reserva de modelos; a recompensa de um estágio já entregue não é repetida. Veículos exclusivos de eventos não viram compras comuns nem leilões.
- Filtros rápidos por categoria e busca de nome/modelo nos seletores de veículos (inclusive recompensa, arte, fragmentos, colecionáveis, sorteio e entrega); preservam a seleção quando o filtro muda.

## 7 dias de Le Mans
O modelo global pode ser editado mesmo sem estar participando do evento. É um desafio do Clube, mantendo a elegibilidade existente, com sete janelas de 24 horas e um veículo distinto em cada etapa. O início é individual a partir da ativação; membros antigos recebem uma nova janela de sete dias uma única vez na migração, para não perder dias por causa do patch. Um dia perdido não impede os próximos. A campanha não reabre diariamente.
    
| Dia | Prêmio | Situação |
|---|---|---|
| 1 | Peugeot 9X8 LMH | Existente |
| 2 | Toyota GR010 Hybrid | Novo |
| 3 | BMW M Hybrid V8 | Novo |
| 4 | Porsche 963 | Existente |
| 5 | Lamborghini SC63 | Existente |
| 6 | Cadillac V-Series.R GTP | Existente |
| 7 | Ferrari 499P LMH | Novo |

Os sete são da coleção Le Mans e do canal Exclusivo de eventos. Os quatro antigos preservam seus IDs e datas de catálogo; podem ser entregues antes por recompensa exclusiva. Campanhas de partes não duplicam os sete prêmios. O atlas WebP contém três artes conceituais novas (não modelos 3D interativos), e valores/preços/fichas foram definidos para o equilíbrio virtual do jogo. Os sete modelos permanecem protegidos de vendas em fornecedores e leilões.

## Aquisições automáticas
O funcionário agora usa uma busca de modelos e filtro por categoria. Adicione ou remova cada item na lista, escolha até 30 modelos e canais, configure o teto de margem e salve. A lista pode ser vazia quando a automação estiver pausada. Exclui modelos exclusivos de eventos, mantém o teto com taxas e não compra duplicados em trânsito ou estoque.

## Cotas progressivas
- Compras e vendas físicas: 25 cada no padrão, 30 cada para VIP ativo; limites específicos definidos pelo administrador continuam valendo.
- Cada operação ocupa uma vaga. Uma vaga retorna a cada 5 minutos, por canal e tipo de operação, sem depender de conexão contínua. Em 125 minutos, 25 vagas ocupadas voltam ao normal.
- Leilão, Marketplace e financiamento mantêm limites próprios, com o mesmo retorno gradual. Reservas e lances pendentes não são liberados artificialmente.
- A recarga não acumula vagas além do teto; os prazos são guardados no estado e recuperados quando o jogador volta. Mantém o desbloqueio opcional com pistões.
- Cache PWA e import maps versionados para carregamento coerente do patch.

## Validação
Testes de domínio, adaptador transacional, migração, duplicidade, metas filtradas, exclusividade, configuração do comprador e recarga offline. Homologação adicional com emuladores Firebase e Chromium é executada pelo workflow GitHub antes da publicação.
