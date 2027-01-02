## 9.1.4 — Acesso e 44K Media (02/01/2027)

- Se Auth aceitar a conta e o Firestore não carregar a garagem, mantém a sessão e oferece reconexão explícita; erros de credenciais, conexão, permissão e limite são diferenciados. Recuperação de senha pelo Firebase no login. Não altera credenciais, UIDs, papéis ou dados de conta.
- Meus anúncios: cards responsivos com arte existente, nome, preço integral, status, visualizações, leads, orçamento real, devolução, listagem e resumo de campanhas. Detalhes, ações de controle existentes e republicação de um exemplar ainda disponível mediante nova cotação/confirmação.
- Corrige cenários de homologação antigos que não atendiam às regras atuais de afinidade e seleção dos motores de estoque. Testes de integração cobrem estoque legado e atual, editor de eventos 9.1.3 e reconexão após falha de carregamento. Nenhuma regra de segurança foi relaxada.

## 9.1.3 — Leads e estúdio de eventos (02/01/2027)

- Leads de anúncios não expiram obrigatoriamente: coortes de desistência (20%), impaciência (40%) e estabilidade (40%), intervalo de 15 minutos configurável em Administração de Vendas. Apenas a ação de negociação/mensagem reinicia o intervalo.
- Indicador de humor e rodadas junto ao nome; campanhas continuam com duração própria, conversas abertas não são removidas pelo limite de histórico.
- Login diário, temporada e marcos: editor administrativo privado, importação/exportação JSON, status Construção/Balanceamento/Completo e publicação explícita que substitui as definições mantendo IDs de resgate.
- Higienização separada e auditada por tipo de evento, reconciliada na próxima operação autenticada sem varrer jogadores ou alterar recompensas já entregues. Requer publicação das regras do Firestore 9.1.3 para o editor.
- Arquivos editáveis em src/event-data/, carregados sob demanda pelo admin após o deploy.

## 9.1.2 — Finalização dos Fornecedores (02/01/2027)

- Mantém Firebase Spark e a correção de acesso 9.1.1. Reposição de modelos movimentados é conciliada na próxima operação, em lotes limitados, sem escanear o catálogo ou impedir o login.
- Antecipação de estoque baixo (20% ou menos): até a capacidade, uma vez por modelo/janela, tarifa configurável inicial de 7% por unidade reposta, debitada pelo Banco e destinada à 44K Log. Não reserva unidades nem altera cotas.
- Cards mostram marca em alta, escassez confirmada, compatibilidade com pedidos e progresso real dos álbuns de marca/temáticos existentes.
- Catálogo separado em worldCatalog911/current, com ponteiro versionado e cache em memória. Após publicar regras 9.1.2, ativar em Administração → Fornecedores → Cache de catálogo. Antes da ativação o formato legado continua funcional. Atualizar sessões antigas antes dessa migração.
- Corrige campos opcionais indefinidos na projeção de filial.

## 9.1.1 — Correção de acesso (02/01/2027)

- Corrige referência fora do escopo a command em writePlayer, sem alterar os dados das contas.
- Atualiza cache de aplicação.

## 9.1.0 — Fornecedores (02/01/2027)

- Novo estoque compartilhado por família de modelo, ciclos de 3h BRT e reconciliação por demanda. Regras de Firestore atualizadas; não depende de Blaze.
- Compras bancárias, pistões por Tier, fretes distintos, seguro, reserva, preços determinísticos e balanço de custos.
- Legalização, Cautelar, procedência e afinidade com fabricantes. Painel administrativo com parâmetros, inspeção e edição auditada do estoque.
- O estoque mostrado sem leitura recente é estimado; a compra confirma disponibilidade atomicamente. Reposição real é materializada na próxima operação, não por tarefa de servidor.

## 9.0.3 — Contratos, fragmentos e Marketplace (02/01/2027)

- Fragmentos específicos são usados primeiro e o saldo livre cobre somente a diferença; conversão acessível e custo explícito.
- Encomendas com cotação por modelo, custos previstos, encargos e caução separada; pagamento conforme valor fixado e verificação de limite do lote.
- Metas e Clientes sem informações legadas duplicadas; cotas sempre visíveis no HUD móvel e estatísticas na conta bancária.
- Marketplace: rascunho local dos anúncios NPC, preservação de leads, seis canais de mídia por faixa de valor e campanhas personalizadas com pausa, teto e devolução do saldo reservado. Margem calculada antes da publicação; penalidade de conversão para preço acima de 130%. Layout escuro responsivo, restrito ao Marketplace.
- Sem alterações de regras Firestore, catálogo ou infraestrutura.

## 9.0.2 — Vendas instantâneas e taxas proporcionais (02/01/2027)

- Taxa comercial do Detran e importação seguem faixa de valor da operação, não o nível do jogador; descontos acionários preservados. Extrato mostra alíquota, piso aplicável e desconto.
- Abertura e troca de exemplar nas propostas do motor comercial passam a ser rascunhos locais, sem Firestore. A primeira contraproposta ou confirmação abre, valida e negocia na mesma transação; recusa continua registrada.
- Estoque da mesa paginado em 12 exemplares; troca de seleção atualiza somente a mesa. Mantidos os caminhos de tutorial e Marketplace.
- Validação de proposta, exemplares, valor e rodadas antes de liquidar; proteção contra envio duplicado.

## 9.0.1 — Negociação e margem líquida (02/01/2027)

- Busca direta por modelos e faltantes de pedidos VIP e contratos; estado de estoque, pátio e transporte.
- Recusa por gesto inclusive em negociação, sem espera de agrupamento nas ações comerciais.
- Mesa responsiva, identidade do cliente, cards de lote e extrato de pré-fechamento.
- Oito modificadores configuráveis, teto de serviços de 25 p.p., bônus de até 45% do lucro líquido, custos reais, garantia e recebíveis separados.

## 9.0.0 — Motor comercial (02/01/2027)

- Motor comercial modular com 7 perfis base, 6 especializados, VIP como variante e 5 Tiers.
- Fila persistente, paciência, reputação, prospecção e contratos com caução.
- Liquidação bancária, taxas, teto de bônus, Marketplace e retomadas de crédito no Detran.
- Painel administrativo de ofertas e parâmetros; card responsivo e extrato.
- Publicação direta solicitada pelo proprietário, sem homologação em jogo.

# Garagem 44K — histórico único de mudanças

Registros preservados em ordem de versão, do protótipo ao patch 7.7.0. Os textos antigos são registros históricos, não instruções atuais. A versão de cada afirmação continua identificada. A configuração atual fica em README.md; arquivos originais continuam recuperáveis no Git.

