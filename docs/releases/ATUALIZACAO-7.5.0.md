# Garagem 44K — 7.5.0 | Rede de concessionárias

## Central de vendas
- 44K News reúne a notícia comercial e o evento econômico aleatório, com vigência e impacto.
- A próxima campanha ativa aparece em uma janela na entrada. Depois de dispensada, o jogador consulta as campanhas em Eventos.
- Meta de vendas em painel azul: 50, depois **100 novas vendas**, depois **200 novas vendas**, sem reaproveitar vendas já premiadas. Excedentes de vendas em lote continuam na etapa seguinte. Prêmio CarPass não exige possuir a assinatura. Administração mantém meta inicial e modelo de recompensa configuráveis.
- Visão Geral da Concessionária permanece aberta após fechar a janela flutuante. Indicadores financeiros compactos e responsivos até quadrilhões e além.

## Filiais
Em **Concessionária → Estratégia e franquias**, abra sua filial no nível exigido. A aquisição inclui metade do valor como capital inicial da operação; a matriz mantém suas próprias vagas. As antigas filiais e seus exemplares são migrados uma única vez, preservando custo, ID e histórico.
- A filial tem perfil, nível, experiência, estoque, contas, contratos, vendas, funcionários, compra, pesquisa e recompensas próprios. A troca não altera o login Firebase. Em Perfil, retorne à matriz.
- Contratação e filtros de aquisições usam os mesmos sistemas da matriz. Novo consultor de vendas financiadas no nível 7 respeita margem, teto e prazo de financiamento configurados no Banco Central. Benefícios globais de conta e associação a clubes continuam na matriz.
- Ranking mostra cada filial e o link para o perfil do proprietário. O ranking de ligas recebe as filiais separadamente; sorteio da conta permanece na matriz.
- Para enviar carros, adquira a cegonha da filial por R$ 180.000 virtuais. Até cinco por viagem; para buscar de volta, até dois pela cegonha da matriz. Cada rota tem ida, coleta e volta, filas e vagas reservadas. Os carros ficam bloqueados no estoque de origem até a chegada, com estado da rota e prazo. Frete de ida 50% da tarifa normal e retorno 150% do frete da filial (75% da tarifa normal). São cobrados na matriz. A cegonha da matriz respeita a fila normal e exposições.
- Sem Cloud Functions: sincronização de viagens e funcionários ocorre quando a conta está em uso, com recuperação por horário absoluto ao reabrir. Operações com outros jogadores são reconciliadas no perfil que as originou; faça login no perfil correspondente para acompanhá-las. Filiais usam a mesma conta Firestore, com limites de tamanho de documento já existentes; benefícios e administração de conta não são replicados.

## Progressão
- Teto de carreira e expansão: 100. Curva original até nível 10; crescimento progressivo após nível 10. Progresso já adquirido preservado.
- Liberação de veículos de maior valor distribuída pelos níveis até 100, preservando níveis específicos cadastrados. Expansão acima do nível 10 requer XP. As 2.500 etapas da pista de missões passam a acompanhar a curva de XP até o nível 100; etapas já disponíveis antes da migração são preservadas.

## Homologação
- Testes de domínio e adaptador de armazenamento: migração, troca de perfil sem alterar UID, transferências, bloqueio, fila, preço, destino, ranking, metas, progressão e regressão.
- Workflow GitHub homologação contém testes de interface e emulador; Pages só publica após aprovação.
