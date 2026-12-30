# Garagem 44K — 6.0 Final de 2026

[Checklist da atualização final e instruções de configuração](docs/releases/ATUALIZACAO-6.0.md)

# Garagem 44K — Natal · Spark 4.3

Edição de estudo para um grupo pequeno de amigos. Usa exclusivamente **Firebase Authentication e Cloud Firestore**. O aplicativo Web já está configurado para o projeto público Web garagem44k fornecido pelo proprietário. Não utiliza Cloud Functions, Cloud Scheduler, Admin SDK, Storage ou dependências npm de backend. Os módulos Firebase Web 12.6.0 são distribuídos localmente, com licença e cabeçalhos originais, para não depender de uma CDN externa durante o login.

**Se já utiliza uma versão anterior**, mantenha o banco e as contas existentes. Para o Studio e o correio da Spark 4.0, publique as regras atualizadas do Firestore incluídas neste arquivo. Em uma instalação nova, habilite também Authentication por e-mail/senha. Veja CONFIGURAR-FIREBASE.md. As regras da Beta 3.0 bloqueavam toda escrita do cliente e são incompatíveis com esta edição.

## Documentação do projeto

- **[Notas da Spark 4.3 — Aurora legível](docs/releases/ATUALIZACAO-4.3.md)** — contraste, gesto estável e negociação com entrada.
- **[Notas da Spark 4.2 — Mobile](docs/releases/ATUALIZACAO-4.2.md)** — filtros retráteis, navegação compacta, paginação e carregamento sob demanda.

- **[Notas da Spark 4.1 — Natal](docs/releases/ATUALIZACAO-4.1.md)** — compras rápidas, variantes, cegonha, taxas, administração e novo visual.

