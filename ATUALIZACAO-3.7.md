# Spark 3.7 — Estúdio 44K e catálogo extensível

## Administração

- **Biblioteca de cenários e categorias**: seis fundos originais em WebP, gravados em arquivos próprios, com download individual e sugestões por segmento. Categorias adicionais são cadastradas pelo administrador e aparecem na criação e nos filtros. Coleção/acesso continua separado (Mercado, VIP, CarPass, fragmentos etc.).
- **Estúdio de imagens do catálogo**: selecione carro ou colecionável, exporte sua arte original (inclusive a célula de uma prancha), recorte o objeto automaticamente ou com pincel de apagar/restaurar, revise a transparência em fundo quadriculado, use e baixe o PNG ou otimize a miniatura para WebP. Selecione um cenário e marque a composição no card principal apenas se desejar. Nenhuma arte antiga é substituída automaticamente.
- O recorte automático é heurístico, não IA semântica. As pranchas antigas são renderizações planas, não arquivos 3D multicamada. A separação é feita sob demanda e pode exigir refinamento manual, sobretudo em imagens muito escuras. Os novos cenários são originais compatíveis, não recuperações exatas dos pixels ocultos atrás de carros.
- **Novo veículo**: cadastro de render independente, ficha, categoria e cenário; opção de adicionar uma variante com imagem, ficha, preço e ID próprios na mesma transação. Segmento, exclusividade e estreia são herdados. As variantes cadastradas ficam acessíveis na ficha da versão principal, sem duplicar o mercado; as variantes antigas não cadastradas permanecem bloqueadas. Ambas as versões são veículos de estoque independentes.
- **Comunicados e eventos**: cenário opcional independente da arte do catálogo. O evento continua a usar a seleção de carros distintos e recompensas já existentes.

## Dados e operação

Mantida a configuração Spark (Authentication + Firestore) e o documento compartilhado `world/current`. Campos de imagem e cenário são compatíveis com a versão anterior. As categorias ficam em `catalog.__segments`, sem migração destrutiva. O limite de tamanho do catálogo continua sendo verificado; para muitos arquivos, recomenda-se URL HTTPS do render e a biblioteca de fundos local. O processamento de URL depende de CORS; em caso de bloqueio, faça upload do arquivo. A lógica de economia, progresso e regras do Firestore não foi alterada.

## Testes

`npm test`: 84 testes automatizados incluindo sincronização simulada de categoria, dupla de versões, imagem de colecionável e comunicado com cenário. O navegador local desta execução não disponibilizou o binário Chromium, portanto não houve teste visual completo do painel autenticado de produção.
