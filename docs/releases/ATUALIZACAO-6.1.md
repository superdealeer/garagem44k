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
