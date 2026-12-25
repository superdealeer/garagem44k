# Garagem 44K — Black Edition · Spark 3.9

## Modelos e variantes
- Removidos o seletor de cores fixas, o sorteio artificial de cores e os filtros CSS de tonalização. As artes originais e os IDs de exemplares permanecem intactos; antigos campos de cor nos saves são aceitos, mas não alteram a apresentação.
- No painel administrativo, **Modelos e variantes → Gerenciar modelo** permite mudar nome, preços, segmento/acesso, requisitos, vínculo, estado e lançamento. A mesma ação existe na ficha do carro. Imagens e ficha técnica continuam editáveis separadamente.
- Em **Novo veículo**, use *Família de modelo* para cadastrar quantas versões desejar de um veículo existente, cada uma com imagem própria. Também é possível cadastrar o principal e uma versão na mesma operação.
- **Visível**: exibe a versão conforme o calendário. **Bloqueada**: prévia desfocada (quando publicada), sem aquisição direta ou geração de lotes/entregas automáticas. **Oculta**: retira a versão do catálogo normal e da pesquisa. Exemplares já adquiridos não são apagados.
- **Somente na ficha** evita duplicação do mercado. **Também como card próprio** mostra a versão separadamente quando a categoria e a data permitirem. Todas as versões mantêm seus próprios IDs, ficha, imagens e preço, inclusive duas com a mesma carroceria e outra motorização.
- A administração pode liberar imediatamente ou programar novamente no horário de Brasília. Novos veículos sem data continuam com estreia em 30 dias, campanha nos 15 dias finais. A administração ainda pode conceder exemplares manualmente.
- As imagens originais não são recoloridas. Se quiser, cadastre um render de cada cor como variante. Não há geração automática de novos renders neste pacote.

## Missões
Duas trilhas verticais, gratuita e CarPass, alinhadas a um eixo central de marcos de XP. Prêmios com suas artes, status de desbloqueio, quantos XP faltam e ação de resgate. Veículos e colecionáveis têm imagem maior. Mantidos 77 páginas, progressão, edição administrativa, resgate único, avanço automático e economia existente.

## Compatibilidade e validação
Somente arquivos estáticos e operações de Firestore já existentes. Não é necessária uma nova regra, migração manual ou plano Blaze. O estado do catálogo é publicado no documento compartilhado; a opção "oculta" é um controle de apresentação, não criptografia de dados de catálogo. Administradores podem consultar modelos ocultos. Modelos já cadastrados, inventários e dados de jogadores mantêm seus IDs.

`npm test`: inclui os testes de regressão anteriores e novas verificações de publicação, bloqueio, vínculo, lançamento e resgate/visualização de missões. O teste responsivo de navegador também verifica as três colunas.
