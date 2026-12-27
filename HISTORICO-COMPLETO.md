# Garagem 44K · Histórico completo do projeto

**Versão de referência do inventário abaixo:** Black Edition / Spark 3.9.0

**Versão atual:** [Spark 6.0 — Final de 2026](ATUALIZACAO-6.0.md), com revisão de sincronização, experiência inicial, banco, mercado, coleções, pilotos, ranking e logística.

**Versão anterior:** [Spark 4.3 — Aurora legível](ATUALIZACAO-4.3.md), contraste, gesto estável e negociação com entrada.

**Spark 4.2 — Mobile:** filtros recolhidos, navegação e listas compactas. [Notas](ATUALIZACAO-4.2.md).
**Atualização anterior:** [Spark 4.1 — Natal 2026](ATUALIZACAO-4.1.md), com logística, variantes, compra rápida, administração em categorias e tema claro.  
**Atualização posterior ao inventário:** Spark 4.0 — [Studio 44K, editor de tema e catálogo, correio e painéis flutuantes](STUDIO-44K.md). O catálogo base permanece o mesmo.  
**Data do registro:** 25/12/2026 (horário de Brasília)  
**Base auditada:** [318f42caa5](https://github.com/superdealeer/garagem44k/commit/318f42caa57079c7e6a076ab6135ff15725a33e3)

Este diário registra a construção, as ampliações, as correções e as decisões de arquitetura do Garagem 44K, do primeiro protótipo à versão de Natal. O objetivo é permitir que o proprietário e os estudantes entendam tanto **o que o jogo faz hoje** quanto **por que algumas soluções anteriores foram substituídas**. 

As etapas iniciais são reconstruídas a partir dos arquivos e notas preservados; os commits antigos enviados em lote nem sempre identificam cada pequena mudança. As contagens abaixo dizem respeito ao catálogo distribuído com o código; criações e edições administrativas na base de dados real podem acrescentar ou alterar modelos. Este registro não consulta nem divulga informações particulares de jogadores.

- [Guia de criação de imagens e prompts](PROMPTS-VEICULOS.md)
- [Instalação e execução](README.md)
- [Configuração do Firebase](CONFIGURAR-FIREBASE.md)
- [Histórico técnico de testes](HOMOLOGACAO.md)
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
- Notas: [HISTORICO-V2.md](HISTORICO-V2.md) e [BLACK-EDITION.md](BLACK-EDITION.md).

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
- Notas: [CHECKLIST-BETA.md](CHECKLIST-BETA.md), [CONFIGURAR-FIREBASE.md](CONFIGURAR-FIREBASE.md), [HOMOLOGACAO.md](HOMOLOGACAO.md).

### Spark 3.3 — preferências reais e estoque obrigatório

- Clientes podem indicar modelo favorito, com render do carro, preferência separada da exigência obrigatória e bônus de 4% a 15%, aplicado apenas quando a unidade correta é negociada.
- Venda exige unidade real compatível e disponível no estoque; não permite vender exemplar inexistente ou comprometido com outra negociação. Sem estoque, jogador pode pesquisar mercado/leilão e manter a proposta.
- Mesa de negociação aprimorada com valor, bônus, lucro, recebimento, IPVA, Super Venda, troca e contrapropostas.
- Entrega de teste restrita a administrador; GM conserva entrega manual autorizada.
- 64 testes Node aprovados e homologação histórica de navegação e Firebase emulado. [Notas 3.3](ATUALIZACAO-3.3.md).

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
- Cache de módulos e CSS versionado no Pages; testes Firebase isolados com URLs versionadas ([a9b8b8930c](https://github.com/superdealeer/garagem44k/commit/a9b8b8930c), [199157e775](https://github.com/superdealeer/garagem44k/commit/199157e775)). [Notas 3.4](ATUALIZACAO-3.4.md).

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
- 77 testes Node aprovados. [Notas 3.5](ATUALIZACAO-3.5.md).

### Spark 3.6 — visual do catálogo e comunicados

Commit: [23ec28ad21](https://github.com/superdealeer/garagem44k/commit/23ec28ad21).

- Correção de barras, proporções e enquadramentos de novos veículos; cards e miniaturas seguem uma apresentação mais uniforme.
- Editor independente de arte principal e compacta, arquivo/URL HTTPS, zoom de 70–220%, posição horizontal/vertical, preencher ou conter, prévia e restauração da original.
- Introdução de recorte automático experimental para fundos uniformes (posteriormente retirado da interface por baixa qualidade em fundos complexos).
- Comunicados oficiais do administrador: tipo, título, mensagem, carro escolhido, calendário BRT, duração padrão de três dias e encerramento; destaque automático nas telas em vez de pop-up que interrompe a negociação.
- Seleção de imagens distintas para eventos, evitando repetição involuntária de veículos destacados.
- 83 testes Node aprovados. [Notas 3.6](ATUALIZACAO-3.6.md).

### Spark 3.7 — estúdio, camadas independentes e categorias

Commit: [ec567ecc02](https://github.com/superdealeer/garagem44k/commit/ec567ecc02).

- Biblioteca de seis cenários vazios originais, independentes dos carros/colecionáveis, compatíveis com categorias e reutilizáveis em anúncios ou eventos.
- Download de arte original inteira ou célula da prancha. Composição opcional de render transparente fornecido pelo administrador sobre cenário escolhido, sem trocar a imagem principal original à força.
- Criação de categorias personalizadas pelo administrador, separadas da coleção que controla acesso. Integração aos filtros.
- Cadastro de carro principal e variante na mesma transação, com IDs, imagens e fichas próprias. Versões vinculadas à família no catálogo.
- Cenário selecionável para evento/comunicado. Ferramentas experimentais de recorte e pincel foram introduzidas, depois removidas na 3.8.
- 84 testes Node aprovados. [Notas 3.7](ATUALIZACAO-3.7.md).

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
- Introdução temporária de tonalização CSS e cores aleatórias, rejeitada pelo proprietário por não ser uma arte verdadeira. Removida na 3.9. [Notas 3.8](ATUALIZACAO-3.8.md).

### Spark 3.9 — variantes com artes reais e trilhas de missões verticais

Commit: [318f42caa5](https://github.com/superdealeer/garagem44k/commit/318f42caa57079c7e6a076ab6135ff15725a33e3).

- Remoção da tonalização CSS, seletor de três cores fictícias e sorteio de cores. Imagem original e IDs antigos mantidos; campos legados de cor não alteram a apresentação.
- Modo administrativo Gerenciar modelo na ficha e no painel, com variantes independentes: imagem, preço, ficha, ano, motor, câmbio, requisitos, categoria, vínculo, visibilidade e data de lançamento próprios.
- **Visível** conforme calendário; **Bloqueada** com prévia desfocada quando publicada, sem aquisição/entrega automática; **Oculta** sem exposição pública regular. Opção “Somente na ficha” ou “Também como card próprio” para diferenciar uma versão de motorização de uma carroceria distinta.
- É possível cadastrar principal + versão numa operação e novas versões da mesma família posteriormente. Cor diferente pode ser cadastrada como outra variante com o render produzido de verdade, não filtro do navegador.
- Calendário pode ser ajustado ou liberado imediatamente. A aquisição de unidades antigas não é desfeita quando o administrador altera visibilidade.
- Missões organizadas em duas pistas verticais, gratuita à esquerda e CarPass à direita, com eixo de marcos de XP, imagem de recompensa, progresso, quanto falta e resgate. Veículos/colecionáveis maiores; 77 páginas e avanço automático preservados.
- 88 testes Node aprovados; [notas 3.9](ATUALIZACAO-3.9.md). Publicação da versão em Pages registrada em [execução de deploy](https://github.com/superdealeer/garagem44k/actions/runs/51840350546).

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
- **Verificação desta documentação:** execução local de `npm test` na base 3.9.0: **88 de 88 testes aprovados**, sem falhas. A homologação histórica com navegador e emuladores está registrada em [HOMOLOGACAO.md](HOMOLOGACAO.md). O painel autenticado da versão 3.9 não foi revalidado em todos os aparelhos físicos nem com uma conta administrativa de produção durante esta documentação.
- Nenhuma regra, configuração Firebase, arquivo do motor, imagem ou estado de jogador foi alterado nesta atualização documental.

## 6. Como manter este diário

Em cada nova atualização, registrar data, versão, commit, telas/sistemas afetados, regras econômicas alteradas, compatibilidade/migração, ativos criados ou removidos, testes executados e limitações. Distinguir resultados de teste de promessas. Nunca incluir senhas, dados pessoais dos jogadores ou credenciais privadas.

O histórico Git permanece como fonte de alterações de arquivos; este documento explica o significado das mudanças para estudo e manutenção.

- [5.0 — Império 44K](ATUALIZACAO-5.0.md) — expansão de economia virtual, gestão e 42 novos renders.

## 5.1 — Estreias, eventos em etapas e aplicativo web

Ver [ATUALIZACAO-5.1.md](ATUALIZACAO-5.1.md).

## 5.2 — Operações responsivas e cache

Ver [ATUALIZACAO-5.2.md](ATUALIZACAO-5.2.md).

## 6.1.0 — Mega Patch (26/12/2026)
Veja [ATUALIZACAO-6.1.md](ATUALIZACAO-6.1.md) para as mudanças, regras de equipe, classificações e calendário dos 28 novos veículos.

## 6.2 — 27/12/2026
Oficina & Império: novos hubs de navegação, alertas de entregas e missões, restauração em seis fases, salários e felicidade, emblemas e troféus, mercado crescente com scroll incremental, banners e conteúdo do Studio. Veja [ATUALIZACAO-6.2.md](ATUALIZACAO-6.2.md).

## 6.3 — Patch oficial de correção (27/12/2026)

Veja [ATUALIZACAO-6.3.md](ATUALIZACAO-6.3.md) e a categoria Atualizações no jogo.
