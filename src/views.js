/* Telas sem regras de negócio: recebem estado já validado pelo motor. */
import {
  cars,
  collectibles,
  getItem,
  divisions,
  getDivision,
  staffCatalog,
  packs,
} from "./catalog.js";
import {
  worth,
  nextBid,
  eventList,
  rewardFor,
  chance,
  REWARD_PAGES,
  REWARD_PER_PAGE,
  MAX_REWARD_LEVEL,
  reservedSlots,
  adPlans,
} from "./engine.js";
import {
  esc,
  BRL,
  num,
  compact,
  clock,
  btn,
  img,
  tag,
  stat,
  head,
  empty,
  progress,
  carCard,
  rankBadge,
  avatar,
  imageCredit,
  itemLine,
} from "./ui.js";
export const nav = [
  ["sales", "↗", "Vendas"],
  ["chat", "◉", "Connect"],
  ["market", "▦", "Mercado"],
  ["auctions", "⚒", "Leilão"],
  ["store", "▤", "Minha loja"],
  ["rank", "▥", "Ranking"],
  ["events", "◈", "Eventos"],
  ["club", "✦", "Clube 44K"],
  ["rewards", "♜", "Prêmios"],
  ["profile", "◎", "Perfil"],
];
export function landing() {
  return (
    '<main class="landing"><header class="landing-header"><a class="brand" href="./"><span class="logo">44</span><span>GARAGEM <b>44K</b><small>SIMULADOR AUTOMOTIVO</small></span></a><button class="btn outline" data-action="login">Entrar na minha conta ↗</button></header><section class="landing-hero"><div class="landing-text"><div class="eyebrow orange"><i class="live-dot"></i> SEU PRÓXIMO NEGÓCIO COMEÇA AQUI</div><h1>De uma vaga<br>ao seu <em>império.</em></h1><p>Compre, negocie e venda carros reais em uma economia simulada. Monte sua concessionária, encontre oportunidades e conquiste seu lugar entre os maiores.</p><div class="landing-actions">' +
    btn("Começar minha garagem  →", "start", "", "primary large") +
    btn("Já tenho uma conta", "login", "", "outline large") +
    '</div><div class="landing-metrics"><div><strong>' + cars.length + '</strong><small>modelos reais</small></div><div><strong>20</strong><small>lojas rivais NPC</small></div><div><strong>R$ 125 mil</strong><small>capital inicial</small></div></div></div><div class="landing-image"><div class="image-note"><span class="live-dot"></span> SEÇÃO DE TESTES · SEM DINHEIRO REAL</div></div></section><section class="landing-footer"><div><h3>Laboratório de negociação</h3><p>Aceite e dispense propostas com um gesto.</p></div><div><h3>Mercado dinâmico</h3><p>Veículos, troca, leilão e peças de coleção.</p></div><div><h3>Seu próprio ritmo</h3><p>Jogue contra NPCs e evolua em 6 divisões.</p></div></section><footer class="landing-end">GARAGEM 44K <span>Projeto independente de estudo • todos os valores e compras são simulados.</span><span>Arte conceitual 3D · Garagem 44K</span></footer></main>'
  );
}
const intro = [
  [
    "NEGÓCIOS",
    "Você escolhe a oportunidade.",
    "Arraste os cartões para a esquerda para recusar ou para a direita para iniciar uma conversa. Cada cliente tem um orçamento e uma intenção diferentes.",
    "v11",
  ],
  [
    "NEGOCIAÇÃO",
    "O risco faz parte do jogo.",
    "Ofertas agressivas podem aumentar sua margem ou afastar o cliente. Ajuste valores, aceite trocas e veja a chance de fechamento mudar.",
    "v12",
  ],
  [
    "PRIMEIRO CAPITAL",
    "R$ 125.000 para começar.",
    "Além do caixa inicial, sua loja recebe dois veículos usados. Aprenda a negociar sem criar uma conta; depois, registre seu progresso.",
    "v24",
  ],
];
export function onboarding(step) {
  const x = intro[step],
    c = getItem(x[3]);
  return (
    '<main class="intro"><header>' +
    btn("← Voltar", "intro-back", "", "outline") +
    '<a class="brand"><span class="logo">44</span> GARAGEM 44K</a><span class="muted">0' +
    (step + 1) +
    ' / 03</span></header><div class="intro-grid"><div><div class="eyebrow orange">' +
    x[0] +
    "</div><h1>" +
    x[1] +
    "</h1><p>" +
    x[2] +
    '</p><div class="steps">' +
    intro
      .map((_, i) => '<i class="' + (i <= step ? "active" : "") + '"></i>')
      .join("") +
    "</div>" +
    btn(
      step === 2 ? "Abrir minha concessionária →" : "Continuar →",
      "intro-next",
      "",
      "primary large",
    ) +
    '</div><div class="intro-card">' +
    img(c) +
    "<div><span>" +
    x[0] +
    "</span><h3>" +
    esc(c.brand + " " + c.model) +
    "</h3><strong>" +
    compact(c.price) +
    "</strong></div></div></div></main>"
  );
}
export function shell(s, page, body, mode, user, guide) {
  const chatCount = s.chat.filter((c) => c.status === "open").length;
  return (
    '<div class="app-shell"><aside class="sidebar"><button class="brand side-brand" data-action="nav" data-page="sales"><span class="logo">44</span><span>GARAGEM <b>44K</b><small>CONCESSIONÁRIA SIMULADA</small></span></button><div class="side-section">GERENCIAMENTO</div><nav>' +
    nav
      .map(
        ([key, icon, label], i) =>
          (i === 5 ? '<div class="side-section">PROGRESSÃO</div>' : "") +
          '<button class="nav-item ' +
          (page === key ? "active" : "") +
          '" data-action="nav" data-page="' +
          key +
          '"><span class="nav-icon">' +
          icon +
          "</span>" +
          label +
          (key === "chat" && chatCount
            ? '<span class="count">' + chatCount + "</span>"
            : "") +
          "</button>",
      )
      .join("") +
    '</nav><div class="side-bottom"><div class="side-division">' +
    rankBadge(s.score) +
    "<b>" +
    num(s.score) +
    " pts</b>" +
    progress(s.score, divisions.find((d) => d.min > s.score)?.min || 15000) +
    '</div><button class="account-row" data-action="nav" data-page="profile">' +
    avatar(s.name) +
    "<span><strong>" +
    esc(s.name) +
    "</strong><small>" +
    (user ? "Conta registrada" : "Sessão visitante") +
    '</small></span><span>›</span></button></div></aside><section class="workspace"><header class="topbar"><button class="mobile-menu" data-action="toggle-menu" aria-label="Abrir menu">☰</button><div class="breadcrumb">Minha garagem <span>/</span> ' +
    nav.find((n) => n[0] === page)?.[2] +
    '</div><div class="top-balances"><div><small>CAIXA DISPONÍVEL</small><strong id="top-cash">' +
    BRL(s.cash) +
    "</strong></div><div><small>PISTÕES</small><strong>◉ " +
    num(s.pistons) +
    "</strong></div><div><small>FRAGMENTOS</small><strong>◆ " +
    num(s.fragments) +
    '</strong></div></div><button class="btn outline small desktop-only" data-action="nav" data-page="club">✦ Benefícios</button><span class="mode-pill"><i class="live-dot"></i> ' +
    (mode === "firebase" ? "Nuvem" : "Estudo local") +
    '</span></header><main class="content">' +
    body +
    "</main></section>" +
    guide +
    "</div>"
  );
}
export function sales(s) {
  const p = s.proposals[0],
    c = p && getItem(p.modelId),
    recent = s.news.slice(0, 4);
  return (
    head(
      "Central de vendas",
      "As melhores oportunidades da sua concessionária, em tempo real.",
      btn("↻ Novas propostas", "refresh-proposals", "", "outline"),
    ) +
    '<div class="stat-grid">' +
    stat("Saldo da loja", BRL(s.cash), "Disponível para negociar", "accent") +
    stat(
      "Patrimônio",
      compact(worth(s)),
      s.inventory.length + " veículos em estoque",
    ) +
    stat(
      "Vendas realizadas",
      num(s.sales),
      "Margem acumulada: " + compact(s.profit),
    ) +
    stat("Reputação", num(s.score) + " pts", getDivision(s.score).name) +
    '</div><div class="sales-layout"><section class="panel proposal-panel"><div class="panel-head"><div><div class="eyebrow">FILA DE NEGÓCIOS</div><h2>Proposta de cliente</h2></div>' +
    tag(s.proposals.length + " na fila", "orange-tag") +
    "</div>" +
    (p
      ? '<div class="swipe-stage"><div class="swipe-ghost"></div><article class="swipe-card" id="swipe-card" data-id="' +
        p.id +
        '" tabindex="0" aria-label="Arraste para a esquerda para dispensar, direita para atender."><div class="swipe-stamp" id="swipe-stamp"></div><div class="proposal-top">' +
        avatar(p.name) +
        "<div><strong>" +
        esc(p.name) +
        "</strong><small>Cliente " +
        esc(p.style) +
        "</small></div>" +
        tag(p.type === "sell" ? "Quer comprar" : "Quer vender", "") +
        '</div><div class="proposal-photo">' +
        img(c) +
        '</div><div class="proposal-meta"><div><small>' +
        esc(c.brand) +
        " · " +
        c.year +
        "</small><h2>" +
        esc(c.model) +
        "</h2></div><strong>" +
        compact(p.target) +
        '</strong></div><div class="proposal-spec"><div><small>CONDIÇÃO</small><b>' +
        p.condition +
        "%</b></div><div><small>NEGÓCIO</small><b>" +
        (p.tradeId ? "Aceita troca" : "À vista") +
        "</b></div><div><small>MODELO</small><b>" +
        c.power +
        ' cv</b></div></div></article></div><div class="swipe-controls"><button class="round reject" data-action="reject" data-id="' +
        p.id +
        '" title="Dispensar">×</button><small>← Dispense &nbsp; · &nbsp; Atenda →</small><button class="round accept" data-action="accept" data-id="' +
        p.id +
        '" title="Atender">✓</button></div><p class="muted center small-text">Arraste o cartão ou use as setas do teclado.</p>'
      : empty("Sem propostas", "Atualize a fila para encontrar compradores.")) +
    '</section><aside class="sales-aside"><section class="panel"><div class="panel-head"><h2>Seus próximos passos</h2></div><button class="quick" data-action="nav" data-page="market"><span class="quick-icon">▦</span><div><strong>Buscar estoque</strong><small>' +
    s.inventory.length +
    " / " +
    s.capacity +
    ' vagas utilizadas</small></div><span>›</span></button><button class="quick" data-action="nav" data-page="chat"><span class="quick-icon">◉</span><div><strong>Negociações</strong><small>' +
    s.chat.filter((c) => c.status === "open").length +
    ' conversas abertas</small></div><span>›</span></button><button class="quick" data-action="nav" data-page="auctions"><span class="quick-icon">⚒</span><div><strong>Leilão ao vivo</strong><small>' +
    s.auctions.filter((a) => !a.settled).length +
    ' lotes ativos</small></div><span>›</span></button></section><section class="panel"><div class="panel-head"><h2>Atividade do mercado</h2><span class="live-label"><i class="live-dot"></i> NPC</span></div>' +
    (recent.length
      ? recent
          .map(
            (n) =>
              '<div class="activity">' +
              avatar(n.name) +
              "<div><strong>" +
              esc(n.name) +
              "</strong><small>" +
              esc(n.text) +
              "</small></div></div>",
          )
          .join("")
      : '<p class="muted">As lojas rivais começam a negociar em instantes.</p>') +
    "</section></aside></div>"
  );
}
export function chats(s, selected, tab = "messages") {
  if (tab !== "messages") return socialBrowser(s, tab);
  let list = s.chat,
    c = list.find((x) => x.id === selected) || list[0],
    car = c && getItem(c.modelId);
  return (
    head(
      "44K Connect",
      "Seu navegador interno de negócios, clientes e classificados.",
    ) + connectTabs("messages") +
    (c
      ? '<div class="chat-layout panel"><div class="chat-list"><h3>Caixa de entrada <span>' +
        list.filter((x) => x.status === "open").length +
        "</span></h3>" +
        list
          .map(
            (x) =>
              '<button class="chat-item ' +
              (x.id === c.id ? "selected" : "") +
              '" data-action="select-chat" data-id="' +
              x.id +
              '">' +
              avatar(x.name) +
              "<div><strong>" +
              esc(x.name) +
              "</strong><small>" +
              esc(getItem(x.modelId).model) +
              "</small></div>" +
              tag(
                x.status === "open"
                  ? "Aberto"
                  : x.status === "done"
                    ? "Fechado"
                    : "Encerrado",
                x.status === "done" ? "good" : "",
              ) +
              "</button>",
          )
          .join("") +
        '</div><div class="chat-main"><header class="chat-header">' +
        avatar(c.name) +
        "<div><h2>" +
        esc(c.name) +
        "</h2><small>" +
        esc(c.style) +
        " · " +
        (c.type === "sell" ? "Comprador" : "Vendedor") +
        "</small></div>" + btn("Ver perfil","contact-profile",'data-id="'+c.id+'"',"outline small") +
        tag(
          c.status === "open"
            ? "Negociando"
            : c.status === "done"
              ? "Negócio concluído"
              : "Encerrado",
          "orange-tag",
        ) +
        '</header><div class="chat-car">' +
        img(car) +
        "<div><small>" +
        esc(car.brand) +
        " · " +
        car.year +
        "</small><h3>" +
        esc(car.model) +
        "</h3><small>Condição: " +
        c.condition +
        "%</small></div><strong>" +
        compact(c.offer) +
        '</strong></div><div class="messages" id="messages">' +
        c.messages
          .map(
            (m) =>
              '<div class="message ' + m.by + '">' + esc(m.text) + "</div>",
          )
          .join("") +
        "</div>" +
        (c.status === "open"
          ? '<form id="chat-form" class="chat-compose"><input name="message" placeholder="Escreva ao cliente…" maxlength="300" autocomplete="off"><button class="btn outline" type="submit">Enviar</button></form>'
          : "") +
        '</div><aside class="negotiate"><div class="eyebrow">MESA DE NEGOCIAÇÃO</div><h2>Sua oferta</h2><p class="muted">' +
        (c.type === "sell"
          ? "Valor total de venda"
          : "Valor total de aquisição") +
        "</p>" +
        (c.status === "open"
          ? '<label>Valor (R$)<input id="offer-input" type="number" min="1" max="' +
            car.price * 15 +
            '" step="100" value="' +
            c.offer +
            '"></label><input id="offer-slider" type="range" min="' +
            Math.max(100, Math.round(car.price * 0.6)) +
            '" max="' +
            Math.round(car.price * 1.6) +
            '" step="100" value="' +
            c.offer +
            '"><div class="chance"><strong id="chance-value">' +
            chance(c, c.offer) +
            '%</strong><small>Probabilidade estimada</small></div><p class="muted">O preço, a margem e o perfil do cliente influenciam a resposta.</p>' +
            (c.tradeId
              ? '<label class="check"><input type="checkbox" id="trade-check" ' +
                (c.trade ? "checked" : "") +
                "> Aceitar troca: " +
                esc(getItem(c.tradeId).model) +
                " (" +
                compact(c.tradeValue) +
                ")</label>"
              : "") +
            btn(
              "Enviar contraproposta",
              "negotiate",
              'data-id="' + c.id + '"',
              "primary",
            ) +
            btn(
              "Aceitar valor do cliente",
              "accept-price",
              'data-id="' + c.id + '"',
              "outline",
            ) +
            btn(
              "Encerrar conversa",
              "close-chat",
              'data-id="' + c.id + '"',
              "ghost",
            )
          : '<div class="status-block">' +
            (c.status === "done"
              ? "✓ Negócio finalizado. O caixa e estoque foram atualizados."
              : "A conversa foi encerrada.") +
            "</div>" +
            btn("Voltar às vendas", "nav", 'data-page="sales"', "primary")) +
        "</aside></div>"
      : empty(
          "Nenhuma negociação",
          "Atenda uma proposta da Central de vendas para iniciar.",
          btn("Buscar propostas", "nav", 'data-page="sales"', "primary"),
        ))
  );
}
export function market(s, tab, filter, query, page) {
  const tabs = [
    ["all", "Mercado"],
    ["stock", "Estoque (" + s.inventory.length + ")"],
    ["pass", "CarPass"],
    ["vip", "VIP Platinum"],
    ["fragments", "Fragmentos"],
    ["upcoming", "Em breve"],
  ];
  let top =
    head(
      "Mercado de veículos",
      "Encontre o próximo ativo da sua concessionária.",
      btn("Ver meu estoque", "market-tab", 'data-tab="stock"', "outline"),
    ) +
    '<div class="tabs">' +
    tabs
      .map(([id, label]) =>
        btn(
          label,
          "market-tab",
          'data-tab="' + id + '"',
          tab === id ? "active" : "ghost",
        ),
      )
      .join("") +
    "</div>";
  if (tab === "stock") {
    return (
      top +
      '<div class="panel summary-strip"><div><small>Capacidade</small><h2>' +
      (s.inventory.length + reservedSlots(s)) +
      " / " +
      s.capacity +
      "</h2><small>" +
      reservedSlots(s) +
      " em leilão / reserva</small></div>" +
      progress(s.inventory.length + reservedSlots(s), s.capacity) +
      btn("Expandir loja", "upgrade", "", "outline") +
      "</div>" +
      (s.inventory.length
        ? '<div class="car-grid">' +
          s.inventory
            .map((u) => {
              const c = getItem(u.modelId);
              return carCard(
                c,
                '<div class="condition">' +
                  progress(u.condition, 100) +
                  "<small>" +
                  u.condition +
                  "% · Custo " +
                  compact(u.cost) +
                  "</small></div>",
                '<div class="button-stack">' +
                  btn(
                    c.category==="Supercoleção"?"Vender só pelo chat":"Anunciar para leilão",
                    c.category==="Supercoleção"?"advertise":"list-auction",
                    'data-id="' + u.id + '"',
                    "outline",
                  ) + (c.category==="Supercoleção" ? "" : btn("Anunciar no Connect","advertise",'data-id="'+u.id+'"',"primary small")) +
                  btn(
                    "Preparar veículo",
                    "repair",
                    'data-id="' + u.id + '"',
                    "ghost",
                  ) +
                  "</div>",
              );
            })
            .join("") +
          "</div>"
        : empty("Estoque vazio", "Compre um veículo no mercado."))
    );
  }
  let data = cars.filter((c) =>
    tab === "all"
      ? !["CarPass", "Fragmentos", "Leilão", "Coleção", "Em breve", "VIP", "Supercoleção"].includes(
          c.category,
        )
      : tab === "pass"
        ? c.category === "CarPass"
        : tab === "fragments"
          ? c.category === "Fragmentos"
          : tab === "vip" ? c.category === "VIP" : c.category === "Em breve",
  );
  let options = [
    "Todas",
    "Populares",
    "Clássicos",
    "Sedãs e hatches",
    "SUVs e picapes",
    "Luxo",
    "Esportivos",
  ];
  if (tab === "all" && filter !== "Todas")
    data = data.filter((c) => c.category === filter);
  if (query)
    data = data.filter((c) =>
      (c.brand + " " + c.model + " " + c.year)
        .toLowerCase()
        .includes(query.toLowerCase()),
    );
  if(tab==="pass" || tab==="fragments") data.sort((a,b)=>Number(!!b.media.render)-Number(!!a.media.render));
  const count = data.length,
    pages = Math.max(1, Math.ceil(count / 12));
  page = Math.min(page, pages);
  let visible = data.slice((page - 1) * 12, page * 12);
  if (tab === "pass")
    top +=
      '<div class="promo-banner"><div><div class="eyebrow orange">TEMPORADA 01 · ACESSO ESPECIAL</div><h2>CarPass 44K</h2><p>Receba gratuitamente uma unidade de cada veículo CarPass atual e futuro. Os bônus são únicos por modelo.</p>' +
      btn(
        s.pass ? "CarPass ativo" : "Ativar passe simulado",
        "pack",
        'data-id="pass"',
        "primary",
      ) +
      "</div>" +
      img(cars.find(c=>c.category==="CarPass"&&c.media.render) || getItem("v31")) +
      "</div>";
  if (tab === "vip") top += '<div class="promo-banner vip-banner"><div><div class="eyebrow orange">VIP PLATINUM</div><h2>Seleção de acesso restrito</h2><p>Compra direta exclusiva: não-VIP pode encontrar esses carros no leilão.</p>' + btn(s.vip?"VIP ativo":"Ativar VIP simulado","pack",'data-id="vip"',"primary") + '</div>' + img(cars.find(c=>c.category==="VIP")) + "</div>";
  if (tab === "fragments")
    top +=
      '<div class="promo-banner"><div><div class="eyebrow orange">COLEÇÃO RARA</div><h2>Supercarros por fragmentos</h2><p>Seu saldo: ' +
      s.fragments +
      " fragmentos. Troque por veículos exclusivos.</p>" +
      btn("Obter fragmentos", "nav", 'data-page="club"', "primary") +
      "</div>" +
      img(cars.find(c=>c.custom) || getItem("v34")) +
      "</div>";
  return (
    top +
    '<div class="market-controls"><input class="search" id="market-search" placeholder="Buscar por marca, modelo, ano..." value="' +
    esc(query) +
    '"><select id="market-filter" ' +
    (tab !== "all" ? "disabled" : "") +
    ">" +
    options
      .map(
        (o) =>
          "<option " + (filter === o ? "selected" : "") + ">" + o + "</option>",
      )
      .join("") +
    '</select><span class="muted">' +
    count +
    ' veículos</span></div><div class="car-grid">' +
    visible
      .map((c) =>
        carCard(
          c,
          '<div class="car-spec"><span>' +
            c.seats +
            " lugares</span><span>" +
            esc(c.transmission) +
            "</span></div>",
          btn(
            tab === "upcoming"
              ? "Em breve"
              : tab === "pass" && !s.pass
                ? "Desbloquear CarPass"
                : tab === "vip" && !s.vip ? "Ativar VIP"
                : tab === "fragments"
                  ? "Resgatar · " + c.fragments + " ◆"
                  : tab==="pass" && s.passGrants.includes(c.id) ? "Comprar outra unidade" : "Comprar veículo",
            tab === "upcoming"
              ? "detail"
              : tab === "pass" && !s.pass
                ? "pack"
                : tab === "vip" && !s.vip ? "pack"
                : "buy",
            'data-id="' + (tab === "pass" && !s.pass ? "pass" : tab === "vip" && !s.vip ? "vip" : c.id) + '"',
            tab === "upcoming" ? "outline" : "primary",
          ),
          tab === "fragments" ? tag(c.fragments + " ◆", "orange-tag") : tab==="pass" && s.passGrants.includes(c.id) ? tag("Presente entregue","good") : "",
        ),
      )
      .join("") +
    "</div>" +
    (count
      ? '<div class="pagination">' +
        btn(
          "←",
          "market-page",
          'data-page="' + Math.max(1, page - 1) + '"',
          "outline",
        ) +
        "<span>Página " +
        page +
        " de " +
        pages +
        "</span>" +
        btn(
          "→",
          "market-page",
          'data-page="' + Math.min(pages, page + 1) + '"',
          "outline",
        ) +
        "</div>"
      : empty(
          "Nenhum modelo encontrado",
          "Altere os filtros para ver mais veículos.",
        ))
  );
}
export function auctions(s, tab) {
  let list = s.auctions.filter((a) =>
    tab === "ended"
      ? a.settled
      : tab === "mine"
        ? a.seller === "player" || a.leader === "player"
        : tab === "super" ? !a.settled && getItem(a.modelId).category==="Supercoleção" : tab === "vip" ? !a.settled && getItem(a.modelId).category==="VIP" : !a.settled,
  );
  return (
    head(
      "Leilão ao vivo",
      "Lotes exclusivos e veículos de lojistas. Disputas de 80% a 1.500% do valor-base.",
      btn(
        "Anunciar meu veículo",
        "market-tab-go",
        'data-tab="stock"',
        "primary",
      ),
    ) +
    '<div class="tabs">' +
    [
      ["active", "Ativos"],
      ["super", "Supercoleção"],
      ["vip", "VIP"],
      ["mine", "Meus lotes e lances"],
      ["ended", "Encerrados"],
    ]
      .map(([i, l]) =>
        btn(
          l,
          "auction-tab",
          'data-tab="' + i + '"',
          tab === i ? "active" : "ghost",
        ),
      )
      .join("") +
    '</div><div class="car-grid auction-grid">' +
    list
      .map((a) => {
        const c = getItem(a.modelId);
        return (
          '<article class="car-card auction-card"><button class="photo-btn" data-action="detail" data-id="' +
          c.id +
          '">' +
          img(c) +
          tag(
            c.category === "Leilão" ? "Edição exclusiva" : c.category,
            "orange-tag",
          ) +
          '</button><div class="car-body"><div class="eyebrow">' +
          esc(c.brand) +
          " · " +
          c.year +
          "</div><h3>" +
          esc(c.model) +
          '</h3><div class="auction-meta"><span class="live-label"><i class="live-dot"></i> ' +
          (a.settled
            ? "Encerrado"
            : '<span data-countdown="' +
              a.ends +
              '">' +
              clock(a.ends - Date.now()) +
              "</span>") +
          "</span><span>" +
          a.bids.length +
          " lances</span></div><small>Vendedor: " +
          esc(a.seller === "player" ? s.name : a.seller) +
          '</small><div class="car-price"><div><small>Lance atual</small><strong>' +
          compact(a.bid) +
          "</strong></div>" +
          tag(Math.round((a.bid / a.base) * 100) + "% base", "orange-tag") +
          '</div><small class="muted">Líder: ' +
          esc(a.leader === "player" ? s.name : a.leader || "Sem lances") +
          "</small>" +
          btn(
            a.settled
              ? "Ver resultado"
              : a.seller === "player"
                ? "Acompanhar"
                : "Ver lote e dar lance",
            "auction-detail",
            'data-id="' + a.id + '"',
            a.settled || a.seller === "player" ? "outline" : "primary",
          ) +
          "</div></article>"
        );
      })
      .join("") +
    "</div>" +
    (list.length
      ? ""
      : empty(
          "Nenhum lote nesta categoria",
          "Novos lotes aparecem durante a simulação.",
        ))
  );
}
export function store(s, tab) {
  const tabs = [
    ["summary", "Visão geral"],
    ["staff", "Funcionários"],
    ["bills", "Contas a pagar"],
    ["ledger", "Extrato"],
  ];
  let top =
    head(
      "Minha concessionária",
      "Administre caixa, patrimônio, operação e equipe.",
      btn(
        "Expandir nível " + s.level + " → " + (s.level + 1),
        "upgrade",
        "",
        "primary",
      ),
    ) +
    '<div class="tabs">' +
    tabs
      .map(([i, l]) =>
        btn(
          l,
          "store-tab",
          'data-tab="' + i + '"',
          tab === i ? "active" : "ghost",
        ),
      )
      .join("") +
    "</div>";
  if (tab === "staff")
    return (
      top +
      '<div class="feature-grid">' +
      staffCatalog
        .map(
          (f) =>
            '<article class="panel employee"><div class="employee-icon">◉</div><h2>' +
            f.name +
            "</h2><p>" +
            f.desc +
            '</p><div class="split"><span>Contratação</span><b>' +
            BRL(f.fee) +
            '</b></div><div class="split"><span>Salário diário</span><b>' +
            BRL(f.wage) +
            "</b></div>" +
            btn(
              s.staff.includes(f.id) ? "Demitir" : "Contratar",
              "staff",
              'data-id="' + f.id + '"',
              s.staff.includes(f.id) ? "outline" : "primary",
            ) +
            "</article>",
        )
        .join("") +
      "</div>"
    );
  if (tab === "bills")
    return (
      top +
      '<div class="panel bill-summary"><div><div class="eyebrow">TOTAL PENDENTE</div><h1>' +
      BRL(s.bills) +
      "</h1><p>Despesas são geradas diariamente.</p></div>" +
      btn("Pagar todas as contas", "pay-bills", "", "primary") +
      '</div><div class="feature-grid">' +
      [
        "Água",
        "Energia",
        "Limpeza",
        "Impostos",
        "Manutenção",
        "Seguros / salários",
      ]
        .map(
          (l, i) =>
            '<div class="panel"><small>' +
            l +
            "</small><h2>" +
            BRL(
              i === 5
                ? s.bills - 5 * Math.floor(s.bills / 6)
                : Math.floor(s.bills / 6),
            ) +
            "</h2></div>",
        )
        .join("") +
      "</div>"
    );
  if (tab === "ledger")
    return (
      top + '<div class="panel"><h2>Movimentações</h2>' + ledger(s) + "</div>"
    );
  let min = Math.min(...s.history, worth(s)),
    max = Math.max(...s.history, worth(s));
  let values = [...s.history, worth(s)];
  return (
    top +
    '<div class="stat-grid">' +
    stat("Patrimônio", BRL(worth(s)), "Estoque + caixa - despesas", "accent") +
    stat("Receita total", BRL(s.revenue), "Vendas concluídas") +
    stat("Lucro acumulado", BRL(s.profit), "Receita menos custo") +
    stat("Nível da loja", s.level, "Capacidade " + s.capacity) +
    '</div><div class="panel history-panel"><div class="panel-head"><div><h2>Evolução patrimonial</h2><p class="muted">Pulsos recentes de atividade</p></div>' +
    tag("AO VIVO", "good") +
    '</div><div class="bar-chart">' +
    values
      .map(
        (v) =>
          '<div style="height:' +
          Math.max(3, ((v - min + 1) / Math.max(1, max - min + 1)) * 90) +
          '%" title="' +
          BRL(v) +
          '"></div>',
      )
      .join("") +
    '</div><div class="split muted"><small>Início da série</small><small>Agora · ' +
    BRL(worth(s)) +
    '</small></div></div><div class="panel"><div class="panel-head"><h2>Últimas movimentações</h2>' +
    btn("Extrato completo", "store-tab", 'data-tab="ledger"', "outline") +
    "</div>" +
    ledger(s, 6) +
    "</div>"
  );
}
function ledger(s, limit = 100) {
  return s.ledger.length
    ? '<div class="table-wrap"><table><thead><tr><th>Movimentação</th><th>Descrição</th><th>Data</th><th>Valor</th></tr></thead><tbody>' +
        s.ledger
          .slice(0, limit)
          .map(
            (l) =>
              "<tr><td>" +
              esc(l.type) +
              "</td><td>" +
              esc(l.description) +
              "</td><td>" +
              new Date(l.at).toLocaleDateString("pt-BR") +
              '</td><td class="' +
              (l.amount >= 0 ? "positive" : "negative") +
              '">' +
              (l.amount >= 0 ? "+" : "") +
              BRL(l.amount) +
              "</td></tr>",
          )
          .join("") +
        "</tbody></table></div>"
    : empty(
        "Nenhuma movimentação",
        "As transações aparecerão aqui depois do primeiro negócio.",
      );
}
export function ranking(s, other, division, user) {
  let players = [
    {
      id: "me",
      name: s.name,
      score: s.score,
      sales: s.sales,
      wealth: worth(s),
      kind: "Você",
    },
    ...s.rivals.map((n) => ({
      ...n,
      wealth:
        n.cash +
        (n.garage || []).reduce(
          (sum, u) => sum + (getItem(u.modelId)?.price || 0),
          0,
        ),
      kind: "NPC",
    })),
    ...other
      .filter((p) => p.uid !== user?.uid)
      .map((p) => ({ ...p, id: p.uid, kind: "Jogador" })),
  ].sort((a, b) => b.score - a.score);
  const current = getDivision(s.score),
    next = divisions.find((d) => d.min > s.score);
  return (
    head(
      "Ranking de concessionárias",
      "Lojas rivais negociam, compram e vendem durante sua sessão.",
    ) +
    '<div class="panel rank-hero"><div><span class="eyebrow orange">SUA DIVISÃO ATUAL</span><h1>' +
    current.name +
    "</h1><p>" +
    num(s.score) +
    " pontos " +
    (next
      ? "· Próxima promoção: " + next.name + " (" + num(next.min) + " pts)"
      : "· Divisão máxima") +
    "</p></div><div>" +
    progress(s.score, next?.min || s.score) +
    tag(
      next
        ? num(Math.max(0, next.min - s.score)) + " pts para subir"
        : "Elite 44K",
      "orange-tag",
    ) +
    '</div></div><div class="tabs rank-tabs">' +
    [["all", "Geral"], ...divisions.map((d) => [d.name, d.name])]
      .map(([i, l]) =>
        btn(
          l,
          "rank-division",
          'data-id="' + i + '"',
          division === i ? "active" : "ghost",
        ),
      )
      .join("") +
    '</div><div class="panel table-wrap"><table><thead><tr><th>Posição / Loja</th><th>Divisão</th><th>Vendas</th><th>Patrimônio est.</th><th>Pontos</th></tr></thead><tbody>' +
    players
      .map((p, i) =>
        division === "all" || getDivision(p.score).name === division
          ? '<tr class="' +
            (p.id === "me" ? "me" : "") +
            '"><td><div class="rank-person"><span class="rank-no">' +
            (i + 1) +
            "</span>" +
            avatar(p.name) +
            '<button class="text-button" data-action="rival-profile" data-id="' +
            esc(p.id) +
            '" data-name="' +
            esc(p.name) +
            '" data-score="' +
            p.score +
            '" data-sales="' +
            p.sales +
            '" data-wealth="' +
            p.wealth +
            '"><strong>' +
            esc(p.name) +
            "</strong><small>" +
            p.kind +
            "</small></button></div></td><td>" +
            rankBadge(p.score) +
            "</td><td>" +
            num(p.sales) +
            "</td><td>" +
            compact(p.wealth) +
            "</td><td><b>" +
            num(p.score) +
            "</b></td></tr>"
          : "",
      )
      .join("") +
    "</tbody></table></div>"
  );
}
export function events(s) {
  return (
    head(
      "Eventos & exposições",
      "Participe de desafios recorrentes e resgate recompensas.",
    ) +
    '<div class="promo-banner"><div><div class="eyebrow orange">EXPOSIÇÃO DO DIA</div><h2>Salão Grand Turismo</h2><p>Tenha um automóvel esportivo, de luxo ou CarPass no estoque e ganhe bônus.</p></div>' +
    img(getItem("v24")) +
    '</div><div class="feature-grid">' +
    eventList(s)
      .map(
        (e) =>
          '<article class="panel event-card"><div class="event-icon">◈</div><h2>' +
          e.title +
          "</h2><p>Conclua " +
          e.goal +
          " " +
          (e.id.startsWith("expo")
            ? "veículo em estoque"
            : "vendas elegíveis") +
          '.</p><div class="split"><small>Progresso</small><b>' +
          Math.min(e.progress, e.goal) +
          " / " +
          e.goal +
          "</b></div>" +
          progress(e.progress, e.goal) +
          '<div class="car-price"><strong>' +
          BRL(e.cash) +
          "</strong>" +
          tag("+500 pistões", "good") +
          "</div>" +
          btn(
            s.eventClaims.includes(e.id)
              ? "Resgatado"
              : e.progress >= e.goal
                ? "Resgatar recompensa"
                : "Ver progresso",
            "claim-event",
            'data-id="' + e.id + '"',
            e.progress >= e.goal ? "primary" : "outline",
          ) +
          "</article>",
      )
      .join("") +
    "</div>"
  );
}
export function club(s, tab) {
  const tabs = [
    ["benefits", "Benefícios"],
    ["pistons", "Pistões"],
    ["fragments", "Fragmentos"],
    ["skins", "Pinturas"],
    ["decor", "Decoração"],
    ["history", "Histórico"],
  ];
  let top =
    head(
      "Clube 44K",
      "Laboratório de benefícios. Nenhuma operação cobra dinheiro de verdade.",
      tag("SANDBOX", "orange-tag"),
    ) +
    '<div class="tabs">' +
    tabs
      .map(([i, l]) =>
        btn(
          l,
          "club-tab",
          'data-tab="' + i + '"',
          tab === i ? "active" : "ghost",
        ),
      )
      .join("") +
    "</div>";
  if (tab === "history")
    return (
      top +
      '<div class="panel"><h2>Compras simuladas</h2>' +
      (s.purchasesSim.length
        ? s.purchasesSim
            .map(
              (p) =>
                '<div class="split transaction"><div><strong>' +
                esc(p.pack) +
                "</strong><small>" +
                new Date(p.at).toLocaleString("pt-BR") +
                "</small></div><b>" +
                BRL(p.price) +
                "</b>" +
                tag("SIMULADO", "good") +
                "</div>",
            )
            .join("")
        : empty("Nenhuma compra", "Teste qualquer pacote premium.")) +
      "</div>"
    );
  if (tab === "skins" || tab === "decor") {
    const names =
      tab === "skins"
        ? ["Vermelho Competição", "Preto Fosco", "Azul Oceano", "Branco Pérola"]
        : [
            "Iluminação industrial",
            "Piso oficina",
            "Lounge executivo",
            "Painel clássico",
          ];
    return (
      top +
      '<div class="feature-grid">' +
      names
        .map(
          (n, i) =>
            '<article class="panel"><div class="swatch swatch-' +
            i +
            '"></div><h2>' +
            n +
            "</h2>" +
            btn(
              (tab === "skins" ? s.skins : s.decor).includes(n)
                ? (tab === "skins" ? s.activeSkin : s.activeDecor) === n
                  ? "Equipado"
                  : "Equipar"
                : "Desbloquear · " + num((i + 1) * 2000) + " pistões",
              (tab === "skins" ? s.skins : s.decor).includes(n)
                ? "equip-cosmetic"
                : "cosmetic",
              'data-type="' +
                (tab === "skins" ? "skin" : "decor") +
                '" data-id="' +
                n +
                '" data-cost="' +
                (i + 1) * 2000 +
                '"',
              "primary",
            ) +
            "</article>",
        )
        .join("") +
      "</div>"
    );
  }
  let ps = packs.filter((p) =>
    tab === "benefits"
      ? p.pass || p.club || p.vip
      : tab === "pistons"
        ? p.id.startsWith("pistons")
        : p.id.startsWith("fragment"),
  );
  if (tab === "benefits") ps.sort((a,b)=>(a.pass?0:a.vip?1:2)-(b.pass?0:b.vip?1:2));
  else ps.sort((a,b)=>(a.pistons||a.fragments)-(b.pistons||b.fragments));
  if (tab === "benefits")
    top +=
      '<div class="promo-banner"><div><div class="eyebrow orange">GARAGEM GOLD</div><h2>O próximo nível da sua coleção.</h2><p>Obtenha moedas virtuais, acesso de temporada e veículos exclusivos para testar todos os sistemas.</p></div>' +
      img(getItem("v30")) +
      "</div>";
  if (tab === "pistons")
    top +=
      '<div class="panel summary-strip"><div><small>Seu saldo</small><h2>' +
      num(s.pistons) +
      " pistões</h2></div>" +
      btn("Converter pistões em caixa", "redeem-large", "", "primary") +
      "</div>";
  return (
    top +
    '<div class="feature-grid">' +
    ps
      .map(
        (p) =>
          '<article class="panel pack"><span class="pack-symbol">' +
          (p.fragments ? "◆" : p.pass ? "✦" : p.vip ? "♛" : p.club ? "♜" : "◉") +
          "</span><h2>" +
          p.name +
          "</h2><p>" +
          (p.pass
            ? "Uma unidade de todos os carros atuais e futuros + trilha premium"
            : p.vip ? "Mercado VIP exclusivo + 300.000 pistões + 10 fragmentos"
            : p.club
              ? "Membro Gold + bônus de pistões e 10% de XP"
              : p.fragments
                ? p.fragments + " fragmento(s) para trocar por hiper carros"
                : num(p.pistons) + " moedas virtuais") +
          '</p><div class="car-price"><strong>' +
          p.price.toLocaleString("pt-BR", {
            style: "currency",
            currency: "BRL",
          }) +
          "</strong>" +
          tag("SIMULADO", "orange-tag") +
          "</div>" +
          btn(
            (p.pass && s.pass) || (p.club && s.club) || (p.vip && s.vip)
              ? "Ativado"
              : "Simular compra",
            "pack",
            'data-id="' + p.id + '"',
            "primary",
          ) +
          "</article>",
      )
      .join("") +
    "</div>"
  );
}
export function rewards(s, page) {
  const levels = Array.from(
    { length: REWARD_PER_PAGE },
    (_, i) => (page - 1) * REWARD_PER_PAGE + i + 1,
  );
  return (
    head(
      "Trilha de prêmios",
      "77 páginas de evolução · recompensas gratuitas e premium.",
      btn(
        s.pass ? "Premium ativo" : "Ativar CarPass",
        "pack",
        'data-id="pass"',
        "outline",
      ),
    ) +
    '<div class="panel reward-hero"><div><span class="eyebrow orange">TEMPORADA 01</span><h2>' +
    num(s.xp) +
    " XP conquistados</h2><p>Ganhe XP ao concluir vendas, compras e eventos.</p></div>" +
    progress(s.xp, MAX_REWARD_LEVEL * 100) +
    '</div><div class="panel"><div class="reward-header"><span>MARCO</span><span>TRILHA GRÁTIS</span><span>CARPASS PREMIUM</span></div>' +
    levels
      .map(
        (l) =>
          '<div class="reward-row"><div class="reward-level"><strong>' +
          String(l).padStart(2, "0") +
          "</strong><small>" +
          l * 100 +
          " XP</small></div>" +
          [false, true]
            .map((pr) => {
              let r = rewardFor(l, pr),
                done = s.claimed.includes((pr ? "p" : "f") + l),
                ready = s.xp >= r.required && (!pr || s.pass);
              return (
                '<div class="reward-cell ' +
                (pr ? "premium" : "") +
                '"><span>' +
                (pr ? "✦" : "♜") +
                "</span><div><b>" +
                BRL(r.cash) +
                "</b><small>+" +
                r.pistons +
                " pistões" +
                (r.fragments ? " · " + r.fragments + " ◆" : "") +
                "</small></div>" +
                btn(
                  done ? "Resgatado" : ready ? "Resgatar" : "Bloqueado",
                  "claim-reward",
                  'data-level="' + l + '" data-premium="' + pr + '"',
                  ready && !done ? "primary" : "outline",
                ) +
                "</div>"
              );
            })
            .join("") +
          "</div>",
      )
      .join("") +
    '</div><div class="pagination">' +
    btn(
      "←",
      "reward-page",
      'data-page="' + Math.max(1, page - 1) + '"',
      "outline",
    ) +
    "<span>Marcos " +
    levels[0] +
    "–" +
    levels.at(-1) +
    " de " +
    MAX_REWARD_LEVEL +
    " · Página " +
    page +
    " / " +
    REWARD_PAGES +
    "</span>" +
    btn(
      "→",
      "reward-page",
      'data-page="' + Math.min(REWARD_PAGES, page + 1) + '"',
      "outline",
    ) +
    "</div>"
  );
}
export function profile(s, user, tab, category) {
  if (tab === "collection") {
    let data = [
      ...collectibles,
      ...cars.filter((c) => c.category === "Coleção"),
    ].filter((c) => category === "Todos" || c.category === category);
    return (
      head(
        "Mercado de coleção",
        "Ativos colecionáveis independentes do estoque de veículos.",
        btn(
          "Voltar ao perfil",
          "profile-tab",
          'data-tab="overview"',
          "outline",
        ),
      ) +
      '<div class="tabs">' +
      [
        "Todos",
        "Coleção",
        "Relógios",
        "Iates",
        "Aeronaves",
        "Imóveis",
        "Colecionáveis",
      ]
        .map((i) =>
          btn(
            i,
            "collection-filter",
            'data-id="' + i + '"',
            category === i ? "active" : "ghost",
          ),
        )
        .join("") +
      '</div><div class="car-grid">' +
      data
        .map((c) =>
          carCard(
            c,
            '<small class="muted">Preço de simulação</small>',
            btn(
              "Adquirir item",
              "buy-collectible",
              'data-id="' + c.id + '"',
              "primary",
            ),
          ),
        )
        .join("") +
      '</div><div class="panel"><h2>Minha coleção</h2>' +
      (s.collection.length
        ? s.collection
            .map(
              (u) =>
                '<div class="collection-line">' +
                itemLine(u) +
                btn(
                  "Vender",
                  "sell-collectible",
                  'data-id="' + u.id + '"',
                  "outline",
                ) +
                "</div>",
            )
            .join("")
        : empty("Coleção vazia", "Compre seu primeiro item de coleção.")) +
      "</div>"
    );
  }
  return (
    head(
      "Perfil de jogador",
      "Sua identidade, patrimônio e coleção.",
      user
        ? btn("Sair da conta", "logout", "", "outline")
        : btn("Registrar / entrar", "register", "", "primary"),
    ) +
    '<div class="profile-banner ' +
    (s.activeSkin
      ? "skin-" +
        [
          "Vermelho Competição",
          "Preto Fosco",
          "Azul Oceano",
          "Branco Pérola",
        ].indexOf(s.activeSkin)
      : "") +
    " " +
    (s.activeDecor
      ? "decor-" +
        [
          "Iluminação industrial",
          "Piso oficina",
          "Lounge executivo",
          "Painel clássico",
        ].indexOf(s.activeDecor)
      : "") +
    '"><div class="profile-content">' +
    avatar(s.name) +
    "<h1>" +
    esc(s.name) +
    "</h1><p>" +
    rankBadge(s.score) +
    " " +
    num(s.score) +
    " pontos • nível " +
    s.level +
    "</p><h2>" +
    BRL(worth(s)) +
    "</h2><p>Patrimônio estimado</p>" +
    btn("Editar nome da loja", "rename", "", "outline") +
    '</div></div><div class="stat-grid">' +
    stat("Vendas", s.sales, "Negócios concluídos") +
    stat("Compras", s.purchases, "Veículos adquiridos") +
    stat("Coleção", s.collection.length, "Itens de luxo") +
    stat(
      "CarPass",
      s.pass ? "Ativo" : "Livre",
      s.vip ? "VIP Platinum" : s.club ? "Membro Gold" : "Conta padrão",
    ) +
    '</div><div class="panel"><div class="panel-head"><div><h2>Sua coleção pessoal</h2><p class="muted">Todos os mercados colecionáveis estão liberados.</p></div>' +
    btn(
      "Ver mercado completo",
      "profile-tab",
      'data-tab="collection"',
      "outline",
    ) +
    '</div><div class="collection-grid">' +
    [
      ["Coleção", "v42"],
      ["Iates", "c3"],
      ["Aeronaves", "c2"],
      ["Imóveis", "c4"],
      ["Relógios", "c1"],
      ["Colecionáveis", "c6"],
    ]
      .map(
        ([cat, id]) =>
          '<button class="collection-tile" data-action="collection-filter" data-id="' +
          cat +
          '">' +
          img(getItem(id)) +
          "<strong>" +
          cat +
          "</strong><small>Abrir mercado ↗</small></button>",
      )
      .join("") +
    '</div></div><div class="panel"><h2>Conta e preferências</h2><p class="muted">' +
    (user
      ? "Sessão conectada: " + esc(user.email)
      : "Seu progresso de visitante é salvo neste navegador.") +
    "</p>" +
    btn("Rever tutorial", "replay-tutorial", "", "outline") +
    " " +
    btn("Créditos das imagens", "credits", "", "outline") +
    "</div>"
  );
}
export function detail(c) {
  return (
    '<div class="detail-image">' +
    img(c) +
    imageCredit(c) +
    '</div><div class="eyebrow">' +
    esc(c.brand) +
    " · " +
    esc(c.category) +
    "</div><h1>" +
    esc(c.model) +
    '</h1><h2 class="orange">' +
    BRL(c.price) +
    '</h2><div class="spec-grid">' +
    [
      ["Ano", c.year || "—"],
      ["Potência", c.power ? c.power + " cv" : "—"],
      ["Combustível", c.fuel || "—"],
      ["Câmbio", c.transmission || "—"],
      ["Lugares", c.seats || "—"],
      ["Categoria", c.category],
    ]
      .map(
        ([k, v]) => "<div><small>" + k + "</small><b>" + esc(v) + "</b></div>",
      )
      .join("") +
    '</div><p class="muted small-text">Ficha e preço ilustrativos para simulação, não correspondem necessariamente à versão retratada.</p>' +
    ((c.media?.source || c.media?.wiki)
      ? '<a href="' +
        esc(c.media.source || c.media.wiki) +
        '" target="_blank" rel="noopener noreferrer">Consultar modelo na Wikipedia ↗</a>'
      : "") +
    (c.reference
      ? '<p><a href="' +
        esc(c.reference) +
        '" target="_blank" rel="noopener noreferrer">Referência de mercado ↗</a></p>'
      : "")
  );
}
export function auctionDetail(s, a) {
  const c = getItem(a.modelId);
  return (
    detail(c) +
    '<div class="panel auction-bid"><div class="split"><span>Lance atual</span><strong>' +
    BRL(a.bid) +
    '</strong></div><div class="split"><span>Tempo restante</span><b data-countdown="' +
    a.ends +
    '">' +
    clock(a.ends - Date.now()) +
    '</b></div><div class="split"><span>Líder</span><b>' +
    esc(a.leader === "player" ? s.name : a.leader || "Sem lances") +
    "</b></div>" +
    (!a.settled && a.seller !== "player" && a.leader !== "player"
      ? '<label>Seu lance em reais<input type="number" id="bid-input" min="' +
        nextBid(a) +
        '" max="' +
        a.base * 15 +
        '" value="' +
        nextBid(a) +
        '" step="100"></label>' +
        btn("Confirmar lance", "bid", 'data-id="' + a.id + '"', "primary")
      : '<p class="muted">' +
        (a.settled
          ? "Resultado finalizado."
          : a.seller === "player"
            ? "Seu anúncio está em disputa."
            : "Você lidera o lote. O valor está reservado até o encerramento.") +
        "</p>") +
    "<h3>Histórico de lances</h3>" +
    (a.bids.length
      ? a.bids
          .map(
            (b) =>
              '<div class="split"><span>' +
              esc(b.name) +
              "</span><b>" +
              BRL(b.amount) +
              "</b></div>",
          )
          .join("")
      : '<p class="muted">Ainda sem lances.</p>') +
    "</div>"
  );
}

