/* Controlador do aplicativo: eventos, roteamento, tutorial, persistência.
   Todas as mutações de negócio são realizadas no módulo engine.js. */
import * as E from "./engine.js";
import { getItem, cars, collectibles, packs } from "./catalog.js";
import { storage, localGuest, saveGuest, removeGuest } from "./storage.js";
import * as V from "./views.js";
import { toggleFavorite } from "./vehicle-cards.js";
import { setFlipped, setExpanded, captureCards, restoreCards, syncAuctionCards } from "./card-interactions.js";
import { esc, BRL, compact, btn, clock, tag, img, num } from "./ui.js";

const app = document.querySelector("#app"),
  modalRoot = document.querySelector("#modal-root"),
  toastEl = document.querySelector("#toast");
let s = null,
  stage = "landing",
  intro = 0,
  page = "sales",
  selectedChat = null,
  connectTab = "messages",
  marketTab = "all",
  marketFilter = "Todas",
  marketQuery = "",
  marketPage = 1,
  marketFavorites = false,
  auctionFavorites = false,
  auctionTab = "active",
  storeTab = "summary",
  rankDivision = "all",
  clubTab = "benefits",
  rewardPage = 1,
  profileTab = "overview",
  collectionCategory = "Todos",
  others = [],
  modalKind = null,
  modalData = null,
  toastTimer,
  busy = false,
  pendingCardRefresh = false;
const $ = (sel) => document.querySelector(sel);
const tutorial = [
  [
    "Dispense uma proposta",
    "Arraste o cartão para a esquerda ou clique em ×. Você não é obrigado a aceitar negócios.",
    "sales",
  ],
  [
    "Atenda um cliente",
    "Arraste o próximo cartão para a direita ou clique em ✓ para abrir a conversa.",
    "sales",
  ],
  [
    "Negocie um preço",
    "Ajuste o valor e envie a contraproposta. Durante esta prática o cliente vai aceitar.",
    "chat",
  ],
  [
    "Explore o mercado",
    "O mercado reúne diversos modelos com preço, ficha técnica e categoria.",
    "market",
  ],
  [
    "Compre seu primeiro carro",
    "Adquira um modelo que caiba no seu orçamento; o estoque é atualizado imediatamente.",
    "market",
  ],
  [
    "Retorne para as vendas",
    "Sempre haverá novos clientes virtuais procurando negócios.",
    "sales",
  ],
  [
    "Use as conversas",
    "Envie mensagens, ajuste a proposta e negocie veículos de entrada.",
    "chat",
  ],
  [
    "Acompanhe sua operação",
    "A visão geral mostra patrimônio, lucro e fluxo de caixa.",
    "store",
    "summary",
  ],
  [
    "Conheça sua equipe",
    "Contrate consultores, preparadores e analistas para auxiliar sua loja.",
    "store",
    "staff",
  ],
  [
    "Controle suas despesas",
    "Contas diárias precisam ser pagas. O extrato registra cada movimentação.",
    "store",
    "bills",
  ],
  ["Suba de divisão", "Os NPCs evoluem e competem no ranking.", "rank"],
  [
    "Conheça o leilão",
    "Dê lances em carros especiais e acompanhe as disputas.",
    "auctions",
  ],
  [
    "Eventos e benefícios",
    "Complete desafios e ganhe recompensas gratuitas ou premium simuladas.",
    "events",
  ],
  [
    "Colecione e evolua",
    "Abra o perfil para conhecer sua coleção e finalize a introdução.",
    "profile",
  ],
];
function notify(text, error = false) {
  toastEl.textContent = text;
  toastEl.className = "toast visible " + (error ? "error" : "");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => (toastEl.className = ""), 4000);
}
let persistTimer,
  savePending = Promise.resolve();
