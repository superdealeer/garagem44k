# Garagem 44K · Spark 3.6 — Identidade visual e comunicados

## Arte dos veículos
- Os modelos existentes continuam com seus IDs e renders originais. A arte principal dos veículos personalizados agora ocupa o mesmo quadro quadrado do showroom; a imagem não recebe novas barras rígidas. Os arquivos antigos do 3.5 já com barras embutidas são exibidos com recorte central, sem regravar seus dados.
- As miniaturas nos cards de preferência, negociação, perfil, campanhas e avisos têm uma composição compacta, fundo integrado e máscara de bordas suave. Sem uma imagem específica, reutilizam a arte principal sem aumentar a transferência.
- Administração > Imagens do catálogo, ou ficha de um veículo > Editar imagens: troque a arte principal e a miniatura independentemente. Aceita arquivo ou URL HTTPS, zoom (70–220%), posição, modo preencher ou imagem inteira, prévias e restauração da arte original. A miniatura pode ter alfa real (PNG/WebP). Não é necessário recriar o veículo.
- **Gerar recorte transparente** é uma ferramenta experimental no navegador para retirar fundos uniformes conectados às bordas e gerar WebP com alfa; ajuste a sensibilidade e confira a prévia antes de salvar. Não é IA de segmentação nem reconstrução 3D. Fotos complexas ou fundos semelhantes ao carro podem precisar de um recorte transparente fornecido manualmente. URLs que bloqueiam CORS devem ser fornecidas como arquivo para o processamento.
- Os uploads são otimizados em WebP, sem preservar barras artificiais; a miniatura tem limite aproximado de 21 KB e a arte principal de 45 KB. O limite geral de segurança do documento Firestore continua em 760 KB; URLs são recomendadas para catálogos grandes.

## Comunicados oficiais
- Administração > Comunicados do jogo: informe título, tipo, texto, veículo de destaque e janela de divulgação em horário de Brasília (opcional).
- Sem datas: publicação imediata por três dias. Até 20 simultâneos ou programados.
- Exibidos em todas as telas autenticadas de jogo (o mais recente; Eventos reúne todos os ativos), sem interromper negociações com modal automático. O botão Ver veículo abre a ficha original.
- A administração pode encerrar o comunicado. Somente a função admin pode publicar, encerrar e editar imagens. Os comunicados não alteram estoque, economia ou datas de lançamento.
- O documento world/current permanece igual em permissões: os campos de catálogo e comunicados são protegidos pela regra já existente de staff. Não é necessário alterar Firebase ou habilitar Blaze/Functions.

## Identidade dos eventos
- Arte única por evento visível, com seleção determinística e independente dos prêmios. Os dez tipos de evento periódico têm artes próprias; carreira, início, temporada e Le Mans têm referências separadas.
- Eventos administrativos podem indicar um veículo específico para a arte separadamente do veículo prêmio. Se houver colisão visual, o motor reserva outro modelo diferente para evitar duplicidade também com campanhas de lançamentos.

## Homologação
- `npm test`: 83 testes, incluindo atualização de arte de modelos antigos e novos, sincronização, restauração, permissões, comunicado e encerramento, identidade única, recorte uniforme e testes anteriores.
- Sem exclusão de contas ou alteração do progresso; imagens e lançamentos cadastrados na 3.5 são preservados.
- O teste do adaptador transacional em memória não equivale à execução de uma operação real na conta da administração. Confira a prévia de recortes experimentais antes de salvar.