// 44K Connect funciona como uma rede interna. Todo anúncio e lead pertence à simulação.
const connectTabs=(tab)=>'<div class="connect-address"><span class="connect-lock">◈</span><span>connect.garagem44k.local / '+({messages:"mensagens",browse:"classificados",people:"perfis",ads:"publicidade"}[tab]||"feed")+'</span><span class="muted">REDE NPC</span></div><div class="tabs">'+[["messages","Mensagens"],["browse","Classificados"],["people","Perfis"],["ads","Meus anúncios & marketing"]].map(([id,label])=>btn(label,"connect-tab",'data-tab="'+id+'"',tab===id?"active":"ghost")).join("")+'</div>';
export function socialBrowser(s,tab) {
  const top=head("44K Connect","Explore perfis de lojistas, envie propostas e promova seu estoque.")+connectTabs(tab);
  if(tab==="browse"){
    const listings=s.rivals.flatMap(r=>[...new Set(r.garage.map(u=>u.modelId))].slice(0,2).map(id=>({r,c:getItem(id)}))).filter(x=>x.c&&!["VIP","Supercoleção"].includes(x.c.category)).slice(0,36);
    return top+'<div class="car-grid">'+listings.map(({r,c})=>carCard(c,'<div class="seller-line">'+avatar(r.owner)+'<div><b>'+esc(r.name)+'</b><small>Vendedor NPC · '+esc(r.style)+'</small></div>'+btn("Perfil","connect-profile",'data-id="'+r.id+'"',"outline small")+'</div>',btn("Fazer oferta","contact-listing",'data-rival="'+r.id+'" data-id="'+c.id+'"',"primary"))).join("")+'</div>';
  }
  if(tab==="people")return top+'<div class="feature-grid">'+s.rivals.map(r=>'<article class="panel contact-card">'+avatar(r.owner)+'<h3>'+esc(r.name)+'</h3><p>'+esc(r.owner)+'</p>'+tag(r.style,"orange-tag")+'<div class="spec-grid"><div><small>Vendas</small><b>'+r.sales+'</b></div><div><small>Estoque</small><b>'+r.stock+'</b></div></div>'+btn("Abrir perfil","connect-profile",'data-id="'+r.id+'"',"primary")+'</article>').join("")+'</div>';
  return top+'<div class="promo-banner marketing-banner"><div><div class="eyebrow orange">44K MEDIA</div><h2>Transforme alcance em negócios.</h2><p>Escolha uma campanha, defina seu preço e converse com compradores interessados. Todo lead é simulado.</p>'+btn("Selecionar veículo","market-tab-go",'data-tab="stock"',"primary")+'</div>'+img(getItem("v24"))+'</div><div class="feature-grid">'+adPlans.map(p=>'<article class="panel"><h2>'+p.name+'</h2><p>'+num(p.reach)+' de alcance potencial</p><h3>'+BRL(p.cost)+'</h3><small>'+Math.round(p.duration/60000*10)/10+' min de duração</small></article>').join("")+'</div><div class="panel"><h2>Meus anúncios</h2>'+(s.ads.length?s.ads.map(a=>'<div class="transaction split"><div><strong>'+esc(getItem(a.modelId).model)+'</strong><small>'+BRL(a.asking)+' · '+num(a.views)+' visualizações · '+a.leads+' leads</small></div>'+tag(a.closed?"Encerrado":"Ativo",a.closed?"":"good")+'</div>').join(""):empty("Sem anúncios","Escolha um veículo do estoque e publique uma campanha."))+'</div>';
}
export function connectProfile(s,id){
 const r=s.rivals.find(r=>r.id===id);
 if(!r)return empty("Perfil indisponível","O vendedor não está mais na rede.");
 return '<div class="contact-profile">'+avatar(r.owner)+'<h1>'+esc(r.name)+'</h1><p>'+esc(r.owner)+' · '+esc(r.style)+' · '+tag("NPC","good")+'</p><div class="spec-grid"><div><small>Vendas</small><b>'+r.sales+'</b></div><div><small>Reputação</small><b>'+r.score+'</b></div><div><small>Nível</small><b>'+r.level+'</b></div></div><h2>Anúncios ativos</h2><div class="car-grid">'+[...new Set(r.garage.map(u=>u.modelId))].filter(id=>!["VIP","Supercoleção"].includes(getItem(id).category)).map(id=>carCard(getItem(id),"",btn("Fazer oferta","contact-listing",'data-rival="'+r.id+'" data-id="'+id+'"',"primary"))).join("")+'</div></div>';
}
