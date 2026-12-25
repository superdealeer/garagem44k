# Garagem 44K · Spark 3.5 — Catálogo vivo
## Administração
- Administração > Novo veículo: marca, modelo, ano, segmento, coleção/exclusividade (mercado, VIP, CarPass, fragmentos, leilão, supercoleção), ficha técnica, nível, custo e preço de lançamento e preço-base a partir do 16º dia. O preço de lançamento é fixo por 15 dias; depois volta a variar como os demais modelos (±8% em rodadas de 10 minutos).
- Administrador pode fornecer arquivo de imagem ou URL HTTPS. O arquivo é tratado no navegador (enquadramento, fundo de estúdio escuro, vinheta e WebP com limite de aproximadamente 45 KB) e persistido junto ao cadastro. O navegador não reconstrói geometria nem gera um modelo 3D novo por IA. Imagens externas dependem da disponibilidade e do direito de uso da fonte.
- O cadastro ganha um ID permanente, independente dos 165 modelos já existentes. O painel mostra o calendário e permite entregar modelos criados, inclusive antes do lançamento, por meio da entrega administrativa original.
- O catálogo utiliza `world/current.catalog`, já protegido pelas regras existentes. O limite de segurança de ~760 KB no documento compartilhado impede gravações que ultrapassem o limite do Firestore. Use URLs para muitos modelos; um catálogo com grande volume de uploads exigirá armazenamento separado.
## Campanhas de lançamento
- Sem data: lançamento 30 dias após criação, com campanha começando 15 dias antes. Data explícita interpretada em Brasília; se restarem menos de 15 dias, a campanha começa imediatamente.
- Antes da campanha, o modelo não aparece no mercado público. Durante a campanha, aparece em Em breve, Eventos e no destaque de Vendas.
- Metas por campanha: 3 vendas (2 peças), 5 compras (3 peças), 15 vendas (5 peças). As metas usam contadores cumulativos desde o primeiro acesso durante a campanha. As peças são específicas de cada modelo, não fragmentos genéricos.
- Com as 10 peças, o veículo é entregue automaticamente uma vez na primeira sincronização a partir da estreia, mesmo se o jogador retornar mais tarde. Progresso após o prazo não conta. CarPass e Super Colecionador mantêm seus benefícios; modelos novos são liberados nas datas previstas. 
- Sem Cloud Functions, não há um processo executando enquanto todos estão offline. Em sessão ativa, o cliente verifica as datas e sincroniza; o jogador ausente recebe na próxima abertura.
## Correções
- Corrige duplicação do prefixo execute no botão de confirmação da loja. Compra de benefício debita pistões; entrega de teste exige Admin e não debita saldo; recompensas mantêm registros únicos, sem repetição. Saldo e histórico de contas antigas são preservados.
- Somente três tiers novos de pistões (1, 10 e 100 milhões) e de fragmentos (20, 100 e 500) são exibidos. Tiers antigos não estão à venda; identificadores aposentados continuam reconhecíveis para entregas administrativas de pedidos anteriores. Apenas pistões encaminham ao WhatsApp já autorizado. Super Concessionária tem desconto nos dois primeiros tiers de pistões.
- Negociação: perfis distintos, curva contínua, faixa 0–100%, ajuste fino de 1 p.p. e orçamento respeitado. A oferta já declarada pelo cliente continua tendo aceite garantido.
- A segunda versão não ocupa outro card na grade. É acessada pela ficha do original e tem imagem fortemente desfocada, com cadeado e seus próprios dados editáveis.
## Testes
`npm test` valida 77 cenários, incluindo transações simuladas do adaptador Firestore, permissões, entrega única de campanha, preço de estreia e normalização, loja e recompensas, 0–100% nos perfis de NPC, variantes e imagens existentes. Os testes em memória não equivalem a uma sessão com o Firebase de produção nem a uma homologação visual em aparelhos físicos.
## Deploy
Sem alteração de configuração Firebase, regras ou dependência Blaze. GitHub Pages serve os mesmos arquivos estáticos; a import map e o CSS têm versão 3.5 para evitar misturar caches. Nenhuma conta, item, saldo ou coleção foi apagada.
