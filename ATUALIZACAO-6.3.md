# Patch Oficial de Correção de 2026 — 6.3

27/12/2026 · Garagem 44K

Atualização sobre 6.2, com os IDs do catálogo, autenticação e dados persistidos preservados. Nenhuma alteração de plano Firebase, nem novo serviço de backend. O menu **Atualizações** contém o log para jogadores.

## Entregas
- Navegação: Concessionária reúne Meus Veículos, Entregas, contas, favoritos, exposição; Perfil reúne missões, classificação, correio e colecionáveis. Marketplace disponível pelo menu Vendas. Atualizações tem tela própria.
- Interface: nova barra de saldos, perfil no topo lateral, destaques de compra/venda, aviso de recompensa, ticker horizontal, controles de negociação e imagens de banners.
- Economia: valores inteligentes até trilhões; reavaliação por condição, raridades sem queda abaixo da base, lançamento congelado; notícias de três minutos, cinco incidentes naturais diários determinísticos e atraso de um minuto até efeito.
- Negociação: financiamento variável, máximo de cinco por ciclo de oito horas. Garantia com retorno de 15%, conserto de até 95% da margem, empréstimo e retorno com desgaste. Lotes NPC com lance mínimo automático.
- Progresso: 500 páginas de 5 etapas por trilha, 2.500 etapas gratuitas e 2.500 CarPass. As primeiras 385 permanecem compatíveis; etapas novas também exigem objetivos de sistemas. 50 desafios de conquistas; modal de recompensas agrupadas. Ranking por atividade; corte geral a cada três dias.
- Gestão: limites próprios de leilão e Marketplace, campanhas personalizadas com crédito limitado, pagamento de salários e marketing, regra de margem por marca e modelo, proteção de unidade. Coleção marcada não consome vaga comum, e IPVA separado; retirada interrompe efeito diário.
- Correio: leitura em massa e coleta idempotente, resgate em etapas conforme a capacidade; recompensas de eventos exclusivas reservadas em fila.
- Marketplace: pesquisa e ofertas NPC, anúncios humanos na página de classificados, descrição e condição anunciada, condição real de NPC e histórico de documentação com restrição de leilão.
- Studio: campos editoriais de estreia usam os dados do catálogo atual, edição de imagem do lançamento e nova tela Atualizações.

## Limites e verificações
- O ranking por atividade usa pontuação derivada da atividade, sem promoção/rebaixamento persistente independente para cada categoria. O corte de três dias usa a liga geral.
- Classificados: os jogadores podem editar a condição anunciada e a descrição; não é possível falsificar a marca, modelo, ano, potência e combustível. Investigação humana completa ainda não está disponível. A identidade NPC deriva de seis retratos existentes, não de uma arte exclusiva por pessoa.
- O valor de saldo de anúncios NPC permanece visível ao abrir a negociação, mesmo sem laudo. A taxa de irregularidade é simulada; carros irregulares são negociáveis apenas no canal Marketplace.
- Coleção: unidades ficam no mesmo array persistido para compatibilidade; são excluídas das vagas e do estoque principal. IPVA separado; reparos específicos de coleção não possuem conta separada.
- O Studio oferece edição dos campos visuais e de estreias existentes; não é um editor universal de todos os conteúdos dinâmicos.
- Os sons são efeitos sintetizados curtos do próprio jogo; a animação de coleta é uma grade escalonada.
- Testes de domínio e regressão em Node, homologação visual e Firebase no fluxo do GitHub Actions. O ambiente local desta sessão não contém o binário Chromium.
- Sem alteração no catálogo visual de veículos existente nem no esquema de Authentication/Firestore Spark.
