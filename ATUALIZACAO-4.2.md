# Garagem 44K · Spark 4.2 — Mobile

Atualização visual e de desempenho sobre Spark 4.1. Sem alteração de regras econômicas, credenciais, contas, inventário, logística ou esquema Firestore.

- Filtros de Mercado, Estoque e Leilão recolhidos por padrão, com número de filtros ativos. Aplicação conjunta: escolha os campos e toque em Aplicar filtros. Limpar remove apenas os filtros da página. O estoque tem filtro independente do mercado.
- Compras e leilões continuam disponíveis nos cards. A confirmação e as fichas reversíveis continuam iguais.
- Resumo da capacidade e das entregas, informações VIP/CarPass/fragmentos, calendário das estreias e avisos oficiais ficam em painéis expansíveis. Conteúdo completo acessível por toque, teclado e leitor de tela. No Connect, a caixa de conversas no celular também é retrátil.
- Abas horizontais no celular, cabeçalhos menores, barra de recursos em uma linha com opção de expandir, controles de toque e cards mais compactos.
- Até 8 cards por página nos três catálogos em telas de até 720 px; no computador, Mercado e Leilão com 12 e Estoque com 24. Os demais registros continuam nas outras páginas. Paginação separada para leilões NPC e de jogadores.
- O WebP/a arte de cada cartão distante é pintado por proximidade da tela via IntersectionObserver; sem suporte, exibe normalmente. As imagens tradicionais conservam lazy loading. Reduz efeitos de composição no celular, não altera os renders. Contadores não atualizam o DOM oculto e a ordenação resolve cada modelo uma vez por unidade.
- Os dados continuam em tempo real pelo Firebase. Durante re-renderização, painéis abertos e rascunhos dos filtros são preservados, salvo mudança de tela ou aplicação explícita.
- O painel administrativo monta somente a categoria acessada. Testes Node: 102 aprovados. Homologação de navegador e emulador fica no GitHub Actions (nesta execução o Chromium local não estava disponível).