- **[Studio 44K: manual do editor](STUDIO-44K.md)** — [abrir editor](https://superdealeer.github.io/garagem44k/studio.html), tema, catálogo, calendário de mercado, correio e painéis. Publique as regras atualizadas do Firestore para restringir os novos campos ao admin.

- **[Histórico completo de desenvolvimento](HISTORICO-COMPLETO.md)** — diário das versões, sistemas criados e modificados, inventário do catálogo e artes, mapa dos módulos, economia e testes.
- **[Prompts de veículos, cores e cenários](PROMPTS-VEICULOS.md)** — modelos de prompt completos, fundos originais, recortes transparentes, variantes reais e capas cinematográficas, com apenas dois campos editáveis.
- [Notas da versão 3.9](docs/releases/ATUALIZACAO-3.9.md) — variantes e trilhas de missões; contém as regras atuais de exibição.
- [Configuração Firebase](CONFIGURAR-FIREBASE.md) e [homologação histórica](HOMOLOGACAO.md).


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

Carreira por XP, árvore de pesquisas, temporada de março, benefícios resgatáveis por pistões, contatos de megafone e administração ampliada. Consulte [docs/releases/ATUALIZACAO-3.4.md](docs/releases/ATUALIZACAO-3.4.md).

## Novidades da Spark 3.3
- Preferência opcional por modelo específico, imagem do mesmo showroom e bônus de 4% a 15% aplicado ao valor negociado somente quando a unidade escolhida corresponde ao favorito.
- A venda exige uma unidade compatível do estoque, disponível e não reservada. Sem ela, a proposta fica na fila e o jogador pode consultar o mercado ou leilão.
- Mesa de negociação atualizada: seleção de exemplar, custo, bônus, chance, valor bruto, lucro e recebimento em dinheiro. Mantém IPVA, Super Venda, troca, contraproposta e conversa.
- Entrega de teste do Clube visível e executável pelo fluxo normal somente por administrador. GM mantém a entrega manual no painel; demais jogadores solicitam pelo WhatsApp.
- Nenhuma coleção, imagem nova, migração destrutiva ou serviço Firebase adicional. Consulte docs/releases/ATUALIZACAO-3.3.md.

## Testes
**Spark 4.3: 107/107 testes Node aprovados localmente**. Spark 4.2: 102/102 testes Node aprovados. Spark 4.1: 97/97 testes Node aprovados. Spark 4.0: 92/92 testes Node aprovados (88 anteriores + 4 novos). Spark 3.9: 88/88 testes Node aprovados na verificação do histórico de 25/12/2026. Na homologação histórica da Spark 3.3, 64 testes Node foram aprovados (56 anteriores + 8 sobre as melhorias). Naquela base foram executados também tests/browser-smoke.py (12 telas e o modal de negociação em 1440, 390 e 360 px, tutorial e flip), tests/firestore-emulator.mjs (SDK 12.6.0 e regras no emulador) e tests/browser-firebase.py (cadastro, compra, negociação com bônus, login móvel e reload pela interface). O projeto demo isolado foi usado nos testes de nuvem; nenhum dado de produção foi alterado. Os testes históricos com navegador e emuladores não equivalem a uma nova homologação autenticada da 3.9 no Firebase de produção. Consulte HOMOLOGACAO.md.

Confira a documentação e o roteiro de testes antes de divulgar.

## Novidades da Spark 3.5

Catálogo dinâmico, lançamento programado, campanha de 10 peças, imagem otimizada no navegador, negociação contínua de 0 a 100%, variantes ocultas e loja corrigida. Veja [docs/releases/ATUALIZACAO-3.5.md](docs/releases/ATUALIZACAO-3.5.md) para regras e verificação.

## Novidades da Spark 3.6

Editor de imagens principal e compacta, zoom e enquadramento, recorte transparente experimental, comunicados oficiais e artes de eventos distintas. Consulte [docs/releases/ATUALIZACAO-3.6.md](docs/releases/ATUALIZACAO-3.6.md).

## Novidades da Spark 3.7

Estúdio de imagens para veículos e colecionáveis: artes originais exportáveis, recorte automático e pincel de transparência, seis cenários independentes e composição opcional. Categorias criadas pelo administrador, cadastro conjunto de variante e cenário selecionável em eventos/comunicados. Consulte [docs/releases/ATUALIZACAO-3.7.md](docs/releases/ATUALIZACAO-3.7.md).

**Spark 3.8:** [notas da atualização](docs/releases/ATUALIZACAO-3.8.md).

**Spark 3.9:** [Notas da atualização e guia de variantes](docs/releases/ATUALIZACAO-3.9.md).

## Império 44K (5.0)
Consulte [docs/releases/ATUALIZACAO-5.0.md](docs/releases/ATUALIZACAO-5.0.md) para regras, calendário, limites e homologação.

**6.1.0:** [Mega Patch — mobilidade, novas negociações e catálogo](docs/releases/ATUALIZACAO-6.1.md).

- [Expansão de carreira 7.2 — localização dos sistemas e regras Firestore](docs/releases/ATUALIZACAO-7.2.md)

## Manual do proprietário (7.5.7)

- [Guia para editar e manter o Garagem 44K](docs/GUIA-DO-PROPRIETARIO.md)
- [Log de alterações 7.5.7](docs/PATCH-7.5.7.md)

- [Cockpit 7.5.8 — manutenção e rollback](docs/COCKPIT-7.5.8.md)

- [7.6.1 — oficina, cotas e especializações](docs/PATCH-7.6.1.md)
- [7.6.0 — cockpit comercial, manutenção e fabricantes](docs/PATCH-7.6.0.md)

- [7.6.2 — rascunho e plano de homologação (não publicado)](docs/PATCH-7.6.2.md)

## Organização 7.6.3
- [Guia de edição do proprietário](docs/GUIA-DO-PROPRIETARIO.md)
- [Auditoria do patch e pendências](docs/PATCH-7.6.3.md)
- [Histórico de releases](docs/releases/)
- Departamentos: `src/systems/`; catálogo: `src/catalog-data/`; visual: `src/presentation/`; homologação: `tests/`.