## Índice
- [HISTORICO-V2](#registro-historico-v2)
- [BLACK-EDITION](#registro-black-edition)
- [HISTORICO-COMPLETO](#registro-historico-completo)
- [HOMOLOGACAO](#registro-homologacao)
- [ATUALIZACAO-3.3](#registro-atualizacao-3-3)
- [ATUALIZACAO-3.4](#registro-atualizacao-3-4)
- [ATUALIZACAO-3.5](#registro-atualizacao-3-5)
- [ATUALIZACAO-3.6](#registro-atualizacao-3-6)
- [ATUALIZACAO-3.7](#registro-atualizacao-3-7)
- [ATUALIZACAO-3.8](#registro-atualizacao-3-8)
- [ATUALIZACAO-3.9](#registro-atualizacao-3-9)
- [ATUALIZACAO-4.1](#registro-atualizacao-4-1)
- [ATUALIZACAO-4.2](#registro-atualizacao-4-2)
- [ATUALIZACAO-4.3](#registro-atualizacao-4-3)
- [ATUALIZACAO-5.0](#registro-atualizacao-5-0)
- [ATUALIZACAO-5.1](#registro-atualizacao-5-1)
- [ATUALIZACAO-5.2](#registro-atualizacao-5-2)
- [ATUALIZACAO-6.0](#registro-atualizacao-6-0)
- [ATUALIZACAO-6.1](#registro-atualizacao-6-1)
- [ATUALIZACAO-6.2](#registro-atualizacao-6-2)
- [ATUALIZACAO-6.3](#registro-atualizacao-6-3)
- [MANUTENCAO-7.0](#registro-manutencao-7-0)
- [HOMOLOGACAO-7.0](#registro-homologacao-7-0)
- [HOMOLOGACAO-7.1](#registro-homologacao-7-1)
- [ATUALIZACAO-7.2](#registro-atualizacao-7-2)
- [ATUALIZACAO-7.3](#registro-atualizacao-7-3)
- [ATUALIZACAO-7.4](#registro-atualizacao-7-4)
- [ATUALIZACAO-7.4.1](#registro-atualizacao-7-4-1)
- [ATUALIZACAO-7.4.2](#registro-atualizacao-7-4-2)
- [ATUALIZACAO-7.4.3](#registro-atualizacao-7-4-3)
- [ATUALIZACAO-7.4.4](#registro-atualizacao-7-4-4)
- [ATUALIZACAO-7.4.5](#registro-atualizacao-7-4-5)
- [ATUALIZACAO-7.5.0](#registro-atualizacao-7-5-0)
- [ATUALIZACAO-7.5.1](#registro-atualizacao-7-5-1)
- [ATUALIZACAO-7.5.2](#registro-atualizacao-7-5-2)
- [ATUALIZACAO-7.5.3](#registro-atualizacao-7-5-3)
- [ATUALIZACAO-7.5.4](#registro-atualizacao-7-5-4)
- [ATUALIZACAO-7.5.5](#registro-atualizacao-7-5-5)
- [ATUALIZACAO-7.5.6](#registro-atualizacao-7-5-6)
- [PATCH-7.5.7](#registro-patch-7-5-7)
- [COCKPIT-7.5.8](#registro-cockpit-7-5-8)
- [PATCH-7.6.0](#registro-patch-7-6-0)
- [PATCH-7.6.1](#registro-patch-7-6-1)
- [PATCH-7.6.2](#registro-patch-7-6-2)
- [PATCH-7.6.3](#registro-patch-7-6-3)
- [7.6.4 — Operação integrada](#patch-764)
- [7.6.5 — Banco Central, Bolsa e Sorteios](#patch-765)
- [7.6.6 — Estabilidade do Banco Central e Sorteios](#patch-766)
- [7.6.7 — Identidade da Bolsa e 44K News](#patch-767)
- [7.6.8 — Recuperação da oficina e administração](#patch-768)


---

<a id="registro-historico-v2"></a>
## Registro original: HISTORICO-V2.md

> Documento histórico da Beta 2; para esta edição consulte o novo README.md.
> Documento histórico da versão 2.x; não seguir suas instruções de armazenamento na Beta 3.0. Use README.md e CONFIGURAR-FIREBASE.md.
# Atualização Black Edition 2.0

Leia **BLACK-EDITION.md** (mudanças e arquitetura) e **PUBLICAR-NO-GITHUB.md** (publicação sem terminal). As informações abaixo descrevem a base v1 e a configuração Firebase ainda compatível.

# Garagem 44K

Simulador de concessionária automotiva independente para estudo. Interface original em português, desenvolvida em HTML, CSS e JavaScript (ES modules). Não utiliza arquivos do jogo referenciado nem processa dinheiro real.

## 1. Execute em dois minutos

Requisitos: navegador atualizado e Python 3 **ou** qualquer servidor HTTP estático. Node.js 20+ é necessário apenas para os testes.

1. Extraia esta pasta.
2. Abra um terminal dentro dela.
3. Execute `python -m http.server 8080` (Windows: `py -m http.server 8080`).
4. Acesse **http://localhost:8080**.
5. Clique em **Começar minha garagem**. O tutorial não exige conta. O progresso de visitante é salvo no navegador.

Não abra o `index.html` modular diretamente via `file://`, pois navegadores restringem módulos ES nessa origem. O HTML autônomo distribuído separadamente permite experimentar sem servidor, dependendo das políticas de armazenamento do navegador.

Para executar testes automatizados, dentro da pasta:
```sh
npm test
```
Não é necessário instalar bibliotecas para jogar no modo local.

## 2. Organização para estudo

| Arquivo | Responsabilidade |
|---|---|
| `index.html` | Estrutura inicial e carregamento dos módulos. |
| `styles.css` | Design system, layout responsivo, estados visuais. |
| `src/app.js` | Controlador, navegação, tutorial, eventos de UI e salvamento. |
| `src/views.js` | Renderização de cada página. Não deve alterar o estado diretamente. |
| `src/ui.js` | Componentes reutilizáveis, formatação monetária e escape de HTML. |
| `src/engine.js` | Estado, validações, estoque, negociação, economia, leilões, NPCs e evolução. |
| `src/catalog.js` | 46 modelos de automóvel, seis itens colecionáveis, faixas, pacotes e equipes. |
| `src/media.js` | URLs externas, caminhos locais, autores e licenças das fotografias de referência. |
| `src/storage.js` | Adaptadores de persistência local e Firebase. |
| `src/firebase-config.js` | Configuração pública do Firebase Web; desativada por padrão. |
| `firestore.rules` | Regras de isolamento por UID e validação básica do ranking. |
| `tests/engine.test.js` | Testes unitários de regras e transações. |
| `.github/workflows/test.yml` | CI no GitHub: executa testes a cada push e pull request. |
| `assets/` | Pranchas WebP do showroom, fotos de referência, logotipo original e capa. |
| `CREDITOS-IMAGENS.md` | Fontes e licenças dos materiais. |

**Fluxo:** `index → app → views/ui` e `app → engine → storage`. As funções do motor recebem um estado, validam e aplicam alterações; a interface chama essas funções e salva o resultado. Use os testes como exemplos executáveis.

## 3. O que está disponível

- Introdução de três telas, tutorial de 14 etapas (gesto real por mouse/touch, também botões/setas), visitante e cadastro posterior.
- R$ 125 mil iniciais, dois carros, 8 vagas; compra, reparo, negociação, troca com entrada, extrato, caixa, patrimônio, expansão e equipe.
- Clientes com perfis, preços de reserva, chance de fechamento, contrapropostas e resposta contextual baseada em regras; não é uma integração com IA generativa.
- Mercado paginado (12 por página), categorias, busca, detalhe, CarPass, fragmentos e próximos modelos. O preço é parâmetro de simulação; a ilustração 3D é conceitual e pode representar outra versão do modelo.
- Leilões de NPCs e do jogador, inclusive edições fictícias de pista/preparação, com 80–1500% do preço-base, limite de lance, reserva de saldo, devolução ao ser superado, reserva de vaga e liquidação única. A relação lucro sobre custo é diferente da relação lance/preço-base. Resultado depende da disputa; não há garantia de lucro.
- 20 concessionárias NPC com estoque próprio, caixa, compras, vendas, expansão, pontuação, lances e feed de atividade. Ranking em 6 divisões, e contas locais distintas podem disputar pontos.
- Contas diárias, funcionários, eventos/recompensas e exposições, 77 páginas de progressão (5 marcos por página, 385 marcos), trilha free e premium.
- Clube com pacotes que concedem pistões, fragmentos, CarPass, Gold (+10% XP), e cosméticos equipáveis no cartão do perfil. Coleção separada: clássicos, iates, aeronaves, imóveis, relógios e outros itens; aquisição e revenda.
- Todos os preços em reais **são fictícios no jogo**. Uma compra de benefício registra “SIMULADO” e concede o pacote imediatamente. Não há campos de pagamento, API de pagamento, gateway ou cartão.

## 4. Configurar Firebase Authentication e Firestore (opcional)

O código contém o adaptador Firebase Web real, mas o projeto não inclui credenciais, conta conectada ou um banco ativo. Antes da configuração funciona integralmente em LocalStorage.

1. Em [Firebase Console](https://console.firebase.google.com/), crie um projeto de teste.
2. Adicione um aplicativo Web e copie o objeto de configuração (API key, authDomain, projectId, etc.). Edite `src/firebase-config.js` e coloque `enabled: true`.
3. Em Authentication → Sign-in method, habilite **Email/Password**.
4. Crie o Cloud Firestore em modo produção na localização desejada. Em Rules, publique o conteúdo de `firestore.rules` fornecido.
5. Em Authentication → Settings → Authorized domains, inclua o domínio do GitHub Pages, ou localhost para testes. Use HTTPS no site final.
6. Teste com dois e-mails de laboratório. A conta Firebase é separada da conta local.

**Estrutura de dados:**
- `players/{uid}`: documento privado, campo `state` com o estado do jogo.
- `leaderboard/{uid}`: resumo visível a usuários autenticados (nome de loja, pontos, vendas, patrimônio e timestamp); não contém e-mail nem senha.

O adaptador usa o SDK modular 12.6.0 via CDN e batch de escrita para fazer estado + ranking no mesmo commit. O código não contém Admin SDK nem Cloud Functions. As senhas reais ficam no Firebase Authentication. No modo local, são usados sal e PBKDF2 via Web Crypto para a demonstração, mas isso **não** torna LocalStorage um backend seguro; não reutilize senhas pessoais.

As regras verificam propriedade e formato básico, mas validações de economia no cliente são manipuláveis. Não use esta arquitetura para competição econômica real, transações financeiras, anti-cheat nem informações sensíveis. Em múltiplas abas/dispositivos do mesmo jogador, a última gravação pode sobrescrever o estado anterior. Para um multiplayer competitivo futuramente, seria necessário motor autoritativo no servidor e validação de transações, fora deste escopo.

NPCs rodam em pulsos de cerca de 12 segundos **durante a sessão de jogo**; cada jogador tem a própria simulação NPC. Não há servidor executando NPCs continuamente com o navegador fechado. Ao retornar, leilões vencidos e contas são reconciliados no próximo pulso. O ranking de jogadores registrados usa os resumos compartilhados no Firestore, não um mercado multiplayer compartilhado.

Documentação oficial:
- [Configuração Firebase Web](https://firebase.google.com/docs/web/setup)
- [SDK via CDN](https://firebase.google.com/docs/web/alt-setup)
- [Firestore e regras](https://firebase.google.com/docs/firestore/quickstart)

## 5. Publicar em GitHub Pages

**Atenção:** GitHub Pages normalmente publica o site na internet, mesmo quando o repositório é privado em planos capazes disso. Para estudo estritamente privado, use apenas localhost ou configuração de acesso Pages própria da organização. Não inclua credenciais privadas.

1. Entre no [GitHub](https://github.com/) e crie um repositório chamado `garagem-44k` (por exemplo, privado até decidir publicar).
2. Envie **o conteúdo desta pasta**, de modo que `index.html`, `styles.css` e `src/` fiquem na raiz do repositório.
3. Em Settings → Pages, selecione Deploy from a branch, branch `main`, pasta `/ (root)`; salve.
4. Quando disponível, abra a URL que GitHub Pages fornecerá, normalmente `https://SEU-USUARIO.github.io/garagem-44k/`.
5. Para Firebase, autorize o host `SEU-USUARIO.github.io` em Authorized domains.

Por terminal, após autenticar a CLI do GitHub e criar o repositório:
```sh
git init
git add .
git commit -m "Garagem 44K — projeto de estudo"
git branch -M main
git remote add origin https://github.com/SEU-USUARIO/garagem-44k.git
git push -u origin main
```

A conta GitHub e o repositório ainda não foram vinculados pelo agente. Nenhum código foi enviado a um serviço externo. Veja [documentação de publicação GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).

## 6. Parâmetros, imagens e referências

Todos os 142 veículos usam ilustrações conceituais 3D em pranchas WebP locais, com iluminação de showroom. Os cartões e fichas compartilham essas pranchas mapeadas em `src/render-atlas.js`, sem baixar imagens externas dos carros durante o jogo. As imagens de referência e suas licenças estão em `CREDITOS-IMAGENS.md`; os colecionáveis não automotivos continuam usando fotos. As ilustrações representam a família/modelo e podem não reproduzir precisamente a versão ou o ano indicado. Edições modificadas do leilão são construções fictícias de gameplay.

Preços foram escolhidos para equilibrar a economia do jogo, não consultados em tempo real por ano/versão. Exemplos de referências online para inicialização:
- BMW 320i 2014: [Webmotors, faixa de preços](https://www.webmotors.com.br/tabela-fipe/carros/bmw/320i)
- Rolex Submariner: [Rolex Brasil](https://www.rolex.com/pt-br/watches/submariner/all-models)
- Cessna 172: [Aviation Store 101](https://aviationstore101.com.br/modelo/172/)
- Iate Azimut 60: [AC Broker](https://acbroker.com.br/embarcacoes/azimut-60-hardtop-2013/)
- Residência de luxo: [Viva Real](https://www.vivareal.com.br/venda/rj/rio-de-janeiro/zona-oeste/itanhanga/rua-mario-porto/casa_residencial/)
- Caneta Montblanc: [Montblanc Brasil](https://www.montblanc.com.br/meisterstuck)
- Piano Steinway: [Ipanema Pianos](https://www.ipanemapianos.com/pianos/piano-de-cauda-steinway)

Valores e referências consultadas em 24/12/2026. São exemplos ilustrativos, não avaliações de bens concretos nem recomendações para compras reais. O projeto não contém ativos do jogo de referência, servidor original ou sua implementação proprietária.

## 7. Verificação e próximos estudos

Testes unitários: `npm test`. A interface foi submetida a teste automatizado de navegador, incluindo onboarding, arraste esquerda/direita, oferta, compra, cadastro local, reload, simulação CarPass e navegação entre todas as áreas. Firebase ainda necessita configuração de um projeto autorizado para testes reais. A UI é 2D, incluindo cosméticos aplicados ao perfil; não há garagem 3D. Negociações são IA procedural baseada em regras e perfis, não LLM.

Próximos exercícios: adicionar seeds reproduzíveis, uma coleção pública de perfis com consentimento, histórico de mercado, testes com Firebase Emulator Suite e transações autoritativas se a finalidade mudar para competição real.

### Reproduzir o teste de navegador (opcional)

Com o servidor local ativo, instale Playwright Python (`python -m pip install playwright`) e seu Chromium (`python -m playwright install chromium`), depois rode `python tests/browser-smoke.py`. É possível definir CHROMIUM_PATH para usar outro executável compatível e GAME_URL para outra URL. Screenshots são gravados em test-artifacts/ (ignorado pelo Git).

Para reconstruir a edição de arquivo único a partir dos módulos: `python scripts/build-offline.py` (requer Node/npm e esbuild, obtido automaticamente na primeira execução). Mantenha `enabled: false` no Firebase para essa edição.

### Atualização 2.3
A nova central de vendas e mesa de negociação têm regras documentadas em BLACK-EDITION.md e em src/negotiation.js. Para testar o jogo em celular, publique os arquivos na raiz do GitHub Pages ou acesse o endereço já hospedado. A versão mantém a chave de salvamento existente e a configuração Firebase anterior.


---

<a id="registro-black-edition"></a>
## Registro original: BLACK-EDITION.md

> Arquivo histórico do design anterior. Para configuração da Beta 3, consulte README.md.
# Garagem 44K — Black Edition 2.2 — Cards 3D
Projeto didático independente, mantendo os IDs da versão inicial e o motor original em módulos.
## Cartões 2.2
- Mercado, estoque, CarPass, VIP, fragmentos, lançamentos e leilão usam cartões interativos de duas faces. Clique, toque ou teclado gira a ficha; X retorna à frente. Ficha completa expande e tem rolagem própria.
- Favoritos por modelo são gravados opcionalmente no save existente (favoriteCars), com filtro no mercado e leilão. Saves antigos funcionam sem migração destrutiva.
- A opção de compra, resgate, benefício ou lance utiliza os mesmos fluxos existentes. Atualizações automáticas preservam a face aberta. Arte WebP reutilizada, sem dependências novas.
- A ficha detalhada utiliza os dados já catalogados; campos sem informação ficam explicitamente não catalogados. O Panamera v29 contém dados complementares da referência fornecida.
- src/vehicle-cards.js: componentes, dados técnicos complementares e favoritos; src/card-interactions.js: rotação, foco, expansão e atualizações de lotes.
## Showroom 2.1
- Todos os 142 veículos agora têm ilustrações realistas de showroom, incluindo os 46 modelos originais.
- As pranchas de imagens são WebP locais, compartilhadas pelos cartões e usadas sem serviços externos. O motor, os IDs dos carros, os preços, o progresso e a persistência não foram alterados.
- Fotos dos colecionáveis não automotivos e referências originais permanecem documentadas nos créditos.
## Expansão
- Catálogo: 142 veículos, modelos atuais 2020–2026, clássicos de destaque, 36 CarPass, 13 por fragmentos (dez customizações), seis VIP e três supercolecionáveis.
- CarPass: concede um exemplar por ID, inclusive futuros lançamentos em novas versões do catálogo; salva passGrants para impedir duplicidade após venda. Amplia as vagas para acomodar os presentes. Não concede dinheiro diretamente.
- VIP Platinum: compra direta restrita, com lotes no leilão acessíveis a não VIP.
- Supercoleção: um leilão rotativo por modelo (250 GTO, F1, Type 57 SC Atlantic); depois de arrematado, só pode sair do estoque por negociação no Connect. Bloqueia anúncio em leilão pelo jogador e venda automática do funcionário.
- Connect: conversas, classificados do estoque dos rivais, perfis e campanhas pagas em dinheiro virtual. As compras de anúncios NPC atualizam seu estoque; todos os perfis, publicidade e interações são fictícios.
- Loja simulada: novos pacotes de 1, 10 e 100 milhões de pistões; 20, 100 e 500 fragmentos; conversão flexível para caixa; passe, Gold e VIP independentes.
- Mantém NPCs, propostas, reparo, contratos, contas, ranking, eventos e trilha de 77 páginas.
## Organização
`src/expansion.js`: catálogo expandido, fichas e valores de balanceamento.
`src/render-atlas.js`: mapeia ilustrações de showroom (grade exata em CSS).
`src/engine.js`: regras, validações, migração e simulação; sem DOM.
`src/views.js`: HTML das telas e navegação.
`src/ui.js`: componentes de apresentação.
`src/app.js`: controlador, autenticação opcional e persistência.
`src/storage.js`: adaptadores LocalStorage e Firebase.
`styles.css`: sistema visual premium responsivo.
`tests/engine.test.js`: testes de regras e regressão (`npm test`).
## Acrescentar lançamentos do CarPass
Adicione uma linha no final de expansion.js com a categoria CarPass. Não reordene linhas antigas: IDs são derivados da posição e preservam os saves existentes. Após publicar os novos arquivos, o motor concederá o modelo aos assinantes na próxima abertura sem duplicar presentes antigos. A entrega de modelos futuros depende de atualização do catálogo, não de um calendário automático remoto.
## Limites intencionais
O jogo local não é um multiplayer autoritativo; NPCs usam regras e simulação probabilística, sem IA generativa. As contas locais vivem no navegador, e o mundo avança quando aberto após o tutorial. Fichas, anos-modelo, valores e preparações são ilustrativos para o jogo, não cotações oficiais. As fotos originais têm créditos em CREDITOS-IMAGENS.md; os novos renders 3D são ilustrações conceituais geradas, não fotografias oficiais ou malhas 3D navegáveis. Nenhuma compra ou campanha tem efeito fora da simulação.

## 2.3 — Central de vendas e negociação
- Cartão de pedido com arraste, botões equivalentes e atalhos de teclado. Critérios de ano, marca/modelo/categoria e faixa de valor; quantidade do estoque compatível.
- Mesa de negociação compartilhada entre Vendas e Connect: seleção de unidade, valor editável, slider, atalhos de preço, margem e chance calculados em tempo real.
- `src/negotiation.js`: regras puras de compatibilidade, cotações e probabilidades. Cliente flexível começa em 90%; +16% em contraproposta reduz para 52%. Outros perfis têm parâmetros independentes, o sinal inverte nas compras, e tentativas recusadas reduzem a chance. Probabilidade limitada a 1–99%. Aceitar o valor efetivamente oferecido pelo NPC é confirmação garantida.
- Bônus IPVA simulado: +15 pontos percentuais, custa 250 pistões por contraproposta de venda válida. Não é pagamento real nem tributo real. O tutorial permanece determinístico.
- `src/deal-ui.js`: apresentação da central e mesa; `src/app.js`: eventos, sincronização dos controles e modais. `tests/negotiation.test.js` valida economia e sorteio.
- Layout responsivo: navegação em gaveta, modais empilhados, cards fluidos, controles touch e rolagem de listas/tabelas. Mantém arquivos de imagens e IDs de catálogo.


---

<a id="registro-historico-completo"></a>
## Registro original: HISTORICO-COMPLETO.md

# Garagem 44K · Histórico completo do projeto

**Versão de referência do inventário abaixo:** Black Edition / Spark 3.9.0

**Versão atual:** [Spark 6.0 — Final de 2026](#registro-atualizacao-6-0), com revisão de sincronização, experiência inicial, banco, mercado, coleções, pilotos, ranking e logística.

**Versão anterior:** [Spark 4.3 — Aurora legível](#registro-atualizacao-4-3), contraste, gesto estável e negociação com entrada.

**Spark 4.2 — Mobile:** filtros recolhidos, navegação e listas compactas. [Notas](#registro-atualizacao-4-2).
**Atualização anterior:** [Spark 4.1 — Natal 2026](#registro-atualizacao-4-1), com logística, variantes, compra rápida, administração em categorias e tema claro.
**Atualização posterior ao inventário:** Spark 4.0 — [Studio 44K, editor de tema e catálogo, correio e painéis flutuantes](STUDIO-44K.md). O catálogo base permanece o mesmo.
**Data do registro:** 25/12/2026 (horário de Brasília)
**Base auditada:** [318f42caa5](https://github.com/superdealeer/garagem44k/commit/318f42caa57079c7e6a076ab6135ff15725a33e3)

Este diário registra a construção, as ampliações, as correções e as decisões de arquitetura do Garagem 44K, do primeiro protótipo à versão de Natal. O objetivo é permitir que o proprietário e os estudantes entendam tanto **o que o jogo faz hoje** quanto **por que algumas soluções anteriores foram substituídas**.

As etapas iniciais são reconstruídas a partir dos arquivos e notas preservados; os commits antigos enviados em lote nem sempre identificam cada pequena mudança. As contagens abaixo dizem respeito ao catálogo distribuído com o código; criações e edições administrativas na base de dados real podem acrescentar ou alterar modelos. Este registro não consulta nem divulga informações particulares de jogadores.

- [Guia de criação de imagens e prompts](PROMPTS-VEICULOS.md)
- [Instalação e execução](README.md)
- [Configuração do Firebase](CONFIGURAR-FIREBASE.md)
- [Histórico técnico de testes](#registro-homologacao)
- [Histórico Git completo](https://github.com/superdealeer/garagem44k/commits/main/)

## 1. Linha do tempo

### Fundação — protótipo, estrutura visual e primeira versão funcional

- Definição do nome Garagem 44K e de uma identidade visual própria para um simulador de gestão de concessionária, em português brasileiro.
- Estrutura inicialmente entregue em HTML executável e em arquivos separados; depois migração para HTML, CSS e módulos JavaScript estáticos, permitindo execução via servidor local e publicação no GitHub Pages.
- Tela de abertura, cadastro inicial em três etapas, escolha de identidade da loja, tutorial interativo guiado e demonstração de negociação por gestos. Tutorial disponível antes da autenticação.
- Estrutura de navegação: vendas, propostas, chat, mercado, estoque, loja, funcionários, contas a pagar, ranking, eventos, clube, benefícios, perfil, prêmios e colecionáveis.
- Primeiro motor econômico: caixa e estoque, compras, geração de clientes e propostas NPC, Aceitar/Dispensar, margens, risco, trocas, estado dos veículos, leilão, funcionários, despesas, progressão e salvamento.
- Catálogo inicial com 46 veículos e seis colecionáveis; simulação por 20 personagens NPC, níveis de loja e ranking. Mercado de clássicos e veículos modernos; referências e valores ilustrativos.
- Leilões com disputas de preços entre 80% e 1.500% de tabela, encontros e ofertas de NPCs; prêmios gratuitos/premium e trilha de longa duração.
- Primeiro fluxo de contas locais e adaptador Firebase opcional; compras de benefícios ainda eram inteiramente simuladas. Essa forma antiga de acesso e compra foi substituída nas versões Spark.

### Black Edition 2.0 — expansão de conteúdo e identidade premium

- Novo ambiente visual escuro, com tons de azul profundo, grafite, dourado, cartões, capas, modais e áreas de coleção de aspecto premium.
- Ampliação para 142 veículos: campeões históricos, populares brasileiros, sedãs, hatches, SUVs, picapes, esportivos, clássicos, grandes marcas de luxo, 36 CarPass, seis VIP clássicos, 13 modelos de fragmentos (entre eles dez personalizados).
- Três supercolecionáveis de leilão rotativo: Ferrari 250 GTO, McLaren F1 e Bugatti Type 57 SC Atlantic; revenda desses exemplares pelo Connect/chat, em vez de novo leilão.
- Connect como área de anúncios e negociação: clientes e vendedores, ofertas, perfis, anúncios do estoque, publicidade e possibilidade de troca. Rivais NPC participam da economia simulada.
- Benefícios de clube ampliados, acesso a veículos exclusivos, eventos, filtros e catálogo de colecionáveis.

### Black Edition 2.1 — padronização gráfica dos veículos

- Substituição progressiva da mistura de fotografias e ilustrações por renders automotivos de estilo 3D realista.
- Todos os 142 modelos da época passam a usar pranchas WebP locais, com células mapeadas por ID. Perspectiva de frente em três quartos, iluminação de estúdio, fundo escuro, acabamento realista.
- Pranchas compartilhadas por vários carros reduzem repetições e requisições; os IDs e dados de estoque são preservados.
- Reutilização de arte entre mercado, estoque, coleção, leilão e ficha. As fotografias antigas permanecem como referências/fallbacks quando aplicável, não como padrão visual dos veículos base.

### Black Edition 2.2 — cards e ficha técnica

- Card interativo que gira para revelar detalhes, acessível por clique, toque e teclado, com ação de voltar e favorito.
- Ficha resumida e ficha completa expansível, potência, motor, torque, transmissão, combustível, desempenho, ano e demais dados disponíveis; ações de compra/desbloqueio ou lance apropriadas à categoria.
- Reaproveitamento da interação em mercado, estoque e leilão; adaptação a telas pequenas.

### Black Edition 2.3 — negociações e responsividade

- Reorganização da tela de clientes, pilha de cards, arraste nos dois sentidos e indicadores de aceitar/dispensar, com alternativas por botões.
- Separação entre exigências do cliente, compatibilidade de estoque, risco e valor da proposta.
- Modal de negociação com seleção de unidade, valor inicial, slider de preço, chance de aceite, custo, lucro potencial e recursos IPVA/Super Venda.
- Perfis de comprador diferentes, contrapropostas e limites; o motor deixou de usar uma chance uniforme.
- Ajustes de hierarquia, modal, rolagem, toque, grades e navegação para computador e celular.
- Referência identificada na homologação posterior: [efd9b43f7e](https://github.com/superdealeer/garagem44k/commit/efd9b43f7ed727914e19ba56621b2cce085d56ae).
- Notas: [HISTORICO-V2.md](#registro-historico-v2) e [BLACK-EDITION.md](#registro-black-edition).

### Beta 3.0 / transição para Spark 3.2 — acesso por conta e mundo compartilhado

- Introdução e tutorial permanecem locais; restante do jogo passa a exigir registro/login para continuar.
- Catálogo expande para 158 modelos, 17 colecionáveis renderizados e 105 concorrentes distribuídos em sete divisões, 15 por divisão.
- Bugatti Divo Edição 2027 criado como conceito fictício do jogo, com preço-base de R$ 125 milhões; 16 modelos/edições previstos inicialmente para a temporada 2027. O calendário do Revuelto SV foi posteriormente deslocado para março.
- Novos filtros do mercado e leilão, ordenação por ano e preço, cotação determinística com oscilação não acumulativa de até ±8% a cada dez minutos, limites diários, VIP de 30 dias.
- Ranking de jogadores reais combinado aos rivais NPC; anúncios e procura entre jogadores, custódia de dinheiro/veículos, lances e aceite transacionais, entrega/reembolso na sincronização.
- Sorteio periódico de créditos virtuais, eventos, ações administrativas, suspensão/reativação de contas e papéis admin, GM e moderador com competências distintas.
- A arquitetura Beta originalmente previa backend privilegiado; por decisão do proprietário, Spark passa a usar **somente Authentication e Firestore**, sem Functions, Scheduler, Admin SDK ou plano Blaze. O motor roda como site estático.
- SDK Firebase Web 12.6.0 local, autenticação por e-mail/senha, regras por UID e papel, persistência e relógio compartilhado; ambiente de testes isolado da produção.
- Homologação histórica de 56 testes Node e testes reais do SDK em emuladores, navegador desktop/móvel, cadastro, login, sincronização, regras e permissões. As notas antigas não devem ser interpretadas como regras atuais de compras.
- Notas: [CHECKLIST-BETA.md](CHECKLIST-BETA.md), [CONFIGURAR-FIREBASE.md](CONFIGURAR-FIREBASE.md), [HOMOLOGACAO.md](#registro-homologacao).

### Spark 3.3 — preferências reais e estoque obrigatório

- Clientes podem indicar modelo favorito, com render do carro, preferência separada da exigência obrigatória e bônus de 4% a 15%, aplicado apenas quando a unidade correta é negociada.
- Venda exige unidade real compatível e disponível no estoque; não permite vender exemplar inexistente ou comprometido com outra negociação. Sem estoque, jogador pode pesquisar mercado/leilão e manter a proposta.
- Mesa de negociação aprimorada com valor, bônus, lucro, recebimento, IPVA, Super Venda, troca e contrapropostas.
- Entrega de teste restrita a administrador; GM conserva entrega manual autorizada.
- 64 testes Node aprovados e homologação histórica de navegação e Firebase emulado. [Notas 3.3](#registro-atualizacao-3-3).

### Spark 3.4 — carreira, temporada de março e economia do clube

Commit: [b60036aee5](https://github.com/superdealeer/garagem44k/commit/b60036aee5).

- Swipe e controles de negociação refinados; navegação responsiva; operações locais e persistência/sincronização silenciosa sem mensagens técnicas repetitivas de banco.
- Carreira com 50 níveis de XP e 12 equipamentos/pesquisas, separados em Comercial, Oficina e Reputação. Melhoria de chance, qualidade de clientes, XP, capacidade, custo de manutenção e risco de inadimplência.
- Desbloqueio gradual de recursos e carros; leilão nível 3, Connect 5, fragmentos 7, acesso VIP 8, com exceções de assinaturas previstas no motor.
- Recompensas comuns balanceadas para o nível; VIP recebe +30% em dinheiro/pistões comuns elegíveis. Combinações de CarPass, VIP e Super Concessionária oferecem outros bônus.
- Oito modelos da temporada de março de 2027: Volkswagen Jetta GLI 350 TSI, Bugatti Tourbillon, Lamborghini Revuelto SV, Temerario Spyder, Urus SE Performante, Ferrari 296 Challenge Evo, 296 Challenge Stradale e Koenigsegg CCGT1. Reutilizado v154; sete IDs novos totalizam 165 carros. Nova prancha WebP.
- Acesso antecipado CarPass em 14/02/2027, VIP em 19/02/2027, lançamento geral em 01/03/2027 (00h BRT); uma unidade de cada modelo aos membros elegíveis no lançamento, sem duplicação pela combinação dos dois passes. Entrega antecipada administrativa.
- Cronômetros em dias, horas, minutos e segundos; campanhas e eventos com calendário.
- Somente compra de pistões encaminha ao WhatsApp autorizado. Demais pacotes do clube passam a ser comprados com pistões. Não existe gateway nem entrega automática por pagamento real.
- Benefícios CarPass, Passe VIP, Duplo, Super Concessionária e Super Colecionador aprimorados; preços definidos em moeda virtual.
- Megafone com ação para conversar com o anunciante; ofertas reais com lotes até dez veículos.
- Administração pode criar/iniciar/encerrar eventos, sortear, entregar e alterar recursos. Ficha técnica editável inline pelo administrador: Enter/OK salva; Esc ou saída sem confirmação cancela.
- Cache de módulos e CSS versionado no Pages; testes Firebase isolados com URLs versionadas ([a9b8b8930c](https://github.com/superdealeer/garagem44k/commit/a9b8b8930c), [199157e775](https://github.com/superdealeer/garagem44k/commit/199157e775)). [Notas 3.4](#registro-atualizacao-3-4).

### Spark 3.5 — loja corrigida e catálogo vivo

Commit: [59d1a82d3a](https://github.com/superdealeer/garagem44k/commit/59d1a82d3a).

- Cadastro de veículos pelo admin, com ID permanente, marca, modelo, ano, ficha, segmento, coleção/acesso, requisitos, imagens, fragmentos, data e dois preços.
- Quando não há data, estreia em 30 dias. Divulgação nos 15 dias finais, destaque no jogo, categoria Em breve e campanha de lançamento.
- Campanha de 10 peças: três vendas = duas, cinco compras = três, 15 vendas = cinco; com todas as peças, uma unidade na estreia, entregue na sincronização elegível, sem duplicar resgate.
- Preço de lançamento fixo por 15 dias, seguido de preço-base normal e cotação regular.
- Upload/URL de arte e otimização WebP no navegador; sem serviço de geração 3D integrado.
- Correção do prefixo duplicado de execução em botões da loja; compra em pistões, resgate e entrega de teste administrativa; somente os novos três tiers de pistões e de fragmentos aparecem. IDs de pacotes aposentados preservados para pedidos anteriores.
- Curvas de chance 0–100% diferenciadas por perfil e ajuste em 1 ponto percentual até limites reais de orçamento, removendo queda abrupta indevida.
- Segunda versão inicialmente exibida como teaser desfocado dentro da ficha do modelo principal, em vez de duplicar a grade.
- 77 testes Node aprovados. [Notas 3.5](#registro-atualizacao-3-5).

### Spark 3.6 — visual do catálogo e comunicados

Commit: [23ec28ad21](https://github.com/superdealeer/garagem44k/commit/23ec28ad21).

- Correção de barras, proporções e enquadramentos de novos veículos; cards e miniaturas seguem uma apresentação mais uniforme.
- Editor independente de arte principal e compacta, arquivo/URL HTTPS, zoom de 70–220%, posição horizontal/vertical, preencher ou conter, prévia e restauração da original.
- Introdução de recorte automático experimental para fundos uniformes (posteriormente retirado da interface por baixa qualidade em fundos complexos).
- Comunicados oficiais do administrador: tipo, título, mensagem, carro escolhido, calendário BRT, duração padrão de três dias e encerramento; destaque automático nas telas em vez de pop-up que interrompe a negociação.
- Seleção de imagens distintas para eventos, evitando repetição involuntária de veículos destacados.
- 83 testes Node aprovados. [Notas 3.6](#registro-atualizacao-3-6).

### Spark 3.7 — estúdio, camadas independentes e categorias

Commit: [ec567ecc02](https://github.com/superdealeer/garagem44k/commit/ec567ecc02).

- Biblioteca de seis cenários vazios originais, independentes dos carros/colecionáveis, compatíveis com categorias e reutilizáveis em anúncios ou eventos.
- Download de arte original inteira ou célula da prancha. Composição opcional de render transparente fornecido pelo administrador sobre cenário escolhido, sem trocar a imagem principal original à força.
- Criação de categorias personalizadas pelo administrador, separadas da coleção que controla acesso. Integração aos filtros.
- Cadastro de carro principal e variante na mesma transação, com IDs, imagens e fichas próprias. Versões vinculadas à família no catálogo.
- Cenário selecionável para evento/comunicado. Ferramentas experimentais de recorte e pincel foram introduzidas, depois removidas na 3.8.
- 84 testes Node aprovados. [Notas 3.7](#registro-atualizacao-3-7).

### Spark 3.8 — edição de Natal, progressão VIP e garagem viva

Commit: [aede3cf87f](https://github.com/superdealeer/garagem44k/commit/aede3cf87f).

- Seis novas capas panorâmicas, com estética cinematográfica, espaço escuro para texto e carros em cenários de concessionária, supercarros, leilão, clube, circuito e galeria de campeões.
- Coleção pessoal, campanhas, eventos, clube, comunicados e banners passaram a utilizar artes e texto sobre gradientes de contraste, com enquadramento adaptável; perfil premium preservado.
- Seis novos ícones de recompensa em WebP, incluindo fragmento como peça laranja de quebra-cabeça com silhueta de carro.
- Remoção do recorte automático e pincel do painel. Download da imagem original completa; administrador pode enviar recorte próprio em PNG/WebP transparente e selecionar fundo.
- VIP níveis 1, 2 e 3; 350 pontos a cada nova data civil BRT em que a conta realiza atividade, sem creditar retroativamente todos os dias ausentes. Resgates de 10.500, 21.000 e 31.500 pontos para 30 dias. Passe adquirido em pistões ativa nível 1; VIP legado conserva nível 3 até o vencimento.
- Seis VIP clássicos divididos em pares por nível; acesso a novos VIP conforme faixas de preço e nível da concessionária. Veículos adquiridos permanecem após expiração do passe.
- Leilões VIP com abertura de 110% e teto de 3.000%, inclusive para lotes de jogadores; não VIP pode encontrá-los em leilão.
- Fragmentos específicos por modelo, requisitos diferentes de nível e peças; fragmentos livres conversíveis, zero peças permitido no cadastro.
- Desgaste por tempo, limpeza, oficina mecânica e estética com duração/custo e bloqueio de negociação durante atendimento. Kits de tuning por pistões ou peças.
- Prêmios renomeados para Missões, com 77 páginas, artes dos prêmios e avanço automático quando resgatadas as trilhas elegíveis.
- Admin pode definir recompensas de novos eventos/comunicados e editar as dos eventos e missões existentes; resgate único por conta.
- Introdução temporária de tonalização CSS e cores aleatórias, rejeitada pelo proprietário por não ser uma arte verdadeira. Removida na 3.9. [Notas 3.8](#registro-atualizacao-3-8).

### Spark 3.9 — variantes com artes reais e trilhas de missões verticais

Commit: [318f42caa5](https://github.com/superdealeer/garagem44k/commit/318f42caa57079c7e6a076ab6135ff15725a33e3).

- Remoção da tonalização CSS, seletor de três cores fictícias e sorteio de cores. Imagem original e IDs antigos mantidos; campos legados de cor não alteram a apresentação.
- Modo administrativo Gerenciar modelo na ficha e no painel, com variantes independentes: imagem, preço, ficha, ano, motor, câmbio, requisitos, categoria, vínculo, visibilidade e data de lançamento próprios.
- **Visível** conforme calendário; **Bloqueada** com prévia desfocada quando publicada, sem aquisição/entrega automática; **Oculta** sem exposição pública regular. Opção “Somente na ficha” ou “Também como card próprio” para diferenciar uma versão de motorização de uma carroceria distinta.
- É possível cadastrar principal + versão numa operação e novas versões da mesma família posteriormente. Cor diferente pode ser cadastrada como outra variante com o render produzido de verdade, não filtro do navegador.
- Calendário pode ser ajustado ou liberado imediatamente. A aquisição de unidades antigas não é desfeita quando o administrador altera visibilidade.
- Missões organizadas em duas pistas verticais, gratuita à esquerda e CarPass à direita, com eixo de marcos de XP, imagem de recompensa, progresso, quanto falta e resgate. Veículos/colecionáveis maiores; 77 páginas e avanço automático preservados.
- 88 testes Node aprovados; [notas 3.9](#registro-atualizacao-3-9). Publicação da versão em Pages registrada em [execução de deploy](https://github.com/superdealeer/garagem44k/actions/runs/51840350546).

### Spark 4.0 — Studio independente e correio

- Editor administrativo em `studio.html`: identidade, cores, navegação, títulos, descrições, fundos, imagens, prévia, importação/exportação e publicação de tema no Firestore.
- Edição integral de veículos e calendário de exposição no mercado com janela diária, semanal, única ou ocultação manual; preservação de IDs e inventários.
- Correio global com notas, anúncios, presentes, leitura e resgate transacional.
- Missões, Minha loja, Clube e Correio flutuantes, animações e suporte à preferência de movimento reduzido.
- 92 testes Node aprovados; regras Firestore atualizadas a publicar no console. [Manual do Studio](STUDIO-44K.md).

## 2. Inventário atual de sistemas (Spark 3.9)

| Área | O que existe na versão de referência |
| --- | --- |
| Abertura e tutorial | Identidade da loja e introdução jogável, autenticação obrigatória após o tutorial. |
| Perfil e contas | Cadastro/login por e-mail/senha, patrimônio, compras, vendas, XP, ranking, coleção, benefícios, edição do nome e logout. |
| Vendas | Fila de NPCs, requisitos de modelo/marca/categoria/ano/potência/preço, preferências opcionais, gestos com mouse/toque, botões, propostas e contrapropostas. |
| Negociação | Variação do preço, chance 0–100% por perfil, limite do orçamento, IPVA (+15 p.p.), Super Venda, margem, risco de calote, troca, bônus de modelo. Venda restrita a unidade disponível. |
| Mercado | Busca, paginação, filtros de marca, combustível, ano, preço e categoria; ordem inicial ano ascendente e depois preço. Ficha giratória, favoritos, preços fictícios e cotação de dez minutos. |
| Estoque e loja | Unidades individuais, custo e condição, preparo, manutenção, limpeza, tuning, ampliação, funcionários e contas a pagar. Caixa inicial R$ 125 mil e 500 pistões no motor base. |
| Leilões | NPCs anunciam/disputam; lotes com prazo, reserva de dinheiro, resultado e liquidação; lotes próprios e casos exclusivos. A faixa geral de disputa do jogo não é uma garantia de lucro; VIP 110–3.000% de tabela. |
| Connect e megafone | Vitrine de anúncios, compra/venda, procura, perfis, ofertas e troca entre NPCs ou jogadores; anúncios, marketing e contato contextual. |
| Ranking | Sete divisões e 105 rivais, ranking das contas autenticadas, evolução e economia NPC procedurais. |
| Carreira | Até 50 níveis, 12 pesquisas/equipamentos, reputação, desbloqueios de catálogo, XP e bônus. |
| Eventos | Desafios periódicos, exposições, Le Mans, campanhas de lançamento, sorteios e eventos programados pelo admin; metas, progresso, contagem regressiva, recompensas. |
| Missões | 77 páginas, trilhas gratuita/CarPass, marcos de XP, prêmios ilustrados, resgate único e avanço de página. |
| Coleções | Carros de coleção/supercoleção, iates, aeronaves, imóveis, relógios e itens de luxo. |
| Benefícios | Loja de pistões, VIP de três níveis por 30 dias, CarPass, Duplo, Super Concessionária, Super Colecionador, consumíveis e fragmentos. |
| Administração | Gestão de contas e papéis, entrega de bens, catálogo, ficha inline, editor de imagens, variantes, categorias, cenários, eventos, comunicados, sorteios e recompensas. |
| Persistência | Firebase Authentication + Firestore, estado, ranking, mundo/catálogo compartilhados, transações e reconciliação de datas, compatibilidade incremental com saves anteriores. |
| Publicação | GitHub Pages estático; sem backend Node de produção, sem Functions e sem Storage. |

### Progressão e equilíbrio

| Divisão | Pontos mínimos |
| --- | ---: |
| Bronze | 0 |
| Prata | 500 |
| Ouro | 1.500 |
| Platina | 3.500 |
| Diamante | 7.500 |
| Elite 44K | 15.000 |
| Mundial | 30.000 |

Árvore de evolução: CRM de clientes → Negociação consultiva → Inteligência de mercado → Vendas executivas; Scanner automotivo → Elevador profissional → Showroom modular → Preparação de excelência; Atendimento certificado → Rede de indicação → Análise de crédito → Selo Garagem Elite (com dependências dos outros ramos).

A garagem perde 1 ponto de condição e 3 de limpeza por dia, com pisos de 60 e 35, respectivamente. Kits distribuídos: performance (850 pistões), rodas esportivas (350) e aerodinâmica (550). Os benefícios dos sistemas são regras fictícias do jogo, não efeitos automotivos ou financeiros reais.

### Economia do clube e recompensas

Valores do catálogo estático 3.9, antes de descontos previstos no motor. **Apenas a solicitação de pistões é encaminhada ao WhatsApp**; não há integração de pagamento nem confirmação financeira automática. Dinheiro de caixa, peças e veículos da economia são virtuais.

| Produto | Valor |
| --- | ---: |
| 1 milhão de pistões | R$ 99,90 |
| 10 milhões de pistões | R$ 399,90 |
| 100 milhões de pistões | R$ 999,90 |
| Passe VIP (nível 1, 30 dias) | 6.000 pistões |
| CarPass | 10.000 pistões |
| Duplo CarPass + VIP | 14.000 pistões |
| Super Concessionária | 48.000 pistões |
| Super Colecionador | 600.000 pistões |
| 20 / 100 / 500 fragmentos livres | 10.000 / 50.000 / 250.000 pistões |
| 10 bônus IPVA | 1.800 pistões |
| 5 Super Vendas | 3.000 pistões |
| 20 megafones | 900 pistões |

O CarPass entrega modelos elegíveis já disponíveis e futuras estreias; os presentes são rastreados por ID. O Super Colecionador entrega cinco unidades de cada modelo elegível, inclusive exclusivos. O VIP tem acesso escalonado de mercado, 30 dias, cotas ampliadas e bônus comuns de 30%; CarPass acrescenta XP, e Duplo combina ambos. As regras de exceção e descontos estão em código; benefícios expirados não removem exemplares já adquiridos.

Prêmios de missões, eventos e comunicados podem incluir dinheiro virtual, pistões, XP, fragmentos livres ou específicos, peças de tuning, IPVA, Super Venda, megafones, veículos e colecionáveis conforme a configuração da recompensa. A edição de recompensa existente não permite resgatar novamente um prêmio já registrado.

## 3. Catálogo e ativos de arte

O pacote base contém **165 veículos, 17 colecionáveis, 105 rivais NPC em sete divisões**. A contagem por categoria abaixo é a classificação estática antes de lançamentos e overrides administrativos; não representa necessariamente o que está comprável hoje.

| Categoria base | Modelos |
| --- | ---: |
| Populares | 11 |
| Sedãs e hatches | 15 |
| SUVs e picapes | 23 |
| Luxo | 6 |
| Esportivos | 12 |
| CarPass | 39 |
| Fragmentos | 14 |
| Leilão | 7 |
| Coleção | 3 |
| Em breve | 2 |
| Clássicos | 21 |
| VIP | 9 |
| Supercoleção | 3 |

### Relação de todos os veículos distribuídos

IDs são a identidade permanente usada por inventários, anúncios e campanhas. Os anos e edições futuras são dados da simulação.

| ID | Marca e modelo | Ano | Categoria base |
| --- | --- | ---: | --- |
| v1 | Fiat Uno Way | 2016 | Populares |
| v2 | Chevrolet Onix LT | 2021 | Populares |
| v3 | Hyundai HB20 Comfort | 2022 | Populares |
| v4 | Fiat Argo Drive | 2021 | Populares |
| v5 | Renault Sandero Stepway | 2019 | Populares |
| v6 | Volkswagen Polo TSI | 2023 | Populares |
| v7 | Ford Focus Titanium | 2018 | Sedãs e hatches |
| v8 | Volkswagen Golf Highline | 2017 | Sedãs e hatches |
| v9 | Toyota Corolla XEi | 2022 | Sedãs e hatches |
| v10 | Honda Civic Touring | 2021 | Sedãs e hatches |
| v11 | Audi A3 Sportback | 2016 | Sedãs e hatches |
| v12 | BMW 320i Sport | 2014 | Sedãs e hatches |
| v13 | Mercedes-Benz C 200 | 2019 | Sedãs e hatches |
| v14 | Honda HR-V EXL | 2023 | SUVs e picapes |
| v15 | Jeep Compass Limited | 2023 | SUVs e picapes |
| v16 | Toyota Hilux SRX | 2024 | SUVs e picapes |
| v17 | Ford Ranger Limited | 2023 | SUVs e picapes |
| v18 | Volkswagen Tiguan R-Line | 2020 | SUVs e picapes |
| v19 | Volvo XC60 T8 | 2023 | Luxo |
| v20 | Audi Q5 TFSI | 2023 | Luxo |
| v21 | BMW X3 xDrive30i | 2023 | Luxo |
| v22 | Land Rover Defender 110 | 2024 | Luxo |
| v23 | Bentley Continental GT | 2022 | Luxo |
| v24 | Porsche 911 Carrera S | 2023 | Esportivos |
| v25 | Ford Mustang GT | 2023 | Esportivos |
| v26 | Nissan GT-R Premium | 2020 | Esportivos |
| v27 | Chevrolet Corvette Stingray | 2023 | Esportivos |
| v28 | Aston Martin DB11 V8 | 2020 | Esportivos |
| v29 | Porsche Panamera 4 E-Hybrid | 2023 | CarPass |
| v30 | Ferrari 488 GTB | 2019 | CarPass |
| v31 | Lamborghini Huracán EVO | 2021 | CarPass |
| v32 | McLaren 720S | 2020 | CarPass |
| v33 | Rolls-Royce Phantom VIII | 2023 | CarPass |
| v34 | Bugatti Chiron | 2020 | Fragmentos |
| v35 | Koenigsegg Jesko | 2023 | Fragmentos |
| v36 | Pagani Huayra | 2017 | Fragmentos |
| v37 | Nissan Skyline GT-R R34 • Projeto pista | 2001 | Leilão |
| v38 | Toyota Supra GR • Preparação especial | 2021 | Leilão |
| v39 | Mazda RX-7 FD • Edição drift | 1998 | Leilão |
| v40 | Subaru Impreza WRX STI • Stage 3 | 2005 | Leilão |
| v41 | Dodge Challenger • Restomod | 2020 | Leilão |
| v42 | Porsche 356 Speedster | 1957 | Coleção |
| v43 | Lamborghini Miura P400 | 1968 | Coleção |
| v44 | Mercedes-Benz 300 SL Gullwing | 1955 | Coleção |
| v45 | BMW M3 Competition | 2024 | Em breve |
| v46 | Ford GT | 2021 | Em breve |
| v47 | Volkswagen Fusca 1300 | 1976 | Clássicos |
| v48 | Volkswagen Gol GTI | 1994 | Clássicos |
| v49 | Fiat Palio Fire | 2014 | Clássicos |
| v50 | Fiat Uno Mille | 2013 | Clássicos |
| v51 | Chevrolet Celta LT | 2015 | Clássicos |
| v52 | Chevrolet Corsa Wind | 2000 | Clássicos |
| v53 | Volkswagen Kombi 1600 | 1998 | Clássicos |
| v54 | Ford Ka SE | 2019 | Clássicos |
| v55 | Fiat Strada Freedom | 2025 | SUVs e picapes |
| v56 | Volkswagen Saveiro Robust | 2025 | SUVs e picapes |
| v57 | Chevrolet Tracker Premier | 2026 | SUVs e picapes |
| v58 | Hyundai Creta Ultimate | 2025 | SUVs e picapes |
| v59 | Fiat Pulse Audace | 2024 | SUVs e picapes |
| v60 | Fiat Fastback Abarth | 2026 | SUVs e picapes |
| v61 | Volkswagen Nivus Highline | 2026 | SUVs e picapes |
| v62 | Volkswagen T-Cross Highline | 2024 | SUVs e picapes |
| v63 | Toyota Corolla Cross XRX | 2026 | SUVs e picapes |
| v64 | Nissan Kicks Advance | 2025 | SUVs e picapes |
| v65 | Renault Kwid Zen | 2022 | Populares |
| v66 | Peugeot 208 GT | 2025 | Populares |
| v67 | Citroën C3 Feel | 2023 | Populares |
| v68 | BYD Dolphin Mini | 2026 | Populares |
| v69 | BYD Seal AWD | 2024 | Sedãs e hatches |
| v70 | Honda City Touring | 2026 | Sedãs e hatches |
| v71 | Chevrolet Cruze LTZ | 2022 | Sedãs e hatches |
| v72 | Toyota Yaris XLS | 2020 | Sedãs e hatches |
| v73 | Ford Bronco Sport | 2021 | SUVs e picapes |
| v74 | Mitsubishi L200 Triton | 2026 | SUVs e picapes |
| v75 | Toyota SW4 Diamond | 2024 | SUVs e picapes |
| v76 | Jeep Renegade Longitude | 2025 | SUVs e picapes |
| v77 | Ferrari SF90 Stradale | 2023 | CarPass |
| v78 | Ferrari 296 GTB | 2024 | CarPass |
| v79 | Ferrari Roma | 2022 | CarPass |
| v80 | Ferrari Purosangue | 2025 | CarPass |
| v81 | Lamborghini Revuelto | 2025 | CarPass |
| v82 | Lamborghini Urus Performante | 2024 | CarPass |
| v83 | Lamborghini Aventador SVJ | 2021 | CarPass |
| v84 | McLaren Artura | 2024 | CarPass |
| v85 | McLaren 765LT | 2021 | CarPass |
| v86 | McLaren Senna | 2020 | CarPass |
| v87 | Porsche Taycan Turbo S | 2025 | CarPass |
| v88 | Porsche 718 Cayman GT4 RS | 2024 | CarPass |
| v89 | Porsche Cayenne Turbo GT | 2025 | CarPass |
| v90 | Aston Martin DB12 | 2025 | CarPass |
| v91 | Aston Martin Vantage | 2025 | CarPass |
| v92 | Aston Martin DBX 707 | 2024 | CarPass |
| v93 | Bentley Bentayga Speed | 2024 | CarPass |
| v94 | Bentley Flying Spur | 2025 | CarPass |
| v95 | Rolls-Royce Cullinan | 2025 | CarPass |
| v96 | Rolls-Royce Ghost | 2024 | CarPass |
| v97 | Rolls-Royce Spectre | 2025 | CarPass |
| v98 | Mercedes-AMG GT 63 | 2025 | CarPass |
| v99 | Mercedes-Benz G 63 AMG | 2025 | CarPass |
| v100 | BMW M8 Competition | 2023 | CarPass |
| v101 | BMW XM Label | 2024 | CarPass |
| v102 | Audi R8 V10 Performance | 2023 | CarPass |
| v103 | Audi RS e-tron GT | 2025 | CarPass |
| v104 | Maserati MC20 | 2024 | CarPass |
| v105 | Maserati GranTurismo Trofeo | 2025 | CarPass |
| v106 | Lotus Emira V6 | 2025 | CarPass |
| v107 | Lexus LC 500 | 2024 | CarPass |
| v108 | Porsche 911 Turbo S | 2026 | VIP |
| v109 | Mercedes-Benz Maybach S 680 | 2025 | VIP |
| v110 | Range Rover SV Autobiography | 2025 | VIP |
| v111 | Ferrari 12Cilindri | 2025 | VIP |
| v112 | BMW M5 Competition | 2025 | VIP |
| v113 | Audi RS Q8 Performance | 2025 | VIP |
| v114 | Nissan Skyline R34 • Phantom Purple | 2001 | Fragmentos |
| v115 | Toyota GR Supra • Black Gold | 2024 | Fragmentos |
| v116 | Mazda RX-7 • Crimson Drift | 1998 | Fragmentos |
| v117 | Subaru WRX STI • Blue Thunder | 2005 | Fragmentos |
| v118 | Dodge Challenger • Hellfire | 2023 | Fragmentos |
| v119 | Nissan GT-R • Pearl Storm | 2024 | Fragmentos |
| v120 | Ford Mustang • Inferno Widebody | 2024 | Fragmentos |
| v121 | Porsche 911 • Emerald Track | 2024 | Fragmentos |
| v122 | BMW M3 • Apex Touring | 2024 | Fragmentos |
| v123 | Chevrolet Corvette C8 • Titanium | 2025 | Fragmentos |
| v124 | Ferrari 250 GTO • Heritage | 1962 | Supercoleção |
| v125 | McLaren F1 • Heritage | 1995 | Supercoleção |
| v126 | Bugatti Type 57 SC Atlantic | 1938 | Supercoleção |
| v127 | Ford Fiesta SE | 2015 | Clássicos |
| v128 | Volkswagen Fox Comfortline | 2018 | Clássicos |
| v129 | Fiat Siena EL | 2012 | Clássicos |
| v130 | Chevrolet Classic LS | 2014 | Clássicos |
| v131 | Chevrolet Opala Comodoro | 1978 | Clássicos |
| v132 | Chevrolet Chevette SL | 1986 | Clássicos |
| v133 | Chevrolet Monza SL/E | 1988 | Clássicos |
| v134 | Volkswagen Santana GLS | 1995 | Clássicos |
| v135 | Volkswagen Voyage Comfortline | 2017 | Clássicos |
| v136 | Ford Escort XR3 | 1995 | Clássicos |
| v137 | Honda Fit EXL | 2015 | Clássicos |
| v138 | Peugeot 206 Selection | 2006 | Clássicos |
| v139 | Chevrolet Corsa Sedan Premium | 2008 | Clássicos |
| v140 | Fiat Mobi Like | 2026 | Populares |
| v141 | Chevrolet Montana Premier | 2025 | SUVs e picapes |
| v142 | Hyundai HB20S Platinum | 2026 | Sedãs e hatches |
| v143 | Bugatti Divo • Edição 2027 | 2027 | Leilão |
| v144 | BMW i7 60 xDrive | 2027 | CarPass |
| v145 | BMW 740 xDrive | 2027 | Luxo |
| v146 | BMW 750e xDrive | 2027 | VIP |
| v147 | Mercedes-Benz C 400 4MATIC Electric | 2027 | Sedãs e hatches |
| v148 | Mercedes-Benz EQS 580 4MATIC | 2027 | CarPass |
| v149 | Mercedes-Benz GLB 350 4MATIC Electric | 2027 | SUVs e picapes |
| v150 | Mercedes-Benz GLC 400 4MATIC Electric | 2027 | SUVs e picapes |
| v151 | Mercedes-Benz GLE 500e 4MATIC | 2027 | VIP |
| v152 | Audi Nuvolari | 2027 | Leilão |
| v153 | Ferrari Luce | 2027 | CarPass |
| v154 | Lamborghini Revuelto SV | 2027 | Esportivos |
| v155 | Porsche 718 Boxster Electric | 2027 | Esportivos |
| v156 | BMW i3 Touring | 2027 | Sedãs e hatches |
| v157 | Audi RS6 | 2027 | VIP |
| v158 | Alpine A110 Nova Geração | 2027 | Fragmentos |
| v159 | Volkswagen Jetta GLI 350 TSI | 2027 | Sedãs e hatches |
| v160 | Bugatti Tourbillon | 2027 | Esportivos |
| v161 | Lamborghini Temerario Spyder | 2027 | Esportivos |
| v162 | Lamborghini Urus SE Performante | 2027 | SUVs e picapes |
| v163 | Ferrari 296 Challenge Evo | 2027 | Esportivos |
| v164 | Ferrari 296 Challenge Stradale | 2027 | Esportivos |
| v165 | Koenigsegg CCGT1 | 2027 | Esportivos |

### Colecionáveis distribuídos

| ID | Item | Categoria |
| --- | --- | --- |
| c1 | Rolex Submariner Date | Relógios |
| c2 | Cessna 172 Skyhawk | Aeronaves |
| c3 | Azimut • Yacht de luxo | Iates |
| c4 | Residência de luxo | Imóveis |
| c5 | Caneta Montblanc | Colecionáveis |
| c6 | Piano Steinway & Sons | Colecionáveis |
| c7 | Relógio de alta relojoaria | Relógios |
| c8 | Violino de concerto | Colecionáveis |
| c9 | Colar de diamantes | Colecionáveis |
| c10 | Barra de ouro | Colecionáveis |
| c11 | Obra de arte contemporânea | Colecionáveis |
| c12 | Globo histórico | Colecionáveis |
| c13 | Capacete de automobilismo | Colecionáveis |
| c14 | Jaqueta de corrida | Colecionáveis |
| c15 | Pasta executiva | Colecionáveis |
| c16 | Troféu de automobilismo | Colecionáveis |
| c17 | Escultura equestre | Colecionáveis |

### Biblioteca de artes e reutilização

- Pranchas de carros: [mainstream](assets/mainstream-showroom.webp), [premium](assets/premium-showroom.webp), [prestige](assets/prestige-showroom.webp), [luxury](assets/luxury-showroom.webp), [classics](assets/classics-showroom.webp), [custom](assets/custom-showroom.webp), [legends](assets/legends-showroom.webp), [VIP](assets/vip-showroom.webp), [heritage popular](assets/heritage-popular-showroom.webp), [heritage premium](assets/heritage-premium-showroom.webp), [heritage exotics](assets/heritage-exotics-showroom.webp), [temporada 2027](assets/season-2027.webp), [março 2027](assets/march-2027.webp).
- Colecionáveis: [collection-3d.webp](assets/collection-3d.webp), [collection-premium.webp](assets/collection-premium.webp).
- Cenários vazios: [urbano](assets/studio-street.webp), [grafite](assets/studio-premium.webp), [pista](assets/studio-track.webp), [clássico](assets/studio-heritage.webp), [galeria](assets/studio-museum.webp), [futurista](assets/studio-electric.webp).
- Panoramas: [vendas](assets/hero-sales.webp), [mercado](assets/hero-market.webp), [leilão](assets/hero-auction.webp), [clube](assets/hero-club.webp), [eventos](assets/hero-events.webp), [ranking](assets/hero-rank.webp).
- Recompensas: [dinheiro](assets/reward-cash.webp), [fragmento](assets/reward-fragment.webp), [IPVA](assets/reward-ipva.webp), [pistões](assets/reward-pistons.webp), [Super Venda](assets/reward-super.webp), [tuning](assets/reward-tuning.webp).
- Identidade e referência: [logo](assets/logo.svg), imagem de abertura, fotos de referência anteriores e [créditos de imagens](CREDITOS-IMAGENS.md).

As pranchas são renders **bidimensionais com aparência 3D**, não modelos de geometria editável. Planos de fundo embutidos nas artes antigas não são camadas independentes; a biblioteca criada na 3.7 fornece cenários reutilizáveis compatíveis. O painel permite baixar a arte original inteira e importar recortes externos feitos pelo proprietário. Não possui gerador de imagens integrado.

## 4. Mapa do motor para estudo

| Módulo | Responsabilidade |
| --- | --- |
| [index.html](index.html), [styles.css](styles.css) | Estrutura, estilo, responsividade, import map/versionamento. |
| [app.js](src/app.js), [views.js](src/views.js), [ui.js](src/ui.js) | Navegação, comandos, páginas, estado visual e utilitários. |
| [engine.js](src/engine.js) | Motor econômico, NPCs, compras/vendas, inventário, eventos e entregas. |
| [catalog.js](src/catalog.js), [expansion.js](src/expansion.js) | Catálogo, preços, segmentos, funcionários, benefícios, identificadores. |
| [negotiation.js](src/negotiation.js), [deal-ui.js](src/deal-ui.js) | Perfis de comprador, compatibilidade, preços, cálculo da chance e mesa de ofertas. |
| [vehicle-cards.js](src/vehicle-cards.js), [card-interactions.js](src/card-interactions.js), [vehicle-image.js](src/vehicle-image.js) | Card giratório, favoritos, ações e arte de veículos. |
| [progression.js](src/progression.js), [progression-ui.js](src/progression-ui.js), [garage-evolution.js](src/garage-evolution.js) | XP, carreira, pesquisas, VIP, desgaste, tuning, fragmentos. |
| [season.js](src/season.js), [march.js](src/march.js), [launches.js](src/launches.js), [launch-ui.js](src/launch-ui.js) | Calendário, cotação, filtros, campanhas e entregas de estreia. |
| [beta.js](src/beta.js), [beta-ui.js](src/beta-ui.js) | Regras da edição compartilhada, rankings, administração e interface complementar. |
| [storage.js](src/storage.js), [domain-commands.js](src/domain-commands.js) | Authentication, estado por UID, regras de execução, transações, sincronização e papéis. |
| [shared-trade.js](src/shared-trade.js), [lottery.js](src/lottery.js), [broadcast.js](src/broadcast.js) | Custódia, lances/ofertas entre jogadores, sorteio e megafones. |
| [announcements.js](src/announcements.js), [announcement-ui.js](src/announcement-ui.js), [campaign-rewards.js](src/campaign-rewards.js), [campaign-ui.js](src/campaign-ui.js) | Comunicados, eventos e prêmios configuráveis. |
| [studio.js](src/studio.js), [studio-ui.js](src/studio-ui.js), [visual-assets.js](src/visual-assets.js), [visual-admin-ui.js](src/visual-admin-ui.js) | Cenários, categorias, imagens, composição, enquadramento e download. |
| [variants.js](src/variants.js), [event-art.js](src/event-art.js), [render-atlas.js](src/render-atlas.js) | Vínculos e visibilidade, identidade gráfica dos eventos e mapeamento das pranchas. |
| [firebase.json](firebase.json), [firestore.rules](firestore.rules), [firestore.indexes.json](firestore.indexes.json) | Configuração, regras de acesso e índices do banco. |
| [tests](tests/), [package.json](package.json) | Testes de regressão e execução local. |

## 5. Segurança, compatibilidade e validação

- Versões 3.3–3.9 foram incrementais: o objetivo foi preservar identificadores, contas, saldos, unidades, rankings e benefícios; campos novos são preenchidos conforme necessário em operações da conta, não por reset geral.
- Configuração Spark atual é deliberadamente de estudo para um grupo de confiança. Regras isolam contas e papéis, mas o motor no cliente não implementa antifraude autoritativo. Não é apropriado para uma economia financeira real ou competição monetizada.
- Cronômetros são avaliados conforme relógio e sincronização pelos clientes ativos. Com todos offline, não existe tarefa de servidor em execução. Entregas, fim de serviço, expiração do VIP e resgates são reconciliados quando a conta volta.
- NPCs são automação procedural, não pessoas reais nem um modelo generativo de conversa. Os anúncios entre contas reais usam transações/custódia.
- A opção “Oculta” controla a apresentação do catálogo, não é criptografia nem garantia de confidencialidade dos dados compartilhados. O Firestore impõe limite de documento; para catálogos extensos, prefira URLs HTTPS de imagens autorizadas.
- Dados técnicos futuros e preços são insumos/conceitos de simulação, não uma base FIPE em tempo real. Artes são interpretações visuais, não fotografias oficiais, nem garantia de fidelidade exata do ano/versão.
- **Verificação desta documentação:** execução local de `npm test` na base 3.9.0: **88 de 88 testes aprovados**, sem falhas. A homologação histórica com navegador e emuladores está registrada em [HOMOLOGACAO.md](#registro-homologacao). O painel autenticado da versão 3.9 não foi revalidado em todos os aparelhos físicos nem com uma conta administrativa de produção durante esta documentação.
- Nenhuma regra, configuração Firebase, arquivo do motor, imagem ou estado de jogador foi alterado nesta atualização documental.

## 6. Como manter este diário

Em cada nova atualização, registrar data, versão, commit, telas/sistemas afetados, regras econômicas alteradas, compatibilidade/migração, ativos criados ou removidos, testes executados e limitações. Distinguir resultados de teste de promessas. Nunca incluir senhas, dados pessoais dos jogadores ou credenciais privadas.

O histórico Git permanece como fonte de alterações de arquivos; este documento explica o significado das mudanças para estudo e manutenção.

- [5.0 — Império 44K](#registro-atualizacao-5-0) — expansão de economia virtual, gestão e 42 novos renders.

## 5.1 — Estreias, eventos em etapas e aplicativo web

Ver [ATUALIZACAO-5.1.md](#registro-atualizacao-5-1).

## 5.2 — Operações responsivas e cache

Ver [ATUALIZACAO-5.2.md](#registro-atualizacao-5-2).

## 6.1.0 — Mega Patch (26/12/2026)
Veja [ATUALIZACAO-6.1.md](#registro-atualizacao-6-1) para as mudanças, regras de equipe, classificações e calendário dos 28 novos veículos.

## 6.2 — 27/12/2026
Oficina & Império: novos hubs de navegação, alertas de entregas e missões, restauração em seis fases, salários e felicidade, emblemas e troféus, mercado crescente com scroll incremental, banners e conteúdo do Studio. Veja [ATUALIZACAO-6.2.md](#registro-atualizacao-6-2).

## 6.3 — Patch oficial de correção (27/12/2026)

Veja [ATUALIZACAO-6.3.md](#registro-atualizacao-6-3) e a categoria Atualizações no jogo.


---

<a id="registro-homologacao"></a>
## Registro original: HOMOLOGACAO.md

# Garagem 44K – Spark 3.3 | Registro de homologação

## Regressão da Spark 3.3 (24/12/2026)
- 64/64 testes Node: 56 anteriores + 8 novos sobre preferências, estoque, bônus, seleções, reservas, migração e entrega restrita.
- Chromium: tutorial, giro de ficha, 12 telas e modal de negociação com preferência em 1440, 390 e 360 px. Sem transbordamento horizontal detectado.
- SDK real em emuladores: venda com modelo favorito e bônus persistido em uma segunda sessão, além dos fluxos anteriores.
- Chromium + emuladores: login/cadastro, compra, modal com chance 90% → 52% no ajuste +16%, venda com bônus, login móvel e reload.
- Projeto real e repositório remoto não foram alterados.

## Registro histórico da Spark 3.2 (base anterior)

## Base e compatibilidade
Base comparada com o repositório público superdealeer/garagem44k, branch main,
commit efd9b43f7ed727914e19ba56621b2cce085d56ae (versão 2.3.0).
Evolução do código anterior; IDs dos 142 veículos e funções exportadas
originalmente conservados. Preserva os 158 veículos, 17 colecionáveis, 105
concorrentes, 77 páginas de progresso e arquitetura modular da 3.1.
As oito pranchas PNG redundantes da 2.3 foram substituídas pelas WebP
já utilizadas no jogo. As alterações de regras antigas (entregas manuais,
limites, datas de lançamento, eventos e VIP) são intencionais.

## Testes executados em 24/12/2026 (horário de Brasília)
- **56/56 testes Node** aprovados, incluindo negociação, limites, compra,
  cotação, novos ciclos de eventos, VIP, Super Venda com troca, megafone
  contextual, favoritos, migração, custódia, lances, reembolsos, sorteio e
  renderização das telas. O conjunto preserva testes antigos ajustados
  apenas às alterações solicitadas de regras de jogo, mais testes novos.
- **Chromium**: tutorial com arraste, conclusão, gate, reload, ficha de veículo
  com giro por toque e expansão/fechamento; 12 telas verificadas em 1440,
  390 e 360 px, sem transbordamento horizontal detectado.
- **Firebase Emulator Suite**: roda os SDKs reais de Auth/Firestore 12.6.0
  e valida as Security Rules do arquivo firestore.rules. Duas contas de
  teste e três sessões; cadastro/login, papéis administrativos, concessão
  manual de VIP/CarPass, tentativa proibida de atribuir a si próprio papel
  admin e acessar estado privado de outra conta, venda e aceite, sincronização,
  perfil público, suspensão e reativação. Resultado: aprovado.
- **Chromium + Firebase Emulator Suite**: cadastro pela interface após
  tutorial, compra no mercado, login na mesma conta em viewport móvel,
  leitura do progresso persistido e reload. Resultado: aprovado.
  Foram usados os módulos oficiais Firebase 12.6.0, servidos localmente em src/vendor/firebase, e configuração isolada interceptada para projeto demo.
- Não foram usadas credenciais administrativas, criadas contas ou feitas
  gravações no Firebase de produção. Nenhum commit ou deploy real foi feito.

## Reproduzir em seu computador
1. Na pasta do projeto, execute `npm test` (Node 22).
2. Para a homologação completa, instale Java 21 e Python 3.12. Execute:
   `npm install --no-save --no-package-lock firebase@12.6.0 @firebase/rules-unit-testing@5.0.0 firebase-tools@14.22.0`.
3. Execute `npm run test:firebase`. Os emuladores usam o projeto **demo-garagem44k**.
4. Instale o navegador de teste com `python -m pip install playwright` e
   `python -m playwright install chromium`.
5. Com servidor local em 8080, execute `python tests/browser-smoke.py`.
6. Para testar a interface com o Firebase emulado, execute
   `npx --no-install firebase emulators:exec --project demo-garagem44k --only auth,firestore "python tests/browser-firebase.py"`.
   O script intercepta a configuração Firebase para apontar exclusivamente ao
   projeto demo, recusa execução sem emuladores no loopback e usa servidor local.
   O SDK oficial 12.6.0 está incluído em src/vendor/firebase, evitando depender da disponibilidade de CDN no navegador.
7. GitHub Actions: workflow "Homologação completa (sem produção)" executa esses
   testes em pull requests e manualmente. "Publicar Garagem 44K" chama essa
   homologação antes da publicação estática em Pages; falha bloqueia deploy.

## Limites conhecidos — leia antes de divulgar
- O teste do seu projeto Firebase **real** e de sua URL do GitHub Pages ainda
  depende de habilitar Email/Password, regras/índices e domínio autorizado,
  como documentado em CONFIGURAR-FIREBASE.md. Faça o smoke em duas contas
  antes de compartilhar. Este ZIP não cria nem altera o projeto de produção.
- Spark sem servidor privilegiado: o motor roda no cliente e o proprietário
  de uma conta pode adulterar a sua própria economia/relógio compartilhado.
  Security Rules isolam UIDs e papéis; não provam a legitimidade de todo
  movimento econômico. Adequado para estudo em grupo de confiança, não para
  competição monetizada, antifraude forte ou pagamento real automatizado.
- Sem clientes online, não há processamento de background. Ao reconectar,
  a conta recupera validade, entregas elegíveis e períodos atuais. Não há
  garantia de execução de cada rodada histórica enquanto todos estavam offline.
- Temporada 2: 16 modelos/edições selecionados para 2027 (não é catálogo mundial
  exaustivo), incluindo Divo Edição 2027 fictício e ilustrações 3D conceituais.
  Os dois antigos modelos "Em breve" também têm data e categoria de lançamento.
- NPCs são simulações procedurais: concorrentes de ranking têm métricas comuns
  determinísticas, negociações e estoque virtual ocorrem na sessão de cada loja.
  Megafones geram resposta contextual quando reconhecem um modelo e encontram
  rival elegível; chat não é uma IA generativa e não imita contas humanas.
- Compras de benefícios seguem exclusivamente o WhatsApp e concessão manual
  por papéis autorizados, sem gateway, sem coleta de dados de pagamento.
- Responsividade validada em viewports de Chromium, não em todos os modelos
  físicos de telefone/navegadores. Nenhum software pode garantir ausência de bugs.


---

<a id="registro-atualizacao-3-3"></a>
## Registro original: docs/releases/ATUALIZACAO-3.3.md

# Garagem 44K · Spark 3.3
Atualização incremental sobre Spark 3.2, sem substituição do motor e sem alterações ao catálogo ou às imagens.

## Instalar em um projeto existente
1. Faça um backup do diretório/branch anterior.
2. Extraia o ZIP e aplique todo o conteúdo na raiz do repositório.
3. Se o jogo atual utiliza Spark 3.2, mantenha o mesmo projeto Firebase, regras, Authentication, contas, papéis e dados. Não apague coleções.
4. Teste em branch separada com o workflow de homologação incluído; publique pelo procedimento normal do GitHub Pages.
5. Recarregue o navegador para carregar a atualização estática.

## Decisões de design e motor
- Cerca de metade dos compradores NPC receberá preferência por um modelo da intenção original. A faixa do bônus opcional é 4–15%. Requisitos obrigatórios são tratados separadamente.
- O bônus é uma porcentagem do valor negociado, antes da aplicação de Super Venda e de eventual perda por inadimplência. Só existe quando o exemplar que será vendido corresponde ao favorito. O valor aparece no modal em tempo real e na movimentação de venda.
- A seleção do exemplar usa identificador de unidade e modelo, critérios do pedido e disponibilidade. Compras e vendas continuam sendo operações transacionais no armazenamento existente. Ofertas sem estoque não podem abrir negociação de venda; uma negociação já aberta também é revalidada no instante da transação.
- Preferências de saves existentes que têm exactBonus usam a intenção original (request.modelId/quoteBasis.modelId) como referência. Não é necessário migrar manualmente.
- O botão de entrega de teste do Clube não aparece a jogador comum, moderador ou GM, e o comando correspondente também recusa esses papéis. Entrega manual por GM e administrador no painel continua funcionando.
- A arquitetura continua sendo cliente + Authentication/Firestore. A barreira do comando não transforma a economia em motor antifraude: usuários capazes de editar o próprio save via SDK ainda podem adulterá-lo. As regras de isolamento de contas são as mesmas da Spark 3.2.
- Visual inspirado nas referências: painel de preferência dourado, requerimentos separados, dados de pagamento e disponibilidade, estoque com miniaturas, mesa com chance, ganhos e controles responsivos. Mantém tema, renders 3D, telas, funcionalidades e rotas anteriores.

## Testes
Os 64 testes Node, smoke de 12 telas e modal em três larguras e os testes em emuladores Auth/Firestore passaram. Consulte HOMOLOGACAO.md. Não foram realizados testes no banco de produção ou publicação no GitHub remoto nesta atualização.


---

<a id="registro-atualizacao-3-4"></a>
## Registro original: docs/releases/ATUALIZACAO-3.4.md

# Garagem 44K — Spark 3.4
## Atualização de carreira e temporada março 2027

### Compatibilidade
- Mantidos os identificadores dos modelos, contas, coleções do Firestore, Authentication, configuração Firebase e regras existentes. Não é necessário criar outro banco ou habilitar Blaze/Functions.
- Migração incremental em memória/na próxima transação da conta. Os presentes novos são registrados por identificador e não reaparecem após venda; os documentos antigos não são apagados.
- O ID v154 (Revuelto SV) foi reaproveitado para a temporada de março; sete IDs novos completam o catálogo de 165 modelos.
- Os relógios usam horário de Brasília nas datas de lançamento. A entrega acontece na abertura/sincronização da conta: não há execução automática quando todos estão offline.
- A economia simula valores e características; as imagens são renders conceituais, não fotografias oficiais. Os modelos futuros usam os dados preliminares fornecidos pelo dono do projeto.

### Progressão e restrições
- 50 níveis, XP crescente, 12 pesquisas/equipamentos em 3 ramos. A oficina mantém seu nível próprio, e níveis históricos da loja não são rebaixados.
- Leilão no nível 3, Connect no 5, fragmentos no 7, VIP no 8 (assinantes não precisam esperar o nível para o mercado VIP; Super Concessionária desbloqueia Connect).
- Recompensas de trilha e eventos em escala menor, VIP +30% sobre dinheiro/pistões comuns; prêmios incluem crédito virtual, carros, coleção, fragmentos, megafones e bônus.
- As variantes são fichas conceituais bloqueadas, não unidades compráveis. O showroom VIP é uma cena em perspectiva CSS com renders WebP, não um motor WebGL tridimensional.

### Benefícios e pagamentos
A única compra encaminhada ao WhatsApp é a de pistões. O administrador entrega manualmente os pistões; carros normais continuam usando caixa virtual e fragmentos continuam usando fragmentos. Demais benefícios comerciais usam pistões.
- Passe VIP: 6.000 pistões / 30 dias, 100 vendas e compras por dia, showroom, recompensas +30%.
- CarPass: 10.000, veículos disponíveis e futuros lançamentos, +10% XP.
- Duplo: 14.000, os dois benefícios e bônus combinados.
- Super Concessionária: 48.000, +30.000 pistões de boas-vindas, um carro futuro, 7 dias de Le Mans, bônus de XP, lucro positivo dobrado nas vendas NPC (Connect +20% sobre lucro dobrado), anúncio, voltar e vendas ilimitadas; equipe automática opcional, descontos de 50% em pacotes específicos de pistões.
- Super Colecionador: 600.000; cinco unidades de cada modelo, inclusive exclusivos. O valor de patrimônio é a estimativa de tabela do jogo.
- Benefícios históricos são completados progressivamente ao carregar a conta, sem cobrar novamente.
- Não existem pagamentos automáticos, processamento de cartão nem checkout real.

### Temporada de março
CarPass: 14/02/2027; Passe VIP: 19/02/2027; público: 01/03/2027, às 00h BRT. Membros elegíveis no lançamento recebem uma unidade de cada um dos oito modelos; acúmulo dos dois passes não duplica o presente. O painel administrativo pode conceder antes da data.

### Administração
O painel permite criar, iniciar, encerrar eventos, realizar sorteios e administrar recursos e carros. Na ficha técnica, somente administrador pode abrir edição inline. Enter/“OK” do teclado envia a alteração ao Firestore; perda de foco ou Esc cancela sem gravar. O modo de entrega de teste permanece exclusivo ao administrador. As ofertas entre pessoas reais são feitas por anúncios e reservas independentes, inclusive lotes de até dez carros. Recusar e fechar um anúncio libera a custódia quando os participantes sincronizarem. Resposta de megafone entre pessoas reais é pública; NPCs abrem a negociação.

### Verificação
Execute `npm test`. Os testes de integração em memória não substituem o emulador Firebase; consulte HOMOLOGACAO.md para a homologação completa. O cliente é uma simulação educacional baseada em confiança: regras vinculam UID e funções, mas sem validação de servidor não garantem uma economia resistente a adulterações nem a execução de cronômetros com todos offline.


---

<a id="registro-atualizacao-3-5"></a>
## Registro original: docs/releases/ATUALIZACAO-3.5.md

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


---

<a id="registro-atualizacao-3-6"></a>
## Registro original: docs/releases/ATUALIZACAO-3.6.md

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


---

<a id="registro-atualizacao-3-7"></a>
## Registro original: docs/releases/ATUALIZACAO-3.7.md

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


---

<a id="registro-atualizacao-3-8"></a>
## Registro original: docs/releases/ATUALIZACAO-3.8.md

# Garagem 44K · Spark 3.8 — edição de Natal

Atualização incremental da versão 3.7. Não reseta contas, inventário, saldo,
compras, rankings, catálogo ou benefícios já concedidos.

## Visual
- Seis novas artes panorâmicas WebP para as principais telas; também aparecem
  para download na biblioteca do estúdio (junto dos seis cenários vazios).
- Coleção pessoal, eventos, campanhas, clube, comunicados e estreia de março:
  enquadramento integral dos modelos, títulos sobre gradientes de contraste,
  layouts adaptáveis e sem recorte automático nos menus.
- Seis novas artes WebP de recompensas. Fragmento é uma peça laranja com
  silhueta de carro. A identidade do perfil existente foi preservada.
- Remoção das ferramentas automáticas e do pincel no painel de imagens.
  Baixar arte original preserva o arquivo completo, ou a célula integral
  da prancha de modelos. URLs sem CORS podem exigir salvar no navegador.
  Envie render PNG/WebP próprio e escolha cenário, ou mantenha a arte original.

## Progressão
- VIP 1, 2 e 3: 10.500 / 21.000 / 31.500 pontos. Aos 350 por dia de
  atividade, VIP 1 pode ser resgatado após 30 viradas creditadas.
  Crédito único quando o jogador volta após meia-noite BRT, não por cada dia
  ausente. Sem Cloud Functions, não há tarefa autônoma com navegador fechado.
- Ativação de 30 dias; VIP expirado não retira veículos comprados. VIPs ativos
  da versão anterior migram para nível 3 até sua data de validade; compra
  normal do passe em pistões ativa nível 1. Concessionária também precisa
  atingir nível do veículo. Os seis VIPs clássicos são divididos em pares.
- VIPs no leilão: início 110%, teto 3000%, incluindo lotes do jogador.
  A casa oferece ocasionalmente veículo VIP, sem obrigar assinatura.
- Fragmentos livres anteriores permanecem. Converta em peças específicas
  de um modelo; cada veículo possui requisito independente. Fragmento 0 é
  válido ao cadastrar. Prêmios podem conceder peças específicas.
- Cada unidade guarda uma das três cores selecionáveis no mercado; lotes NPC
  recebem cor aleatória, e a vitrine do mercado alterna as cores por dia. A visualização padrão das cores é tonalização CSS
  ilustrativa da arte, não repintura 3D isolada da carroceria. O administrador
  pode informar URLs de renders próprios de cada cor para substituí-la.
- Envelhecimento: 1 ponto de condição e 3 de limpeza por dia (pisos de 60 e 35).
  Oficina e estética têm custo e prazo; não se negocia veículo em serviço.
  Equipar tuning por pistões ou por peça de recompensa; cada kit oferece
  potencial de valorização nas novas propostas NPC.
- Missões: 77 páginas; imagens do prêmio, carro em evidência se houver,
  avanço automático quando as trilhas elegíveis da página forem resgatadas.

## Gestão e dados
- Eventos e comunicados podem entregar dinheiro virtual, pistões, XP, peças
  específicas ou livres, tuning, IPVA, Super Venda, megafones, veículos e
  colecionáveis com quantidade. Comunicado pode vincular um evento e
  oferecer presente independente, resgatável uma vez por conta.
- Administrador edita recompensas de eventos ativos e missões diretamente
  nos respectivos cards. Overrides compartilhados no world/current, claim
  persistido no próprio jogador. Não redefine um resgate concluído.
- Authentication + Firestore continuam; regras existentes aceitam os novos
  campos sob as mesmas permissões. Sem Functions, sem Blaze. A economia
  continua sendo simulação no cliente: não é antifraude de servidor.
- Os preços/quantidades concretos e a escala dos níveis são escolhas desta
  edição; ajuste administrativo disponível nas premiações e recursos.
- Sem alterações no canal WhatsApp nem na política de compra de pistões.

## Verificação
Execute `npm test`. Os testes de domínio e do adaptador Firestore em memória
validam a compatibilidade e os novos ciclos. Teste manual autenticado com
a conta real continua recomendado. Não se trata de um teste no Firestore
de produção.


---

<a id="registro-atualizacao-3-9"></a>
## Registro original: docs/releases/ATUALIZACAO-3.9.md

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


---

<a id="registro-atualizacao-4-1"></a>
## Registro original: docs/releases/ATUALIZACAO-4.1.md

# Garagem 44K · Natal 2026 — Spark 4.1

Atualização incremental da Spark 4.0. Preserva IDs, contas, inventário, progressão, catálogo e as regras Firestore já usadas pelo Studio. Não requer plano Blaze. Não migra nem apaga dados de jogadores.

## Mercado e variantes
- Comprar na frente do card. O verso continua oferecendo ficha e detalhes.
- Cores são registros reais com arte própria. Preencha **Cor** no cadastro de cada veículo da mesma marca/modelo/ano; sem cor, não é necessário criar variantes. Variações vinculadas ao modelo principal com nomes diferentes têm ficha e preços próprios.
- A compra abre comparação das versões disponíveis, depois escolha de cor (se houver) e confirmação. Bloqueios, visibilidade e calendários continuam valendo.
- A categoria visual não substitui o canal de acesso (VIP, CarPass etc.).

## Logística e leilão
- A central Entregas mostra a única cegonha da concessionária, carga (máximo 2), embarque, ida, retorno, fila e histórico. O embarque tem janela de 15 segundos.
- Compras no mercado comum são imediatas; veículos especiais (VIP, CarPass, fragmentos, exclusivos de leilão, supercoleção) e leilões são entregues pelo caminhão. Presentes especiais e benefícios também: frete patrocinado. Compras especiais no Connect têm frete.
- Prazo de ida por nível e valor, de 2 a 30 minutos; retorno de mesma duração; o veículo só pode ser usado quando chega. Compras sucessivas esperam a frota voltar.
- Frete: 0,75% do valor virtual (mínimo R$ 450, máximo R$ 200.000); em leilões, sobre o lance final. Comissão da casa: 5% do valor do lance de cada lado, descontada do vendedor e acrescida ao comprador. O comprador reserva lance + taxa + frete e recebe reembolso caso perca. Lances anteriores à atualização mantêm a reserva antiga.
- Viagens persistem nas contas; a entrega é conciliada quando a conta sincroniza, inclusive depois de ficar desconectada. Sem scheduler/servidor pago. O Spark depende de cliente e relógio, não constitui economia antifraude para abertura irrestrita ao público.

## Administração
- Menus Contas, Veículos, Eventos, Categorias, Imagens, Comunicados, Sorteios e Studio/correio (por permissões).
- Categorias personalizadas: criar, editar nome/descrição/fundo/arte, excluir escolhendo categoria de destino. IDs de veículos preservados. Categorias internas reservadas permanecem protegidas. Veículos podem ser ocultados sem destruir registros históricos.
- Editar eventos, comunicados e correio existentes sem mudar seus IDs; recompensas já resgatadas não voltam a ficar disponíveis. Editor de catálogo continua disponível em studio.html.

## Tema
- Padrão branco, azul vivo, menu preto e textos brancos, imagens do catálogo reaproveitadas em outros painéis, notificações pulsantes e navegação por janelas sobre a tela anterior. Mantém a galeria de carros escura para destacar renders.
- Caso já tenha publicado um tema personalizado, ele é mantido. Para usar o padrão 4.1: Studio > restaurar aparência original > publicar (isso também restaura outros ajustes visuais).
- Responsividade inclui menus administrativos horizontais no celular e comparadores de versões.

## Verificação
97 testes Node aprovados em 25/12/2026. Inclui fila persistente, capacidade, tarifas, agrupamento de cores, edição de categorias e preservação de IDs de conteúdo. A homologação de navegador e Firebase Emulator está automatizada no GitHub Actions; não foi executada localmente nesta sessão porque o binário Chromium não estava presente. Não foram feitas operações no Firebase de produção.


---

<a id="registro-atualizacao-4-2"></a>
## Registro original: docs/releases/ATUALIZACAO-4.2.md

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


---

<a id="registro-atualizacao-4-3"></a>
## Registro original: docs/releases/ATUALIZACAO-4.3.md

# Spark 4.3 — Aurora legível e negociação flexível

Atualização incremental da Spark 4.2, preservando catálogo, contas, estoque, economia, coleções, eventos, filtros recolhíveis, Studio e integração Authentication/Firestore. Nenhuma migração destrutiva nem alteração em regras do Firebase.

## Legibilidade
- Tema claro e painéis cinematográficos escuros passam a ter cores semânticas próprias, inclusive campos de formulário, legendas, texto auxiliar, placeholders, valores positivos/negativos e foco de teclado.
- Reparados contrastes herdados em administração (rótulos em português), vendas, mesa de negociação, Connect, fichas, missões, benefícios, avisos e Studio.
- Controles de formulário no celular com tamanho de toque maior e sem zoom por fonte pequena nas entradas de texto.
- Gesto de dispensar/atender ancorado na área imóvel do cartão: captura de ponteiro, distinção horizontal/vertical, atualização por quadro, rotação contida e cancelamento seguro. Botões e teclado continuam disponíveis.

## Negociação e troca
- Cada perfil tem curva contínua de aceitação; o orçamento é referência, não uma parede que derruba a chance subitamente. Ajuste de chance em pontos percentuais usa a mesma função do motor.
- Recusar o carro oferecido aumenta o esforço de caixa do cliente (a pressão adicional equivale a 65% da proporção do crédito no valor de referência); a chance é recalculada e a oferta original só pode ser confirmada automaticamente com as condições originais.
- A proposta é o valor total: com troca, o crédito do usado é abatido uma vez. Bônus de preferência integra o valor devido; Super Venda e bônus Clube são créditos separados do jogo.
- A mesa mostra valor abatido, dinheiro devido, bônus do jogo, recebimento total, lucro em dinheiro (dinheiro recebido menos custo do carro vendido) e margem patrimonial incluindo a entrada. O calote afeta somente a parcela em dinheiro. O usado entra no estoque ou transporte conforme as regras existentes.
- Saldos antigos não são recalculados; as novas negociações usam a nova regra. Conversas salvas sem o novo campo de condição usam a condição anterior.

## Homologação
- 107 testes Node aprovados localmente (incluindo cinco novos testes de negociação).
- Smoke de navegador ampliado com gesto de toque real e contraste dos controles do painel de administração, mantidas as verificações de desktop e mobile. O executável Chromium local estava incompleto; execução de navegador e emuladores deve ocorrer no workflow de homologação do GitHub Pages antes do deploy.


---

<a id="registro-atualizacao-5-0"></a>
## Registro original: docs/releases/ATUALIZACAO-5.0.md

# Garagem 44K — Império 44K • 5.0
Atualização de 26/12/2026; base Spark 4.3.

## Catálogo
- 42 novas edições ilustrativas (32 elétricos de 2026/27, 10 versões de competição e homenagem), com atlas WebP local, lançamento geral 01/01/2027 às 00:00 BRT. IDs emp-* não substituem os 165 IDs anteriores. Os renders são ilustrações geradas, não modelos 3D navegáveis nem fotos oficiais. Preços, especificações incompletas e ano de versões futuras são dados do jogo, não confirmação de lançamento comercial.
- Coleção e tags independentes do canal de obtenção. Filtros combinados categoria + segunda categoria + coleção. Administração aceita tags separadas por vírgulas.
- Noticiário horário com 5 min de antecedência, preço determinístico a cada 10 min e indicador relativo ao preço-base. Rótulo Marketplace substitui Connect; identificador interno chat permanece para compatibilidade.

## Operação e economia virtual
- Gesto com captura em superfície fixa, limiar reduzido e confirmação por movimento/velocidade; barra lateral rolável, novos menus flutuantes, limites recolhíveis.
- 20 compras e 20 vendas por ciclo de oito horas, VIP 25; recuperação por 15 pistões/unidade. Propostas expiram após 12 a 20 minutos, mensagens de anúncio após 15 minutos. Campanha com leads dependentes da faixa de preço e do valor pedido.
- Frete proporcional e fila de duas unidades, taxa do leilão e licenciamento de luxo/importados/exóticos. Limpeza, manutenção e tuning escalados. Pedidos VIP por cinco modelos de estoque, preço individual e total.
- IPVA virtual de 30% a cada 12 horas sobre maior de preço-base ou custo de aquisição, até 60 ciclos pendentes por reconciliação; custos, juros e dívidas separados. Essa alíquota foi explicitamente solicitada e é propositalmente severa; não corresponde a IPVA real.
- Banco: nível 3 financiamento de clientes; entrada 20–40%, seis parcelas a cada 12h e três atrasos provocam apreensão; nível 5 crédito da loja limitado pelo pátio/reputação, 12% em seis parcelas; nível 20 bolsa fictícia com seis empresas e presente fundador; nível 30 IPO até 49%, patrimônio líquido R$ 10 mi e reputação 70, meta semanal, até 3 filiais e automação básica.
- Coleção: uma unidade exposta de cada modelo, não pode ser vendida enquanto exposta. Recompensa por marca completa, piloto com personalização simples, especialidades por categoria, reputação, troféus.
- Ferro-velho com quatro ofertas a cada quatro horas, compra de peças e restauração com prazo. Investigação de anúncios NPC com histórico documental determinístico; irregularidades bloqueiam compra e descontos conhecidos afetam proposta.
- Seguro de pátio e transporte, garantia estendida, funcionários com pausa e margem mínima por grupo. Insolvência permite reiniciar após confirmação; medalha Invencível.

## Eventos e missões
- Exposições a cada hora, limite de três em cinco horas, inscrição 100 pistões + frete, corte 15 minutos antes, duração 15 minutos, retorno da cegonha, premiação por correio após 30 minutos do início. Ranking usa pontuação de rivais fictícios e registros disponíveis no leaderboard (até 200 contas). Não é torneio competitivo com autoridade de servidor.
- Carreira, evento a cada 4 horas, temporada com parcelas de recompensa via correio, eventos administrativos futuros até 7 dias e encerrados recentes. Missões com coleta em lote e recompensas moderadas.
- Os cronômetros são reconciliados quando um jogador conectado sincroniza; sem Cloud Functions não existe processo executando permanentemente quando todos estão offline. Regras Firestore originais de acesso preservadas, economia ainda cliente-confiável. Não utilizar como economia competitiva com dinheiro real. As novas informações são armazenadas em state.empire e campos adicionais opcionais.
- Para novos eventos/veículos/categorias continue usando Administração e Studio 44K. Os pagamentos reais continuam unicamente para pistões via WhatsApp previamente autorizado.

## Homologação
- npm test: 115 cenários, incluindo oito novos testes do Império. GitHub Actions valida Firebase em emulador e Chromium antes do Pages.
- Não há levantamento mundial exaustivo dos elétricos 2026/27; é uma seleção de 32 novos modelos além dos anteriores. Para muitos modelos futuros a ficha segue como ilustrativa/com campos ainda não catalogados.

### Ajuste de homologação
- Sincronização não interrompe cliques e gestos; cada transação bem-sucedida atualiza o relógio local, e a ação do jogador aguarda uma sincronização em andamento.
- A negociação mostra caixa, margem patrimonial e entrada de financiamento coerentes; ajustes de chance consideram o financiamento.
- Lote VIP permite ajustar individualmente e pelo total. Pausa de analista e assessor também desativa seus bônus, e as regras de equipe incluem modelos específicos.
- Histórico documental de veículos negociados fica no estoque e influencia as próximas ofertas do NPC. Ações de venda ficam desabilitadas durante coleção e exposição.


---

<a id="registro-atualizacao-5-1"></a>
## Registro original: docs/releases/ATUALIZACAO-5.1.md

# Garagem 44K 5.1 — Estréias, Eventos e aplicativo web

## Administração
- Em Administração → Veículos, pesquise marca, modelo, ano ou ID; filtre categoria e estado (lançado, futuro ou oculto).
- Gerenciar modelo reúne preço-base, preço de lançamento, identificação, ficha técnica, variantes e calendário. A gravação é confirmada por nova leitura do Firestore antes de finalizar a operação. O Studio também usa leitura do servidor.
- O preço de lançamento tem vigência até 15 dias após a data de estreia, inclusive para os modelos de catálogo preexistentes que receberam um valor novo. Após isso o preço-base sofre a oscilação normal do mercado.

## Eventos
- No campo Coleção / acesso escolha **Exclusivo de eventos**. O carro pode aparecer no mercado e na aba exclusiva, mas não pode ser adquirido por compra, leilão, pacote ou negociação. Para preservar a propriedade, também não pode ser revendido; o proprietário pode cuidar, tunar e exibir a unidade normalmente. A categoria respeita a visibilidade do modelo.
- Em Administração → Eventos, escolha o objetivo principal e a data (horário de Brasília), selecione o prêmio final e pressione **Adicionar etapa** para incluir até oito objetivos, cumulativos dentro do período. Exemplo: 10, 25 e 50 vendas + meta final de 50 vendas. É possível combinar vendas, compras, faturamento e outros indicadores.
- Cada etapa e o prêmio final são entregues automaticamente na transação que confirma a conclusão. A meta final exige todas as etapas. Um modelo exclusivo fica reservado a um único evento, uma unidade por jogador; depois do prazo não há novas entregas. Eventos automáticos já iniciados têm metas/prêmios fixos para evitar alterações injustas ou duplicação. Encerrar antes do fim impede novas conquistas; entregas já enfileiradas pela cegonha continuam válidas. Eventos antigos continuam no modo de resgate manual.
- As entregas são reconciliadas ao jogar/sincronizar; não há execução de funções em segundo plano enquanto o jogador está desconectado.

## Interface e PWA
- Coletar tudo executa uma operação idempotente, aguarda a sincronização em andamento, evita toque duplo e informa apenas a quantidade coletada. Processa somente etapas elegíveis.
- Cadastro de modelos recolhível, eventos com renderização sob demanda e proteção contra redesenho durante edição e gestos.
- Instalação pelo navegador: no menu lateral, Instalar aplicativo. Chrome/Edge/Android: usar o diálogo de instalação ou o menu do navegador. Safari/iOS: Compartilhar → Adicionar à Tela de Início. O modo instalado mantém a mesma conta e exige conexão para jogar.
- Manifesto, ícones e service worker cacheiam somente o conteúdo estático; Auth/Firestore e dados pessoais não entram no cache.
- Nenhuma Cloud Function, Storage ou cobrança Blaze foi adicionada. Como o motor Spark ainda executa no cliente, as regras de exclusividade valem para o jogo legítimo; não constituem defesa completa contra adulteração do próprio save por um cliente modificado.

## Homologação
- 120 testes Node, incluindo 117 anteriores e três novos testes. O workflow de publicação também testa as novas operações no Firebase emulado e o toque em Coletar tudo.
- As contas e os IDs de veículos existentes são preservados. O deploy depende da aprovação da homologação automática.


---

<a id="registro-atualizacao-5-2"></a>
## Registro original: docs/releases/ATUALIZACAO-5.2.md

# Garagem 44K 5.2 — Operações responsivas e cache

## O bloqueio de operações
- A sincronização automática não ocupa mais a fila das ações do jogador. Compras, vendas, negociações, anúncios, favoritos e recompensas continuam entrando na fila transacional mesmo durante uma sincronização de fundo.
- Cliques repetidos na mesma operação enquanto ela aguarda confirmação são agrupados; ações distintas são processadas em ordem. Os campos dos formulários são capturados no momento do toque. O gesto de cliente não é bloqueado por sincronização.
- Consultas secundárias de sorteio, ranking e exposições têm tempo de espera limitado, sem bloquear indefinidamente a jogabilidade. Consultas ao ranking são compartilhadas e cacheadas por 20 segundos (sorteio e administração solicitam dados frescos).
- Transações têm limite de 18 segundos para resposta, três tentativas do SDK dentro desse limite e bloqueio de callbacks tardios antes de enviar gravações. Se uma resposta for incerta, confira o resultado; repetir a mesma ação usa o identificador anterior por até dez minutos na mesma aba. Não há reenvio automático de compras.
- Recibos recentes são mantidos na própria conta, na mesma transação que modifica os recursos. Revisões monotônicas impedem que uma resposta antiga restaure saldo ou estoque ultrapassado.
- Falhas de sincronização de fundo aplicam espera crescente, até um minuto, e retomam ao reconectar. Não há aviso de sincronização bem-sucedida toda vez.
- A reposição de lotes NPC é limitada, evitando laços indefinidos caso a categoria fique sem veículos elegíveis.

## Cache e tela
- Service worker 5.2: navegação tenta obter a página mais recente, cache de código e imagens separado, sem esperar gravar a imagem inteira em disco antes de exibi-la, limpeza de caches de versões antigas e limite aproximado de 144 arquivos de arte.
- Cache não guarda respostas da Authentication, Firestore nem dados pessoais do jogo. Não altera a exigência de conexão para jogar.
- Menos reconstruções duplicadas após snapshots, preservação do gesto em curso, hash do catálogo reaproveitado para snapshots imutáveis e agrupamento de variantes em uma passagem.
- O banco de dados continua o mesmo, sem Functions, Blaze ou migração manual.

## Homologação
- 125 testes Node, incluindo cinco novos testes de fila, timeout, revisão e recibos.
- Testes de Firestore real em emulador e navegador incluem uma sincronização de fundo artificialmente suspensa durante compra e coleta de recompensas por toque, além de teste do cache PWA.
- A rede do jogador ainda pode atrasar a confirmação; a interface não promete transações offline. Em caso de resposta incerta, o recibo evita duplicação em tentativas iguais dentro da janela indicada.


---

<a id="registro-atualizacao-6-0"></a>
## Registro original: docs/releases/ATUALIZACAO-6.0.md

# Garagem 44K 6.0 — última atualização de 2026
**26/12/2026 · Brasília.** Base: Spark 5.2, sem reset de jogadores. Todos os valores do banco, bolsa, veículos e recompensas são virtuais, com exceção dos pedidos de benefícios e pistões pelo WhatsApp.

## Checklist do documento de testes
| Solicitação | Entrega |
| --- | --- |
| Evitar a piscada, preservar a posição do menu e não interromper a ficha técnica | Impressão digital por tela, atualizações de fundo coalescidas, menu lateral reaproveitado, rolagem preservada, nenhuma reconstrução de fundo no Admin. O salvamento do catálogo confia na transação confirmada, e não numa leitura posterior potencialmente atrasada. |
| Tela inicial | Paleta azul, identidade 44K, catálogo 200+, contador agregado opcional de contas reais + 105 NPCs, Banco/Bolsa/Ferro-velho/Exposições, três veículos de destaque solicitados. |
| Introdução | Três demonstrações: gesto e cliente, duas margens de risco, novos sistemas com arte automotiva. |
| Tutorial | Dakar Rothmans exclusivo de evento (dispensar), segunda proposta com margem de 100% e +15% favorito, negociação garantida no tutorial, destaque dos menus, compra, Marketplace de demonstração, Concessionária, equipe/contas, ranking, leilão de demonstração, missões e perfil. O tutorial continua em modo visitante; a partida definitiva exige conta. |
| Autenticação | Cadastro tolerante à repetição após falha de inicialização, Google e bônus único de 250 pistões na vinculação. **O provedor Google deve ser habilitado no Firebase Authentication.** |
| Vendas | Sem atalho de eventos na meta; favorito com arte maior; clientes com prazo; busca filtrada por pedido; pop-up do megafone e contato; animação/som de confirmação da venda; preço com pontos, botões de incrementos de R$5/10 mil e campo de chance mantido. |
| Negociação | Dados da transação, abatimento de entrada, margem e valor em dinheiro; opções de financiamento de 1–14 parcelas, entrada mínima configurada, +30 p.p.; compra VIP em lote no mesmo card, valores individuais opcionais, chance pelo total e bônus de 8%. |
| Marketplace | Consulta e compra por todos; anunciar exige Super Concessionária; modal do benefício, botão WhatsApp e R$24,90. |
| Mercado e garagem | Filtros completos por marca, modelo, ano, potência, preços, combustível, segmento e categorias. Seções ordenadas, carregamento progressivo no modo Todos; destaque da categoria visível. Garagem independente com unidades próprias, sem botão de compra. |
| Transporte | Nome novo, persistido no estado Firestore, inspeção/conclusão administrativa; duas unidades por viagem, 15 na fila ativa, de 10 min a 5 h segundo valor. Benefícios adquiridos que excedam a fila ficam em espera de direito, sem perda de unidades. |
| Coleções | Identificação textual de marca com arte, lista de modelos faltantes, recompensas de R$50 mil a R$100 mi e 1–20 fragmentos, veículos de prêmio, medalha por correio, R$100 mil e 500 XP/dia por marca concluída, reavaliação ao surgir novo modelo. Logotipos gráficos oficiais não foram incluídos; identificação por marca. |
| Banco Central | Configuração de financiamento, +30 p.p., até 14 parcelas à cada 12h, inadimplência de clientes/devedor, apreensão de bens e incremento de clientes de risco. IPVA manual de 0,3%/12h (equilíbrio escolhido para não inviabilizar a economia), base maior entre custo e tabela. |
| Seguros | Adesão 250 mil pátio / 90 mil transporte / 125 mil deterioração, 7,5% por 12h, riscos simulados, seguro de deterioração abaixo de 25%: recuperação 5 min e 30% do custo. |
| Ferro-velho | Veículos de mercado até 2015, 10 peças de 5%, pintura de 10% e montagem de 15%, total 75% do valor. Projeto iniciado com custo inicial zero, peças pagas progressivamente. |
| Investigação | Retirada da lateral, botão em classificados NPC, laudo 5–30s, condição, documentação e IPVA; acesso ao negócio. |
| Exposições | Eventos e exposições na mesma janela, ciclo 90 min, evento de 30 min, marca, circuito, local, data BRT, frete de ida/volta pago; janela de inscrição de 15 min e convite de correio com desconto de 50% no frete. Rota expressa limitada à janela disponível, sem sobrepor a cegonha. |
| Gestão da equipe | Incorporada à Concessionária/Funcionários. |
| Ranking | Ranking único, NPCs desde Bronze V, cinco divisões para Bronze/Prata/Ouro/Platina, Diamante e filtros municipal/estadual/nacional/global; ritmo virtual determinístico de ±10% em torno de uma referência de oito vendas/dia (não benchmark empírico). |
| Piloto e perfil | Seis retratos renderizados, edição no avatar, região pública opcional. Imagens de colecionáveis redesenhadas em WebP, contraste. |
| Evolução | Compras, vendas, lucro, veículos liberados/próximos e recursos, pesquisas existentes. |
| Clube | Painel flutuante, agrupamento por categoria, itens virtuais em pistões, pacotes premium e pistões por WhatsApp; VIP R$14,90, CarPass R$19,90, duplo R$34,90, Super Concessionária R$24,90, Super Colecionador R$149,90. Os benefícios continuam com as regras anteriores de validade/entrega. |
| Correio | Nota 6.0 idempotente, evento, convites e avisos de estreia 15/10 dias; presente de estreia resgatável por uma hora após entrar; preservadas exclusividades e presentes prévios de passe. O deploy gera automaticamente uma nota por commit publicado, com os títulos dos commits recentes, e invalida o cache do PWA. A nota é enviada uma vez por publicação ao atualizar o estado da conta. |
| Garagem 3D | Cena em perspectiva com até 10 renders dos carros mais valiosos possuídos, personalização e acesso pelo perfil público. Não são malhas 3D interativas; carros não têm rotação física. |
| Legibilidade e desempenho | Controle de reconstruções de fundo, cache PWA versão 60, imagens compactas, busca/filtros retráteis e carregamento incremental. |

## Operação do Firebase (Spark)
Nenhuma Cloud Function, Blaze ou servidor adicional. Para login Google: Authentication > Sign-in method > Google, adicione o domínio publicado em Authorized domains. Para o contador de contas públicas, publique a revisão de `firestore.rules`: o documento `publicStats/players` só contém o agregado, sem dados pessoais. Sem a regra nova, o jogo continua e o visitante vê 105+ em vez de um total preciso. O contador é atualizado quando um jogador consulta o ranking; não é um número de usuários conectados em tempo real. As regras Spark não conseguem provar todas as regras de economia de um cliente modificado; os controles transacionais e de papéis anteriores foram preservados.

## Verificação
129 testes Node, incluindo regras da temporada, fila, restauração, cálculos, persistência em Firestore simulado, telas e segurança de papéis. Sintaxe de JS verificada. Chromium local indisponível no ambiente; o workflow de homologação do GitHub continua exigindo Chromium e Firebase emuladores, além dos testes Node, antes da publicação no Pages. Nenhum dado de produção foi alterado para testes.

**Ajuste de homologação 6.0.1:** o Chromium detectou a miniatura favorita invisível na largura de 390 px; a arte agora possui dimensão independente do flex. Também foram reforçados o contraste do nome/patrimônio no perfil e o logo no login/tela inicial. O teste mobile continua obrigatório. O primeiro workflow comprovou os testes Node e Firebase em emuladores, mas bloqueou o Pages devido à miniatura.

A segunda homologação confirmou os 129 testes Node, Firebase Authentication/Firestore emulados e as 23 telas nas larguras 1440, 390 e 360 px. Atualizamos a verificação ponta a ponta dos controles de negociação para os novos incrementos em reais, ajuste fino e entrada formatada, substituindo a referência antiga ao botão +16%.


---

<a id="registro-atualizacao-6-1"></a>
## Registro original: docs/releases/ATUALIZACAO-6.1.md

# Garagem 44K 6.1.0 — Mega Patch de mobilidade e catálogo

## Interface e negociação
- Menu móvel azul de alto contraste com contador vermelho de mensagens, correio, entregas, eventos e missões disponíveis. Deslize horizontalmente sobre áreas livres da interface para trocar de menu; o gesto do cartão de cliente e os controles continuam independentes.
- Cabeçalho do cliente em linhas responsivas: avatar, nome, perfil, relógio e voltar. Botão **Encontrar modelo** nos pedidos de compra e nas negociações: abre o mercado com faixa de preço, ano e exigências técnicas já aplicadas. Exclui modelos indisponíveis e não altera a proposta do cliente.
- Novos requisitos de aceleração 0–100 km/h, carroceria/segmento e transmissão catalogada; preferências opcionais de marca ou modelo, com bônus de 5–15%. Dados desconhecidos não satisfazem exigências técnicas.
- Megafone centralizado com Contatar e Fechar lado a lado; fecha automaticamente após 5 segundos.
- Grade e textos dos cards de mercado, garagem e leilão: modelo e ano destacados, coleção, segmento, categorias adicionais e acesso/lançamento em etiquetas. Filtros separados por classificação.
- Gestão da equipe: uma regra por segmento/categoria/modelo, de –100% a +1500%; a exigência mais restritiva vence quando várias se aplicam. O funcionário procura outra unidade se a primeira não cumprir a margem. Exclusivos de eventos e supercoleções são protegidos por padrão; somente regra explícita da categoria/modelo permite uma baixa por venda virtual pela equipe. Essa baixa não cria outro exemplar nem habilita negociação pública.
- Administração: novo segmento no cadastro/edição com cenário selecionável, coleção nova ou existente, sugestões salvas, categorias e variante com classificação própria.
- IDs e artes anteriores preservados. Quatro atlas WebP locais (não são arquivos de geometria 3D interativa), com 28 novas artes de showroom. Nenhuma função Firebase adicional, nenhuma reconfiguração da base necessária.

## Calendário (horário de Brasília)
### 01/01/2027
Eventos: Mercedes-AMG GT Black Series P1 Edition 2021; Ferrari 488 Pista 2020; Porsche 911 GT3 RS 3.8 2011; Peugeot 9X8 LMH; Cadillac V-Series.R GTP; Lamborghini SC63; Porsche 963.

Mercado: GWM Haval H6 GT Flex; Ford Fusion Titanium; Ford Territory; Ford Ka Sedan SE; Lexus NX 350h 2027; Lexus IS 2027; Peugeot 2008 2026. O Ford Ka SE hatch 2019 já existe e foi mantido.

CarPass: Pagani Zonda R; Huayra Coupé (versão distinta da Huayra existente); Utopia. VIP nível 3: Pagani Zonda Revolucion.

### 01/03/2027
Mercado: Kawasaki Ninja H2 + variante H2R; Ducati Panigale V4 R + variante V4 S; BMW S 1000 RR. CarPass: Aprilia RSV4 Factory. VIP nível 2: BMW M 1000 RR. Eventos: Honda CBR1000RR-R Fireblade SP; Ducati Streetfighter V4 S; MV Agusta Brutale 1000 RR.

Preços, níveis e versões são parâmetros do jogo; fichas de 2027 preliminares e ilustrativas. Dados de aceleração/velocidade não verificados foram deixados em branco. Os novos exclusivos de evento não se tornam compráveis; admin escolhe sua premiação e pode editar os modelos a qualquer momento.

## Testes
Executar `npm test`. A homologação do GitHub usa Chromium em desktop e larguras móveis e emuladores Firebase Auth/Firestore. Não é necessário habilitar Blaze.


---

<a id="registro-atualizacao-6-2"></a>
## Registro original: docs/releases/ATUALIZACAO-6.2.md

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


---

<a id="registro-atualizacao-6-3"></a>
## Registro original: docs/releases/ATUALIZACAO-6.3.md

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


---

<a id="registro-manutencao-7-0"></a>
## Registro original: MANUTENCAO-7.0.md

# Controle de manutenção
A versão 7.0 inicia bloqueada para usuários sem papel `admin`. GM e moderador também ficam fora. O proprietário deve manter o modo fechado durante os testes.
1. Entre com a conta administrativa, papel `admin` na coleção `roles`.
2. Central administrativa → Estado do servidor → Somente administradores → Aplicar. No primeiro acesso administrativo à versão, o bloqueio também é registrado automaticamente caso ainda não exista. Isso registra o bloqueio no documento `world/current`.
3. Publique o arquivo `firestore.rules` pelo Console Firebase → Firestore Database → Regras → Publicar. Nenhuma função ou Blaze é necessário. O GitHub Pages não tem credenciais para publicar as regras. As regras impedem mutações de jogo quando `world/current.maintenance.enabled` está verdadeiro e permitem leitura pública do estado sem expor contas.
4. Para abrir, selecione Liberar ao público, confirme e aguarde a sincronização. O código atualiza o estado global e `publicStats/maintenance` para que visitantes sem login também vejam a abertura.
5. Se o painel alertar que o estado público não foi publicado, revise as regras, publique-as e repita a operação.
A tela de manutenção do frontend não substitui as regras de segurança. Clientes antigos, modificados ou caches podem ignorar o frontend; a proteção definitiva depende da publicação das regras. Não há execução em segundo plano quando todos os clientes estão desconectados.


---

<a id="registro-homologacao-7-0"></a>
## Registro original: HOMOLOGACAO-7.0.md

# Garagem 44K — 7.0 (homologação fechada)
O patch usa os saves atuais, sem reset e sem anúncio público durante a homologação.
- Estado do servidor: somente administradores, comando de reabertura e bloqueio transacional no Firestore. Publique as regras conforme MANUTENCAO-7.0.md.
- Império 44K: contratos semanais optativos, três estratégias, franquias de capacidade, carteira de clientes recorrentes, parcerias por volume vendido, concursos de conservação baseados em preparação e não em sorteio.
- Achados de galpão: investigação semanal de 15 minutos, carcaça com 20% de desconto, integração com o restauro de seis fases.
- Clubes: criação, adesão, saída e registro colaborativo de vendas em documentos Firestore; até 25 membros. O placar contabiliza vendas após entrar ou registrar a primeira contribuição de uma nova semana. A meta coletiva é um objetivo social, sem pagamento automático.
- Tuning: suspensão, freios e acabamento desbloqueados nos níveis 10, 15 e 20, respectivamente. Bônus máximo de avaliação de 20%, em vez de 10%.
- Histórico: identificador do exemplar e registro limitado de entrada, transferências entre contas e operações de oficina desde esta versão. Dados históricos anteriores não são inventados.
- Marketplace: validação de privacidade antes de oferecer a outra conta; leilões continuam com regras próprias.
- Os sistemas de notícias, eventos, leilões, correio, exposições, finanças, equipe e veículos são preservados.
- Sem Cloud Functions: cronômetros, resultados e entrega são reconciliados pelo cliente autenticado quando conectado. Sem execução quando todos estão offline.
- Limites: clubes nesta versão não têm chat coletivo, papéis adicionais ou premiação/rede de filiais cooperativa. O modo de manutenção não substitui as regras publicadas no servidor. Antes de abrir ao público, rode testes com contas distintas, valide o saldo, resgates, permissões e telas em dispositivos reais.


---

<a id="registro-homologacao-7-1"></a>
## Registro original: HOMOLOGACAO-7.1.md

# Garagem 44K — Ajuste de jogabilidade 7.1 (27/12/2026)

Patch silencioso para homologação administrativa, sem novo comunicado público. Mantém o modo de manutenção da versão anterior, as regras do Firestore, os dados dos jogadores e os IDs do catálogo. A versão não migra nem apaga veículos.

## Navegação

- Eventos → Contratos (também acessível em Vendas); Eventos → Exposições integra o concurso de conservação.
- Ferro-velho → Restaurações, Achados de galpão e Leilões de lotes.
- Concessionária → Estratégia e franquias; carteira de clientes recorrentes em Vendas.
- Clube 44K → Clubes de jogadores. O antigo atalho Império 44K é apenas um encaminhador para os menus.

## Contratos por fabricante

Até cinco marcas compatíveis com o mercado do jogador por 72 horas. As ofertas rotacionam; contratos aceitos continuam em andamento mesmo quando sua oferta sai da rodada. A conclusão dá um desconto permanente e o próximo estágio pode aparecer numa nova rodada. O nível III concluído não volta para as ofertas. Os descontos substituem, não somam, os níveis anteriores.

| Nível | Compras | Vendas | Coleção exposta | Desconto |
|---|---:|---:|---|---:|
| I | 4 | 0 | — | 5% |
| II | 8 | 5 | — | 10% |
| III | 12 | 8 | completa | 15% |

Marcas com entrada a partir de R$ 1 milhão: 2/4/6 compras e 0/2/4 vendas. Contagem começa ao aceitar cada nível. Operações realmente concluídas são registradas pelo motor; brindes e resgate de fragmentos não contam como compras pagas. A coleção deve conter todos os modelos lançados, visíveis e não bloqueados da marca expostos. O desconto vale na compra direta nos fornecedores, inclusive versões elegíveis, sem alterar a tabela, a negociação com NPC, leilões ou preços de outros jogadores. Frete e licenciamento continuam aplicáveis.

## Expedições

Quatro locais com artes próprias, entre os níveis 1, 3, 6 e 12. Novas rodadas a cada 8 horas; investigação de 2/5/8/12 minutos; taxa virtual de R$ 250/600/1.500/2.500. Pistas não recuperadas ficam disponíveis por 24h após revelação. Modelos até 2025, respeitando o nível e lançamento; exclusividades premium e de evento são protegidas. A recuperação encaminha ao restauro já existente, com seis etapas, 24h–7 dias e teto de 75% do valor-base.

## Lotes

No nível 3, novos lotes a cada 12 horas, com janela final de 90 minutos e lance antecipado. Cada lote anuncia previamente até três modelos; concorrência simulada de NPC, teto de lance de 9% da tabela conjunta. Lance reservado em dinheiro virtual, sem pistões. O sistema devolve o saldo integral caso perca ou faltem vagas/limites para liquidar. A entrega abre projetos de restauro, de forma idempotente. Prazo e preços são persistidos; como o projeto usa Authentication e Firestore Spark, liquidação após ausência ocorre na próxima sincronização do jogador.

## Validação

`npm test`: inclui testes de rotação, objetivos por nível, desconto real em compras, coleção exposta, exploração, recuperação única, orçamento de restauro, lance reservado, reembolso e liquidação sem duplicação. O fluxo de Pages depende da homologação automatizada existente, incluindo Auth/Firestore emulado e Chromium.


---

<a id="registro-atualizacao-7-2"></a>
## Registro original: docs/releases/ATUALIZACAO-7.2.md

# Garagem 44K 7.2 — Expansão de carreira (homologação)
**27/12/2026 · Sem reset de contas · Sem novo menu lateral**

## Onde encontrar
- **Vendas:** 44K News também exibe acontecimentos econômicos de seis horas, com efeito sobre preços; relacionamento dos NPCs, fidelidade, ofertas de clientes recorrentes, encomendas de frota de dois ou três veículos, prazo de sete dias, recompensa e reputação.
- **Garagem:** cada unidade possui registro individual (número de série, quilometragem, proprietários anteriores, primeira aquisição, procedência, autenticidade, histórico de transferência, serviços, exposições e premiações). Raridade e histórico podem alterar o valor. A ficha técnica de fábrica continua separada. Quilometragem inicial é simulada, dados anteriores desconhecidos não são reconstruídos como fatos. A oficina oferece dez categorias de preparação, inclusive compra em dinheiro virtual.
- **Eventos → Contratos:** preserva os três níveis rotativos de parceria (5%, 10% e 15%). Parceiros favorecem ofertas e encomendas da marca; exposição de parceiros disponível para modelos correspondentes.
- **Eventos → Exposições:** seis competições estratégicas, mais encontro de fabricantes parceiros. Inscrições gratuitas, carro fica reservado durante a competição e resultado em 15 minutos; rivalidade simulada com NPCs. Não é um simulador de corrida.
- **Concessionária → Estratégia:** quatro especializações e três pesquisas por especialização; seis etapas de expansão, estoque separado por filial, gerente, equipe, custos de operação por transação, vendas, metas, reputação e resultado. Franquias antigas continuam acessíveis.
- **Ferro-velho → Achados/Lotes:** busca por área, inclusive modelos até 2025, investigação de origem, negociação, preservação original com documentação e entrega de 24h, restauração tradicional de seis fases e investigação longa de 48h. Lotes permanecem com reserva e reembolso.
- **Perfil → Evolução:** oito objetivos de estilo de jogo; recompensa de dinheiro virtual + XP, reconhecimento no ranking.
- **Clube 44K → Clubes:** emblema selecionável, tema, sede, cargos, conversa privada, pesquisa cooperativa semanal, exposição, ranking interno e feira via anúncios do Marketplace. As novas salas exigem publicação das regras Firestore deste commit. Clubes anteriores não são apagados.
- **Leilão:** CTA "Dar lance" registra diretamente o próximo lance mínimo; ficha continua acessível separadamente. Reserva inclui as taxas e o frete já existentes. Registros individuais preservados no recebimento.
- **Administração → Comunicados:** controle dos acontecimentos econômicos; modo automático também disponível.

## Firestore (Spark)
Para ativar as novas funcionalidades privadas de clube, publique o arquivo `firestore.rules` desta versão em Firebase Console → Firestore Database → Regras. Não requer Cloud Functions, Storage pago ou Blaze. O aplicativo usa as coleções existentes; adiciona apenas subcoleções `clubs70/{id}/details`, `messages` e `contributions`. A regra exige associação atual para leitura, proprietário para editar identidade/cargos, remetente autenticado para escrever o chat e contribuição própria. O aplicativo apresenta um aviso na comunidade caso as regras ainda não estejam publicadas. O modelo de segurança continua sendo o anterior, voltado a um grupo de confiança com lógica transacional no navegador (não é um servidor autoritativo antitrapaça).

## Homologação
Executar `npm test` (166 testes, incluindo nove específicos desta versão). Workflow de homologação no GitHub executa também Firestore emulado e Chromium. O teste de navegador local não pôde iniciar porque o executável Chromium deste ambiente não estava instalado por completo; aguardar workflow remoto. Não foram alteradas as imagens originais do catálogo, nem a configuração de manutenção. A ativação pública permanece uma decisão administrativa.


---

<a id="registro-atualizacao-7-3"></a>
## Registro original: docs/releases/ATUALIZACAO-7.3.md

# Garagem 44K 7.3 — patch de encerramento de 2026

**27/12/2026 • Horário de Brasília**

## Jogabilidade
- Casa de Leilões: agenda diária determinística, um modelo por marca elegível, dez minutos por disputa, até quatro leilões oficiais simultâneos. Supercoleção às 15h, em rotação dos modelos principais.
- CarPass, VIP, Fragmentos, Exclusivo de Eventos e Supercoleção não são aceitos como anúncios de jogadores. A opção de encontros raros de categorias exclusivas a 1500% não foi ativada.
- Lotes de 2–5 exemplares: anúncio único por jogador, duração de uma hora, cartões individuais associados ao preço total, custódia, histórico e entrega com taxas. Achados de galpão continuam em Ferro-Velho; lotes de galpão agora em Leilão.
- Limites de arremates e anúncios por janela de oito horas. NPCs da casa têm histórico determinístico e os lances humanos são registrados no Firestore.
- Conquistas e objetivos de carreira com dez graus, resgate individual e progressivo.
- 2027 com calendário distribuído (até dois modelos principais por semana), classificação de especiais como evento e motos após os automóveis. Cores previamente programadas mantêm intervalo de sete dias a partir da respectiva estreia. As campanhas de estreia são calculadas a partir de 15 dias antes.
- 140 variantes de cor com artes próprias em dez atlas WebP. As cores são versões relacionadas ao principal, sem precisar colecionar a mesma carroceria duas vezes; alternância visual a cada dez minutos para cores elegíveis.

## Interface
- Atualização incremental do DOM, proteção durante gestos, foco e edição; menus, rolagem, detalhes, cartões abertos e cronômetros preservados, sem reiniciar a página.
- Login diário e Temporada no formato de pista, prévia agrupada de recompensas (consulta sem resgate), ajustes de leitura em telas pequenas; 44K News, galpões e coleções com contraste e emblemas centralizados.
- Clube reorganizado em atalhos ilustrados. Tutorial atualizado para mostrar onde estão os sistemas.
- Atualizações e correio incluem o patch; cache PWA 730.

## Administração
Painel › Contas e permissões: editor avançado de valores escalares existentes (tipos validados, campos protegidos continuam em editores específicos).
Painel › Economia programável: período de início/fim BRT, multiplicadores XP e lucro, limites de operações por canal.
O catálogo e a arte continuam editáveis pelo Studio e cadastro de veículos.

## Homologação e publicação
Rodar `npm test`; o fluxo GitHub Pages também executa testes Firebase Auth/Firestore em emulador e testes Chromium. As regras em `firestore.rules` precisam ser publicadas na instância Firebase efetiva antes de liberar leilões novos. A manutenção continua sendo controlada pelo documento de configuração existente; o padrão local permanece protegido.

A arquitetura continua estática, com Firebase Spark (Authentication/Firestore, sem Cloud Functions). Calendário e NPCs são calculados pelo cliente; liquidação acontece quando um cliente conectado sincroniza após o vencimento. Isso não é um servidor autoritativo, e precisa de homologação com múltiplas contas antes da liberação pública. Os lotes de galpão têm rivais NPC; não são lotes compartilhados entre contas. O editor avançado não permite modificar identificadores, credenciais, custódia ou objetos de integridade livremente. Revisar renders individuais e validar aparelhos físicos: as artes são conceituais e a popularidade das cores é uma escolha estética, não uma estatística de vendas.


---

<a id="registro-atualizacao-7-4"></a>
## Registro original: docs/releases/ATUALIZACAO-7.4.md

# Garagem 44K — Patch 7.4, Showroom & Aquisições
27/12/2026 · Correção e evolução da interface, sem envio automático de correio.

- Showroom flutuante: selecione um carro com variantes no Mercado ou Pátio. Arraste horizontalmente ou use as setas para navegar. Cada card possui sua própria ficha, diferenças técnicas, render, valor e motivo de bloqueio. O botão i preserva a ficha e ações tradicionais.
- Oficina de tuning: mantém a janela após comprar com pistões, peça universal ou dinheiro. O valor do exemplar incorpora tuning; NPCs de perfil original, modificado ou neutro podem atribuir bônus/penalidade nas chances.
- Pinturas: Garagem > Pinturas e Concessionária > Pinturas. O botão também aparece nas ações do exemplar. Troque apenas entre cores da mesma configuração técnica, já lançadas. A taxa é 5% do custo de aquisição; saves antigos sem custo de aquisição separado usam o custo registrado. Não muda o ID do exemplar.
- Aquisições: Concessionária > Funcionários > Especialista em aquisições (nível 5). Escolha até 30 modelos, fontes e teto de margem; autorize a operação e mantenha a conta conectada. Uma oportunidade por 5 minutos, respeitando quotas, saldo e vagas. Marketplace usa ofertas que precisam de aprovação; leilões usam custódia/lances reais; ferro-velho inicia restauração (demais fases continuam sob gestão do jogador). A automação depende da sessão conectada, pois não há Functions no Spark.
- Fundo: duas janelas de sorteio em 24 horas, reiniciando às 21h BRT (00h UTC). A primeira janela do novo dia descarta saldo anterior. Arremates oficiais reais alimentam o fundo quando liquidados.
- Jaguar XE R-Sport e BYD Dolphin GT 2027: dois atlas WebP com quatro renders independentes cada. A aplicação reconhece os cadastros dinâmicos por marca/modelo, conserva IDs, preço, ficha e lançamento. Prata + três cores; alterações posteriores pelo editor de imagens têm prioridade.
- Eventos: administrador pode criar pela tela de eventos, editar recompensa de evento ativo, remover/reativar eventos automáticos e configurar futuras rodadas periódicas. Resgates e etapas já entregues não são refeitos; edição de metas/etapas ativas permanece protegida. Eventos exclusivos preservam o registro de premiação.
- Cache 740: atualização de CSS e módulos via import map/service worker. Regras Firestore mantidas.
- Homologação: testes do motor (178), mais validação de Firebase e navegador no workflow do GitHub.


---

<a id="registro-atualizacao-7-4-1"></a>
## Registro original: docs/releases/ATUALIZACAO-7.4.1.md

# 7.4.1 — correção do showroom de variantes

- Substitui a faixa anterior por um deck sobreposto sem painel branco. A carta central é a única com ações acessíveis; as laterais mudam a seleção.
- Arraste horizontal com mouse/toque, setas, indicadores e teclado; cada versão utiliza sua arte real e ficha técnica própria.
- Bloqueios, valores, compra, pintura e controles administrativos continuam associados ao ID da versão correta. Conteúdo ocultado pelo administrador continua oculto aos jogadores.
- Contraste próprio do showroom, independente do tema claro e escuro. Sem recarregar a página durante a seleção.
- Cache e pipeline do Pages atualizados. Homologação em Chromium verifica sobreposição, gesto real, ficha e compra no Firebase emulado.
- Teste de leilão de galpão passa a selecionar o horário de abertura, eliminando falha de homologação dependente do relógio; nenhuma regra do leilão foi alterada.


---

<a id="registro-atualizacao-7-4-2"></a>
## Registro original: docs/releases/ATUALIZACAO-7.4.2.md

# 7.4.2 — Correção de identidade administrativa e eventos

**Segurança prioritária.** A inspeção de outro jogador retornava um campo `state` que era confundido com o estado da sessão. Agora `inspectedState` é usado exclusivamente no painel, identificado por `targetUid`; resultados de escrita só podem substituir a sessão se contiverem o UID do próprio operador. Estados persistidos recebem `ownerUid`, callbacks de sessões encerradas são descartados e revisões de contas distintas não competem. O papel continua vinculado ao Firebase Authentication e ao documento roles/{uid}. Não houve consulta nem alteração de contas reais no ambiente de desenvolvimento. Recomenda-se sair/entrar e conferir Contas e permissões e Auditoria.

**Campanhas.** Quatro metas: compras, vendas, lucro de uma única venda, lucro acumulado líquido das operações elegíveis. Cinco faixas de dificuldade com base no preço-base e raridade/nível. Cores vinculadas ao modelo-base; estreias com marca disponível usam a marca, marca/modelo ainda indisponível usa alternativa realizável de mercado geral. As peças adquiridas antes desta versão e exemplares já entregues permanecem; novas metas são exigidas para completar as peças restantes. Data de estreia do catálogo não muda. Campanhas podem ser ocultadas sem revogar peças conquistadas.

**Administração de eventos.** Eventos > Gerenciar eventos, Administração > Eventos, e Studio > Eventos compartilham as mesmas operações. Criação sem modelo obrigatório, metas, título, descrição, arte, prêmios, etapas, condições, início/fim, iniciar, encerrar ou arquivar. Eventos ativos podem ser editados; começo original e IDs de etapas permanecem para preservar prêmios já creditados. Eventos automáticos atuais e modelos das futuras rodadas podem ter título, objetivo, meta, arte, recompensa e publicação alterados; calendário automático continua governado pela rotação, eventos com calendário/etapas arbitrários são personalizados. Campanhas permitem alterar janela dentro do calendário da estreia, imagem, descrição, escopo, metas e visibilidade; prêmio principal permanece o exemplar anunciado. Eventos encerrados não podem ser reabertos com o mesmo ID, para evitar duplicar prêmios.

**Homologação.** Testes de regressão para inspeção de terceiro com revisão maior, edição de pistões, rejeição de estado estrangeiro, role inalterado, escopo de metas, dificuldade, lucro individual/acumulado, migração das peças, editor e recompensa idempotente. O workflow de publicação valida também o Firebase emulador e Chromium antes de GitHub Pages.


---

<a id="registro-atualizacao-7-4-3"></a>
## Registro original: docs/releases/ATUALIZACAO-7.4.3.md

# Garagem 44K — 7.4.3: Le Mans, editor de eventos e cotas progressivas

## Editor de eventos (Administração, Eventos e Studio)
- Eventos próprios e automáticos, inclusive o modelo global “7 dias de Le Mans”, aceitam até 12 etapas.
- Cada etapa aceita de uma a cinco condições, com meta e filtro independente: marca, modelo exato, coleção, segmento ou categoria. Compras, vendas, faturamento, lucro, vendas sem calote, estoque, exposição e coleções completas aceitam filtros. A coleção completa conta modelos distintos já lançados, não todas as cores.
- Duração em horas por etapa: 24 para um dia, 0 para a janela restante do evento. Etapas com duração positiva têm janelas sucessivas. A primeira sincronização na janela estabelece o ponto de partida; comprar/vender antes do início não conta. Metas de estoque/exposição medem o estado real.
- Cada condição pode ter prêmio opcional; o prêmio da etapa depende de todas as condições. O prêmio final é opcional (meta principal 0 = apenas etapas).
- Campanhas de estreia têm opção “Usar editor completo com etapas”; o modo original de partes continua disponível até a conversão. Conversão não modifica a estreia, mantém peças/prêmios já obtidos e inicia os requisitos novos na sincronização. Depois de converter, use o editor completo para preservar os IDs das etapas.
- Eventos exclusivos mantêm a reserva de modelos; a recompensa de um estágio já entregue não é repetida. Veículos exclusivos de eventos não viram compras comuns nem leilões.
- Filtros rápidos por categoria e busca de nome/modelo nos seletores de veículos (inclusive recompensa, arte, fragmentos, colecionáveis, sorteio e entrega); preservam a seleção quando o filtro muda.

## 7 dias de Le Mans
O modelo global pode ser editado mesmo sem estar participando do evento. É um desafio do Clube, mantendo a elegibilidade existente, com sete janelas de 24 horas e um veículo distinto em cada etapa. O início é individual a partir da ativação; membros antigos recebem uma nova janela de sete dias uma única vez na migração, para não perder dias por causa do patch. Um dia perdido não impede os próximos. A campanha não reabre diariamente.

| Dia | Prêmio | Situação |
|---|---|---|
| 1 | Peugeot 9X8 LMH | Existente |
| 2 | Toyota GR010 Hybrid | Novo |
| 3 | BMW M Hybrid V8 | Novo |
| 4 | Porsche 963 | Existente |
| 5 | Lamborghini SC63 | Existente |
| 6 | Cadillac V-Series.R GTP | Existente |
| 7 | Ferrari 499P LMH | Novo |

Os sete são da coleção Le Mans e do canal Exclusivo de eventos. Os quatro antigos preservam seus IDs e datas de catálogo; podem ser entregues antes por recompensa exclusiva. Campanhas de partes não duplicam os sete prêmios. O atlas WebP contém três artes conceituais novas (não modelos 3D interativos), e valores/preços/fichas foram definidos para o equilíbrio virtual do jogo. Os sete modelos permanecem protegidos de vendas em fornecedores e leilões.

## Aquisições automáticas
O funcionário agora usa uma busca de modelos e filtro por categoria. Adicione ou remova cada item na lista, escolha até 30 modelos e canais, configure o teto de margem e salve. A lista pode ser vazia quando a automação estiver pausada. Exclui modelos exclusivos de eventos, mantém o teto com taxas e não compra duplicados em trânsito ou estoque.

## Cotas progressivas
- Compras e vendas físicas: 25 cada no padrão, 30 cada para VIP ativo; limites específicos definidos pelo administrador continuam valendo.
- Cada operação ocupa uma vaga. Uma vaga retorna a cada 5 minutos, por canal e tipo de operação, sem depender de conexão contínua. Em 125 minutos, 25 vagas ocupadas voltam ao normal.
- Leilão, Marketplace e financiamento mantêm limites próprios, com o mesmo retorno gradual. Reservas e lances pendentes não são liberados artificialmente.
- A recarga não acumula vagas além do teto; os prazos são guardados no estado e recuperados quando o jogador volta. Mantém o desbloqueio opcional com pistões.
- Cache PWA e import maps versionados para carregamento coerente do patch.

## Validação
Testes de domínio, adaptador transacional, migração, duplicidade, metas filtradas, exclusividade, configuração do comprador e recarga offline. Homologação adicional com emuladores Firebase e Chromium é executada pelo workflow GitHub antes da publicação.


---

<a id="registro-atualizacao-7-4-4"></a>
## Registro original: docs/releases/ATUALIZACAO-7.4.4.md

# Garagem 44K — 7.4.4
Patch discreto de acabamento e administração. O anúncio público anterior permanece.

## Central de vendas
- Cotas de compras/vendas em um botão azul com duas colunas, texto branco, relógios MM:SS e formulário de liberação retrátil. A recarga continua independente, 1 vaga a cada cinco minutos, inclusive offline. O contador na tela muda sem recarregar a página.
- Metas cumulativas de vendas: 50, 100, 200, 400 etc. Cada marco entrega um exemplar CarPass liberado por cegonha; não exige assinatura. A primeira sincronização de contas existentes contempla os marcos já atingidos, sem duplicar nas sincronizações seguintes.
- O prêmio padrão alterna entre os modelos CarPass disponíveis, em ordem de preço; o administrador pode escolher um modelo específico. Se não houver modelo disponível a meta fica pendente e será liquidada na sincronização quando houver.
- Para configurar globalmente: **Vendas → Editar meta e prêmio** ou **Administração → Contas e permissões → Meta de vendas · CarPass**. A nova meta inicial não pode repetir marcos: depois da primeira concluída, o próximo marco é o maior entre a meta configurada e o dobro da última concluída.

## Showroom no Pátio
- Ao tocar em um exemplar, o deck abre inclusive se não houver variantes. Abaixo do deck, gestão do exemplar: Anunciar no Marketplace, Leiloar veículo, Proteger/Liberar da equipe, Expor/Retirar da coleção, Tuning e Pintura.
- As ações permanecem vinculadas à unidade que o jogador possui, nunca à variante que estiver comparando. O cadeado aparece no card e na gestão. A equipe não vende carros protegidos (inclusive venda pela filial); manutenção e estética permanecem disponíveis. Restrições de categorias e exemplares em serviço/exposição permanecem.
- A proteção e a exposição atualizam o showroom sem fechar o deck.

## Eventos
- **Eventos → Gerenciar eventos → Editar → Publicação do evento**. Agendar com data/hora de Brasília, salvar como rascunho (não inicia) ou manter rotação automática original. O fim é calculado por início + duração em horas; exemplo 168 horas = 7 dias.
- Um agendamento de evento automático substitui a rodada automática por uma janela única compartilhada. Le Mans mantém a elegibilidade original do Clube. Etapas já premiadas e condições já resgatadas são preservadas; metas ainda pendentes ganham novo marco de início. Nenhum prêmio já entregue é retirado.
- Eventos próprios também calculam o fim pela duração. O início de eventos próprios já ativos permanece bloqueado para preservar o progresso; eventos futuros podem ser reagendados.
- A data de catálogo não é alterada. Editar o calendário não revoga prêmios anteriores.

## Homologação
- Testes de motor e adaptador Spark, incluindo as duas sessões, recompensa por marco, proteção, agendamento e rascunho.
- Smoke Chromium: tela responsiva, colunas das cotas, edição de datas, filtros e gestão do exemplar abaixo do deck.
- Regras Firestore incluem a nova configuração global entre os campos exclusivos de administradores. O deploy do Pages não publica regras no Firebase; para aplicar o bloqueio também a pedidos diretos de GMs, publique o arquivo firestore.rules no projeto Firebase.


---

<a id="registro-atualizacao-7-4-5"></a>
## Registro original: docs/releases/ATUALIZACAO-7.4.5.md

# Garagem 44K • 7.4.5 — operações responsivas
**28/12/2026 · manutenção técnica, sem anúncio automático aos jogadores**

## O que muda
- Compras, restauração, tuning, negociações e outros comandos interativos não precisam aguardar as consultas independentes do relógio global, sorteio e ranking de exposições. As tarefas globais continuam no login e na sincronização periódica, independentemente da última compra/venda.
- A sincronização cede prioridade quando o jogador aciona um comando. Antes de gravar ou repetir a transação, a tarefa passiva verifica se precisa ser adiada. O próximo ciclo retoma a conciliação.
- Reservas conhecidas são consultadas junto com jogador, papel e mundo; reservas novas são lidas a partir do estado confirmado. Não se confia no cache para liberar custódia ou validar pagamento.
- Botões de operações exibem estado de confirmação no próprio local do clique/toque e são temporariamente desativados contra repetição. Em caso de erro voltam a ficar disponíveis. O recibo idempotente e as validações transacionais continuam ativos.
- A oficina mantém a janela e a imagem abertas; apenas peças, saldo e indicadores são atualizados. O ferro-velho preserva o painel e sua posição, atualizando as ofertas e o projeto, sem reconstruir o mercado atrás dele.
- O catálogo reaproveita planos de campanhas de lançamento enquanto a configuração publicada não muda; o progresso e as recompensas continuam sendo calculados individualmente. Seleção de clássicos, comparação de telas, contadores de missões e cálculo de patrimônio fazem menos trabalho repetido.
- Cache estático/PWA versionado para que o navegador atualize os scripts e estilos desta edição.

## Integridade
Nenhuma aprovação de compra ou entrega é simulada: a confirmação continua dependendo da transação Firestore. Os bloqueios de nível, saldo, estoque, manutenção, papel, limites, custódias e recibos permanecem. A classificação de exposições é conciliada no próximo ciclo com dados de pares; não se decide o resultado sem consultar os participantes. Não há mudança de regras do Firebase, necessidade de Blaze ou modificação de preços/recompensas.

## Homologação
- Testes automatizados: compras e peças com consultas globais travadas, conciliação que cede ao clique, leituras de custódia em paralelo e resultado de exposição sem duplicação.
- O roteiro de navegador com emuladores verifica resposta visual antes da conclusão da compra e, em viewport móvel, instalação de peça mantendo o mesmo modal.
- Microbenchmark local (Node, 390 veículos, cinco campanhas ativas, 100 iterações, 28/12/2026): processamento de campanhas 0,50 → 0,057 ms por chamada; seleção do ferro-velho 0,20 → 0,030 ms por chamada. Mede somente o processamento local, não o tempo de confirmação do Firestore nem o desempenho em um aparelho físico.


---

<a id="registro-atualizacao-7-5-0"></a>
## Registro original: docs/releases/ATUALIZACAO-7.5.0.md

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


---

<a id="registro-atualizacao-7-5-1"></a>
## Registro original: docs/releases/ATUALIZACAO-7.5.1.md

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


---

<a id="registro-atualizacao-7-5-2"></a>
## Registro original: docs/releases/ATUALIZACAO-7.5.2.md

# 7.5.2 — Central de vendas imersiva

- A central abre ao entrar no jogo e ao selecionar Vendas; tocar fora ou fechar retorna à tela tradicional. Uma única fila e um único motor de negociação, com gesto horizontal e atalhos comerciais.
- A equipe automática é administrada pelos menus de funcionários. A busca de clientes mostra chance ilustrativa calculada pela curva real, considerando custo, frete, licença e oferta com margem de 10%.
- Pedidos VIP de cinco modelos deixam de expirar. Itens disponíveis, indisponíveis e em trânsito são distinguidos e a busca não recomenda recompra dos modelos já adquiridos. A geração exige nível 10 e capacidade de 5, com intervalo de três vendas e 15 minutos após conclusão ou dispensa; outros clientes continuam acessíveis.
- Os 15 Street 44K de Colaborações mantêm seus IDs, fichas, exclusividade e tuning; arte original modernizada em WebP. Não se trata de uma colaboração oficial ou reprodução de pinturas de outra franquia.
- Sem alteração de configuração do Firebase ou de regras de autenticação; cache PWA versionado.


---

<a id="registro-atualizacao-7-5-3"></a>
## Registro original: docs/releases/ATUALIZACAO-7.5.3.md

# 7.5.3 — Gestão da rede e rotação CarPass

- Administração: selecionar matriz ou qualquer filial pelo proprietário, editar seus recursos, benefícios e estoque, sem trocar a sessão autenticada; papéis e suspensões continuam pertencendo à conta proprietária.
- Entregas: pesquisar e selecionar unidades já adquiridas, entregar as marcadas, concluir toda a garagem ou a rede. Inclui cegonha, benefícios aguardando vaga e transferências entre matriz e filial. Não cria prêmios futuros, não cobra novamente e não duplica unidades. Registros na auditoria.
- CarPass: calendário global determinístico, ordenado por data de estreia e ID em empate, com intervalo mínimo de 45 dias entre famílias de modelo. Cores acompanham o modelo. Veículos legados sem data registrada usam 28/12/2026 como referência: primeira saída em 11/02/2027 (BRT). Após a saída, a compra ocorre pelo mercado normal, respeitando o nível do jogador. A administração pode consultar o calendário em Veículos.
- Sem alterações nas configurações de autenticação ou nas regras do Firestore; cache PWA atualizado.


---

<a id="registro-atualizacao-7-5-4"></a>
## Registro original: docs/releases/ATUALIZACAO-7.5.4.md

# Garagem 44K 7.5.4 — Império comercial

- Catálogo canônico separado em seis JSONs, 407 modelos/variantes, IDs preservados. Os comandos `npm run catalog:export` e `npm run catalog:import -- arquivo.json` facilitam a revisão em massa.
- Seleção visual com filtros, paginação de 12 veículos e confirmação em formulários de veículos, recompensas e entregas. Carregamento sob demanda.
- Admin pode entregar qualquer veículo no inventário imediatamente ou usar o transporte, inclusive exclusivos de eventos, sem mudar a regra de compra dos jogadores. Administradores podem autorizar reutilização de exclusivos em eventos com a opção do editor; os resgates permanecem idempotentes por evento/etapa. Segurança de conta, papéis e custódia permanecem.
- Economia compartilhada calculada no corte diário usando as estatísticas semanais de negociações existentes. Ajustes limitados por modelo, marca e região. Sem nova coleção ou consultas por venda. As estatísticas começam neste patch; o índice comunitário pode aguardar o próximo corte.
- Especializações de importadoras, luxo e superesportivos, foco mais presente nas propostas das filiais, clientes com histórico, volume, preferências e pedidos VIP recorrentes.
- Coleções temáticas, certificados de raridade e bônus em exposições competitivas. Metas de carreira ganham marcos crescentes até o nível 100.
- Temporadas semanais rotativas, objetivos individuais e comunitários, prêmios graduados pelo nível. A comunidade é contabilizada pelo último corte diário.
- Redução de gravações de ranking sem alterações, mantendo presença em até 60 segundos e salvamento transacional das ações importantes. Compatível com Auth e Firestore Spark.
- Linha autoral Street 44K Heritage, exclusiva de eventos: os identificadores anteriores permanecem válidos. Nenhuma associação oficial com outro jogo.


---

<a id="registro-atualizacao-7-5-5"></a>
## Registro original: docs/releases/ATUALIZACAO-7.5.5.md

# 7.5.5 — Catálogo e academia 44K

- 91 registros inéditos (86 modelos-base e 5 pinturas adicionais), programados em instantes absolutos com intervalos de 24 horas: 29/12/2026, 10:30 BRT a 29/03/2027, 10:30 BRT.
- Os 407 registros anteriores mantêm seus IDs; os 48 exclusivos de eventos foram preservados sem edição dos registros.
- Coleções agrupadas por perfil; segmentos correspondem à carroceria; categoria determina aquisição. Preços, raridade e nível 1–100 são regras de economia virtual, não cotação FIPE.
- 310 registros possuem referências de auditoria, 253 possuem pelo menos um campo técnico efetivamente confirmado, os restantes têm lacunas ou notas. Campos não confirmados são indicados como não informados; potência de simulação não é apresentada como potência de fábrica. A versão de mercado e links das fontes aparecem na ficha. Imagens são ilustrações conceituais geradas para showroom.
- Variantes de pintura herdam os dados mecânicos, preço e requisito do modelo-base, preservando data, ID, arte e cor. Os novos veículos raros permanecem no canal de leilão; o calendário não cria presentes gerais.
- Academia de 19 etapas usa os menus e motor de domínio, com recursos de prática local a partir da etapa de estoque. As ações de proteção, preparação, anúncio, funcionário, conta, ferro-velho, lance, missão e pesquisa usam os comandos originais. O visitante inicia a conta real do zero. Nenhuma operação de treinamento é enviada ao Firestore.
- Catálogo canônico: `src/catalog-data/vehicles-01.json` a `vehicles-08.json`; exportação integral com `npm run catalog:export -- veiculos-completo.json`. Configurações existentes do Firestore continuam prevalecendo sobre a origem, exceto herança de dados mecânicos da pintura.


---

<a id="registro-atualizacao-7-5-6"></a>
## Registro original: docs/releases/ATUALIZACAO-7.5.6.md

# 7.5.6 — Black Edition, prévia administrativa
- Corrige a reconstrução desnecessária do cartão de propostas ao cruzar o breakpoint e atualiza o guia de treinamento sem desmontar o cartão.
- Tema Automotive Telemetry Dark isolado por edição; world/current.theme.edition756: preview (admin), public, traditional. O modo padrão é a prévia administrativa. A alteração exige papel admin confirmado e gera auditoria. O Studio mantém a edição ao editar outros campos do tema.
- Sanfona estrita, HUD numérico, 44K News retrátil, cards com classificação visual, margem bruta de estoque, deck e ações de exemplar existentes, probabilidade estimada de negociação, cores do pedido VIP. Mantém o sistema de negociação e as restrições de aquisição.
- Central de alertas: entregas, cotas completamente recuperadas, novos veículos/eventos, correio e preferência de avisos de missões. Preferências por UID e caixa por matriz/filial no navegador; sem push com o jogo fechado e sem novos documentos Firestore.
- Feedback de ação assíncrona após 180 ms, sem trocar o texto.
- Rollback visual por Administração > Restaurar tradicional, sem restaurar dados de jogo.
- Testes: catálogo 498 registros, testes unitários, testes novos de edição/notificações e verificação de smoke nas quatro larguras. Homologação real exige Chromium e Firebase Emulator no CI.


---

<a id="registro-patch-7-5-7"></a>
## Registro original: docs/PATCH-7.5.7.md

# 7.5.7 — Black Edition, reconstrução visual
- Base: 7.5.6, main c931b77. O smoke 7.5.5 falhava pelo detach do card em mudanças de viewport; 7.5.6 preservou o nó e foi homologada.
- Etapa 1: HUD, ticker retrátil e dock compactos, cotas e XP reais.
- Etapa 2: grid desktop com palco e telemetria, acordeão e rotas mobile. Reutilização dos componentes de domínio.
- Etapa 3: deck real no palco, resumo NPC/lote VIP, notificações OS com permissão, XP/refundos offline transacionais, cache de arte preservado, documentação.
- Tema novo inicialmente em prévia administrativa, independente do flag de publicação anterior. Tema tradicional disponível no painel.
- Limites: sem backend Web Push, alertas com navegador inteiramente encerrado não são garantidos. Spark não é servidor anticheat. Componentes de laudo sem dados são marcados não aferidos. O sistema não altera o catálogo, regras econômicas anteriores ou IDs.


---

<a id="registro-cockpit-7-5-8"></a>
## Registro original: docs/COCKPIT-7.5.8.md

# 7.5.8 — Cockpit de operações
A edição visual mantém o jogo tradicional e a política de acesso `edition757` (prévia administrativa por padrão, publicação explicitamente autorizada, opção Tradicional).
## Superfícies
- `src/presentation/cockpit758.js`: mapa de módulos, barra contextual e hubs. Adicione atalhos somente para rotas e abas existentes.
- `src/presentation/cockpit758.css`: geometria do viewport, HUD, palco, rail, dock, drawer, arte e responsividade. Não altere os estilos tradicionais para mudar somente o cockpit.
- `src/presentation/icons758.js`: ícones vetoriais originais.
- `src/deal-ui.js`: mesa de negociação Black Edition, sem alterar as funções de preço, risco, estoque ou chance.
- `src/views.js`: showroom e catálogo em vistas alternativas; filtros, compras, ficha e ações do exemplar continuam no mesmo motor.
- `src/app.js`: seleção de atividade e vista, modo foco, telemetria. Estados de navegação somente em memória.
- `src/presentation/rail.js`: dados reais da sessão, sem inventar medições de componentes.
## Homologação
`npm run catalog:check`, `npm test`, `npm run test:firebase` e `tests/browser-smoke.py` no CI. O smoke captura o cockpit de mercado e vendas em 1440, 390, 360 e 320 px e verifica estabilidade do DOM, doca no viewport, menus, ausência de catálogo duplicado e overflow horizontal.
## Rollback
No painel administrativo, retorne à edição Tradicional. A branch `backup/7.5.7-before-cockpit-758` preserva o código antes da alteração.
## Limites
Sem alterações em dados, regras do Firestore, preço, XP, eventos, permissões ou transações. A nova interface não promete reduzir latência de rede: as operações continuam passando pelas garantias de consistência existentes. A visualização depende das artes que já estão cadastradas no catálogo.


---

<a id="registro-patch-7-6-0"></a>
## Registro original: docs/PATCH-7.6.0.md

# Garagem 44K 7.6.0 — cockpit comercial

## Publicação
O antigo formulário **Administração → Publicação e manutenção** passa a ser o único controle de disponibilidade. Escolha Em manutenção ou Aberto para todos e, no mesmo formulário, Cockpit ou Tradicional. O estado anterior permanece até a confirmação do administrador; a última decisão registra a versão. A gravação do status público, do mundo e da auditoria é atômica. As flags de visual 7.5.6/7.5.7 continuam legíveis para compatibilidade, sem separar administradores e jogadores no cockpit. As regras existentes do Firestore continuam protegendo contas e comandos. O modo tradicional não reverte a economia ou dados.

## Negociação
- `src/negotiation.js`: curva única, pontuação por preferência (modelo raiz/cor ou marca), ano, potência, condição, relação preço/tabela, financiamento e garantia. Requisitos mínimos continuam obrigatórios. Probabilidade de 1% é possível; valores inviáveis podem ter 0%. A chance se refere à contraproposta, enquanto aceitar os termos vigentes é garantido.
- `src/sales752.js`: simula o exemplar com margem de 10% sobre aquisição (inclui licença e frete), e mostra motivos da adequação. Não promete venda nem que o preço futuro será igual.
- `src/engine.js`: contraproposta preserva condições de financiamento/garantia. Lucro projetado inclui juros e parcelas futuras, separado da entrada imediata e de lucro já recebido. Há risco de atraso, calote e retorno de garantia.
- `src/deal-ui.js`, `src/app.js` e `src/presentation/cockpit758.css`: mesa comercial dentro do palco, seleção de estoque, ajuste de proposta e chance, retorno à fila sem abrir modal. A edição não sofre rerender periódico de snapshots; os comandos seguem persistência transacional.

## Fabricantes
- `src/contracts71.js`: novos contratos por nicho de carroceria/desempenho; 5%, 10%, 15%; metas 15/25/40 compras nos nichos comuns, com vendas e coleção nos níveis seguintes; veículos de milhões mantêm metas menores. O desconto legado permanece até a opção pela exclusividade.
- Ao atingir nível 3 em um nicho, a exclusividade voluntária cancela os acordos e bônus de outras marcas, concede 18% em todas as linhas elegíveis. O catálogo e as restrições de evento continuam preservados.
- A fabricante opera uma frota independente, gratuita de até 5 carros, viagem 25% mais curta; as demais mantêm 2 vagas e a fila global de 15. Carros já em transporte permanecem entregáveis mesmo após saída.
- A participação é calculada sobre as últimas 30 compras e vendas da concessionária, com início das advertências após 10 operações e intervalo mínimo de 5. Meta de 51%; abaixo disso há aviso, sem multas ou cancelamento automático não solicitados. Ao sair, a própria marca volta aos benefícios de nicho anteriores; outras não retornam automaticamente.
- Clientes encaminhados pela fabricante entram na fila com preferência de marca, bônus de pagamento de 4%, aumento de chance e perfis de revendedor. São clientes NPC reais do mesmo motor, sem gerar operações gratuitas.

## Testes e operação
`npm run catalog:check`, `npm test`, `npm run test:firebase`; smoke Chromium e Firebase autenticado no workflow de homologação. O teste de navegador verifica primeiro o rollback tradicional, depois a publicação única e o cockpit sob as roles admin e jogador normal. Não usa a base de produção.

A PWA solicita permissão para notificações reais do dispositivo quando compatível. Com hosting estático e Firebase Spark, não há servidor de push permanente; a página precisa estar ativa para detectar novos acontecimentos. Não confundir com push após fechar completamente a aplicação.


---

<a id="registro-patch-7-6-1"></a>
## Registro original: docs/PATCH-7.6.1.md

# 7.6.1 — Operação, oficina e fluidez

## Regras
- Oficina independente: `src/workshop761.js` contém três estágios cumulativos de 33,3/66,66/99,99%, 3% do valor-base por estágio novo e dois minutos por etapa. As peças universais dão 20% de redução: uma por estágio contratado. Pintura: 5% do valor original pago, três minutos. Serviços próprios entram no custo do exemplar e o reservam até o prazo. Vendas com preparação ofertada geram ordem de retirada do cliente; a concessionária paga apenas quando a venda é aceita.
- Cotas: `src/quota743.js` — 480 segundos base, -0,2% por nível acima de 1, -5% por tier VIP ativo (multiplicativos), e o multiplicador existente das filiais apenas nas operações presenciais. Ferro-velho: 5 compras/5 vendas, independentes. Revenda direta de restaurados: 92% da avaliação; ainda é possível negociar normalmente no pátio. Metas diárias dos canais: leilão 3/3, marketplace 5/5, ferro-velho 2/2, +25 XP por meta.
- Especialização: `src/career72.js` — foco +4 pp (+6 em filial), pesquisas +2 pp por nível, experiência no mesmo modelo +2/+4/+6 pp após 3/10/25 vendas. Variantes de cor compartilham experiência. O patrimônio e o ranking online continuam independentes dos títulos comerciais.
- Layout: `src/presentation/cockpit758.css`, `styles.css`, `src/workshop761-ui.js` e `src/operations761-ui.js`. Card da negociação ocupa a largura do palco e dock mobile apresenta cinco destinos diretos; outros módulos continuam disponíveis no menu lateral. Banco conserva apenas IPO, a gestão de filiais fica na concessionária.
- Compatibilidade: não altera IDs do catálogo, roles, regras Firestore nem exige Blaze. Serviços e metas são campos opcionais do save. O tema tradicional compartilha as novas regras de oficina.

## Onde editar
Consulte os arquivos acima para ajustar percentuais, tempos, metas e estilos. Rode `npm run catalog:check`, `npm test`, `npm run test:firebase` e os dois testes Chromium. Não modifique o arquivo de catálogo gerado para mudar o balanceamento da oficina.


---

<a id="registro-patch-7-6-2"></a>
## Registro original: docs/PATCH-7.6.2.md

# 7.6.2 — Operação e economia (rascunho, NÃO PUBLICAR)

Base de produção: `285aed9b2c5db727785c496334e06943919a9d60` (7.6.1).
Esta branch documenta uma etapa parcial do pedido de 30/12/2026, não uma versão homologada.
Manter a main intacta até toda a suíte de testes, Firebase e smoke passarem.

## Implementação candidata e como configurar
- **Showroom**: fornecedores, pátio e busca usam a vista de catálogo por padrão, com destaque individual opcional. CSS em `src/presentation/cockpit758.css`, opções de vista em `src/app.js`, cards em `src/vehicle-cards.js`. Comparação monetária com a referência em `src/price762-ui.js`, usada em diferentes canais.
- **Progressão**: constantes em `src/progression762.js`: pintura Nv. 10, Stage 1/2/3 Nv. 15/45/75, filiais Nv. 15/30/50/75/100 com intervalo de 7 dias para expansões novas. Funcionários liberados por cargo; contratados legados mantidos. Ferro-velho de 1 a 10 vagas até Nv. 73, depois redução gradual de duração. Financiamento de cliente desde Nv. 15 (50%, 3 parcelas) até Nv. 100 (90%, 14). A tabela é uma proposta de balanceamento; validar com jogadores em carreiras reais.
- **Clientes**: `src/customer762.js` limita trocas de 22% a 72% do valor do modelo alvo e próxima compra de cliente identificado entre 70% e 165% do antigo (no máximo 3 anos mais antigo). Regras candidatas, não dados reais do mercado.
- **Oficina e Estética**: `src/workshop761.js` e `src/workshop761-ui.js`. Preparação, pintura, custo e pedido de entrega na negoc. `src/deal-ui.js`, `src/negotiation.js` e `src/engine.js`: proposta pode incluir pintura, estágio e frete do próprio lojista. Frete acrescenta cinco pontos percentuais antes dos limites e ocupa a cegonha. Custo deduzido no aceite.
- **Transporte**: `src/transport.js` propõe duas a cinco vagas após 0/100/400/1000 compras; fila de três cargas; Mercado usa frota própria da loja virtual com cinco lugares, entrega de 90 s após janela de carregamento. `buyBatch762` em `src/engine.js` valida a compra inteira antes de substituir a cópia do save. A UI de compra permite quantidade do mesmo modelo; carrinho multimodelo ainda pendente.
- **Leilão**: `src/house73.js` horários de Brasília 08–11h30 e 13h30–18h, catálogo restrito, relógio, lotes da casa e simulação de lances. `src/storage.js` e `src/engine.js` adicionam controles. Não remover reservas históricas de jogadores nem impedir sua liquidação.
- **Apresentação**: `src/views.js` e `src/beta.js` melhoram visual de eventos/visão geral, não descartam automaticamente campanha avançada só por atingir limite legado de lançamentos. `src/presentation/rail.js` consulta lista de jogadores reais e mostra apenas atividade recente. HUD expande rótulos de Compra/Vendas.
- **Obsoletos**: comando IPO desativado, dado legado removido em avanço de perfil; Megafone descontinuado no cliente e comandos do adaptador; revisar regras e todos os emissores antigos antes de lançar.

## Decisões aprovadas pelo proprietário
1. Ações de cada empresa são **globais**, 100% do total dividido entre todos os jogadores. Não criar saldo de 100% por perfil.
2. Veículos restritos ao leilão, mesmo quando apreendidos pelo Detran, **não poderão ser revendidos** pelo Detran; precisam continuar resgatáveis pelo dono.

## Pendências que impedem publicação
- Bolsa e compra do próprio Garagem 44K: novos documentos compartilhados para oferta e posse, transferência de caixa e ações na mesma transação, contabilização idempotente de eventos confiáveis, revisão de regras Firestore. Não migrar carteira fictícia automaticamente para propriedade global. Integrar 44K Log, Banco, Ferro-velho, Casa de Leilões, Oficina e Estética, Detran; dividendos e descontos, propriedade única; exclusividade de eventos para acionistas elegíveis; fórmula da propriedade do Garagem 44K com piso de R$ 250 milhões e aumentos posteriores conforme pedido. A bolsa antiga ainda existe nesta branch.
- Detran: documentação por exemplar, encargos/parcelas, relógio de apreensão, pátio, resgate e leilão de elegíveis. Proteger CarPass/VIP/eventos/supermarcas/outros restritos de alienação. Apreensão e transferência de posse precisam ser idempotentes inclusive em duas sessões. Taxas de importação a cada 12h e ligação com Detran/banco ainda não implementadas.
- Financiamento de compra para lojista em todos os canais, estatísticas de seguro, movimentos econômicos confiáveis das empresas, limite e benefícios do dono do ferro-velho; sorteios por tickets, quadro completo de três vagas por cargo, marketing, margens individualizadas, salário a cada hora e suspensão com 24h em atraso.
- Filtros de marca e quantidade de etapa dos eventos, revisão completa da edição do Le Mans e eventos agendados; teste ponta a ponta em contas existentes.
- Revisar todos os caminhos de pintura/tuning fora da Oficina, finalize a desativação do megafone nos dados/regras e migração do IPO; validar que nenhuma funcionalidade essencial foi perdida.
- Carrinho multimodelo visual com validação de cotas, saldo, estoque, fragmentos e fila.
- Homologar layout 320/360/390/1024/1440px, identidade DOM de swipe, tutorial e navegação.

## Homologação local desta etapa
- `npm run catalog:check`: 498 registros, 8 arquivos, passou.
- `node --test tests/patch762.test.js`: 6/6 passaram.
- `npm test`: 224/249 passaram, 25 falharam (ainda há contratos antigos de testes que conflitam com novas regras e regressões a investigar, não assumir sucesso).
- `npm run test:firebase`: indisponível, CLI firebase não instalada.
- `tests/browser-smoke.py`: iniciado, Chromium local sem executável; validação responsiva não concluída.
- Não alterar regras de produção nem abrir manutenção automaticamente por esta branch.

## Roteiro de retomada
1. Reconciliar testes antigos com produto, mantendo todas as garantias de domínio e cobertura do tutorial; fixar relógio nos casos de leilão. Verificar PR e CI.
2. Separar por departamentos e executar migrações versionadas, mantendo IDs e saves. Ações financeiras compartilhadas devem ser atômicas, com recibo de idempotência. Não confiar em totais enviados livremente pelo cliente.
3. Testar concorrência de dois jogadores tentando adquirir a mesma última ação ou último exemplar, resgate durante leilão, retry e desconexão. Somente então ativar novos sistemas.
4. Depois de homologação completa, revisar manutenção via controle existente do admin e decidir abertura.

## Segunda etapa — retomada após o rascunho

As pendências da seção histórica acima **não representam o estado atual**.
A revisão seguinte acrescenta:

| Área | Implementação candidata |
|---|---|
| Bolsa | `src/exchange762.js`, `src/storage.js` e `firestore.rules`: sete empresas, emissão global de 100 pontos percentuais, compra e resgate de dividendos em transação, recibos idempotentes, preços por atividade, descontos; carteira simulada anterior liquidada em dinheiro virtual sem fabricar propriedade. O administrador inaugura a Bolsa pelo Banco Central. |
| Detran | `src/detran762.js` e `src/detran762-ui.js`: etapas por exemplar, custos e duração por canal; IPVA 0,3% e importação 0,1% por 12h; aviso após 3 parcelas, apreensão após 13h, oferta de resgate e taxa de pátio; leilão a partir de 36h para modelos elegíveis, lance inicial de 40% e regularização adicional exibida antes do lance. Compras/negociações/oficina excluem exemplares pendentes. Oferecer 1–3 custos ao cliente soma 3 p.p. por etapa e deduz o custo da margem. Estoque existente recebe registro inicial regular para evitar apreensão retroativa. |
| Funcionários | `src/staff-management.js`, `src/staff762-ui.js`: três vagas na maior parte dos cargos; progressão da primeira vaga, diferenças por nível; gerente operacional adicional aos níveis 75/100; salário por hora e paralisação com 24h em atraso; margem, modelo, remuneração e pausa por contrato; marketing Nv. 5/50/100 e despachante após 50% do Detran. |
| Crédito e seguros | `src/dealer-credit762.js`: entrada, juros e parcelas por nível/reputação para Fornecedores e negociação com NPC vendedor. Estatística de ocorrências, danos e indenizações estimadas da cobertura do pátio. |
| Compras | Carrinho transitório de múltiplos modelos (`src/app.js`, `src/vehicle-cards.js`), máximo de 15 e limitadores do domínio, despacho atômico por uma única operação. |
| Ferro-velho | `src/salvage.js`: propriedade completa libera projetos de modelos 2020+ e limite de restauros ilimitado, respeitada a capacidade de pátio. |
| Eventos | `src/event-goals743.js`, `src/vehicle-picker743.js`: ao escolher filtro de marca/segmento para veículos expostos, sugerir a quantidade de modelos disponíveis no catálogo. Campanhas de estreia continuam visíveis mesmo quando a categoria Em breve é reservada a acionistas. |

As taxas, tetos, níveis, frete, remuneração e preços da Bolsa são **parâmetros de simulação**, não cotações do mundo real. A taxa de importação de 0,1% foi escolhida provisoriamente porque o pedido não definia o valor. Dividendos de serviços correspondem a 20% da receita contabilizada, distribuída conforme a participação e o período de posse. Compras de ações do Garagem44K seguem o piso global multiplicado por 1,3 e exigência de faturamento individual. O caixa das filiais e da matriz permanece separado; a operação de ações é na matriz.

### Segurança e publicação

A arquitetura Spark atual permite ao cliente escrever seu próprio save. As novas regras validam emissão global, débito/crédito em transação e titular, mas **não tornam os faturamentos/benefícios imunes a saves modificados**, nem demonstram que todos os serviços faturados foram efetivamente usados. A cópia de cotações é um cache, não autoridade de titularidade. É necessário homologar as regras no emulador e publicar as regras separadamente no Firebase somente quando o proprietário decidir ativar o patch. Em nenhum momento publicar diretamente em main ou exigir Blaze.

### Restante a concluir antes de liberar

- Sorteios de bilhetes com resultado justo e auditável, três ciclos de 8h, e extinção do sorteio automático anterior. Não há mecanismo confiável de aleatoriedade no cliente para uma competição global sem revisão de confiança.
- Leilão exclusivo de eventos para o proprietário da Casa de Leilões, incluindo regra de elegibilidade compatível com emissão global (somente um dono pode ter 100%).
- Crédito de compra no Marketplace e leilão compartilhados (reserva, cancelamento e devolução financiada); configuração individual completa dos compradores; mensuração exata do aumento de 60% no marketing, divulgação multicanal e contabilidade de automações.
- Completar contabilidade de todas as origens de receita, benefícios de todas as empresas e estatísticas por categoria de seguro; revisar importação em cada ponto de recebimento e cobrança pelo banco.
- Rever fluxos reais de edição de eventos e Le Mans, interface de atualizações não técnica, responsividade, tutorial e identidade do swipe em navegador.
- Validar efeitos em saves grandes e carga de Firestore, além de definir proteção contra manipulação do próprio save antes de confiar recursos globais a jogadores comuns.

### Testes desta revisão

- `npm test`: 258 testes aprovados no ambiente local (inclui `catalog:check`, 498 veículos em 8 arquivos).
- Novos testes de emissão, dividendos, exigência de faturamento, regularização e apreensão, salários, financiamento, atomicidade de lote, hub de gerenciamento e corrida pela última participação.
- `npm run test:firebase`: tentativa bloqueada porque a CLI Firebase não está instalada; adicionada cobertura para disputa de emissão no teste do emulador.
- `python tests/browser-smoke.py`: tentativa bloqueada por falta do Chromium do Playwright. Os asserts foram ajustados ao showroom padrão e à inclusão do Detran; a prova visual continua pendente.
- Não declarar homologação ou alterar manutenção com base somente na suíte local.

### Revisão de homologação seguinte
- Ajustado o cenário do emulador que inicialmente falhou por variável duplicada; sintaxe verificada com `node --check`.
- Compradores individuais passam a obedecer modelo, canal, teto de preço e intervalo próprio, mantendo a antiga estratégia por listas para funcionários sem modelo individual.
- A chance de gerar pedido com exemplar do estoque foi balanceada de 60% para 96% quando o marketing está ativo (+60% relativo, sem ultrapassar 100%). A automação de campanhas ainda precisa abranger todos os canais e custos.
- Expandidas as descrições ao jogador em Atualizações para Bolsa, Detran e Ranking.

## Bolsa de Valores: temporada permanente de 48 horas
- Calendário global com âncora à meia-noite de Brasília (UTC−03); cada empresa volta a oferecer 100 pontos percentuais na rodada seguinte.
- A compra é um investimento temporário **sem devolução do principal**. Os descontos cessam na virada; os dividendos acumulados permanecem resgatáveis uma única vez.
- Eventos apresenta a abertura, o relógio de encerramento e os controladores de 100% da rodada anterior. A Bolsa carrega automaticamente a rodada vigente ao entrar e ao cruzar o limite.
- src/exchange762.js contém preço, calendário, benefícios e dividendos; src/storage.js coordena as transações; firestore.rules impede mudar a oferta de rodadas encerradas ou resgatar duas vezes. Uma empresa faz parte de cada rodada sob a chave {rodada}-{empresa}. Não se apagam os documentos anteriores.
- O lançamento exige publicar as regras Firestore atuais **antes** de liberar a atualização; GitHub Pages não publica regras do Firebase. Faça a validação no emulador e mantenha a manutenção administrativa habilitada até confirmar o funcionamento em produção.
- Limitação Spark: o motor contabiliza serviços enviados pelo cliente; valores que ainda não foram consolidados ao virar a rodada não são transferidos à nova. Não há tarefa agendada de servidor nem garantia contra adulteração do próprio save.


---

<a id="registro-patch-7-6-3"></a>
## Registro original: docs/PATCH-7.6.3.md

# Garagem 44K — 7.6.3: Marcos, departamentos e manutenção
Data: 30/12/2026. Candidato à publicação, sujeito à homologação do GitHub Pages.

## Desempenho e organização
- Rotina genérica de sincronização e relógio compartilhado a cada oito horas; operações do jogador continuam transacionais. Prazos de propostas, entregas, documentação, garantias, cotas e serviços continuam disparando no instante necessário. O relógio desenhado na interface não grava no banco.
- Salários acumulados em lotes de 8h mantendo o valor horário e teto de 24 horas; marketing, cuidados da equipe e vendas automáticas de filiais legadas em ciclos de 8h. Sorteios legados têm três janelas BRT por dia. IPVA/taxa de importação continuam a cada 12h e Bolsa a cada 48h, conforme solicitado anteriormente.
- Cotação da Bolsa atualiza ao cruzar a rodada, ao pedir atualização manual ou após oito horas. Compra e liquidação revalidam a empresa dentro da transação.
- Código de 11 departamentos realocado para `src/systems/`, com exportações de compatibilidade nos caminhos antigos. Marcos, Oficina, galpão e trilhas têm carregamento de interface sob demanda. O núcleo ainda importa parte das regras necessárias à consistência e à liquidação simultânea de sistemas; não é uma separação total em serviços independentes.
- Administração: seção Manutenção individual de departamentos; estado em `world/current.system70.pausedSystems764`, escritura protegida por admin nas regras existentes. Gate antes de novas operações, sem bloquear recibos existentes, resgate de apreensão, pagamento de contas e liquidação. Administradores podem testar. A manutenção não apaga saves.
- Histórico de atualizações em `docs/releases/`. Caminhos de código na tabela do guia.
- CI sem job unitário duplicado para cada push; homologação completa ainda precede publicação. Reload do PWA tem revisão nova.

## Auditoria dos 24 itens do documento
| Item | Estado no código candidato |
|---|---|
| 1 Showroom | Catálogo é a vista padrão; cards e filtros compartilhados, destaque individual opcional. Falta validar a experiência visual na produção. |
| 2 Indicadores | Comparativo de valor-base em cards/canais via price762-ui.js. |
| 3 Progressão | Stage 1/2/3: Nv. 15/45/75; pintura Nv. 10; filiais, cargos, crédito, restauro e cegonha escalonados. Balanceamento real ainda exige telemetry de jogadores. |
| 4 Clientes | Trocas e próxima compra limitadas pela faixa de preço/ano; não garante perfeito ajuste de todo NPC. |
| 5 Agendamento | Eventos avançados e agendados preservam ID; validação específica em produção pendente. |
| 6 Eventos | Layout adaptado, Marcos e editor de filtros novos; homologação visual mobile pendente. |
| 7 Rivais | Rail usa jogadores reais recentes, ranking segue separado. |
| 8 Leilão | Duas janelas 08–11:30 e 13:30–18 BRT; lances e lotes NPC. |
| 9 Restrições | Bloqueio de canais, supermarcas, supercarros e coleções restritas; Detran preserva resgate. |
| 10 Oficina | Tuning e pintura por serviço, oferta na negociação. |
| 11 Entrega | Preparação, custo e frete da concessionária, tempo de cegonha. |
| 12 Bolsa | Ações globais, descontos e dividendos, rodada 48h sem devolução do principal. Spark ainda não é um motor financeiro autoritativo. |
| 13 Subsistemas | Crédito progressivo para fornecedor/NPC, transporte, restauro, funcionários, seguros e retirada IPO. **Parcial:** financiamento ainda não cobre todos os canais de compra; sorteios ainda não têm três tipos/bilhetes; leilão exclusivo de acionistas não implementado. |
| 14 Atualizações | Notícia pública descreve recursos, sem expor logs de commits. |
| 15 Garagem44K na Bolsa | Fórmula de preço e pisos, descontos e acesso por participação. |
| 16 Eventos | Filtros AND de catálogo, faixa de ano/preço, canal e margem positiva; condições e resgate por etapa. Novos contadores de crédito, serviços, Detran, ações e dividendos. **Parcial:** filtros de origem por troca/estado completo, streak, antifarm por NPC, adimplência e sorteios ainda exigem instrumentação. |
| 17 Megafone | Fluxos principais desativados, revisão de resíduos históricos ainda recomendada. |
| 18 Cotas | Rótulos Compra/Vendas expandidos. |
| 19 Detran | Processos, custos e apreensão, resgate, leilão elegível, descontos de ações. |
| 20 Marketing | Vagas Nv. 5/50/100; geração e preferência de procura por estoque; periodicidade de oito horas. |
| 21 Funcionários | Vagas, salário, pausa, margem e modelo por contrato; refinamento de eficiência por canal pendente. |
| 22 Importação | Encargos por 12h e apreensão; despachante e cobranças. |
| 23 Salários | Lote 8h preserva valor horário e suspensão após 24h. |
| 24 Compra em lote | Carrinho multimodelo com limite e validação atômica. |

Marcos: 24 etapas anuais, escopo individual, jogadores únicos ou soma. Para metas de carreira, por exemplo “5 jogadores atingiram R$ 5 milhões de lucro total”, selecione “Lucro total da carreira”, “Jogadores únicos”, meta 5 e 5.000.000 por conta. Com público Todos os jogadores, admin confirma a meta e cada conta existente até a conclusão resgata uma vez. A certificação no documento protegido impede distribuição antes de aprovação, mas os indicadores vindos de resumos do Firestore continuam sujeitos ao limite de confiança do Spark. Não é um sistema antifraude completo.

## Homologação
- `npm test`: 271 testes locais (inclui catálogo), incluindo cenários de manutenção, combinação de filtros e recompensa coletiva.
- `npm run test:firebase`: CLI Firebase não instalada neste executor.
- `tests/browser-smoke.py`: o wrapper Chromium existe, mas o executável /usr/lib/chromium/chromium não está disponível neste ambiente. O smoke e o navegador autenticado devem passar no Actions antes de publicar.
- Regras Firestore já publicadas na etapa 7.6.2; esta revisão usa o campo protegido `system70` sem alterar Security Rules.
- Não forçar abertura de manutenção administrativa nem alterar permissões do Firebase para contornar a homologação.

## Continuação da revisão (30/12/2026)
- Biblioteca de condições agrupada: negociação, banco/crédito, Oficina/Detran/logística, leilão/restauro/coleção, Bolsa/expansão e comunidade. Filtros adicionais: origem, estado, preço efetivo, desconto e ágio sobre valor-base, nível do modelo, serviço, procedimento, empresa e contraparte única identificada. Os filtros avançados são registrados na primeira leitura da condição: não inventamos operações anteriores. Até 128 objetivos específicos ativos por perfil, 200 contrapartes por objetivo e 2.048 no conjunto; exceder o limite deixa de contar, nunca libera prêmios por aproximação.
- Contadores de vendas sem prejuízo, sequência atual, trocas aceitas/revendidas, operações de oficina e crédito, resgates e procedimentos do Detran, ganhos do sorteio existente, ações e dividendos por empresa. As condições de participação acionária, estoque, cores expostas, funcionários, filiais e pátio são fotografias do estado atual, não garantias de permanência durante todo o evento. O ticket é valor mínimo de cada negociação; não é ticket médio. A adimplência usa parcelas tributárias acumuladas, dívida bancária e suspensão de salário e começa a contar na primeira observação.
- A aquisição por troca e venda com lucro são medidas por fatos da compra/venda; contraparte desconhecida não conta para a regra de unicidade. Em alguns fluxos históricos cumprem-se apenas os filtros com dados registrados; não se presume uma origem inexistente.
- Marcos coletivos admitem descrição e prazo de até 16 dias dentro da quinzena (por exemplo, uma corrida de 7 dias). Após certificação administrativa, prêmios do público **Todos os jogadores** são entregues na matriz na próxima sincronização autenticada, com recibo permanente e mensagem na caixa postal. Não é necessário varrer ou alterar em massa todos os saves.
- A manutenção de departamentos agora bloqueia dependências da venda (crédito, pintura, entrega e Detran) e crédito de carrinho, sem bloquear pagamento/retirada/encerramento. Divulgação de resumo público sem alterações e consolidação de serviços da Bolsa passaram para lotes de oito horas; ações do jogador seguem transacionais. A deduplicação do prêmio utiliza a transação do save, não um timer.
- Limitações remanescentes: três sorteios temáticos com bilhetes pagos, leilão exclusivo acionista, crédito em todos os canais compartilhados, regra contínua de retenção/zero pátio até o encerramento, cálculo de ticket médio e antifraude inviolável (Spark). O motor ainda carrega regras transversais, embora interfaces selecionadas sejam sob demanda. Não foram alteradas as regras Firebase nem forçada publicação sem homologação.

## Homologação local final
- As limitações das ferramentas citadas na primeira homologação foram resolvidas localmente com Firebase CLI 14.22.0, SDK 12.6.0 e Chromium executável. Resultado: **283 testes unitários**, catálogo de 498 registros, sem falhas.
- Smoke no Chromium: 26 telas, tutorial, gate, registro sem configuração, recarga, Marcos e editor, em 1920/1440/390/360/320 px, sem falhas. Verificados também os indicadores de preço, o contraste e a adaptação de checkboxes.
- Emuladores Auth/Firestore: 2 UIDs, 3 sessões, administração/regras, vendas, entregas, banimento/desbanimento, sincronização, manutenção protegida e recompensa coletiva única em duas sessões simultâneas. O teste de versão lê o package.json, sem fixar a versão anterior. Sem falhas.
- Navegador autenticado com emuladores: cadastro, compra da variante de cor, negociação e entrega, login móvel e reload com progresso sincronizado. Sem falhas. Nenhum dado de produção foi alterado.
- Custos do Detran agora integram o custo unitário do veículo sem cobrança recursiva sobre encargos já pagos; recibos dos canais compartilhados contabilizam valor contratual e contraparte conhecida.
- A homologação **local** não substitui o status do GitHub Actions: o fluxo remoto segue responsável por aprovar e publicar o Pages. Não contornamos a proteção de homologação.



---

<a id="patch-764"></a>
## 7.6.4 — Operação integrada

- Novas compras em fornecedores autenticados seguem a 44K Log até o Detran. O veículo é reservado no save, aparece no pátio e permanece indisponível para vendas até concluir documentos, pagar débitos e contratar a retirada por cegonha própria.
- Frete por exemplar, custo documental, prazo, chegada e retorno expostos. As viagens anteriores continuam com o destino contratado.
- Pátio de chegada, pendências da garagem e apreensões independentes; lotes de apreensão em aba própria no leilão. Publicação depende da próxima reconciliação do proprietário em sessão aberta, sem servidor pago.
- Bolsa: participação e dividendos por empresa, quantidade editável, total de compra, regra do benefício e taxa efetivamente ativa. Desconto bancário de 10/20/30% aos 34/67/100 pontos. Mantida a rodada de 48 horas para não invalidar o livro de emissão existente. Sorteios são gratuitos; não há bilhete pago neste jogo.
- Coleções: capa automotiva existente, condições e valores do exemplar, progresso exposto e resgate validado pelo domínio. VIP não vende exemplar no Detran.
- Eventos, timers, salvamentos e regras Spark mantidos; interface de transporte carregada sob demanda e controle de swipe em módulo separado. Renderização por tela; consulta específica de apreensões somente quando a aba é aberta.
- Oito arquivos PNG de atlas duplicados, sem chamada estática no aplicativo, removidos; WebP mantidos e referências antigas relativas redirecionadas. Arquivos de trabalho, logs do emulador e cópia public excluídos do controle de versão.
- Consolidação dos logs históricos em um documento. Não são removidos guias vigentes, créditos ou prompts de imagens.
- Limites: Spark sem backend não executa tarefas com todos os clientes fechados; o cálculo de prazos absolutos é reconciliado ao retornar. Não foi promovido à produção sem homologar.


---

<a id="patch-765"></a>
## 7.6.5 — Banco Central, Bolsa e Sorteios

- Banco Central em tela própria com navegação interna: visão geral e estatísticas, contas, Bolsa, financiamento de clientes, proposta de crédito, crédito emergencial, financiamento da expansão, loteria e seguro. Contas removidas da concessionária autenticada; tutorial anterior preservado.
- Ações novas: preço de cada 1% incorpora receitas consolidadas e cota simulada de NPC, com escassez em 50/80% e queda de 5% após oito horas sem receitas. Compras em bloco calculadas faixa por faixa. Rodadas de 48h antigas preservadas. Dividendos de até 30% do valor cheio, limitados às receitas reais consolidadas, ponderados por participação-tempo; tomada de 1% após esgotamento, prêmio de 20%, crédito de 90% ao vendedor e queima de 10%. Governança de 2% por ciclo de oito horas, cobrada na aquisição do controle e renovação; benefícios de 100% suspensos quando vencidos.
- Benefícios conectados às operações de logística, Detran, oficina, pintura expressa diária, restauração, contas, crédito e leilão exclusivo. A fila de transporte é por conta (não há prioridade intercontas). Taxas do Detran alimentam dividendos, sem distribuição adicional independente. Governança vencida não é debitada retroativamente após perda do controle.
- Loteria: moeda exclusivamente virtual; caixa 00/08/16h BRT, R$ 5 milhões de base mais 70% das vendas de bilhetes de R$ 50 mil; 5 por conta. Quatro dezenas de 1 a 30, NPCs simulados sem receita fictícia, acúmulo quando sem acerto. Leilões às 12h, 10 bilhetes de R$ 20 mil, fundo real das comissões mais parcela dos bilhetes. Veículo às 20h, 5 bilhetes de R$ 50 mil, exige venda no dia; prêmio do catálogo entregue via cegonha. Para sorteio de veículo, os 70% não distribuídos em caixa são drenados. 10% das vendas de bilhetes entram na receita do banco e 20% são queimados. Controlador adimplente do banco tem um bilhete grátis por sorteio, dentro do teto. Notícias e lembretes de resultados, horários e jackpot no jogo.
- Spark: fechamento do sorteio exige sessão administrativa autorizada conectada; se não houver, a rodada fica pendente e é reconciliada na próxima sessão. Não há cron ou sorteio verificável por servidor; sem promessa de funcionamento autônomo. Prêmio base pode emitir moeda e não garante deflação. Receitas de serviços são contabilizadas quando consolidadas, não retroativamente.
- Regras Firestore atualizadas, com transações/recibos de operações, compatibilidade das rodadas anteriores e proteção de limites. Publicar as regras no console Firebase antes de promover a versão web. Sem alteração dos saves de produção.


---

<a id="patch-766"></a>
## 7.6.6 — Estabilidade do Banco Central e Sorteios

- Corrigida a condição de corrida na restauração da sessão autenticada: relógios de governança e atualizações da Bolsa/loteria não leem a conta enquanto o save ainda não foi carregado. Benefícios são neutros sem conta.
- 44K News e lembretes distinguem o sorteio acumulado do próximo horário, exibem estimativas de prêmio, fundo de leilões e resultado. Mensagens não interrompem gestos de venda.
- Regressão no teste autenticado: Banco Central em nove abas, estatísticas, ausência de contas duplicadas na Concessionária e compra de bilhete usando a interface real. Cache da aplicação incrementado.
- Regras Firestore sem alteração em relação à 7.6.5; continuam exigidas em produção. Demais limitações da 7.6.5 preservadas.


---

<a id="patch-767"></a>
## 7.6.7 — Identidade da Bolsa de Valores e notificações da loteria

- Bolsa: terminal responsivo no Banco Central, emblemas e acentos por empresa, saldo e participações ativas, barras de distribuição, indicadores reais de cotação/arrecadação, detalhes de avaliação/dividendos, controles de compra e tomada preservados, benefícios por marcos com realce das faixas alcançadas. Todas as sete empresas mantidas, incluindo a Garagem 44K.
- Avisos da loteria: cartão flutuante não modal com arte do veículo do catálogo, valor de referência, prêmio de caixa/fundo estimado, título de jackpot/resultado/abertura, horário e contagem de Brasília, bilhete e requisito, botão real para abrir loteria e fechar. O aviso só é mostrado em páginas seguras, sem modal, venda, chat, administração, gesto ou edição; não toma foco e expira. Respeita preferência de movimento reduzido. Intervalo normal de 30 min e eventos de rodada/resultado com intervalo mínimo, recordados localmente por conta.
- Visual escopado em `src/presentation/bank-identity768.css`, montagem pura em `src/systems/bank/exchange-ui.js` e `lottery-notice.js`. Reutiliza imagens e ícones do catálogo; nenhuma imagem de referência foi incorporada ao jogo. Sem novas consultas Firestore, alterações de economia ou regras de segurança.
- Homologação: testes de identidade, regras temporais e segurança de apresentação, responsividade de cards/popup e ações pelo navegador autenticado. Mantidas as limitações de Spark e dependência das regras de 7.6.5 em produção.

<a id="patch-768"></a>
## 7.6.8 — Recuperação da oficina e administração
- Importação ausente de catálogo na finalização de pintura: a gravação pendente passa a ser concluída no login e em sincronizações; sem reset de contas.
- Administração por categorias e submenus; operações individuais e seleção explícita de até 20 matrizes; auditoria por conta.
- Marcos ativos editáveis; critério novo recebe contagem independente, resgates existentes preservados e indicadores coletivos/individuais separados.
- Horários globais da Casa de Leilões; lotes já registrados mantêm o prazo original.
- Avanço da Bolsa somente se todas as empresas estiverem sem posições, em transação atômica. **Requer Firestore rules 7.6.8** para ativar; regras antigas rejeitam a transação inteira e não afetam login nem o calendário padrão.
- Os temporizadores de sorteios do banco permanecem fixos; serviços antecipados não dispensam taxas futuras, etapas não pagas ou custódia de lances.

<a id="patch-770"></a>
## 7.7.0 — HUD e departamentos
- Navegação central e responsiva, submenus por função, carrinho por ícone e reorganização de Vendas, Fornecedores, Minha Loja, Banco, Casa de Leilões, Perfil e Eventos.
- Pagamentos de IPVA no Banco; taxas de importação e procedimentos no Detran; consertos e garantia na oficina; criação de leilões na Casa de Leilões.
- Mantidos os mecanismos de salvamento, timers, permissões, serviços contratados e histórico.

## 7.7.1 — Navegação contínua e comunicados de eventos

- Faixa de submenus sem quebra de linha, com scroll nativo por toque, roda e arraste por mouse; preservação durante atualizações de estado.
- Comunicados de eventos aparecem somente em Campanhas; avisos gerais na área Sistema e comunicação geral.
- Administração de comunicados na central de eventos: edição, reagendamento e remoção por ID mesmo após encerramento.
- Retirada pontual do comunicado de teste Fim de Ano Milionário (título, tipo e data de criação anteriores a 01/01/2027); limpeza autenticada e auditada na próxima sessão admin, sem alteração de outros registros ou recompensas já resgatadas.

## 8.0.1 — Performance e compras agrupadas

- Fila de cliques por conta/filial/operação, debounce de 400 ms, confirmação e recibos idempotentes. Bilhetes e peças em lotes, sem avançar outras etapas de restauração.
- Carrinho com compra parcial explicitamente autorizada, mantendo restantes no carrinho.
- Paginação não acumulativa (12 no celular, 24 no desktop) em veículos do mercado, garagem e coleção exposta.
- Monitoramento de anúncios e ofertas sob demanda; reservas monitoradas por ID durante a sessão. Cache temporal de ranking e revisão do calendário de sincronização.
- Contadores locais de desempenho em Administração, sem telemetry no Firestore.
- Regras Firestore 8.0.1 permitem múltiplos bilhetes atômicos; cliente compatível com regras anteriores mediante fallback seguro.
- Catálogo mantém IDs, mecanismos e dados atuais; reclassificação e estoque compartilhado pertencem às etapas 8.0.2/8.0.3.

## 8.0.2 — Motor de Performance
- Fila única de ações locais por sessão/filial: peças, etapas de restauração e agendamento de oficina; validação individual e confirmação em conjunto.
- Ranking com sete divisões, quatro métricas de peso igual, contas reais e filiais; elegibilidade Global por percentil, Google e nível 50.
- Resumo público reduzido, consultas sob demanda com cache de 15 minutos e descontinuação de cortes de rankings antigos.
- Persistência incremental por máscaras de campos, retirada de configurações globais duplicadas e guia operacional do Firestore em `docs/FIRESTORE-8.0.2.md`.

## 8.0.3 — Armazenamento modular
- Documentos físicos por domínio com manifesto versionado, núcleo econômico preservado, migração atômica e compatibilidade com contas ainda legadas.
- Arquivo financeiro em páginas, leitura sob demanda e acesso via Banco Central.
- Cache de documentos por revisão e UID, novas telas sob demanda, fases de latência observadas no painel administrativo.
- Regras e índices novos; piloto e expansão gradual auditáveis em Administração → Desempenho.

## 8.0.4 — Catálogo, progressão e logística

- 498 registros base saneados mantendo IDs, imagens, valores-base, níveis cadastrados e vínculos de variantes; carroceria, canal de compra e coleções múltiplas independentes. Procedência e restauração por exemplar, sem mudar o modelo.
- Filtros de categoria, carroceria e coleção; ordem por nível e prioridade visual aos lançamentos das próximas 48 horas. CarPass respeita nível nas novas entregas e compras online; exemplares anteriores permanecem utilizáveis.
- 44K Log: cinco filas independentes até o Detran, com vagas, tempo e frete de cada canal; Detran → garagem continua na frota própria.
- Estoque compartilhado por raiz de modelo, transacional e opt-in: reposição preguiçosa até o máximo às 00h/12h BRT, limites individuais diários por raridade e por modelo (matriz + filiais), escassez até 20%, compra parcial e encomendas pagas até 48h antes. Compra automática de fornecedores pausada quando este recurso está ativo, até sua integração transacional; leilão e ferro-velho mantêm o fluxo próprio.
- Administração: saneamento auditado dos ajustes de catálogo do Firestore e ativação/pausa do estoque após publicação das regras. Nenhuma migração destrutiva dos saves.
- As receitas efetivamente pagas de frete continuam na movimentação da 44K Log; a contabilização de transporte de reposição financiado pelo sistema ainda não está ligada ao caixa de dividendos.

## 8.0.5 — Correção emergencial Firestore e Bolsa
- Corrige a sintaxe e a conversão inteira do slot de reposição de estoque BRT.
- Calcula a cotação-base somente uma vez na regra de compra/tomada de ações, evitando exceder o limite de 1.000 expressões quando se adquire o controle de 100%.
- Preserva cobrança integral, governança, posse e proteção contra edição indevida/concorrência; sem permissões especiais para administradores.
- Testes reproduzem 99→100% em ambos os papéis e compra de 100% em operação única, inclusive rejeição de débito adulterado, disputa e mutações inválidas do estoque.

## 8.0.6 — Coleções, fila de ações e relógio BRT (02/01/2027)

- Coleções temáticas independentes de categoria e carroceria; modelos sem tema ficam sem selo artificial. Mantida a compatibilidade das metas antigas.
- Fila de 280 ms de inatividade, limite de 750 ms e 20 ações locais por transação; cada item tem recibo individual, resultado próprio e falha isolada. Ganhos e gastos são consolidados separadamente. Compras de estoque compartilhado, ações da bolsa, lances e loterias preservam seus protocolos atômicos e lotes específicos existentes.
- Botões pendentes mantêm o rótulo e o tamanho, sem sobreposição do texto.
- Relógio BRT (America/Sao_Paulo), ancorado em serverTimestamp, com atualização de oito em oito horas e contagem local monotônica. Prazos absolutos são calculados localmente e a próxima data é indexada por estado, em vez de consultar o banco a cada segundo.
- Logística recupera a ordem cronológica de viagens e encomendas enquanto offline. No Spark não há executor autônomo com todos desconectados: prazos vencem logicamente no instante previsto e são materializados de maneira idempotente na próxima sessão/operação. Publicar `firestore.rules` para habilitar a calibração.

## 8.0.7 — Correção do cockpit (02/01/2027)

- Relógio BRT removido da interface: permanece como fonte interna para prazos e contadores, sem atualizações de texto a cada segundo.
- Restaurada a estrutura de dois elementos da grade (conteúdo principal e painel lateral) nas edições desktop e móvel. Nenhum dado do jogador, regra ou configuração do Firebase foi alterado.
- Cache estático revisado para a versão 807; teste de regressão da shell e da disposição real da grade.

## 8.0.8 — Operações coletivas (02/01/2027)

- Indicador estático único de processamento; removidos animações individuais, sobreposições e uma segunda espera desnecessária nas filas de compras e restauro.
- DETRAN: procedimentos coletivos por etapa, resgate e retirada dos elegíveis. Ferro-velho: todas as peças por projeto ou em todos os projetos; montagem, acabamento, documentação e transporte por etapa; carcaças disponíveis.
- Oficina: reparos, limpeza e tuning por estágio. Banco: todas as contas, compra máxima por empresa e sorteio; Coleções: resgate das completas. Carrinhos e comandos coletivos existentes preservados.
- Cada lote local usa a mesma transação e recibo, com identificação explícita dos itens, validação de etapa, teto de custo, saldo e capacidade, resultado parcial e valores consolidados. Não mistura etapas. Bolsa e loteria conservam suas transações específicas para proteger recursos compartilhados.
- Cache 808, sem mudança das regras do Firestore, relógio interno ou desenho da shell.
