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
