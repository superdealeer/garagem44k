# Garagem 44K - Beta

# Garagem 44K

> Simulador de gestão e economia de concessionária automotiva em formato **PWA / Web Estático**, construído em JavaScript modular com integração **Firebase (Authentication + Firestore — plano Spark)**, estúdio visual próprio (`Studio 44K`) e suíte de homologação automatizada.

[![Status](https://img.shields.io/badge/linha-7.5.x%20%2F%207.6.x-gold?style=for-the-badge)](#evolução-e-histórico)
[![Arquitetura](https://img.shields.io/badge/arquitetura-PWA%20%2B%20Firestore%20Spark-1e293b?style=for-the-badge)](#arquitetura-e-funcionamento-no-servidor)
[![Catálogo](https://img.shields.io/badge/cat%C3%A1logo-498%20registros-0f172a?style=for-the-badge)](#sistemas-e-recursos)
[![Testes](https://img.shields.io/badge/homologa%C3%A7%C3%A3o-Node%20%2B%20Emulator%20%2B%20Chromium-111827?style=for-the-badge)](#qualidade-e-homologação)

---

## Sumário

- [Visão Geral](#visão-geral)
- [Evolução e Histórico](#evolução-e-histórico)
- [Sistemas e Recursos](#sistemas-e-recursos)
- [Arquitetura e Funcionamento no Servidor](#arquitetura-e-funcionamento-no-servidor)
- [Estrutura do Repositório](#estrutura-do-repositório)
- [Como Executar e Homologar](#como-executar-e-homologar)
- [Limitações Conhecidas e Boas Práticas](#limitações-conhecidas-e-boas-práticas)

---

## Visão Geral

O **Garagem 44K** é um projeto autoral de simulação automotiva voltado à operação completa de uma concessionária: compra, garimpo, avaliação, preparação, negociação, logística, expansão de rede, eventos, clubes e administração ao vivo.

O projeto foi desenhado para operar sem backend proprietário ou plano Blaze, priorizando:
- **Execução estática e instalável (PWA)** com *service worker*, manifesto e cache segmentado.
- **Persistência em nuvem via Firebase Spark** (Auth + Firestore) com recibos idempotentes e reconciliação de estado.
- **Gestão editorial sem deploy**, por meio do `Studio 44K` e do painel administrativo (papéis, catálogo, variantes, temas, eventos e comunicados).
- **Qualidade verificável** por testes Node, emuladores Firebase e testes de navegador em múltiplas larguras.

---

## Evolução e Histórico

O repositório amadureceu por ciclos incrementais, preservando IDs de veículos e continuidade de contas entre release:

1. **Fundação & Black Edition (v1.x → 2.x):** protótipo em módulos ES, tutorial jogável, catálogo inicial de 46 veículos expandido para 142, pranchas WebP, cards giratórios e mesa de negociação.
2. **Transição Beta 3.0 & Spark 3.x:** obrigatoriedade de conta, ranking com rivais NPC, custódia/anúncios, carreira de 50 níveis, campanhas de estreia, variantes com artes reais, trilhas de missões e `Studio 44K`.
3. **Expansão 4.x – 6.x (Natal, Império & Mobilidade):** mobile-first com filtros recolhíveis, logística por cegonha, Banco Central, seguros, ferro-velho em 6 fases, exposições, correio, Garagem 3D e tema azul/dourado.
4. **Carreira, Rede e Catálogo Vivo (7.0 → 7.5.6):** teto de carreira até o nível 100, filiais com estoque/equipe/cegonha próprios, cotas progressivas, catálogo particionado em JSONs (407 → 498 registros), academia de 19 etapas e prévia do tema.

---

## Sistemas e Recursos

| Domínio | O que o jogo entrega |
| :--- | :--- |
| **Comércio & Negociação** | Fila de clientes NPC, preferências e bônus de modelo, trocas, financiamento, contrapropostas, **Encontrar modelo** e **Marketplace**. |
| **Catálogo & Variantes** | Centenas de registros em lotes JSON (`vehicles-01` a `08`), variantes, calendário de estreias (BRT), coleções, fragmentos e itens de luxo. |
| **Oficina, Logística & Restauro** | Preparação, tuning, pintura, registro individual de unidade, cegonha com fila/prazos, transferências matriz-filial e ferro-velho/lotes. |
| **Economia & Rede** | Níveis até 100, pesquisas, funcionários, salários/felicidade, IPVA/contas, seguros, notícias econômicas, filiais e economia programável. |
| **Eventos, Clube & Ranking** | Etapas cumulativas, campanhas, 7 Dias de Le Mans, exposições, contratos por fabricante, clubes, missões em trilhas e ligas com NPCs/contas. |
| **Administração & Studio 44K** | Papéis (`admin`, `GM`, `moderador`), inspeção isolada por `targetUid`, auditoria, edição de veículos/recompensas, temas e publicação de banners. |

---

## Arquitetura e Funcionamento no Servidor

Um ponto central de transparência técnica: o **Garagem 44K** adota uma arquitetura **estática cliente-reconciliada sobre Firebase Spark**, sem Cloud Functions, Scheduler ou backend Node em produção.

- **Autenticação e identidade:** Firebase Authentication gerencia sessões e papéis (ex.: `roles/{uid}`), isolando o acesso por UID.
- **Persistência e concorrência:** o Firestore armazena o estado da conta, mundo/catálogo compartilhado (`world/current`), agregados públicos (como `publicStats/players`) e salas/subcoleções de comunidade (como clubes), usando transações, recibos idempotentes e revisões monotônicas para reduzir colisões entre abas e sincronizações.
- **Relógio e reconciliação:** cronômetros, entregas, leilões, parcelas e eventos são reconciliados quando um cliente autenticado sincroniza — não há execução autônoma em segundo plano quando todos estão offline.
- **Segurança prática:** `firestore.rules` protege fronteiras de conta, papéis e campos administrativos; ainda assim, como a lógica econômica executa no navegador, o modelo é adequado para comunidades, testes e portfólio — não para economia financeira real ou antifraude criptográfico de servidor.

---

## Estrutura do Repositório

```text
garagem44k-main/
├── index.html / studio.html       # Entrypoints da aplicação e do Studio 44K
├── styles.css / deck-741.css      # Estilos globais, responsividade e decks
├── firestore.rules / indexes      # Regras de acesso e índices do Firestore
├── assets/                        # Pranchas WebP, showrooms, capas e ícones
├── docs/                          # Guias e patches recentes (ex.: GUIA-DO-PROPRIETARIO)
├── scripts/                       # Export/import de catálogo, build offline e utilitários
├── src/
│   ├── catalog-data/              # Lotes JSON do catálogo (vehicles-01 a 08)
│   ├── presentation/              # HUD, rail, cockpit e diálogos
│   ├── systems/                   # Subsistemas (ex.: offline, notificações)
│   └── vendor/firebase/           # SDK modular local para estabilidade/emulação
└── tests/                         # Testes Node, emulador Firestore e smoke (Playwright)
```[cite: 1, 6, 44, 45, 49]

---

## Como Executar e Homologar

1. **Servidor local (não use `file://` para módulos ES):**
   ```bash
   python -m http.server 8080

# Garagem 44K — 6.0 Final de 2026

[Checklist da atualização final e instruções de configuração](CHANGELOG.md#registro-atualizacao-6-0)

# Garagem 44K — Natal · Spark 4.3

Edição de estudo para um grupo pequeno de amigos. Usa exclusivamente **Firebase Authentication e Cloud Firestore**. O aplicativo Web já está configurado para o projeto público Web garagem44k fornecido pelo proprietário. Não utiliza Cloud Functions, Cloud Scheduler, Admin SDK, Storage ou dependências npm de backend. Os módulos Firebase Web 12.6.0 são distribuídos localmente, com licença e cabeçalhos originais, para não depender de uma CDN externa durante o login.

**Se já utiliza uma versão anterior**, mantenha o banco e as contas existentes. Para o Studio e o correio da Spark 4.0, publique as regras atualizadas do Firestore incluídas neste arquivo. Em uma instalação nova, habilite também Authentication por e-mail/senha. Veja CONFIGURAR-FIREBASE.md. As regras da Beta 3.0 bloqueavam toda escrita do cliente e são incompatíveis com esta edição.

## Documentação do projeto

- **[Notas da Spark 4.3 — Aurora legível](CHANGELOG.md#registro-atualizacao-4-3)** — contraste, gesto estável e negociação com entrada.
- **[Notas da Spark 4.2 — Mobile](CHANGELOG.md#registro-atualizacao-4-2)** — filtros retráteis, navegação compacta, paginação e carregamento sob demanda.

- **[Notas da Spark 4.1 — Natal](CHANGELOG.md#registro-atualizacao-4-1)** — compras rápidas, variantes, cegonha, taxas, administração e novo visual.

- **[Studio 44K: manual do editor](STUDIO-44K.md)** — [abrir editor](https://superdealeer.github.io/garagem44k/studio.html), tema, catálogo, calendário de mercado, correio e painéis. Publique as regras atualizadas do Firestore para restringir os novos campos ao admin.

- **[Histórico completo de desenvolvimento](CHANGELOG.md#registro-historico-completo)** — diário das versões, sistemas criados e modificados, inventário do catálogo e artes, mapa dos módulos, economia e testes.
- **[Prompts de veículos, cores e cenários](PROMPTS-VEICULOS.md)** — modelos de prompt completos, fundos originais, recortes transparentes, variantes reais e capas cinematográficas, com apenas dois campos editáveis.
- [Notas da versão 3.9](CHANGELOG.md#registro-atualizacao-3-9) — variantes e trilhas de missões; contém as regras atuais de exibição.
- [Configuração Firebase](CONFIGURAR-FIREBASE.md) e [homologação histórica](CHANGELOG.md#registro-homologacao).


## Como testar
- Extraia a pasta e sirva pelo navegador: python -m http.server 8080; abra http://localhost:8080.
- Não abra o index.html diretamente pelo explorador de arquivos.
- Teste com duas contas de amigos, não com senhas pessoais reutilizadas.
- Execute npm test com Node.js 22 se quiser estudar/testar o código. Os testes não precisam instalar dependências.

## Organização
| Arquivo | Função |
|---|---|
| src/firebase-config.js | Configuração Web pública já preenchida |
| src/storage.js | Login, transações, sincronização, papéis, relógio compartilhado |
| src/domain-commands.js | Operações de domínio invocadas pelo controlador |
| src/shared-trade.js | Reserva de carro/dinheiro, aceite, reembolso e entrega |
| src/lottery.js | Sorteio de créditos virtuais |
| src/engine.js | Motor de compra, venda, leilões, funcionários, coleção, progresso |
| src/season.js / src/beta.js | Calendário, cotação, VIP, limites, ligas e eventos |
| src/catalog.js | 165 veículos e 17 colecionáveis, 105 concorrentes virtuais |
| src/views.js / src/beta-ui.js | Interface de jogador e administração |
| src/app.js | Navegação, toque, swipe, modais, comandos |
| src/negotiation.js / src/deal-ui.js | Perfis, teto, probabilidades, estoque |
| src/vehicle-cards.js / src/card-interactions.js | Cards giratórios e favoritos |
| firestore.rules | Isolamento de contas, regras de papéis e anúncios |
| assets/ | Imagens 3D ilustrativas WebP compartilhadas |
| tests/spark.test.js | Fluxo da edição Spark com transações em memória |

## Regras e limitações
- Contas comuns podem ler e gravar somente o próprio estado econômico; admin/GM têm permissões administrativas. Moderadores podem suspender/reativar contas conforme o papel.
- Uma conta manipulando o código no navegador pode alterar seu próprio estado, benefícios, estatísticas e os campos compartilhados do relógio. É uma decisão explícita desta edição para um grupo de confiança, não um motor antifraude. As regras não permitem que o usuário comum se atribua papel administrativo nem grave diretamente no patrimônio de outro usuário.
- Mercado, leilão e procura real: dinheiro/veículo reservado antes de publicar; aceites e lances persistidos por transação. A entrega/reembolso é aplicada na próxima sincronização da conta interessada. Limite de 20 reservas compartilhadas por jogador. Anúncios e ofertas não são respondidos por NPCs.
- VIP: 30 dias; cotas 50/50 ou 100/100. VIP de nível 1–3 pode ser ativado com pontos (350 por nova data civil de atividade) ou passe em pistões. Somente a compra de pistões abre WhatsApp; admin/GM fazem entrega manual autorizada. Não há pagamento nem entrega automática por WhatsApp.
- O relógio funciona com clientes ativos (pulso econômico a cada 60 segundos em aba visível e também quando há operações). Sem clientes conectados não há processamento em segundo plano. Na próxima conexão são recuperados eventos relevantes: validade, cotas, entregas elegíveis, leilões expirados, sorteio e corte do período atual. Não há garantia de executar todas as rodadas históricas perdidas enquanto ninguém está online.
- 31/12/2026 23h59 BRT: presentes VIP/CarPass, uma unidade independente por benefício; abertura geral 01/01/2027. A entrega materializa ao conectar; membro VIP que estava elegível no lançamento e voltou após expirar recebe conforme histórico. Não há entrega com o navegador de todos fechado.
- Divo Edição 2027 é um conceito fictício do jogo, preço-base R$ 125 milhões. A temporada tem 16 modelos/edições selecionados, não todos os lançamentos mundiais. As imagens são ilustrações, não fotos oficiais.
- Loteria a cada período de 12 horas, premiando com créditos virtuais 5–25% do fundo, sem compra necessária, sem dinheiro real, sorteio de confiança (não criptográfico).
- O projeto não implementa acesso por convite: qualquer pessoa que conheça a URL e consiga se autenticar pode criar conta se Authentication permitir. Compartilhe de forma privada; se precisar de restrição real, use lista de UIDs/convites em regras e console, a ser adaptada separadamente.

## Novidades da Spark 3.4

Carreira por XP, árvore de pesquisas, temporada de março, benefícios resgatáveis por pistões, contatos de megafone e administração ampliada. Consulte [docs/releases/ATUALIZACAO-3.4.md](CHANGELOG.md#registro-atualizacao-3-4).

## Novidades da Spark 3.3
- Preferência opcional por modelo específico, imagem do mesmo showroom e bônus de 4% a 15% aplicado ao valor negociado somente quando a unidade escolhida corresponde ao favorito.
- A venda exige uma unidade compatível do estoque, disponível e não reservada. Sem ela, a proposta fica na fila e o jogador pode consultar o mercado ou leilão.
- Mesa de negociação atualizada: seleção de exemplar, custo, bônus, chance, valor bruto, lucro e recebimento em dinheiro. Mantém IPVA, Super Venda, troca, contraproposta e conversa.
- Entrega de teste do Clube visível e executável pelo fluxo normal somente por administrador. GM mantém a entrega manual no painel; demais jogadores solicitam pelo WhatsApp.
- Nenhuma coleção, imagem nova, migração destrutiva ou serviço Firebase adicional. Consulte docs/releases/ATUALIZACAO-3.3.md.

## Testes
**Spark 4.3: 107/107 testes Node aprovados localmente**. Spark 4.2: 102/102 testes Node aprovados. Spark 4.1: 97/97 testes Node aprovados. Spark 4.0: 92/92 testes Node aprovados (88 anteriores + 4 novos). Spark 3.9: 88/88 testes Node aprovados na verificação do histórico de 25/12/2026. Na homologação histórica da Spark 3.3, 64 testes Node foram aprovados (56 anteriores + 8 sobre as melhorias). Naquela base foram executados também tests/browser-smoke.py (12 telas e o modal de negociação em 1440, 390 e 360 px, tutorial e flip), tests/firestore-emulator.mjs (SDK 12.6.0 e regras no emulador) e tests/browser-firebase.py (cadastro, compra, negociação com bônus, login móvel e reload pela interface). O projeto demo isolado foi usado nos testes de nuvem; nenhum dado de produção foi alterado. Os testes históricos com navegador e emuladores não equivalem a uma nova homologação autenticada da 3.9 no Firebase de produção. Consulte CHANGELOG.md.

Confira a documentação e o roteiro de testes antes de divulgar.

## Novidades da Spark 3.5

Catálogo dinâmico, lançamento programado, campanha de 10 peças, imagem otimizada no navegador, negociação contínua de 0 a 100%, variantes ocultas e loja corrigida. Veja [docs/releases/ATUALIZACAO-3.5.md](CHANGELOG.md#registro-atualizacao-3-5) para regras e verificação.

## Novidades da Spark 3.6

Editor de imagens principal e compacta, zoom e enquadramento, recorte transparente experimental, comunicados oficiais e artes de eventos distintas. Consulte [docs/releases/ATUALIZACAO-3.6.md](CHANGELOG.md#registro-atualizacao-3-6).

## Novidades da Spark 3.7

Estúdio de imagens para veículos e colecionáveis: artes originais exportáveis, recorte automático e pincel de transparência, seis cenários independentes e composição opcional. Categorias criadas pelo administrador, cadastro conjunto de variante e cenário selecionável em eventos/comunicados. Consulte [docs/releases/ATUALIZACAO-3.7.md](CHANGELOG.md#registro-atualizacao-3-7).

**Spark 3.8:** [notas da atualização](CHANGELOG.md#registro-atualizacao-3-8).

**Spark 3.9:** [Notas da atualização e guia de variantes](CHANGELOG.md#registro-atualizacao-3-9).

## Império 44K (5.0)
Consulte [docs/releases/ATUALIZACAO-5.0.md](CHANGELOG.md#registro-atualizacao-5-0) para regras, calendário, limites e homologação.

**6.1.0:** [Mega Patch — mobilidade, novas negociações e catálogo](CHANGELOG.md#registro-atualizacao-6-1).

- [Expansão de carreira 7.2 — localização dos sistemas e regras Firestore](CHANGELOG.md#registro-atualizacao-7-2)

## Manual do proprietário (7.5.7)

- [Guia para editar e manter o Garagem 44K](docs/GUIA-DO-PROPRIETARIO.md)
- [Log de alterações 7.5.7](CHANGELOG.md#registro-patch-7-5-7)

- [Cockpit 7.5.8 — manutenção e rollback](CHANGELOG.md#registro-cockpit-7-5-8)

- [7.6.1 — oficina, cotas e especializações](CHANGELOG.md#registro-patch-7-6-1)
- [7.6.0 — cockpit comercial, manutenção e fabricantes](CHANGELOG.md#registro-patch-7-6-0)

- [7.6.2 — rascunho e plano de homologação (não publicado)](CHANGELOG.md#registro-patch-7-6-2)

## Organização 7.6.3
- [Guia de edição do proprietário](docs/GUIA-DO-PROPRIETARIO.md)
- [Auditoria do patch e pendências](CHANGELOG.md#registro-patch-7-6-3)
- [Histórico de releases](CHANGELOG.md)
- Departamentos: `src/systems/`; catálogo: `src/catalog-data/`; visual: `src/presentation/`; homologação: `tests/`.

## 7.6.4 — Operação integrada
- [Histórico único das atualizações](CHANGELOG.md) e [mapa técnico dos módulos](docs/ARQUITETURA.md).
- Fluxo Fornecedores → 44K Log → Detran → cegonha própria → Garagem. O pátio protege veículos não liberados de vendas e outras operações.
- Esta versão preserva o ciclo de 48h da Bolsa, os serviços e benefícios anteriores e não exige Blaze.

## 7.6.5 — Banco Central, Bolsa e Sorteios
- Banco Central em tela própria, abas dedicadas, contas e estatísticas unificadas. Nova Bolsa competitiva e sorteios virtuais com jackpot e limites por jogador.
- **Antes de publicar:** aplicar `firestore.rules` desta versão no Firebase Console. As novas coleções e regras não são criadas pelo GitHub Pages. Testar com uma conta administradora e outra jogadora.
- O plano Spark continua; fechamento de sorteio exige sessão administrativa autorizada. Rodadas antigas da Bolsa permanecem resgatáveis. Consulte [histórico](CHANGELOG.md) e [arquitetura](docs/ARQUITETURA.md) para limites e decisões econômicas.

## 7.6.6 — Estabilidade do Banco Central e Sorteios
- Correção de corrida durante restauração da sessão; comunicação de horários e prêmios estimados no 44K News. Mantidas as regras de produção da 7.6.5 e compatibilidade de saves.

## 7.6.7 — Identidade da Bolsa e 44K News
- Identidade visual distinta para as sete empresas da Bolsa; aviso de sorteio não modal com prêmio baseado nos dados do jogo, arte do catálogo, horário, contagem e atalho.
- A apresentação fica em módulos próprios, não aumenta as leituras Firestore e não interfere com negociações. Regras da 7.6.5 continuam necessárias.

### Atualização 7.6.8 — Central administrativa
- Login: a pintura pendente é finalizada normalmente após recarregar o jogo (sem apagar a conta).
- **Administração > Economia e operação > Ciclos e horários globais:** configure as janelas do leilão, em intervalos de dez minutos. A Bolsa pode avançar sem acionistas, depois de publicar o arquivo `firestore.rules` 7.6.8 no Firebase (não é publicado pelo GitHub Pages). Se ainda não estiver atualizado, o avanço será recusado atomicamente. O login e as operações no calendário padrão não dependem dessa ativação.
- **Jogadores > Temporizadores de contas:** selecione a matriz/filial ou até 20 matrizes. Antecipe operações já contratadas de oficina, Detran, estágio pago do ferro-velho e pesquisa. A entrega logística permanece em Entregas.
- **Comunidade > Marcos:** etapas ativas editáveis. Mudanças na métrica/filtro reiniciam somente a contagem correspondente; resgates anteriores permanecem. Recompensas coletivas certificadas não são reemitidas.

### Atualização 7.7.0 — HUD e departamentos
- Menu único por departamento; os atalhos antigos continuam resolvendo para a nova localização.
- Minha Loja: estoque, coleção, favoritos, transporte, equipe e filiais; Garagem 3D e evolução em Perfil.
- Banco: IPVA por exemplar separado da importação e regularização do Detran; resgate de apreensão exige o IPVA quitado no Banco.
- Oficina & Pintura: consertos, limpeza, tuning, pintura e serviços pendentes. Casa de Leilões: criação individual, coleções, galpões e histórico.
- Sem mudanças no formato de conta ou novas regras obrigatórias do Firestore para este patch.

### Atualização 7.7.1 — Navegação contínua

Submenus em uma linha, com toque, roda e arraste no mouse. Comunicados de eventos são exibidos em Campanhas, e podem ser gerenciados em Administração → Eventos. O comunicado de teste Fim de Ano Milionário fica oculto e é removido por transação administrativa na próxima sessão de administrador.

### Atualização 8.0.1 — Performance

O mercado e a garagem usam páginas reais. Compras repetitivas de peças e bilhetes são agrupadas; o carrinho tem autorização de compra parcial. A emissão múltipla de bilhetes em uma única transação requer publicar `firestore.rules` deste patch. Enquanto as regras antigas estiverem ativas, a fila continua funcional por emissão individual com recibos. O painel Desempenho da sessão apresenta contadores locais, não faturamento real.

### Versão 8.0.2 — Motor de Performance

Veja [organização do Firestore e edição pelo console](docs/FIRESTORE-8.0.2.md).

### 8.0.3 — Armazenamento modular

[Guia de ativação e edição do Firestore](docs/FIRESTORE-8.0.3.md).

### 8.0.4 — Catálogo e logística
[Regras de taxonomia, estoque compartilhado e administração](docs/CATALOGO-8.0.4.md).
