# Garagem 44K — Ajuste de jogabilidade 7.1 (27/12/2026)

Patch silencioso para homologação administrativa, sem novo comunicado público. Mantém o modo de manutenção da versão anterior, as regras do Firestore, os dados dos jogadores e os IDs do catálogo. A versão não migra nem apaga veículos.

## Navegação

- Eventos → Contratos (também acessível em Vendas); Eventos → Exposições integra o concurso de conservação.
- Ferro-velho → Restaurações, Achados de galpão e Leilões de lotes.
- Concessionária → Estratégia e franquias; carteira de clientes recorrentes em Vendas.
- Clube 44K → Clubes de jogadores. O antigo atalho Império 44K é apenas um encaminhador para os menus.

## Contratos por fabricante

Até cinco marcas compatíveis com o mercado do jogador por 72 horas. As ofertas rotacionam; contratos aceitos continuam em andamento mesmo quando sua oferta sai da rodada. A conclusão dá um desconto permanente e o próximo estágio pode aparecer numa nova rodada. O nível III concluído não volta para as ofertas. Os descontos substituem, não somam, os níveis anteriores.

| Nível | Compras | Vendas | Coleção exposta | Desconto |
|---|---:|---:|---|---:|
| I | 4 | 0 | — | 5% |
| II | 8 | 5 | — | 10% |
| III | 12 | 8 | completa | 15% |

Marcas com entrada a partir de R$ 1 milhão: 2/4/6 compras e 0/2/4 vendas. Contagem começa ao aceitar cada nível. Operações realmente concluídas são registradas pelo motor; brindes e resgate de fragmentos não contam como compras pagas. A coleção deve conter todos os modelos lançados, visíveis e não bloqueados da marca expostos. O desconto vale na compra direta nos fornecedores, inclusive versões elegíveis, sem alterar a tabela, a negociação com NPC, leilões ou preços de outros jogadores. Frete e licenciamento continuam aplicáveis.

## Expedições

Quatro locais com artes próprias, entre os níveis 1, 3, 6 e 12. Novas rodadas a cada 8 horas; investigação de 2/5/8/12 minutos; taxa virtual de R$ 250/600/1.500/2.500. Pistas não recuperadas ficam disponíveis por 24h após revelação. Modelos até 2025, respeitando o nível e lançamento; exclusividades premium e de evento são protegidas. A recuperação encaminha ao restauro já existente, com seis etapas, 24h–7 dias e teto de 75% do valor-base.

## Lotes

No nível 3, novos lotes a cada 12 horas, com janela final de 90 minutos e lance antecipado. Cada lote anuncia previamente até três modelos; concorrência simulada de NPC, teto de lance de 9% da tabela conjunta. Lance reservado em dinheiro virtual, sem pistões. O sistema devolve o saldo integral caso perca ou faltem vagas/limites para liquidar. A entrega abre projetos de restauro, de forma idempotente. Prazo e preços são persistidos; como o projeto usa Authentication e Firestore Spark, liquidação após ausência ocorre na próxima sincronização do jogador.

## Validação

`npm test`: inclui testes de rotação, objetivos por nível, desconto real em compras, coleção exposta, exploração, recuperação única, orçamento de restauro, lance reservado, reembolso e liquidação sem duplicação. O fluxo de Pages depende da homologação automatizada existente, incluindo Auth/Firestore emulado e Chromium.
