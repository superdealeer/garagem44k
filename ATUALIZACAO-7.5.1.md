# Garagem 44K 7.5.1 — Fluidez e expansão

- Vendas: cabeçalho compacto, limites, notícias recolhíveis, atendimento e só então a meta de vendas e os painéis secundários.
- Feedback: cliques demorados recebem preenchimento cromático progressivo, sem mudar o texto. Esperas inferiores a 180 ms não exibem a animação. A conclusão depende da confirmação real, não do efeito visual.
- Mercado: busca por requisitos de cliente agrupa versões de mesmo fabricante, modelo e ano, selecionando entre resultados realmente compatíveis; edições com nomes distintos continuam separadas.
- Rede: novos perfis de filiais vazios, custo em caixa de 50 milhões × 3 a cada unidade, ou 1 milhão de pistões por unidade. A alternativa premium herda acesso ativo a VIP e CarPass (sem duplicar os brindes já liberados) e reduz tempo de transporte próprio pela metade. Aportes reais da matriz limitados cumulativamente a 1 milhão por nível da filial. A redução de recarga presencial é composta em 20% por filial, inclusive na matriz. Saldos antigos não são apagados.
- Ranking: divisão atual em destaque, abas por categoria, liga e divisão, perfis e filiais com botões compactos, rivais simulados identificados explicitamente; rivais virtuais não alteram cortes reais.
- Catálogo: 15 preparações originais Colaborações / Corrida urbana 44K, 2 monopostos originais Garagem 44K / Fórmula 1; todos como recompensas exclusivas de eventos, com pinturas inéditas, arte local WebP e tuning de fábrica. Não são cópias de assets de outros jogos nem licença oficial.
- Administração: editar/criar/excluir cards de Atualizações; guardar, reutilizar, alterar e excluir modelos de eventos. Para proteger esses campos inclusive fora da interface, publicar as novas regras Firestore no projeto Firebase.
- Otimização: indexação de famílias, menos reconciliações globais no caminho crítico, atualização diferencial de DOM, sincronização passiva, renderização sob demanda de regiões fora da tela. Mantidas transações de economia e patrimônio para não permitir perdas ou duplicações em múltiplas abas.

Homologação local: npm test. GitHub Actions continua responsável por testes com Chromium e Firebase emuladores antes da publicação no Pages.
