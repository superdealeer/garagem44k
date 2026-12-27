# Garagem 44K — 6.2 | Oficina & Império
27/12/2026 · Atualização do motor 6.1, preservando IDs de carros e saves.

## Experiência
- Mercado abre por preço crescente, com carregamento incremental automático em todos os canais, inclusive mobile, e botão de fallback.
- Cards, estreia e eventos usam imagem integral, com recorte de preenchimento; preferência e retorno lado a lado; notícias, cotas e megafone antes dos clientes.
- Funcionários dentro de Concessionária. Garagem (🏎️) reúne veículos, contas, favoritos e showroom, com contador persistido de novas entregas. Eventos incorpora coleções, exposições e colecionáveis. Perfil reúne evolução, missões e ranking.
- Aviso de missões concluídas com CTA para o Perfil por cinco segundos; contador no menu. Emblemas conceituais de 52 marcas, troféus 3D bronze/prata/ouro e fallback para marcas futuras. Mecânica de conquistas preexistente preservada.

## Gestão
- Oficinas/preparação: 2 cargos a partir do nível 1 e 3 no 10.
- Comercial: 2 no nível 1, 3 no 5 e 4 no 10. Gestão: 1 no 5, 2 no 10 e 3 no 20.
- Contratos anteriores preservados. Salário de 50 a 300% da referência, felicidade de 0 a 100%, produtividade de 25 a 150% e efeito no preço/volume de vendas, manutenção, análises, crédito e pagamento de contas por gerentes. Contratação continua submetida a saldo e nível. Regras de margem permanecem.
- Ferro-velho: ofertas por nível (até 2015, catálogo comum); carcaça, dez peças, montagem, pintura, documentação, chegada. Prazos ativos de 24–168h sem contar a espera por intervenções do jogador. Orçamento congelado na compra: 5%, 30%, 15%, 10%, 8%, 7% do valor-base (máximo 75%, valores inteiros); lucro futuro depende da venda. Vaga reservada, entrega única, leitura no próximo sync mesmo offline. Projetos antigos migram preservando o investimento.
- Restauração via puzzle com arte original; nenhum carro exclusivo entra pela restauração.

## Studio
Tema → Telas: cabeçalho, imagem, título e bloco editorial (exceto Mercado, Garagem e Administração). Tema → Conteúdo de páginas: escolha até quatro carros clássicos para Ferro-velho, título próprio, descrição; a regra de nível continua vigente. Tema → Banners de eventos: imagem, título e descrição visual por evento/estreia, sem alterar metas e recompensas. O painel administrativo de eventos continua responsável pelas regras do desafio. Publique o tema para aplicar a todos; não precisa alterar arquivos. 
As artes são ilustrações conceituais, não arquivos CAD/3D nem logotipos oficiais fornecidos pelas fabricantes. Marcas novas recebem emblema tipográfico.

## Validação
138 testes Node locais aprovados. Homologação de navegador e Firebase emulada executada pelo workflow de deploy; não alteramos regras de Firestore de produção. A edição Spark mantém temporizadores reconciliados pela aplicação.
