# Studio 44K — Manual do editor de tema, catálogo e correio

**Spark 4.0 · 25/12/2026**

[Abrir o Studio no GitHub Pages](https://superdealeer.github.io/garagem44k/studio.html) | [Abrir o jogo](https://superdealeer.github.io/garagem44k/) | [Histórico](CHANGELOG.md#registro-historico-completo) | [Prompts e imagens](PROMPTS-VEICULOS.md)

## 1. Entrar e publicar

1. Abra `studio.html`, publicado junto ao jogo (ou entre no jogo como admin e clique em **Studio 44K** no menu inferior). Use a conta já registrada com papel `admin` no Firestore. O editor não cria administrador, nem armazena senha.
2. A aba **Tema** tem a navegação do editor à esquerda, prévia visual central e propriedades à direita. A prévia usa dados fictícios, não a sua conta econômica. O botão Celular/Desktop altera a largura de referência.
3. Escolha a tela, o bloco ou a identidade global. Digite os textos, selecione cores e imagens. A prévia muda antes de salvar. O editor não executa as ações de compra/venda mostradas na prévia.
4. Clique **Publicar tema** e confirme. A configuração vai para `world/current.theme`; os clientes autenticados atualizam o visual através do listener Firestore. Não é preciso fazer outro commit nem novo deploy para cada alteração.
5. Faça backup com **Exportar tema JSON**. Para recuperar, use **Importar tema JSON**, confira e publique. **Restaurar original** prepara a configuração padrão (só altera os jogadores após publicar).

Para acesso administrativo real, no Firebase Console → Firestore → Rules, publique o arquivo [firestore.rules](firestore.rules) desta versão. As regras novas restringem escritas nos campos tema/correio ao papel admin. As regras anteriores ainda permitem que GM escreva diretamente nos campos compartilhados; a atualização é necessária para aplicar a restrição no servidor. Não apague a base, não crie outro projeto, não use modo de teste aberto. Não há necessidade de Functions/Blaze.

## 2. Construir o tema

| Onde clicar | O que pode editar |
| --- | --- |
| Identidade e cores | Marca, subtítulo, logotipo, nomes dos grupos de gerenciamento/progressão, fundo, menu, cartões, texto, destaques, bordas, sucesso/alerta, arredondamento e animações |
| Telas e menu lateral | Nome e ícone do item, título, descrição, texto do botão de cabeçalho, foto panorâmica, posição e altura; ocultar item de navegação (exceto vendas, admin e correio). A ocultação de um menu é visual, não altera permissões. |
| Próximas estreias | Chamada, título opcional, texto, botão, imagem do veículo sobreposta, fundo do banner. Se não definir título/arte, utiliza o modelo real da campanha. |
| Temporada de março | Chamada, título, descrição, texto do botão, fundo e imagem sobreposta. Datas, acesso antecipado e relógio continuam a ser regulados pelo motor. |
| Painel da carreira | Chamada pequena e fundo. Nome da carreira e nível são calculados pelo jogador. |
| Desbloqueios da carreira | Fundo, título de seção e nomes dos quatro recursos, próximos veículos e tecnologias. Estado de desbloqueio continua real. |
| Pista de missões | Chamada, título, descrição e fundo; estágios, recompensas e XP continuam reais. |
| Capa do perfil | Fundo da capa; identidade, patrimônio e estatísticas continuam reais. |
| Benefícios do Clube | Cabeçalho(s) de promoção, fundo e textos; custos/benefícios continuam do catálogo. |
| Textos de seções | Cabeçalhos estáticos compatíveis da tela escolhida, incluindo eixo de missões e desbloqueios. |

**Imagens:** escolha a biblioteca de fundos, cole URL HTTPS pública que tenha autorização de uso, ou envie imagem. Os uploads são convertidos em WebP leve. O editor não apaga as imagens originais do GitHub. Para manter o efeito de capas premium, use [os prompts panorâmicos](PROMPTS-VEICULOS.md) e deixe o lado esquerdo escuro para texto. Para ficar idêntico aos fundos existentes, selecione o próprio arquivo na biblioteca.

Limites intencionais: o construtor edita o conteúdo e a aparência das telas do jogo autenticado, não é um editor HTML/CSS livre nem muda regras do motor, preços do clube, listas de jogadores, texto de NPC, dados de saldo ou datas operacionais dos eventos. A abertura e tutorial público continuam com a configuração padrão porque o catálogo/tema é protegido pelo login. Algumas cores especiais das artes e efeitos da Black Edition são independentes da paleta global.

## 3. Editar qualquer veículo já cadastrado

1. Abra **Catálogo** e pesquise marca, modelo, ano ou ID. Escolha o modelo (inclusive os criados pelo admin).
2. Edite marca, nome/versão, ano, potência, assentos, combustível, transmissão, preço-base e preço de lançamento, segmento, coleção/acesso, fragmentos, nível, família/variante e calendarização. Pode editar motor, cilindrada, torque, câmbio, tração, massa, desempenho, carroceria, consumo, bateria, autonomia, produção, dimensões e notas.
3. Configure o **estado geral** (visível, bloqueada, oculta) e se a variante aparece na grade própria ou dentro da ficha principal. Não altere o ID: é permanente e continua vinculando estoque, anúncios, favoritos e resgates.
4. Na seção **Calendário de exposição no mercado**, escolha:
   - Sempre disponível conforme acesso: não cria restrição adicional.
   - Ocultar: proíbe compra direta no mercado até nova alteração.
   - Apenas entre duas datas: abre início e fecha fim, em Brasília.
   - Repetir diariamente/semanalmente: primeira janela é o intervalo entre início e fim; repete a cada 24h/7 dias a partir do início. A duração deve ser menor que o período.
   - Exemplo: início sexta 01/01/2027 12:00, fim 01/01/2027 18:00, repetir semanalmente. Aparece toda sexta das 12h às 18h, desde a data indicada. O administrador pode consultar modelos fora da janela; compra direta ainda fica bloqueada.
5. Em **Imagens e cenário**, substitua principal/compacta por arquivo ou URL, escolha fundo, composição, zoom, posição, preencher/inteiro. Deixe URLs vazias para manter as atuais. Baixe a arte original completa ou a célula da prancha via **Baixar arte original**.
6. Clique **Salvar todas as alterações do veículo**. ID e exemplares permanecem. A disponibilidade de mercado não cancela anúncios/leilões já existentes, nem retira exemplares ou benefícios já concedidos. O Divo conserva a regra histórica de preço mais caro do jogo.

Para criar modelos novos, categorias ou variantes em conjunto, utilize o painel administrativo existente no jogo. O editor de catálogo unifica a revisão dos veículos lançados, futuros e personalizados. O layout não recolore imagens.

## 4. Correio oficial

1. Abra a aba **Correio**. Escolha Nota de atualização, Anúncio, Presente ou Manutenção.
2. Escreva título e mensagem. Início/fim são opcionais; por padrão começa agora e dura 30 dias. O período máximo é 365 dias. As mensagens são globais para todas as contas autenticadas.
3. Expanda **Presentes anexos** para configurar dinheiro virtual, pistões, XP, fragmentos livres/específicos, tuning, IPVA, Super Venda, megafones, veículo ou colecionável e quantidade. Zero não oferece recurso.
4. Envie e confirme. O item **Correio** ganha contador de não lidas. O jogador abre uma janela por cima da tela atual, lê ou resgata; o resgate é registrado na mesma transação que entrega o prêmio.
5. **Encerrar mensagem** remove da caixa ativa de todos. Resgates concluídos permanecem. Não envie dados pessoais ou segredos: mensagens são públicas para as contas autenticadas. Até 100 mensagens ativas/programadas. Nenhuma compra real é realizada pelo correio.

## 5. Janelas e animações

Missões, Minha loja, Clube 44K e Correio agora são painéis flutuantes com backdrop, botão de fechar, Esc, rolagem própria e suporte móvel. O jogo continua na tela anterior. Confirmações de compra e edição podem abrir sobre o painel. Animações de abertura, mudança de tela e alertas são leves, e respeitam a preferência de movimento reduzido.

## 6. Onde alterar o código no GitHub

| Arquivo | Finalidade |
| --- | --- |
| [studio.html](studio.html) | Entrada independente do editor |
| [studio-editor.css](studio-editor.css) | Layout do editor |
| [src/theme-studio.js](src/theme-studio.js) | Formulários, prévia, catálogo, correio |
| [src/theme.js](src/theme.js) | Campos editáveis, validação e aplicação do tema |
| [styles.css](styles.css) | Layout completo, efeitos, painéis e responsividade do jogo |
| [src/floating.js](src/floating.js), [src/app.js](src/app.js) | Navegação flutuante, comandos e controle do painel |
| [src/views.js](src/views.js) | Menu, cards, mercado, perfil, loja, missões |
| [src/catalog.js](src/catalog.js), [src/vehicle-cards.js](src/vehicle-cards.js) | Catálogo base e ficha técnica |
| [src/market-schedule.js](src/market-schedule.js), [src/season.js](src/season.js) | Calendário e bloqueio de mercado |
| [src/mail.js](src/mail.js), [src/mail-ui.js](src/mail-ui.js) | Validação, resgate e visual do correio |
| [src/storage.js](src/storage.js), [firestore.rules](firestore.rules) | Escritas, transações, papéis e dados compartilhados |
| [assets/](assets/) | Imagens locais |
| [tests/](tests/) | Testes de regressão |

Se modificar código diretamente, faça commit e aguarde o workflow de Pages. Mantenha as referências ao cache/import map das duas páginas consistentes. Para alterar tema/catálogo/correio pelo Studio não precisa fazer commit; são dados Firestore. O limite de documento compartilhado continua em aproximadamente 760 KB por segurança. Para muitas imagens novas, use URLs HTTPS otimizadas.

## 7. Verificação e segurança

`npm test` na base 4.0 passou 92/92 cenários, inclusive edição integral, calendário, identidade do estoque, tema, autorização administrativa e resgate único em sessões diferentes com adaptador em memória. O workflow inclui cenários com o SDK real em emuladores e browser. O Chromium no ambiente local utilizado para esta atualização não tinha o executável instalado; não foi possível executar a homologação visual local. Não houve acesso ou alteração de dados de produção. O GitHub Pages não publica as regras do Firebase Console automaticamente.

A edição Spark permanece uma simulação de confiança: sem Cloud Functions, o cliente controla o próprio estado, e a proteção de permissões deve ser publicada pelo proprietário. O tema, catálogo e correio são lidos pelas contas autenticadas e não devem conter informações confidenciais.

## Spark 4.1

O editor aceita o campo Cor no veículo. Registre a arte de cada pintura como veículo real da mesma marca, modelo e ano, sem usar filtros. Para versões mecânicas diferentes, dê nomes distintos e associe ao modelo principal. A administração do jogo tem Categorias, com edição de capa, descrição e cenário, e exclusão com reclassificação segura. No correio, mensagens programadas e vigentes são editáveis. O tema padrão é branco e azul; temas publicados anteriormente são mantidos. Veja [Notas 4.1](CHANGELOG.md#registro-atualizacao-4-1).

### Novidade 6.2: conteúdo e banners
No menu Tema, use **Conteúdo de páginas → Ofertas do ferro-velho** para escolher até quatro carros e personalizar seus títulos. O motor completa a vitrine automaticamente, sempre respeitando nível do jogador e elegibilidade. Em **Banners de eventos**, selecione o evento ou a estreia e edite seu título, descrição e imagem. Para os demais menus, o formulário de tela aceita um bloco editorial, exceto Mercado, Garagem e Administração. Clique em Publicar tema para salvar no Firestore. Metas, prêmios, ficha e preços continuam sendo editados pelos formulários de domínio.