function save() {
  if (!s) return;
  const snapshot = JSON.parse(JSON.stringify(s));
  if (!storage.user) {
    try {
      saveGuest(snapshot);
    } catch (e) {
      notify("Não foi possível salvar localmente.", true);
    }
    return;
  }
  // local grava sincronamente na função assíncrona; Firebase agrupa rajadas curtas.
  if (storage.mode === "local") {
    savePending = storage
      .save(snapshot)
      .catch((e) => notify("Falha ao salvar: " + e.message, true));
    return;
  }
  clearTimeout(persistTimer);
  persistTimer = setTimeout(() => {
    savePending = storage
      .save(snapshot)
      .catch((e) => notify("Falha ao sincronizar: " + e.message, true));
  }, 300);
}
async function flush() {
  clearTimeout(persistTimer);
  if (s && storage.user) {
    await storage.save(s);
  } else if (s) saveGuest(s);
  await savePending;
}
function forceExample(s) {
  const u0 = s.inventory[0],
    u1 = s.inventory[1];
  const make = (u, n, target) => ({
    id: E.uid(),
    name: n,
    style: "flexível",
    type: "sell",
    modelId: u.modelId,
    unitId: u.id,
    target,
    ceiling: Math.round(target * 1.3),
    floor: Math.round(target * 0.84),
    tradeId: null,
    tradeValue: 0,
    condition: u.condition,
    created: Date.now(),
  });
  s.proposals = [
    make(u0, "Camila Duarte", 72000),
    make(u1, "Gabriel Lima", 96000),
    ...s.proposals.slice(0, 3),
  ];
}
function go(p) {
  page = p;
  stage = "game";
  if (p === "rank") loadRanks();
  render();
  window.scrollTo(0, 0);
}
async function loadRanks() {
  try {
    others = await storage.rank();
    if (stage === "game" && page === "rank") render();
  } catch (e) {
    others = [];
    notify("Ranking de contas não sincronizado: " + e.message, true);
  }
}
function applyGuidePage() {
  const item = tutorial[s.tutorial];
  if (!item) return;
  page = item[2];
  if (item[3]) storeTab = item[3];
  if (page === "market") {
    marketTab = "all";
    marketFilter = "Todas";
    marketQuery = "";
    marketPage = 1;
  }
  if (page === "profile") profileTab = "overview";
  if (page === "rank") loadRanks();
}
function advance() {
  if (s.tutorialComplete) return;
  s.tutorial++;
  if (s.tutorial >= tutorial.length) {
    s.tutorialComplete = true;
    page = "sales";
    save();
    render();
    showModal(
      "Tutorial concluído",
      '<div class="success-mark">✓</div><h2>Sua concessionária está pronta!</h2><p>Você já pode continuar como visitante ou registrar uma conta para preservar seu progresso e competir no ranking.</p>' +
        btn("Criar minha conta", "register", "", "primary") +
        btn("Continuar como visitante", "modal-close", "", "outline"),
    );
    return;
  }
  applyGuidePage();
  save();
  render();
}
function guide() {
  if (s.tutorialComplete) return "";
  let t = tutorial[s.tutorial];
  if (!t) return "";
  return (
    '<aside class="guide"><div class="guide-top"><span class="eyebrow orange">TUTORIAL · ' +
    (s.tutorial + 1) +
    " / " +
    tutorial.length +
    '</span><button class="text-button" data-action="skip-tutorial">Pular</button></div><h3>' +
    t[0] +
    "</h3><p>" +
    t[1] +
    '</p><div class="guide-actions">' +
    (page !== t[2]
      ? btn("Ir para etapa →", "guide-go", "", "primary")
      : [0, 1, 2, 4].includes(s.tutorial)
        ? "<small>Conclua a ação indicada para avançar.</small>"
        : btn("Próximo →", "guide-next", "", "primary")) +
    "</div></aside>"
  );
}
function render() {
  if (stage === "landing") {
    app.innerHTML = V.landing();
    return;
  }
  if (stage === "intro") {
    app.innerHTML = V.onboarding(intro);
    return;
  }
  if (!s) return;
  pendingCardRefresh=false;
  const cardStates = captureCards(app);
  E.migrate(s);
  let body =
    page === "sales"
      ? V.sales(s)
      : page === "chat"
        ? V.chats(s, selectedChat, connectTab)
        : page === "market"
          ? V.market(s, marketTab, marketFilter, marketQuery, marketPage, marketFavorites)
          : page === "auctions"
            ? V.auctions(s, auctionTab, auctionFavorites)
            : page === "store"
              ? V.store(s, storeTab)
              : page === "rank"
                ? V.ranking(s, others, rankDivision, storage.user)
                : page === "events"
                  ? V.events(s)
                  : page === "club"
                    ? V.club(s, clubTab)
                    : page === "rewards"
                      ? V.rewards(s, rewardPage)
                      : V.profile(
                          s,
                          storage.user,
                          profileTab,
                          collectionCategory,
                        );
  app.innerHTML = V.shell(s, page, body, storage.mode, storage.user, guide());
  restoreCards(app,cardStates);
  bindSwipe();
  bindInputs();
  if (page === "chat") {
    $("#messages")?.scrollTo(0, 100000);
  }
}
function showModal(title, body, kind = "", data = null) {
  modalKind = kind;
  modalData = data;
  modalRoot.innerHTML =
    '<div class="modal-backdrop" data-action="backdrop"><section class="modal '+(kind === "negotiation" ? "deal-modal" : "")+'" role="dialog" aria-modal="true" aria-label="' +
    esc(title) +
    '"><header><h2>' +
    esc(title) +
    '</h2><button class="close" data-action="modal-close" aria-label="Fechar">×</button></header><div class="modal-body">' +
    body +
    "</div></section></div>";
  document.body.classList.add("modal-open");
  modalRoot.querySelector(".close")?.focus();
}
function closeModal() {
  modalRoot.innerHTML = "";
  modalKind = null;
  modalData = null;
  document.body.classList.remove("modal-open");
}
function openDeal(id) {
  const c=s.chat.find(x=>x.id===id);
  if(!c||c.status!=="open") throw Error("Negociação encerrada.");
  selectedChat=c.id;
  showModal(c.name,V.negotiationDesk(s,c),"negotiation",c.id);
  bindDealInputs(modalRoot);
}
function activeDeal(id) {
  const root=modalKind==="negotiation"?modalRoot:app;
  return [...root.querySelectorAll("[data-deal-id]")].find(x=>x.dataset.dealId===id);
}
function syncDeal(desk) {
  if(!desk) return;
  const c=s.chat.find(x=>x.id===desk.dataset.dealId);
  if(!c) return;
  const input=desk.querySelector("[data-deal-input]");
  const slider=desk.querySelector("[data-deal-slider]");
  const boost=desk.querySelector("[data-deal-boost]");
  const trade=desk.querySelector("[data-deal-trade]");
  const amount=Number(input.value);
  const m=E.negotiationMetrics(s,c,amount,!!boost?.checked,!!trade?.checked);
  const put=(sel,txt)=>{const el=desk.querySelector(sel); if(el)el.textContent=txt;};
  put("[data-deal-delta]",(m.delta>0?"+":"")+m.delta+"%");
  put("[data-deal-chance]",m.probability+"%");
  put("[data-mobile-chance]",m.probability+"%");
  put("[data-mobile-margin]",compact(m.margin));
  put("[data-deal-formatted]",compact(amount));
  put("[data-deal-risk]",m.probability>=75?"Alta chance":m.probability>=45?"Chance moderada":"Baixa chance");
  put("[data-deal-margin]",compact(m.margin));
  put("[data-deal-cash]",compact(m.cash));
  put("[data-unit-price]",compact(amount));
  put("[data-unit-margin]",compact(m.margin));
  for(const el of desk.querySelectorAll("[data-deal-margin],[data-unit-margin],[data-mobile-margin]")) {
    el.classList.toggle("positive",m.margin>=0);
    el.classList.toggle("negative",m.margin<0);
  }
  desk.querySelector(".deal-outcome").dataset.dealTone=m.probability>=75?"high":m.probability>=45?"medium":"low";
  const track=desk.querySelector(".deal-chance-track");
  track.setAttribute("aria-valuenow",String(m.probability));
  [...track.children].forEach((el,i)=>el.style.setProperty("--fill",Math.max(0,Math.min(100,(m.probability/100*12-i)*100))+"%"));
  slider.setAttribute("aria-valuetext",BRL(amount));
  slider.style.setProperty("--range",Math.max(0,Math.min(100,(Number(slider.value)-Number(slider.min))/(Number(slider.max)-Number(slider.min))*100))+"%");
  const valid=Number.isFinite(amount)&&amount>0&&amount<=Number(input.max)&&(!m.exchange||amount>=m.exchange);
  desk.querySelector('[data-action="negotiate"]').disabled=!valid;
}
function bindDealInputs(root) {
  for(const desk of root.querySelectorAll("[data-deal-id]")) {
    const input=desk.querySelector("[data-deal-input]"),slider=desk.querySelector("[data-deal-slider]");
    input.addEventListener("input",()=>{slider.value=input.value;syncDeal(desk);});
    slider.addEventListener("input",()=>{input.value=slider.value;syncDeal(desk);});
    for(const toggle of desk.querySelectorAll("[data-deal-boost],[data-deal-trade]"))toggle.addEventListener("change",()=>syncDeal(desk));
    syncDeal(desk);
  }
}
function confirm(title, body, action, attrs = "") {
  showModal(
    title,
    body +
      '<div class="modal-actions">' +
      btn("Cancelar", "modal-close", "", "outline") +
      btn("Confirmar", "execute-" + action, attrs, "primary") +
      "</div>",
  );
}
function authModal(type) {
  const register = type === "register";
  showModal(
    register ? "Criar conta" : "Entrar na conta",
    '<p class="muted">' +
      (storage.mode === "local"
        ? "Modo de estudo local: a conta funciona neste navegador. Não use sua senha real."
        : "Firebase Authentication e Firestore configurados.") +
      '</p><form id="auth-form" data-type="' +
      type +
      '">' +
      (register
        ? '<label>Nome da concessionária<input name="name" maxlength="50" required value="' +
          esc(s?.name || "") +
          '" placeholder="Minha concessionária"></label>'
        : "") +
      '<label>E-mail<input name="email" type="email" required autocomplete="email" placeholder="estudo@exemplo.com"></label><label>Senha<input name="password" type="password" required minlength="6" autocomplete="' +
      (register ? "new-password" : "current-password") +
      '" placeholder="Mínimo de 6 caracteres"></label><button type="submit" class="btn primary large">' +
      (register ? "Registrar e salvar progresso" : "Entrar") +
      '</button><p class="muted" id="auth-status"></p></form><div class="split"><span>' +
      (register ? "Já tem uma conta?" : "Não tem conta?") +
      "</span>" +
      btn(
        register ? "Entrar" : "Cadastrar",
        register ? "login" : "register",
        "",
        "ghost",
      ) +
      "</div>",
    "auth",
  );
}
function doMutation(fn, msg, { next = false, close = true } = {}) {
  const result = fn();
  save();
  if (close) closeModal();
  if (next) advance();
  else render();
  if (msg) notify(typeof msg === "function" ? msg(result) : msg);
  return result;
}
function action(name, d) {
  switch (name) {
    case "start":
      if (localGuest()) {
        s = localGuest();
        stage = "game";
        applyGuidePage();
        render();
      } else {
        stage = "intro";
        intro = 0;
        render();
      }
      break;
    case "intro-back":
      if (intro === 0) stage = "landing";
      else intro--;
      render();
      break;
    case "intro-next":
      if (intro < 2) {
        intro++;
        render();
      } else {
        s = E.newGame();
        forceExample(s);
        page = "sales";
        stage = "game";
        save();
        render();
      }
      break;
    case "login":
      authModal("login");
      break;
    case "register":
      authModal("register");
      break;
    case "modal-close":
      closeModal();
      break;
    case "nav":
      closeModal();
      if (d.page === "market") {
        marketTab = "all";
        marketPage = 1;
        marketFavorites = false;
      }
      go(d.page);
      break;
    case "toggle-menu": {
      const shell=document.querySelector(".app-shell");
      const open=shell?.classList.toggle("menu-open");
      shell?.querySelector(".mobile-menu")?.setAttribute("aria-expanded",String(!!open));
      if(open) shell?.querySelector(".mobile-close-menu")?.focus({preventScroll:true});
      else shell?.querySelector(".mobile-menu")?.focus({preventScroll:true});
      break;
    }
    case "guide-go":
      applyGuidePage();
      render();
      break;
    case "guide-next":
      advance();
      break;
    case "skip-tutorial":
      confirm(
        "Pular tutorial?",
        "<p>Você pode reabrir o tutorial pelo perfil. Seu progresso continua salvo.</p>",
        "skip",
      );
      break;
    case "execute-skip":
      s.tutorialComplete = true;
      s.tutorial = tutorial.length;
      save();
      closeModal();
      render();
      break;
    case "replay-tutorial":
      s.tutorial = 0;
      s.tutorialComplete = false;
      page = "sales";
      if (s.inventory.length < 2) {
        s.tutorial = 3;
        applyGuidePage();
      }
      save();
      render();
      break;
    case "refresh-proposals":
      if (!s.tutorialComplete && s.tutorial < 2)
        throw Error("Conclua a ação do tutorial primeiro.");
      s.proposals = [];
      E.fillProposals(s);
      save();
      render();
      notify("Fila atualizada.");
      break;
    case "reject":
      doMutation(() => E.discard(s, d.id), "Proposta dispensada.", {
        next: !s.tutorialComplete && s.tutorial === 0,
      });
      break;
    case "accept": {
      const c = E.acceptProposal(s, d.id);
      selectedChat = c.id;
      connectTab = "messages";
      save();
      if (!s.tutorialComplete && s.tutorial === 1) advance();
      else if(s.tutorialComplete) {render();openDeal(c.id);}
      else go("chat");
      notify("Conversa iniciada com " + c.name + ".");
      break;
    }
    case "connect-tab":
      connectTab=d.tab; render(); break;
    case "connect-profile":
      showModal("Perfil no Connect", V.connectProfile(s, d.id)); break;
    case "contact-profile": {
      const c=s.chat.find(x=>x.id===d.id);
      if(!c)break;
      const rival=s.rivals.find(r=>r.id===c.rivalId||r.owner===c.name);
      if(rival)showModal("Perfil no Connect",V.connectProfile(s,rival.id));
      else showModal("Perfil do cliente",'<h1>'+esc(c.name)+'</h1><p>Conta NPC · '+esc(c.style)+'</p><h3>'+ (c.type==="sell"?"Interesse em comprar":"Interesse em vender")+'</h3>'+img(getItem(c.modelId))+'<p>'+esc(getItem(c.modelId).model)+'</p>');
      break;
    }
    case "contact-listing": {
      const c=E.contactListing(s,d.rival,d.id); selectedChat=c.id; connectTab="messages"; closeModal(); save(); go("chat"); notify("Negociação iniciada."); break;
    }
    case "advertise": {
      const u=s.inventory.find(u=>u.id===d.id), c=getItem(u?.modelId);
      if(!c)throw Error("Veículo indisponível.");
      showModal("Publicar no Connect", '<div class="modal-car">'+img(c)+'<h2>'+esc(c.model)+'</h2></div><form id="ad-form" data-id="'+u.id+'"><label>Preço pretendido (R$)<input name="asking" type="number" required min="'+Math.round(c.price*.8)+'" max="'+c.price*15+'" value="'+c.price+'"></label><label>Campanha<select name="plan">'+E.adPlans.map(p=>'<option value="'+p.id+'">'+p.name+' · '+BRL(p.cost)+' · '+p.reach+' de alcance</option>').join("")+'</select></label><p class="muted">Os custos saem do caixa virtual e compradores chegam pelo chat.</p><button class="btn primary" type="submit">Publicar anúncio</button></form>');
      break;
    }
    case "redeem-large":
      showModal("Converter pistões",'<form id="redeem-form"><label>Quantidade de pistões (disponível: '+s.pistons+')<input type="number" name="amount" min="1" max="'+s.pistons+'" value="'+Math.min(s.pistons,1000000)+'" required></label><p>Cada pistão vale R$ 5 de caixa virtual.</p><button class="btn primary" type="submit">Converter</button></form>');break;
    case "select-chat":
      connectTab="messages";
      selectedChat = d.id;
      render();
      break;
    case "deal-open": openDeal(d.id); break;
    case "deal-chat": {
      selectedChat=d.id;
      connectTab="messages";
      closeModal();
      go("chat");
      break;
    }
    case "deal-unit": {
      E.selectNegotiationUnit(s,d.id,d.unit);
      save();
      if(modalKind==="negotiation") {render();openDeal(d.id);}
      else render();
      break;
    }
    case "deal-preset": {
      const desk=activeDeal(d.id);
      if(!desk) break;
      const input=desk.querySelector("[data-deal-input]");
      const slider=desk.querySelector("[data-deal-slider]");
      input.value=Math.min(Number(input.max),Math.max(1,Number(d.value)));
      slider.value=input.value;
      syncDeal(desk);
      break;
    }
    case "negotiate":
    case "accept-price": {
      const c=s.chat.find(x=>x.id===d.id);
      if(!c||c.status!=="open") throw Error("Negociação encerrada.");
      const desk=activeDeal(d.id);
      const input=desk?.querySelector("[data-deal-input]");
      const trade=desk?.querySelector("[data-deal-trade]")?.checked||false;
      const acceptCurrent=name==="accept-price";
      const amount=acceptCurrent?c.offer:Number(input?.value);
      const boost=!acceptCurrent&&!!desk?.querySelector("[data-deal-boost]")?.checked;
      const inTutorial=!s.tutorialComplete&&s.tutorial===2;
      const wasModal=modalKind==="negotiation";
      const success=E.negotiate(s,d.id,amount,trade,inTutorial,{acceptCurrent,boost});
      save();
      if(success) {
        closeModal();
        if(inTutorial) advance(); else render();
      } else {
        render();
        if(wasModal) openDeal(d.id);
      }
      notify(success?"Negócio concluído!":"Cliente fez uma contraproposta.");
      break;
    }
    case "close-chat":
      doMutation(()=>E.closeChat(s,d.id),"Conversa encerrada.");
      break;
    case "market-favorites":
      marketFavorites=!marketFavorites; marketPage=1; render(); break;
    case "auction-favorites":
      auctionFavorites=!auctionFavorites; render(); break;
    case "market-tab":
      marketTab = d.tab;
      marketPage = 1;
      marketFavorites = false;
      marketQuery = "";
      marketFilter = "Todas";
      render();
      break;
    case "market-tab-go":
      closeModal();
      marketTab = d.tab;
      marketPage = 1;
      marketFavorites = false;
      go("market");
      break;
    case "market-page":
      marketPage = Number(d.page);
      render();
      window.scrollTo(0, 0);
      break;
    case "detail": {
      const c = getItem(d.id);
      showModal(c.brand + " " + c.model, V.detail(c));
      break;
    }
    case "buy": {
      const c = getItem(d.id);
      confirm(
        "Comprar " + c.model + "?",
        '<div class="modal-car">' +
          img(c) +
          "<h2>" +
          esc(c.brand + " " + c.model) +
          "</h2><h3>" +
          (c.category === "Fragmentos"
            ? c.fragments + " fragmentos"
            : BRL(c.price)) +
          "</h3></div><p>O veículo será adicionado ao estoque.</p>",
        "buy",
        'data-id="' + d.id + '"',
      );
      break;
    }
    case "execute-buy":
      doMutation(() => E.buyCar(s, d.id), "Veículo adquirido!", {
        next: !s.tutorialComplete && s.tutorial === 4,
      });
      break;
    case "repair":
      doMutation(() => E.repair(s, d.id), "Veículo restaurado a 100%.");
      break;
    case "list-auction":
      confirm(
        "Anunciar veículo?",
        "<p>O veículo sai do estoque durante o leilão, começa em 80% do valor-base e pode alcançar até 1.500%. Sem lance, ele retorna à garagem.</p>",
        "auction",
        'data-id="' + d.id + '"',
      );
      break;
    case "execute-auction":
      doMutation(() => E.listAuction(s, d.id), "Anúncio publicado.");
      auctionTab = "mine";
      go("auctions");
      break;
    case "auction-tab":
      auctionTab = d.tab;
      auctionFavorites=false;
      render();
      break;
    case "auction-detail": {
      const a = s.auctions.find((x) => x.id === d.id);
      showModal(
        "Lote · " + getItem(a.modelId).model,
        V.auctionDetail(s, a),
        "auction",
        a.id,
      );
      break;
    }
    case "bid": {
      let amount = Number($("#bid-input")?.value);
      doMutation(
        () => E.bidAuction(s, d.id, amount),
        "Lance reservado. Boa sorte!",
      );
      break;
    }
    case "store-tab":
      storeTab = d.tab;
      render();
      break;
    case "upgrade":
      confirm(
        "Expandir loja",
        "<p>Investimento de " +
          BRL(s.level * 25000) +
          ". Aumenta em 4 as vagas e gera XP.</p>",
        "upgrade",
      );
      break;
    case "execute-upgrade":
      doMutation(() => E.upgrade(s), "Loja ampliada.");
      break;
    case "staff": {
      const active = s.staff.includes(d.id);
      confirm(
        active ? "Demitir funcionário?" : "Contratar funcionário?",
        active
          ? "<p>O benefício operacional será removido.</p>"
          : "<p>O custo de contratação será descontado do caixa.</p>",
        "staff",
        'data-id="' + d.id + '"',
      );
      break;
    }
    case "execute-staff":
      doMutation(
        () => (s.staff.includes(d.id) ? E.fire(s, d.id) : E.hire(s, d.id)),
        "Equipe atualizada.",
      );
      break;
    case "pay-bills":
      confirm(
        "Pagar contas",
        "<p>Liquidar " + BRL(s.bills) + " em despesas?</p>",
        "bills",
      );
      break;
    case "execute-bills":
      doMutation(() => E.payBills(s), "Contas pagas.");
      break;
    case "rank-division":
      rankDivision = d.id;
      render();
      break;
    case "rival-profile":
      showModal(
        "Perfil de loja",
        "<h1>" +
          esc(d.name) +
          '</h1><div class="spec-grid"><div><small>Pontos</small><b>' +
          esc(d.score) +
          "</b></div><div><small>Vendas</small><b>" +
          esc(d.sales) +
          "</b></div><div><small>Patrimônio</small><b>" +
          BRL(Number(d.wealth)) +
          '</b></div></div><p class="muted">' +
          (d.id === "me"
            ? "Seu progresso na simulação."
            : "Estatísticas compartilhadas no ranking.") +
          "</p>",
      );
      break;
    case "claim-event":
      doMutation(
        () => E.claimEvent(s, d.id),
        "Recompensa de evento resgatada!",
      );
      break;
    case "club-tab":
      clubTab = d.tab;
      render();
      break;
    case "pack": {
      const p = packs.find((x) => x.id === d.id);
      if (!p) throw Error("Pacote inválido.");
      showModal(
        "Compra de teste",
        '<div class="sandbox-notice"><b>AMBIENTE SIMULADO</b><p>Nenhum cartão, boleto, Pix ou dado financeiro será solicitado. A confirmação apenas concede os benefícios virtuais.</p></div><h2>' +
          esc(p.name) +
          "</h2>" + (p.pass ? "<p>Você recebe uma unidade de cada modelo CarPass atual e dos lançamentos futuros, com vagas extras automaticamente.</p>" : p.vip ? "<p>Libera o mercado VIP e credita 300 mil pistões e 10 fragmentos.</p>" : "") + "<h1>" +
          p.price.toLocaleString("pt-BR", {
            style: "currency",
            currency: "BRL",
          }) +
          '</h1><div class="modal-actions">' +
          btn("Cancelar", "modal-close", "", "outline") +
          btn(
            "Confirmar simulação",
            "execute-pack",
            'data-id="' + p.id + '"',
            "primary",
          ) +
          "</div>",
      );
      break;
    }
    case "execute-pack":
      doMutation(
        () => E.simPurchase(s, d.id),
        "Compra simulada concluída. Benefícios creditados!",
      );
      break;
    case "redeem":
      doMutation(() => E.redeemPistons(s, 1000), "R$ 5.000 creditados.");
      break;
    case "cosmetic":
      doMutation(
        () => E.cosmetic(s, d.type, d.id, Number(d.cost)),
        "Item desbloqueado.",
      );
      break;
    case "equip-cosmetic":
      doMutation(
        () => E.equipCosmetic(s, d.type, d.id),
        "Visual equipado no perfil.",
      );
      break;
    case "reward-page":
      rewardPage = Number(d.page);
      render();
      break;
    case "claim-reward":
      doMutation(
        () => E.claimReward(s, Number(d.level), d.premium === "true"),
        "Prêmio resgatado.",
      );
      break;
    case "profile-tab":
      profileTab = d.tab;
      render();
      break;
    case "collection-filter":
      page = "profile";
      profileTab = "collection";
      collectionCategory = d.id;
      render();
      break;
    case "buy-collectible": {
      const c = getItem(d.id);
      confirm(
        "Adicionar à coleção?",
        '<div class="modal-car">' +
          img(c) +
          "<h2>" +
          esc(c.model) +
          "</h2><h3>" +
          BRL(c.price) +
          "</h3></div>",
        "collectible",
        'data-id="' + c.id + '"',
      );
      break;
    }
    case "execute-collectible":
      doMutation(() => E.buyCollectible(s, d.id), "Item adquirido.");
      break;
    case "sell-collectible":
      confirm(
        "Vender da coleção",
        "<p>O comprador NPC paga entre 80% e 125% do preço de referência, conforme a sorte nesta simulação.</p>",
        "sellcollectible",
        'data-id="' + d.id + '"',
      );
      break;
    case "execute-sellcollectible":
      doMutation(
        () => E.sellCollectible(s, d.id),
        (price) => "Item vendido por " + BRL(price),
      );
      break;
    case "rename":
      showModal(
        "Nome da concessionária",
        '<form id="rename-form"><label>Nome<input name="name" required maxlength="50" value="' +
          esc(s.name) +
          '"></label><button class="btn primary">Salvar</button></form>',
      );
      break;
    case "credits":
      showModal(
        "Créditos e referências",
        '<p>As fotos são referências dos modelos reais. Consulte cada página de arquivo para autoria e licença. Não utilizamos imagens do jogo de referência.</p><div class="credits-list">' +
          [...cars, ...collectibles]
            .map(
              (c) =>
                "<div>" +
                esc(c.brand + " " + c.model) +
                " " +
                (c.media?.file
                  ? '<a href="' +
                    esc(c.media.file) +
                    '" target="_blank" rel="noopener">' +
                    esc(c.media.author || "Commons") +
                    " · " +
                    esc(c.media.license || "ver licença") +
                    " ↗</a>"
                  : "(sem foto disponível)") +
                "</div>",
            )
            .join("") +
          "</div>",
      );
      break;
    case "logout":
      confirm(
        "Encerrar sessão",
        "<p>Seu progresso será salvo antes de sair.</p>",
        "logout",
      );
      break;
    case "execute-logout":
      (async () => {
        try {
          await flush();
          await storage.logout();
          s = null;
          stage = "landing";
          closeModal();
          render();
          notify("Sessão encerrada.");
        } catch (e) {
          notify(e.message, true);
        }
      })();
      break;
  }
}
function bindSwipe() {
  let card = $("#swipe-card");
  if (!card) return;
  let x = 0,
    y = 0,
    dx = 0,
    drag = false;
  let stamp = $("#swipe-stamp");
  const move = (e) => {
    if (!drag) return;
    dx = e.clientX - x;
    card.style.transform =
      "translate(" +
      dx +
      "px," +
      (e.clientY - y) * 0.18 +
      "px) rotate(" +
      dx / 18 +
      "deg)";
    stamp.textContent = dx > 0 ? "ATENDER" : "DISPENSAR";
    stamp.className =
      "swipe-stamp " + (dx > 0 ? "stamp-accept" : "stamp-reject");
    stamp.style.opacity = Math.min(1, Math.abs(dx) / Math.min(85,card.clientWidth*.24));
  };
  let finish = () => {
    if (!drag) return;
    drag = false;
    card.classList.remove("dragging");
    card.style.transform = "";
    stamp.style.opacity = 0;
    if (Math.abs(dx) > Math.min(85,card.clientWidth*.24)) {
      try {
        action(dx > 0 ? "accept" : "reject", { id: card.dataset.id });
      } catch (e) {
        notify(e.message, true);
      }
    }
    dx = 0;
  };
  card.addEventListener("pointerdown", (e) => {
    if(e.button!==0||!e.isPrimary)return;
    drag = true;
    card.classList.add("dragging");
    x = e.clientX;
    y = e.clientY;
    dx = 0;
    card.setPointerCapture(e.pointerId);
  });
  card.addEventListener("pointermove", move);
  card.addEventListener("pointerup", finish);
  card.addEventListener("pointercancel", () => {
    drag = false;
    card.classList.remove("dragging");
    card.style.transform = "";
    stamp.style.opacity = 0;
  });
  card.addEventListener("keydown", (e) => {
    if (["ArrowLeft", "ArrowRight"].includes(e.key)) {
      e.preventDefault();
      try {
        action(e.key === "ArrowRight" ? "accept" : "reject", {
          id: card.dataset.id,
        });
      } catch (er) {
        notify(er.message, true);
      }
    }
  });
}
function bindInputs() {
  const search = $("#market-search");
  if (search)
    search.addEventListener("input", () => {
      marketQuery = search.value;
      marketPage = 1;
      const pos = search.selectionStart;
      render();
      const inp = $("#market-search");
      inp?.focus();
      inp?.setSelectionRange(pos, pos);
    });
  $("#market-filter")?.addEventListener("change", (e) => {
    marketFilter = e.target.value;
    marketPage = 1;
    render();
  });
  bindDealInputs(app);
}
document.addEventListener("click", (e) => {
  const flip=e.target.closest("[data-flip-control]");
  if(flip) {
    const card=flip.closest(".vehicle-flip-card");
    if(!card) return;
    switch(flip.dataset.flipControl) {
      case "open": setFlipped(card,true,true); break;
      case "close":
        setFlipped(card,false,true);
        card.classList.add("is-turning");
        setTimeout(()=>card.classList.remove("is-turning"),600);
        break;
      case "expand": setExpanded(card,flip.getAttribute("aria-expanded")!=="true"); break;
      case "favorite": {
        const id=card.dataset.modelId;
        const selected=toggleFavorite(s,id);
        save();
        // Todos os exemplares do mesmo modelo refletem a preferência.
        for(const other of app.querySelectorAll(".vehicle-flip-card")) {
          if(other.dataset.modelId!==id) continue;
          const heart=other.querySelector('[data-flip-control="favorite"]');
          heart.setAttribute("aria-pressed",String(selected));
          heart.setAttribute("aria-label",selected?"Remover dos favoritos":"Adicionar aos favoritos");
          heart.textContent=selected?"♥":"♡";
        }
        if(!selected && ((page==="market"&&marketFavorites)||(page==="auctions"&&auctionFavorites))) render();
        break;
      }
    }
    return;
  }
  const target = e.target.closest("[data-action]");
  if (!target) return;
  if (target.dataset.action === "backdrop") {
    if (e.target === target) closeModal();
    return;
  }
  if (target.disabled) return;
  try {
    action(target.dataset.action, target.dataset);
  } catch (err) {
    notify(err.message, true);
  }
});
document.addEventListener("keydown", (e) => {
  if (e.key !== "Escape") return;
  if (modalRoot.firstChild) closeModal();
  else if(document.querySelector(".menu-open")) action("toggle-menu",{});
  else {
    const active=document.activeElement?.closest(".vehicle-flip-card.is-flipped");
    if (active) setFlipped(active,false,true);
  }
});
document.addEventListener(
  "error",
  (e) => {
    const el = e.target;
    if (
      el instanceof HTMLImageElement &&
      el.dataset.remote &&
      !el.dataset.retried
    ) {
      el.dataset.retried = "yes";
      el.src = el.dataset.remote;
    }
  },
  true,
);
document.addEventListener("submit", async (e) => {
  e.preventDefault();
  const form = e.target,
    data = new FormData(form);
  if (form.id === "auth-form") {
    if (busy) return;
    busy = true;
    const submit = form.querySelector("[type=submit]");
    submit.disabled = true;
    try {
      if (form.dataset.type === "register") {
        const state = s || localGuest() || E.newGame();
        if (!s && !localGuest()) forceExample(state);
        state.name =
          String(data.get("name")).trim().slice(0, 50) ||
          "Minha concessionária";
        await storage.register(
          String(data.get("email")),
          String(data.get("password")),
          state,
        );
        s = state;
        removeGuest();
      } else {
        await storage.login(
          String(data.get("email")),
          String(data.get("password")),
        );
        s = (await storage.load()) || E.newGame();
      }
      stage = "game";
      page = "sales";
      if (!s.tutorialComplete) applyGuidePage();
      closeModal();
      save();
      render();
      notify("Conta conectada.");
    } catch (err) {
      const status = $("#auth-status");
      if (status) status.textContent = err.message;
      notify(err.message, true);
    } finally {
      busy = false;
      submit.disabled = false;
    }
    return;
  }
  if(form.id==="ad-form"){
    try { const c=E.publishAd(s,form.dataset.id,data.get("plan"),Number(data.get("asking")));selectedChat=c.id;connectTab="messages";save();closeModal();go("chat");notify("Campanha publicada. Primeiro comprador disponível."); } catch(err){notify(err.message,true);} return;
  }
  if(form.id==="redeem-form"){
    try {E.redeemPistons(s,Number(data.get("amount")));save();closeModal();render();notify("Saldo virtual creditado.");}catch(err){notify(err.message,true);}return;
  }
  if (form.id === "chat-form") {
    try {
      const c = s.chat.find((x) => x.id === selectedChat) || s.chat[0];
      E.chatMessage(s, c.id, data.get("message"));
      save();
      render();
    } catch (err) {
      notify(err.message, true);
    }
  }
  if (form.id === "rename-form") {
    s.name = String(data.get("name")).trim().slice(0, 50) || s.name;
    save();
    closeModal();
    render();
    notify("Nome atualizado.");
  }
});
window.addEventListener("pagehide", () => {
  if (s && !storage.user) saveGuest(s);
});
async function boot() {
  try {
    await storage.init();
    if (storage.user) {
      s = (await storage.load()) || E.newGame();
      stage = "game";
      if (!s.tutorialComplete) applyGuidePage();
    } else if (localGuest()) {
      s = localGuest();
      stage = "game";
      if (!s.tutorialComplete) applyGuidePage();
    }
    if(s) { E.migrate(s); save(); }
    render();
  } catch (e) {
    stage = "landing";
    render();
    notify("Falha na inicialização " + storage.mode + ": " + e.message, true);
  }
}
boot();
setInterval(() => {
  document
    .querySelectorAll("[data-countdown]")
    .forEach(
      (x) => (x.textContent = clock(Number(x.dataset.countdown) - Date.now())),
    );
  if (!s || stage !== "game" || !s.tutorialComplete) return;
  // Não substitui formulários enquanto o jogador digita ou arrasta.
  const changed=E.tick(s);
  if(changed) save();
  if (changed || pendingCardRefresh) {
    const active = document.activeElement;
    if (!modalRoot.firstChild && (page==="market" || page==="auctions") &&
        document.querySelector(".vehicle-flip-card.is-flipped, .vehicle-flip-card.is-turning, .vehicle-flip-card:active")) {
      pendingCardRefresh=true;
      if (changed) {
        if(page==="auctions") syncAuctionCards(app,s);
        const balances=app.querySelectorAll(".top-balances strong");
        if(balances.length===3) {
          balances[0].textContent=BRL(s.cash);
          balances[1].textContent="◉ "+num(s.pistons);
          balances[2].textContent="◆ "+num(s.fragments);
        }
      }
    } else if (
      !modalRoot.firstChild &&
      !["INPUT", "TEXTAREA", "SELECT"].includes(active?.tagName) &&
      !document.querySelector("#swipe-card:active, #swipe-card.dragging") &&
      !document.querySelector(".menu-open")
    )
      render();
    else if(modalKind==="negotiation") {
      const c=s.chat.find(x=>x.id===modalData);
      if(!c||c.status!=="open"||(c.type==="sell"&&!s.inventory.some(u=>u.id===c.unitId))) {closeModal();render();notify("Este veículo não está mais disponível.",true);}
    }
    else if (modalKind === "auction") {
      const a = s.auctions.find((x) => x.id === modalData);
      const input = $("#bid-input");
      if (a?.settled && !input?.matches(":focus"))
        showModal("Lote encerrado", V.auctionDetail(s, a), "auction", a.id);
    }
  }
}, 1000);
