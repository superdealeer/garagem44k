import {leadMood913} from "./systems/sales/leads913.js";
import {supplierOverview910} from "./systems/suppliers/ui910.js";
import {adPanel903} from "./systems/sales/marketing-ui903.js";
import {lotRows901,sameLotModel901,affinity900} from "./systems/sales/motor900.js";
import {gameNow} from "./server-clock806.js";
import {staffGrid762} from "./staff762-ui.js";
import {cockpitContext758} from "./presentation/cockpit758.js";
import {rail757} from "./presentation/rail.js";
import {blackHud757,dock757} from "./presentation/hud.js";
import {bulkRows752,missingBulk752,sameBulkModel752,customerEstimate752,bulkEstimate752} from "./sales752.js";
import {vehicleSelect743,buyerItem743} from "./vehicle-picker743.js";
import {paintOptions74,paintFee74} from "./variants74.js";
import {missionRows73,rewardPreview} from "./reward-summary73.js";
import {achievementTracks} from "./official-2026.js";
import {dossierPanel72} from "./career72-ui.js";
import {RELEASE_LOG,vehicleValue,missionObjective,missionEligible,careerAchievements,garageCount} from "./official-2026.js";
import {brandArt,trophyArt,trophyTier} from "./brand-art.js";
import {staffRole,staffLimit,staffWage,staffHappiness,staffHireBlock,STAFF_GROUPS,staffEfficiency} from "./staff-management.js";
import {empirePage,empirePages} from "./empire-ui.js";
import {PILOTS,commercialPrestige761,hash32} from "./final-2026.js";
import {playerAvatar,groupCategory} from "./final-ui.js";
import {ownership762} from "./exchange762.js";
import {eventOnly} from "./admin-events.js";
import {quotaPanel,bulkPanel,marketTicker,empireLaunch} from "./empire-ui.js";
import {listPage,listPager,disclosure} from "./list-ui.js";
import {updates751} from "./updates751.js";
import {collapseColorCards,requestCards751} from "./variants.js";
import {transportSummary} from "./systems/transport/summary.js";
import {transitCount,auctionQuote,auctionFee} from "./transport.js";
import {customSegments,getBackground} from "./studio.js";
import {marketListed} from "./market-schedule.js";
import {variantMarketVisible,variantHidden,variantLocked,variantsOf} from "./variants.js";
import {VIP_TIERS,vipTier} from "./garage-evolution.js";
import {rewardChips} from "./campaign-ui.js";
import {launchVisible,launchActive} from "./launches.js";
import {launchBanner} from "./launch-ui.js";
import {packPrice,packageActive} from "./catalog.js";
import { technicalPanel,variantInfo } from "./vehicle-cards.js";
import { careerBadge,marchBanner,packDescription,progressionPage,vipGarage } from "./progression-ui.js";
import { careerLevel,featureUnlocked,featureLevels,missionXp750 } from "./progression.js";
import { eventWindow } from "./beta.js";
export { progressionPage,vipGarage };
import { filtersPanel, rankingBeta, eventsBeta, privileged } from "./beta-ui.js";
import { availableAt, requiredLevel, purchaseBlock, sortVehicles, filtersMatch, activeVIP, releaseAt } from "./season.js";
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
import { marketVehicleCard, stockVehicleCard, auctionVehicleCard, favoriteFilter, isFavorite } from "./vehicle-cards.js";
import { salesDesk, negotiationDesk, chatDealSummary } from "./deal-ui.js";
export { negotiationDesk };
export const nav = [
  ["sales", "$", "Vendas"],
  ["market", "🚘", "Fornecedores"],
  ["store", "🏎️", "Minha Loja"],
  ["bank","▣","Banco Central"],["salvage","⚒","Ferro-velho"],
  ["auctions", "⚒", "Casa de Leilões"],["workshop","⚙","Oficina & Pintura"],["detran","▤","Detran"],
  ["events", "◈", "Eventos"],
  ["club", "✦", "Clube"],
  ["updates","↻","Atualizações"],
  ["profile", "◎", "Perfil"],
];
export function landing(registered=null) {
 const tiles=[["emp-custom-2","Compre e venda","Negocie "+cars.length+" veículos, obtenha lucro ou prejuízo e evolua sua concessionária."],["emp-custom-extra-1","Super Carros","Superesportivos · Edição Limitada · Competição · CarPass · VIP · Clássicos."],["v143","Domine a competição","Ligas e divisões para você dominar e chegar ao pódio."]];
 return '<main class="landing landing-final"><header class="landing-header"><a class="brand" href="./"><span class="logo">44K</span><span>GARAGEM <b>44K</b><small>SIMULADOR AUTOMOTIVO</small></span></a>'+btn("Entrar na minha conta ↗","login","","outline")+'</header><section class="landing-hero"><div class="landing-text"><div class="eyebrow">SEU PRÓXIMO NEGÓCIO <strong>COMEÇA AQUI</strong></div><h1>De uma vaga<br>ao seu <em>império.</em></h1><p>Compre, negocie e venda. Domine o mercado, construa sua garagem dos sonhos e conquiste o pódio.</p><div class="landing-actions">'+btn("Começar minha garagem  →","start","","primary large")+btn("Já tenho uma conta","login","","outline large")+'</div><div class="landing-metrics"><div><strong>+'+Math.floor(cars.length/100)*100+'</strong><small>veículos disponíveis no catálogo</small></div><div><strong>'+(registered==null?"105+":num(105+registered))+'</strong><small>'+ (registered==null?"rivais virtuais + jogadores":"competidores · "+num(registered)+" contas reais")+'</small></div><div><strong>Novos sistemas</strong><small>Banco • Bolsa • Ferro-velho • Exposições</small></div></div></div><div class="landing-image"><div class="image-note">SHOWROOM 44K · ECONOMIA VIRTUAL</div></div></section><section class="landing-footer game-features">'+tiles.map(([id,title,desc])=>'<article>'+img(getItem(id))+'<div><h2>'+title+'</h2><p>'+desc+'</p></div></article>').join("")+'</section><footer class="landing-end">GARAGEM 44K <span>Simulação · Gestão · Negociação · Colecionismo · Competição</span><span>Arte Conceitual 3D</span></footer></main>';
}
const intro=[["NEGÓCIOS","Você escolhe a oportunidade.","Deslize para dispensar ou atender cada cliente.","emp-custom-2"],["NEGOCIAÇÃO","O risco faz parte do jogo.","Ajuste o preço, compare o lucro e escolha sua estratégia.","v12"],["SEU IMPÉRIO","Construa uma lenda.","Eventos, exposições, Banco Central, Bolsa, financiamentos e muito mais.","v45"]];
export function onboarding(step) {
 const x=intro[step],c=getItem(x[3]);
 const demo=step===0?'<div class="intro-demo swipe-demo"><span class="tag">CLIENTE · COMPRA</span><h2>Marina Duarte</h2>'+img(c)+'<p>Procura um esportivo · R$ 150 mil</p><div class="split"><b class="negative">← Dispensar</b><b class="positive">Atender →</b></div></div>':step===1?'<div class="intro-demo">'+[["Conservadora",90,3500],["Agressiva",42,29000]].map(([name,chance,profit])=>'<article class="demo-offer"><h3>'+name+'</h3><b>'+chance+'% de chance</b>'+progress(chance,100)+'<strong class="positive">+'+BRL(profit)+'</strong></article>').join("")+'</div>':'<div class="intro-demo">'+img(c)+'<div class="intro-systems"><b>🏆 Eventos</b><b>🏁 Exposições</b><b>🏦 Banco Central</b><b>📈 Bolsa</b></div></div>';
 return '<main class="intro intro-final"><header>'+btn("← Voltar","intro-back","","outline")+'<a class="brand"><span class="logo">44K</span> GARAGEM 44K</a><span>0'+(step+1)+' / 03</span></header><div class="intro-grid"><div><div class="eyebrow">'+x[0]+'</div><h1>'+x[1]+'</h1><p>'+x[2]+'</p><div class="steps">'+intro.map((_,i)=>'<i class="'+(i<=step?"active":"")+'"></i>').join("")+'</div>'+btn(step===2?"Abrir minha concessionária →":"Continuar →","intro-next","","primary large")+'</div>'+demo+'</div></main>';
}
export function shell(s, page, body, mode, user, guide, role=null,mailUnread=0,edition=false,cockpit={}) {
  const readyEvents=eventList(s).filter(e=>e.progress>=e.goal&&!s.eventClaims.includes(e.id)).length+cars.filter(c=>launchActive(c)&&!(s.launchEvents?.[c.id]?.parts>=10)).length;
  const claimed=new Set(s.claimed);let readyRewards=0;for(let i=1;i<=Math.min(MAX_REWARD_LEVEL,Math.floor(s.xp/100));i++)if(missionEligible(i,s))readyRewards+=Number(!claimed.has("f"+i))+Number(!!s.pass&&!claimed.has("p"+i));
  const newEvent=typeof sessionStorage!=="undefined"&&sessionStorage.getItem("44k-event-seen")!==eventWindow().id;
  const chatCount = s.chat.filter((c) => c.status === "open").length;
  const deliveryCount=(s.deliveryUnread||[]).length;
  const notices=deliveryCount+chatCount+Number(mailUnread||0)+(readyEvents+Number(newEvent))+Number(readyRewards)+transitCount(s);
  const account='<button class="account-row" data-action="nav" data-page="profile">' +
    playerAvatar(s.empire?.avatar?.character,s.name) +
    "<span><strong>" +
    esc(s.name) +
    "</strong><small>" +
    (user ? "Conta registrada" : "Sessão visitante") +
    '</small></span><span>›</span></button>';
  return (
    '<div class="app-shell'+(edition?' black-shell757 cockpit758'+(cockpit.focus?' focus758':'')+(cockpit.telemetry===true?' telemetry-open758':cockpit.telemetry===false?' telemetry-closed758':''):'')+'"><aside class="sidebar"><button class="mobile-close-menu" data-action="toggle-menu" aria-label="Fechar menu">×</button>'+account+'<div class="side-section">GERENCIAMENTO</div><nav>' +
    [...(user?nav:nav.concat([["chat","◉","Marketplace"],["stock","🏎️","Garagem"],["staff","♟","Funcionários"],["bills","▧","Contas a pagar"],["rank","▥","Ranking"],["rewards","♜","Missões"]])).filter(n=>!["mail","transport"].includes(n[0])||user),...(privileged(role)?[["admin","⚙","Administração"]]:[])]
      .map(
        ([key, icon, label, extra], i) =>
          (key === "events" ? '<div class="side-section">PROGRESSÃO</div>' : "") +
          '<button class="nav-item ' +
          (page === key || key==="sales"&&page==="chat" || key==="store"&&page==="stock" ? "active" : "") + (extra?" "+extra:"") +
          '" data-action="nav" data-page="' +
          key +
          '"><span class="nav-icon">' +
          icon +
          "</span>" +
          '<span class="nav-label">'+esc(label)+'</span>' + (key==="transport"&&transitCount(s)?'<span class="count">'+transitCount(s)+'</span>':"") + (key==="mail"&&mailUnread?'<span class="count">'+mailUnread+'</span>':"") + (key==="store"&&deliveryCount?'<span class="nav-unread" aria-label="'+deliveryCount+' novas entregas">+'+deliveryCount+'</span>':"")+(key==="profile"&&(readyRewards||mailUnread)?'<span class="nav-unread" aria-label="'+readyRewards+' missões">'+(readyRewards+mailUnread)+'</span>':"")+(key==="events"&&(readyEvents||newEvent)||key==="rewards"&&readyRewards?'<span class="nav-alert" aria-label="Novidade disponível"></span>':"") + (!featureUnlocked(s,key==="chat"?"connect":key)?'<small class="nav-lock">🔒</small>':"") +
          (key === "sales" && chatCount
            ? '<span class="count">' + chatCount + "</span>"
            : "") +
          "</button>",
      )
      .join("") +
    '</nav><div class="side-bottom">'+(user?'<button class="nav-item notice-button756" data-action="notices756"><span class="nav-icon">♧</span><span class="nav-label">Notificações</span><span data-notice-count756 hidden></span></button>':"")+'<button class="nav-item install-game" data-action="install-app"><span class="nav-icon">↓</span><span class="nav-label">Instalar aplicativo</span></button><div class="side-division">' +
    careerBadge(s)+tag(commercialPrestige761(s.score),"rank") +
    "<b>" +
    num(s.score) +
    " prestígio</b>" +
    progress(s.score, divisions.find((d) => d.min > s.score)?.min || 15000) +
    '</div>'+(role==='admin'?'<a class="studio-side-link" href="studio.html" target="_blank" rel="noopener">✦ Studio 44K ↗</a>':"")+'</div></aside><button type="button" class="menu-scrim" data-action="toggle-menu" aria-label="Fechar menu"></button><section class="workspace" data-screen="' + esc(page) + '">'+(edition?blackHud757(s,notices):'<header class="topbar"><button class="mobile-menu" data-action="toggle-menu" aria-label="Abrir menu" aria-expanded="false"><span aria-hidden="true">☰</span>'+(notices?'<span class="mobile-menu-badge" aria-label="'+notices+' notificações">'+(notices>99?"99+":notices)+'</span>':"")+'</button><div class="top-brand"><span class="logo">44K</span> <b>GARAGEM 44K</b></div><div class="breadcrumb" hidden>Minha garagem <span>/</span> ' +
    '<span class="breadcrumb-label">'+esc(nav.find((n) => n[0] === page)?.[2]||({favorites:"Favoritos",admin:"Administração"}[page])||"")+'</span>' +
    '</div><div class="top-balances"><div><small>DINHEIRO</small><strong id="top-cash">' +
    compact(s.cash) +
    "</strong></div><div><small>PATRIMÔNIO ATUAL</small><strong>"+compact(worth(s))+"</strong></div><div><small>PISTÕES</small><strong>◉ " +
    num(s.pistons) +
    '</strong></div><div><small>VIP</small><strong>'+ (activeVIP(s)?"Nível "+vipTier(s):"Livre")+'</strong></div><div><small>CarPass</small><strong>'+(s.pass?"Ativo":"Livre")+'</strong></div></div><button class="balance-more" data-action="toggle-balances" aria-label="Mostrar mais saldos" aria-expanded="false">⌄</button>'+careerBadge(s)+'</header>')+(edition?'<div class="ticker757">'+marketTicker(s)+'</div>'+cockpitContext758(page,role,cockpit)+'<div class="stage758" data-screen="'+esc(page)+'">':user?cockpitContext758(page,role,cockpit):'')+'<main class="content">'+
    body +
    "</main>"+(edition?rail757(s,page,cockpit)+"</div>"+dock757(page,role):"")+"</section>" +
    guide +
    "</div>"
  );
}
export function sales(s,extra="",options={}) { return salesDesk(s,s.tutorialComplete?(options.black757?"":marketTicker(s))+quotaPanel(s)+extra:"",options); }
export function autoTeam752(s){return (s.club?'<div class="panel auto-team"><b>Equipe de vendedores automática</b>'+btn(s.autoSales?"Pausar equipe":"Ativar equipe","auto-sales",'data-enabled="'+(!s.autoSales)+'"',"outline")+'</div>':""); }
const mood913=c=>{const m=leadMood913(c);return m?'<span class="lead-mood913 '+m.tone+'" title="Rodadas disponíveis: '+m.left+'">'+esc(m.label)+' · '+m.left+'/'+m.initial+'</span>':"";};
export function chats(s, selected, tab = "messages",compactMode=false) {
  if (tab !== "messages") return socialBrowser(s, tab);
  let list = s.chat,
    c = list.find((x) => x.id === selected) || list[0],
    car = c && getItem(c.modelId);
  const openCount=list.filter(x=>x.status==="open").length;
  return (
    head(
      "44K Marketplace",
      "Seu navegador interno de negócios, clientes e classificados.",
    ) + '<div class="marketplace-actions">'+btn("Benefícios","marketplace-benefits","","outline")+'</div>'+connectTabs("messages") +
    (c
      ? '<div class="chat-layout panel">'+(compactMode?'<details class="chat-list quick-disclosure panel" data-quick-disclosure="chat-inbox"><summary><span>Conversas</span><small>'+openCount+' abertas</small><span class="disclosure-arrow" aria-hidden="true">⌄</span></summary><div class="chat-inbox-items">':'<div class="chat-list"><h3>Caixa de entrada <span>'+openCount+'</span></h3>') +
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
              "</strong>"+mood913(x)+"<small>" +
              esc(getItem(x.modelId)?.model||"Veículo indisponível") +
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
        (compactMode?'</div></details>':'</div>')+'<div class="chat-main"><header class="chat-header">' +
        avatar(c.name) +
        "<div><h2>" +
        esc(c.name) +
        "</h2>"+mood913(c)+"<small>" +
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
        '</div>'+chatDealSummary(s,c)+'</div>'
      : empty(
          "Nenhuma negociação",
          "Atenda uma proposta da Central de vendas para iniciar.",
          btn("Buscar propostas", "nav", 'data-page="sales"', "primary"),
        ))
  );
}
function groupHeader(list,i,group,groups){const k=group(list[i]);return !i||group(list[i-1])!==k?'<h2 class="catalog-section" data-category-section="'+esc(k)+'">'+esc(groups.find(x=>x[0]===k)?.[1]||k)+'</h2>':"";}
function showroom757(s,rows,stock,f){
 if(!f.black757||!rows.length||f.requestMode||f.pane758==="catalog")return "";
 const selected=rows.find(x=>(stock?x.id:x.id)===f.featured757)||rows[0],u=stock?selected:null,c=stock?getItem(selected.modelId):selected;
 if(!c)return "";
 return '<section class="showroom757 showroom758"><header><div><small>SHOWROOM 44K</small><h2>'+esc(stock?"Seu exemplar":"Mercado de veículos")+'</h2></div><span>'+rows.length+' opções</span></header>'+variantInfo(c,s,stock?"stock":"browse",u)+'<div class="showroom-select757">'+rows.map(x=>{const v=stock?getItem(x.modelId):x;return '<button class="'+(x.id===selected.id?"active":"")+'" data-action="showroom-select757" data-id="'+esc(x.id)+'">'+img(v)+'<span>'+esc(v.model)+'</span><small>'+compact(v.price)+'</small></button>';}).join("")+'</div></section>';
}
export function market(s, tab, filter, query, page, favoritesOnly=false, f={},pageSize=12,stockSize=24) {
  const stock=tab==="stock"||tab.startsWith("stock:");
  const groups=[["all","Todos"],["regular","Mercado"],["pass","CarPass"],["vip","VIP"],["fragments","Fragmentos"],["auction","Leilão"],["eventOnly","Eventos"],["upcoming","Em breve"],["favorites","♥ Favoritos"]];
  const groupOf=c=>groupCategory(c);
  const stockGroups=groups.filter(([k])=>k==="all"||s.inventory.some(u=>groupOf(getItem(u.modelId))===k)||k==="favorites");
  const active=stock?(tab.split(":")[1]||"all"):tab;
  let top=(f.black757?"":head(stock?"Meus Veículos":"Mercado de veículos",stock?"Organize os seus veículos, manutenção e transporte.":"Explore todos os canais e descubra seu próximo carro."))+
    (f.unified770?'': '<div class="tabs category-tabs">'+(stock?stockGroups.filter(([id])=>id!=="favorites"):groups.filter(([id])=>s.uiRole==="admin"||id!=="eventOnly"&&id!=="upcoming"||id==="eventOnly"&&ownership762(s,"garage")>=75||id==="upcoming"&&ownership762(s,"garage")===100)).map(([id,label])=>btn(stock&&id==="regular"?"Convencionais":label,"market-tab",'data-tab="'+(stock?"stock:"+id:id)+'"',active===id?"active":"ghost")).join("")+'</div>');
  if(f.unified770&&f.black757&&(stock||!s.supplier910Enabled))top+='<div class="view-mode770" aria-label="Modo de exibição">'+btn("Grade","market-pane758",'data-pane="catalog"',f.pane758==="catalog"?"active":"outline")+btn("Destaque individual","market-pane758",'data-pane="showroom"',f.pane758==="showroom"?"active":"outline")+'</div>';
  if (stock) {
    const inventory = sortVehicles(s.inventory.filter(u=>(f.unified770||!u.displayed)&&!u.detranYard766&&!u.detran762?.poundAt&&(!favoritesOnly&&active!=="favorites" || isFavorite(s,u.modelId))&& (["all","favorites"].includes(active)||groupOf(getItem(u.modelId))===active)&&filtersMatch(getItem(u.modelId),f,u)),f.sort,u=>getItem(u.modelId)).sort(active==="all"?(a,b)=>groups.findIndex(x=>x[0]===groupOf(getItem(a.modelId)))-groups.findIndex(x=>x[0]===groupOf(getItem(b.modelId))):()=>0);
    const result=listPage(inventory,page,stockSize),reserved=reservedSlots(s);
    const capacity='<div class="summary-strip stock-capacity"><div><small>Capacidade</small><h2>'+(s.inventory.length+reserved)+' / '+s.capacity+'</h2><small>'+reserved+' em leilão / reserva / transporte</small></div>'+progress(s.inventory.length+reserved,s.capacity)+btn("Expandir loja","upgrade","","outline")+'</div>';
    if(f.black757&&f.pane758!=="catalog"&&result.rows.length&&!f.requestMode)return top+disclosure("stock-overview","Garagem e entregas",capacity+(s.tutorialComplete&&!f.unified770?transportSummary(s):""),(s.inventory.length+reserved)+" / "+s.capacity+" vagas","stock-overview")+filtersPanel("stock",f)+showroom757(s,result.rows,true,f)+'<div class="vehicle-list-tools">'+(f.unified770?"":favoriteFilter(favoritesOnly,"market-favorites"))+'<span>'+result.count+' veículos</span></div>'+listPager(result,"market-page");
    return top+disclosure("stock-overview","Garagem e entregas",capacity+(s.tutorialComplete&&!f.unified770?transportSummary(s):""),(s.inventory.length+reserved)+" / "+s.capacity+" vagas","stock-overview")+
      filtersPanel("stock",f)+showroom757(s,result.rows,true,f)+'<div class="vehicle-list-tools" data-list-start="stock">'+(f.unified770?"":favoriteFilter(favoritesOnly,"market-favorites"))+'<span class="muted">'+result.count+' veículos</span></div>'+
      (inventory.length?'<div class="car-grid vehicle-flip-grid showroom-grid762">'+result.rows.map((u,i)=>groupHeader(result.rows,i,x=>groupOf(getItem(x.modelId)),groups)+stockVehicleCard(getItem(u.modelId),s,u)).join("")+'</div>'+listPager(result,"market-page"):
        empty(favoritesOnly||active==="favorites"?"Nenhum favorito no estoque":"Estoque vazio",favoritesOnly||active==="favorites"?"Marque veículos com o coração na ficha.":"Compre um veículo no mercado."));

  }
  if(s.supplier910Enabled&&!f.requestMode)top+=supplierOverview910(s,tab,f);
  if(s.ownerUid&&!f.unified770)top+='<div class="vehicle-list-tools">'+btn("Revisar compras em lote","cart762-open","","outline")+'</div>';
  if(tab==="upcoming")top+=disclosure("upcoming","Calendário de lançamentos",marchBanner(s)+launchBanner(s),"Ver campanhas");
  const category=customSegments.find(x=>x.name===f.category);
  if(category)top+='<div class="category-cover"><img src="'+esc(category.image||getBackground(category.background)?.file||"assets/hero-market.webp")+'" alt=""><div><h2>'+esc(category.name)+'</h2><p>'+esc(category.description||"")+'</p></div></div>';
  let data=cars.filter(c=>s.uiRole==="admin"?(tab==="favorites"||!c.variantOf||c.variantListed):variantMarketVisible(c)||(tab==="favorites"&&!variantHidden(c)&&!variantLocked(c)&&marketListed(c))).filter(c=>eventOnly(c)||!c.dynamic||launchVisible(c)||variantLocked(c)&&!variantHidden(c)||s.uiRole==="admin").filter(c=>tab==="favorites"?isFavorite(s,c.id):tab==="all"||tab==="upcoming"&&releaseAt(c)>gameNow()||groupOf(c)===tab||tab==="regular"&&groupOf(c)==="upcoming"&&releaseAt(c)<=gameNow()+48*3600000);
  if(f.unified770&&!stock&&!f.requestMode)data=data.filter(c=>groupOf(c)!=="auction");
  if(s.uiRole!=="admin"&&s.ownerUid)data=data.filter(c=>(!eventOnly(c)||tab==="eventOnly"&&s.supplier910Enabled||s.eventEntitlements910?.[c.id]?.status==="available"||ownership762(s,"garage")>=75)&&(releaseAt(c)<=gameNow()+48*3600000||ownership762(s,"garage")===100));
  const customer=f.requestId752?[...s.proposals,...s.chat].find(p=>p.id===f.requestId752&&p.type==="sell"&&p.status!=="done"&&p.status!=="closed"&&(!p.expiresAt||p.expiresAt>gameNow())):null;
  const order=f.orderId901?(s.sales900?.contracts||[]).find(x=>x.id===f.orderId901&&["offered","active"].includes(x.status)):null,modernLot=customer?.lot900?.length?customer:order,missing901=modernLot?lotRows901(s,modernLot).filter(r=>r.status==="missing").map(r=>r.id):[];
  const bulk=f.bulkId752&&s.empire?.bulk?.id===f.bulkId752&&!s.empire.bulk.dismissed?s.empire.bulk:null,missing=bulk?missingBulk752(s):[];
  if(f.requestMode)data=cars.filter(c=>!variantHidden(c)&&!variantLocked(c)&&!eventOnly(c)&&marketListed(c)&&!purchaseBlock(c,s)&&filtersMatch(c,f));
  if(f.bulkId752)data=bulk?data.filter(c=>missing.some(id=>sameBulkModel752(id,c.id))):[];
  const estimates=new Map();
  if(modernLot||f.orderId901)data=modernLot?data.filter(c=>missing901.some(id=>sameLotModel901(id,c.id))&&(!f.lotModel901||sameLotModel901(f.lotModel901,c.id))):[];
  else if(customer?.sales900)data=data.filter(c=>customer.pool900==="base"&&(affinity900(customer,c)>0||sameLotModel901(c.id,customer.modelId)));
  else if(f.requestId752)data=customer?data.filter(c=>{const estimate=customerEstimate752(s,customer,c);if(estimate)estimates.set(c.id,estimate);return !!estimate;}):[];
  if(favoritesOnly)data=data.filter(c=>isFavorite(s,c.id));
  data=sortVehicles(data.filter(c=>filtersMatch(c,f)||!f.requestMode&&(c.variantIds||[]).map(getItem).filter(Boolean).some(v=>!variantHidden(v)&&!variantLocked(v)&&!v.variantListed&&filtersMatch(v,f))),f.sort||"level");
  if(f.requestMode)data=requestCards751(data);else if(tab!=="favorites"&&tab!=="upcoming")data=sortVehicles(collapseColorCards(data),f.sort||"level");
  if(!f.requestMode)data.sort((a,b)=>Number(releaseAt(b)>gameNow()&&releaseAt(b)<=gameNow()+48*3600000)-Number(releaseAt(a)>gameNow()&&releaseAt(a)<=gameNow()+48*3600000));
  const result=listPage(data,page,pageSize),count=result.count,visible=result.rows;
  let benefits="";
  if (tab === "pass")
    benefits +=
      '<div class="promo-banner pass-banner"><div><div class="eyebrow orange">TEMPORADA 01 · ACESSO ESPECIAL</div><h2>CarPass 44K</h2><p>Receba uma unidade de cada CarPass atual e dos futuros lançamentos elegíveis. A cada 45 dias, um modelo passa para o mercado normal, na ordem de lançamento.</p>' +
      btn(
        s.pass ? "CarPass ativo" : "Adquirir CarPass",
        "pack",
        'data-id="pass"',
        "primary",
      ) +
      "</div>" +
      img(cars.find(c=>!variantLocked(c)&&c.category==="CarPass"&&c.media.render) || getItem("v31")) +
      "</div>";
  if (tab === "vip") benefits += vipProgress(s)+ '<div class="promo-banner vip-banner"><div><div class="eyebrow orange">PASSE VIP</div><h2>Seleção de acesso restrito</h2><p>Compra direta exclusiva: Acesso reservado ao nível e ao benefício VIP exigidos.</p>' + btn(s.vip?"VIP ativo":"Resgatar Passe VIP · pistões","pack",'data-id="vip"',"primary") + '</div>' + img(cars.find(c=>!variantLocked(c)&&c.category==="VIP")) + "</div>";
  if (tab === "fragments")
    benefits +=
      '<div class="promo-banner fragment-banner"><div><div class="eyebrow orange">COLEÇÃO RARA</div><h2><img class="reward-icon" src="assets/reward-fragment.webp" alt=""> Supercarros por fragmentos</h2><p>Seu saldo: ' +
      s.fragments +
      " fragmentos. Troque por veículos exclusivos.</p>" +
      btn("Obter fragmentos", "nav", 'data-page="club"', "primary") +
      "</div>" +
      img(cars.find(c=>!variantLocked(c)&&c.custom) || getItem("v34")) +
      "</div>";
  if(!s.supplier910Enabled&&f.black757&&f.pane758!=="catalog"&&visible.length&&!f.requestMode)return top+(benefits?disclosure("market-benefits:"+tab,"Benefícios e informações",benefits):"")+filtersPanel("market",{...f,sort:f.sort||"level"})+showroom757(s,visible,false,f)+'<div class="vehicle-list-tools">'+(f.unified770?"":favoriteFilter(favoritesOnly,"market-favorites"))+'<span>'+count+' veículos</span></div>'+listPager(result,"market-page");
  return (
    top + (benefits?disclosure("market-benefits:"+tab,"Benefícios e informações",benefits):"")+
    (f.requestMode?'<div class="client-filter-banner guided752"><div><b>'+(modernLot?"Pedido · "+missing901.length+" modelo(s) a adquirir":f.bulkId752?"Pedido VIP · "+missing.length+" modelos a adquirir":customer?esc(customer.name)+" · modelos compatíveis":"Modelos compatíveis com o cliente")+'</b><span>'+(modernLot?"Modelos faltantes. Exemplares em trânsito ou no pátio não precisam ser recomprados.":customer?.sales900&&customer.pool900!=="base"?"Este cliente exige procedência do Ferro-velho ou da Casa de Leilões.":customer?.sales900?"Modelos de preferência principal ou secundária; a venda depende do exemplar disponível.":f.bulkId752?(bulk?"Somente modelos ainda não comprados; entregas pendentes não precisam ser recompradas.":"Pedido encerrado."):customer?"Chance estimada pelo motor de negociação, com preço proposto para margem de 10% sobre o custo de aquisição. Não garante a venda.":f.requestId752?"A proposta já foi encerrada ou expirou.":"Requisitos e faixa de preço aplicados.")+'</span></div>'+btn("Voltar às vendas","nav",'data-page="sales"'+(order?' data-tab="vip"':""),"primary small")+btn("Limpar busca","clear-filters",'data-scope="market"',"outline small")+'</div>':"")+filtersPanel("market",{...f,sort:f.sort||"level"})+showroom757(s,visible,false,f)+'<div class="vehicle-list-tools" data-list-start="market">'+(f.unified770?"":favoriteFilter(favoritesOnly,"market-favorites"))+'<span class="muted">'+
    count + ' veículos</span></div><div class="car-grid vehicle-flip-grid showroom-grid762'+(f.requestMode?" guided-showroom762":"")+'">' +
    visible.map(c=>marketVehicleCard(c,s,{requestMode:!!f.requestMode,estimate:bulk?bulkEstimate752(s,c):customer?estimates.get(c.id):null})).join("") +
    "</div>" +
    (count
      ? listPager(result,"market-page")
      : empty(
          "Nenhum modelo encontrado",
          "Altere os filtros para ver mais veículos.",
        ))
  );
}
export function auctions(s, tab, favoritesOnly=false, f={},page=1,size=12,unified770=false) {
  let list = s.auctions.filter((a) =>
    ["lots","detran"].includes(tab) ? false : tab === "ended"
      ? a.settled
      : tab === "mine"
        ? a.seller === "player" || a.leader === "player"
        : tab === "super" ? !a.settled && getItem(a.modelId).category==="Supercoleção" : tab === "vip" ? !a.settled && getItem(a.modelId).category==="VIP" : !a.settled,
  );
  if (favoritesOnly) list=list.filter(a=>isFavorite(s,a.modelId));
  list=sortVehicles(list.filter(a=>filtersMatch({...getItem(a.modelId),price:a.bid},f)),f.sort,a=>({...getItem(a.modelId),price:a.bid}));
  const result=listPage(list,page,size);
  return (
    (unified770?'<h2 class="section-title">'+(tab==="ended"?"Histórico de lotes":tab==="mine"?"Meus lotes locais":"Outros lotes")+"</h2>":
    head(
      "Leilão ao vivo",
      "Rodadas oficiais, lances de jogadores e coleções em lote.",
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
      ["shareholder","Acionistas"],
      ["lots", "Leilões em lote"],
      ["detran", "Lotes do Detran"],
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
    '</div>')+(["detran","shareholder"].includes(tab)?"":filtersPanel("auction",f)+'<div class="vehicle-list-tools" data-list-start="auction">'+favoriteFilter(favoritesOnly,"auction-favorites")+'<span class="muted">'+result.count+' lotes</span></div><div class="car-grid auction-grid vehicle-flip-grid">' +
    result.rows.map(a=>auctionVehicleCard(getItem(a.modelId),s,a)).join("") +
    "</div>" +
    (list.length
      ? listPager(result,"auction-page")
      : empty(
          "Nenhum lote nesta categoria",
          "Confira as próximas rodadas da Casa 44K abaixo.",
        ))
)  );
}
export function store(s, tab, garage=false,unified770=false) {
  const tabs = [
    ["summary", "Visão geral"],
    ...(s.tutorialComplete?[["vehicles","Meus Veículos"]]:[]),
    ["staff", "Funcionários"],
    ...(s.tutorialComplete?[["paint","Pinturas"]]:[]),
    ...(s.tutorialComplete&&!garage?[["strategy","Especializações e filiais"]]:[]),
    ...(!s.tutorialComplete?[["bills","Contas a pagar"]]:[]),
    ["ledger", "Extrato"],
  ];
  let top = unified770?"":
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
          i==="vehicles"?"nav":"store-tab",
          i==="vehicles"?'data-page="stock"':'data-tab="' + i + '"',
          tab === i ? "active" : "ghost",
        ),
      )
      .join("") +
    "</div>";
  if(tab==="strategy")return top;
  if(tab==="paint")return top+paintWorkshop74(s);
  if(tab==="staff"&&s.ownerUid)return top+autoTeam752(s)+buyerPanel74(s)+staffGrid762(s);
  if(tab==="staff"){const level=careerLevel(s);return top+autoTeam752(s)+buyerPanel74(s)+Object.entries(STAFF_GROUPS).map(([key,label])=>{
    const hired=s.staff.filter(id=>staffRole(id)?.group===key).length;
    return '<h2 class="section-title">'+label+' · '+hired+' / '+staffLimit(level,key)+'</h2><div class="feature-grid staff-grid">'+staffCatalog.filter(f=>staffRole(f.id)?.group===key).map(f=>{const active=s.staff.includes(f.id),blocked=staffHireBlock(s,f.id,level),h=staffHappiness(s,f.id),w=staffWage(s,f.id),state=h>=75?"Muito feliz":h>=45?"Satisfeito":"Insatisfeito";return '<article class="panel employee"><div class="employee-icon">'+({care:"⚙",sales:"↗",management:"▤",acquisition:"⌕"}[key])+'</div><h2>'+esc(f.name)+'</h2><p>'+esc(f.desc)+'</p><div class="split"><span>Contratação</span><b>'+BRL(f.fee)+'</b></div><div class="split"><span>Salário / dia</span><b>'+BRL(w)+'</b></div>'+(active?'<div class="staff-happiness"><b>'+state+' · '+h+'%</b>'+progress(h,100)+'<small>Produtividade '+Math.round(staffEfficiency(s,f.id)*100)+'%</small></div><form class="empire-form" data-empire-op="staffWage"><input type="hidden" name="id" value="'+f.id+'"><label>Reajustar salário (R$)<input name="wage" type="number" min="'+Math.ceil(f.wage*.5)+'" max="'+f.wage*3+'" value="'+w+'" required></label><button class="btn primary" type="submit">Salvar salário</button></form>':blocked?'<p class="muted">🔒 '+esc(blocked)+'</p>':"")+btn(active?"Demitir":"Contratar","staff",'data-id="'+f.id+'" '+(!active&&blocked?"disabled":""),active?"outline":"primary")+'</article>';}).join("")+'</div>';
  }).join("");}
  if (tab === "bills")
    return (
      (garage?head("Contas a pagar","Despesas da sua garagem e da concessionária."):top) +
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
    '<section class="store-hero750"><div><small>PAINEL DE CONTROLE · '+(s.branchId750?"FILIAL":"MATRIZ")+'</small><h2>'+esc(s.name)+'</h2><p>Patrimônio líquido</p><strong title="'+BRL(worth(s))+'">'+compact(worth(s))+'</strong></div><div class="store-hero750-level"><small>Nível de carreira</small><b>'+careerLevel(s)+' / 100</b>'+progress(careerLevel(s),100)+'</div></section><div class="stat-grid store-grid750">' +
    stat("Caixa", compact(s.cash), "Disponível para investir", "accent") +
    stat("Receita total", compact(s.revenue), "Vendas concluídas") +
    stat("Lucro acumulado", compact(s.profit), "Receita menos custo") +
    stat("Capacidade", s.inventory.length+" / "+s.capacity, "Veículos em estoque") +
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
export function ranking(s,other,division,user,root){return rankingBeta(s,other,division,user,root);}
export function events(s,world,scope){return eventsBeta(s,world,scope);}
export function vipProgress(s){
 const current=vipTier(s),points=s.vipPoints||0;
 return '<section class="panel vip-progress"><h2>Passe VIP · '+(current?"Nível "+current:"Ganhe seu acesso")+'</h2><p>350 pontos por dia de atividade, creditados na próxima virada de meia-noite (BRT). Ativação válida por 30 dias. Acumule antes de resgatar.</p><strong>'+num(points)+' pontos VIP</strong><div class="vip-tier-grid">'+VIP_TIERS.map(t=>'<article><span class="eyebrow orange">NÍVEL '+t.level+'</span><h3>'+num(t.points)+' pontos</h3>'+progress(Math.min(points,t.points),t.points)+btn(current>=t.level?"Ativo":points>=t.points?"Ativar por 30 dias":"Acumular pontos","activate-vip",'data-level="'+t.level+'" '+(current>=t.level||points<t.points?"disabled":""),"primary")+'</article>').join("")+'</div></section>';
}
export function club(s, tab, role=null) {
 if(tab==="all")return head("Clube 44K","Escolha sua categoria")+(role==="admin"?'<p class="panel">Entrega de teste · Admin — abra a categoria Pistões ou Benefícios.</p>':"")+'<div class="shop73-grid">'+[["benefits","Benefícios","hero-club.webp","CarPass e VIP"],["pistons","Pistões","reward-pistons.webp","Pacotes via WhatsApp"],["fragments","Fragmentos","reward-fragment.webp","Complete seus modelos"],["boosters","Bônus de negociação","reward-super.webp","Aprimore a negociação"],["skins","Pinturas","hero-market.webp","Personalize seu showroom"],["decor","Decoração","hero-sales.webp","Transforme a concessionária"],["history","Histórico","hero-rank.webp","Suas entregas"]].map(([id,title,file,desc])=>'<button type="button" class="shop73-tile" data-action="club-tab" data-tab="'+id+'" style="--tile:url(assets/'+file+')"><strong>'+title+'</strong><span>'+desc+'</span></button>').join("")+'</div>';
  const tabs = [
    ["benefits", "Benefícios"],
    ["pistons", "Pistões"],
    ["fragments", "Fragmentos"],
    ["skins", "Pinturas"],
    ["decor", "Decoração"],
    ["boosters","Bônus de negociação"],
    ["history", "Histórico"],
  ];
  let top =
    head(
      "Clube",
      "Pacotes e pistões via atendimento. Peças, bônus e fragmentos em pistões.",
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
  if(tab==="benefits")top+=vipProgress(s);
  if (tab === "history")
    return (
      top +
      '<div class="panel"><h2>Histórico de entregas</h2>' +
      (s.purchasesSim.length
        ? s.purchasesSim
            .map(
              (p) =>
                '<div class="split transaction"><div><strong>' +
                esc(p.pack) +
                "</strong><small>" +
                new Date(p.at).toLocaleString("pt-BR") +
                "</small></div><b>" +
                (p.pistonCost?num(p.pistonCost)+" pistões":"Entrega manual") +
                "</b>" +
                tag("Entregue", "good") +
                "</div>",
            )
            .join("")
        : empty("Nenhuma compra", "Os pacotes entregues aparecem aqui.")) +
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
            '<article class="panel cosmetic-card"><div class="swatch swatch-' + i + (tab==='decor'?' decor-swatch':'') + '"><h2>'+esc(n)+'</h2></div>' +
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
      ? p.pass || p.club || p.vip || p.collector
      : tab === "pistons"
        ? p.id.startsWith("pistons")
        : tab==="boosters"?["ipva","super-sale"].includes(p.id):p.id.startsWith("fragment"),
  );
  if (tab === "benefits") ps.sort((a,b)=>(a.pass?0:a.vip?1:2)-(b.pass?0:b.vip?1:2));
  else ps.sort((a,b)=>(a.pistons||a.fragments)-(b.pistons||b.fragments));
  if (tab === "benefits")
    top +=
      '<div class="promo-banner benefit-banner"><div><div class="eyebrow orange">BENEFÍCIOS 44K</div><h2>O próximo nível da sua coleção.</h2><p>Obtenha pistões, acesso de temporada e veículos exclusivos para sua concessionária.</p></div>' +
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
           '<article class="panel pack"><div class="pack-visual '+(p.pass||p.vip||p.club||p.collector?'pack-benefit':'pack-resource')+'" style="--pack-art:url(assets/hero-'+(p.pass&&p.vip?'rank':p.pass?'market':p.vip?'club':p.collector?'auction':p.club?'sales':'events')+'.webp)"><span class="pack-symbol">' +
          (p.fragments ? '<img class="resource-inline-icon" src="assets/reward-fragment.webp" alt="Fragmentos">' : p.pass ? "✦" : p.vip ? "♛" : p.club ? "♜" : "◉") +
          '</span><h2>' + esc(p.name) + '</h2></div><p>' +
          esc(packDescription(p,s))+
          '</p>'+(p.vip&&activeVIP(s)?'<p>Válido até '+new Date(s.vipUntil).toLocaleString("pt-BR")+'</p>':"")+
          '<div class="pack-price">'+(p.pistonCost?num(p.pistonCost)+" ◉ pistões":'R$ '+(packPrice(p,s)||0).toFixed(2).replace(".",","))+'</div>'+
          (p.pistonCost?btn(packageActive(p,s)?"Benefício ativo":"Resgatar benefício","pack",'data-id="'+p.id+'" '+(packageActive(p,s)?"disabled":""),"primary"):btn("Chamar no WhatsApp","pack",'data-id="'+p.id+'"',"primary"))+
          (role==="admin"?btn(packageActive(p,s)?"Já entregue · Admin":"Entrega de teste · Admin","test-pack",'data-id="'+p.id+'" '+(packageActive(p,s)?"disabled":""),"outline"):"")+
          "</article>",
      )
      .join("") +
    "</div>"
  );
}
export function rewards(s,page){
 const levels=Array.from({length:REWARD_PER_PAGE},(_,i)=>(page-1)*REWARD_PER_PAGE+i+1);
 const claimed=s.claimed||[];
 const cell=(l,pr)=>{
  const r=rewardFor(l,pr,s),done=claimed.includes((pr?"p":"f")+l),missing=Math.max(0,r.required-s.xp),objective=missionObjective(l,s),ready=missionEligible(l,s)&&(!pr||s.pass);
  const item=getItem(r.carId||r.collectibleId),resource=r.tuningParts?"tuning":r.fragments?"fragment":r.superTokens?"super":r.ipvaTokens?"ipva":r.pistons?"pistons":"cash";
  const name=item?item.brand+" "+item.model:r.cash?BRL(r.cash):r.pistons?num(r.pistons)+" pistões":r.fragments?num(r.fragments)+" fragmentos":r.tuningParts?num(r.tuningParts)+" peças de tuning":r.ipvaTokens?num(r.ipvaTokens)+" IPVA pago":r.superTokens?num(r.superTokens)+" super vendas":"Recompensa";
  const label=done?"✓ Resgatado":missing?"Faltam "+num(missing)+" XP":objective&&objective.progress<objective.goal?"Objetivo pendente":pr&&!s.pass?"Requer CarPass":"Resgatar recompensa";
  return '<article class="mission-track-card '+(pr?"mission-premium":"mission-free")+(ready&&!done?" mission-ready":"")+(done?" mission-done":"")+'"><span class="mission-track-label">'+(pr?"✦ CarPass":"Recompensa grátis")+'</span><div class="mission-track-art '+(item?"mission-vehicle":"")+'">'+(item?img(item):'<img loading="lazy" src="assets/reward-'+resource+'.webp" alt="">')+'</div><h3>'+esc(name)+'</h3><div class="mission-track-rewards">'+rewardChips({...r,cash:!item&&r.cash?0:r.cash})+'</div>'+(objective?'<p class="mission-objective">'+esc(objective.label)+": "+num(objective.progress)+" / "+num(objective.goal)+'</p>':"")+'<div class="mission-track-actions">'+btn(label,"claim-reward",'data-level="'+l+'" data-premium="'+pr+'" '+(!ready||done?"disabled":""),ready&&!done?"primary":"outline")+(s.uiRole==="admin"?btn("Editar prêmio","admin-mission-reward",'data-id="'+(pr?"p":"f")+l+'"',"outline small"):"")+'</div></article>';
 };
 const nav=btn("← Anterior","reward-page",'data-page="'+Math.max(1,page-1)+'" '+(page===1?"disabled":""),"outline")+'<span>Etapas '+levels[0]+'–'+levels.at(-1)+' <small>Página '+page+' / '+REWARD_PAGES+'</small></span>'+btn("Próxima →","reward-page",'data-page="'+Math.min(REWARD_PAGES,page+1)+'" '+(page===REWARD_PAGES?"disabled":""),"outline");
 return head("Missões","Sua evolução, suas recompensas.","")+rewardPreview(missionRows73(s,MAX_REWARD_LEVEL,rewardFor),"missions")+btn("Coletar tudo disponível","empire-action",'data-op="collectAll"',"primary")+
 '<section class="mission-board"><header class="mission-board-hero"><div><span class="eyebrow orange">TRILHA DE EVOLUÇÃO</span><h2>Pista de conquistas 44K</h2><p>Ganhe XP com vendas, compras e eventos.</p></div><div class="mission-board-score"><strong>🏆 '+num(s.xp)+' XP</strong><small>'+num(s.fragments||0)+' fragmentos livres</small>'+btn(s.pass?"CarPass ativo":"Ativar CarPass","pack",'data-id="pass" '+(s.pass?"disabled":""),"outline")+'</div>'+progress(s.xp,missionXp750(MAX_REWARD_LEVEL,s))+'</header>'+
 '<div class="mission-track-head"><span>TRILHA GRÁTIS</span><span>MARCO</span><span>CARPASS PREMIUM</span></div><div class="mission-track-body">'+levels.map(l=>'<div class="mission-track-row">'+cell(l,false)+'<div class="mission-milestone '+(s.xp>=missionXp750(l,s)?"reached":"")+'"><span>🏆</span><b>'+num(missionXp750(l,s))+'</b><small>XP · '+l+'</small></div>'+cell(l,true)+'</div>').join("")+'</div><footer class="mission-track-nav">'+nav+'</footer></section>';
}
export function profile(s, user, tab, category) {
  if (tab === "collection") {
    let data = [
      ...collectibles,
      ...cars.filter((c) => !variantLocked(c)&&c.category === "Coleção"),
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
            '<small class="muted">Valor de mercado</small>',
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
    playerAvatar(s.empire?.avatar?.character,s.name) +
    "<h1>" +
    esc(s.name) +
    "</h1><p>" +
    tag(commercialPrestige761(s.score),"rank") +
    " " +
    num(s.score) +
    " pontos • nível " +
    s.level +
    "</p><h2>" +
    BRL(worth(s)) +
    "</h2><p>Patrimônio estimado</p>" +
    btn("✎ Editar nome da loja", "rename", "", "outline")+btn("✎ Avatar e região","edit-pilot","","outline")+btn("Ver Garagem 3D","nav",'data-page="garage"',"outline") +
    '</div></div><details class="panel quick-disclosure profile-medals" data-quick-disclosure="achievements"><summary>Conquistas · 10 níveis por objetivo</summary><div class="achievement-grid">'+achievementTracks(s).map(a=>'<article class="trophy-card '+(a.claimed?"":"locked-achievement")+'">'+trophyArt(a.tier)+'<b>'+esc(a.label)+'</b><small>Nível '+a.level+' / 10 · '+a.claimed+' concluídos</small>'+progress(a.value,a.goal)+'<span>'+num(a.value)+' / '+num(a.goal)+'</span><p>'+BRL(a.cash)+' · '+a.pistons+' pistões · '+a.xp+' XP</p>'+btn(a.claimed===10?"Completo":"Resgatar troféu","achievement73",'data-id="'+esc(a.id)+'" '+(a.ready?"":"disabled"),a.ready?"primary":"outline")+'</article>').join("")+'</div>'+(s.empire?.medals||[]).map(m=>'<span class="trophy-card">'+trophyArt(trophyTier(m))+'<b>'+esc(m==="Magnata Gold"?"Magnata Prata":m==="Magnata Black"?"Magnata Ouro":m)+'</b></span>').join("")+'</details><div class="stat-grid">' +
    stat("Vendas", s.sales, "Negócios concluídos") +
    stat("Compras", s.purchases, "Veículos adquiridos") +
    stat("Coleção", s.collection.length, "Itens de luxo") +
    stat(
      "CarPass",
      s.pass ? "Ativo" : "Livre",
      s.vip ? "Passe VIP" : s.club ? "Super Concessionária" : "Conta padrão",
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
          "<span class=\"collection-copy\"><strong>" +
          cat +
          "</strong><small>Abrir mercado ↗</small></span></button>",
      )
      .join("") +
    '</div></div><div class="panel"><h2>Conta e preferências</h2><p class="muted">' +
    (user
      ? "Sessão conectada: " + esc(user.email)
      : "Apenas o tutorial fica neste navegador.") +
    "</p>" +
    btn("Vincular conta Google · +250 pistões", "link-google", "", "outline")+btn("Como jogar", "replay-tutorial", "", "outline") +
    " " +
    btn("Créditos das imagens", "credits", "", "outline") +
    "</div>"
  );
}
export function detail(c,s={}) {
 return '<div class="detail-image">'+img(c)+imageCredit(c)+'</div><div class="eyebrow">'+esc(c.brand)+' · '+esc(c.category)+'</div><h1>'+esc(c.model)+'</h1><h2 class="orange">'+BRL(c.price)+'</h2>'+technicalPanel(c,s)+'<p class="muted small-text">Ficha e preço ilustrativos para simulação. Modelos futuros têm dados preliminares.</p>'+btn("Consultar variante","variant-detail",'data-id="'+esc(c.id)+'"',"outline")+(s.uiRole==="admin"?btn("Editar imagens","admin-images",'data-id="'+esc(c.id)+'"',"primary"):"");
}
export function auctionDetail(s, a) {
  const c = getItem(a.modelId);
  return (
    dossierPanel72(a.unit||{id:"lot-"+a.id,modelId:a.modelId,condition:a.condition,acquired:a.ends},c,s)+detail(c,s) +
    '<div class="panel auction-bid"><div class="split"><span>Lance atual</span><strong>' +
    BRL(a.bid) +
    '</strong></div><div class="split"><span>Tempo restante</span><b data-countdown="' +
    a.ends +
    '">' +
    clock(a.ends - gameNow()) +
    '</b></div><div class="split"><span>Líder</span><b>' +
    esc(a.leader === "player" ? s.name : a.leader || "Sem lances") +
    "</b></div>" +
    (!a.settled && a.seller !== "player" && a.leader !== "player"
      ? '<label hidden>Seu lance em reais<input type="number" readonly id="bid-input" min="' +
        nextBid(a) +
        '" max="' +
        (a.base * (c.category==="VIP"?30:15)) +
        '" value="' +
        nextBid(a) +
        '" step="100"></label><div class="auction-estimate" data-auction-estimate data-model="'+esc(c.id)+'"><div class="split"><span>Taxa de leilão (5%)</span><b data-auction-fee>'+BRL(auctionFee(nextBid(a)))+'</b></div><div class="split"><span>Frete</span><b data-auction-freight>'+BRL(auctionQuote(c,nextBid(a)).fee)+'</b></div><div class="split"><strong>Total reservado</strong><strong data-auction-total>'+BRL(auctionQuote(c,nextBid(a)).total)+'</strong></div><small>Entrega por cegonha após encerramento; em caso de superação, a reserva integral é devolvida.</small></div>' +
        btn("Dar lance · "+BRL(nextBid(a)),"bid",'data-id="'+a.id+'" data-auto-minimum="true"',"primary")
      : '<p class="muted">' +
        (a.settled
          ? "Resultado finalizado."
          : a.seller === "player"
            ? "Seu anúncio está em disputa. Taxa de venda: 5% do lance final."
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

// 44K Marketplace funciona como uma rede interna. Todo anúncio e lead pertence à simulação.
const connectTabs=(tab)=>'<div class="connect-address"><span class="connect-lock">◈</span><span>marketplace.garagem44k.local / '+({messages:"mensagens",browse:"classificados",people:"perfis",ads:"publicidade",real:"jogadores"}[tab]||"feed")+'</span><span class="muted">REDE 44K</span></div><div class="tabs">'+[["messages","Mensagens"],["browse","Classificados"],["people","Perfis"],["ads","Meus anúncios & marketing"],["real","Jogadores reais"]].map(([id,label])=>btn(label,"connect-tab",'data-tab="'+id+'"',tab===id?"active":"ghost")).join("")+'</div>';
export function socialBrowser(s,tab) {
  const top=head("44K Marketplace","Explore classificados, faça compras e anuncie se tiver Super Concessionária.",btn("Investigações","nav",'data-page="investigation"',"dark-action")+btn("Benefícios","marketplace-benefits","","outline"))+connectTabs(tab);
  if(tab==="real")return top;
  if(tab==="browse"){
    const listings=s.rivals.flatMap(r=>[...new Set(r.garage.map(u=>u.modelId))].slice(0,2).map(id=>({r,c:getItem(id)}))).filter(x=>x.c&&!["VIP","Supercoleção"].includes(x.c.category)).slice(0,36);
    return top+'<div class="car-grid">'+listings.map(({r,c})=>carCard({...c,listingUnverified:!(s.empire?.investigations?.[r.id+":"+c.id]?.readyAt<=gameNow())},'<p class="listing-copy">'+esc(r.style==="urgente"?"Venda rápida, documentação por conta do comprador.":r.style==="premium"?"Único dono, muito bem conservado.":"Oportunidade para sua garagem. Aceito propostas.")+'</p><div class="seller-line">'+avatar(r.owner)+'<div><b>'+esc(r.name)+'</b><small>Loja virtual · '+esc(r.style)+'</small></div>'+btn("Perfil","connect-profile",'data-id="'+r.id+'"',"outline small")+'</div>',btn("Fazer oferta","contact-listing",'data-rival="'+r.id+'" data-id="'+c.id+'"',"primary")+btn("Investigar","investigate-model",'data-rival="'+r.id+'" data-id="'+c.id+'"',"outline"))).join("")+'</div>';
  }
  if(tab==="people")return top+'<div class="feature-grid">'+s.rivals.map(r=>'<article class="panel contact-card">'+avatar(r.owner)+'<h3>'+esc(r.name)+'</h3><p>'+esc(r.owner)+'</p>'+tag(r.style,"orange-tag")+'<div class="spec-grid"><div><small>Vendas</small><b>'+r.sales+'</b></div><div><small>Estoque</small><b>'+r.stock+'</b></div></div>'+btn("Acessar Garagem","connect-profile",'data-id="'+r.id+'"',"primary")+'</article>').join("")+'</div>';
  if(s.tutorialComplete)return top+adPanel903(s);
  return top+'<div class="promo-banner marketing-banner"><div><div class="eyebrow orange">44K MEDIA</div><h2>Transforme alcance em negócios.</h2><p>Escolha uma campanha, defina seu preço e converse com compradores interessados. Negocie com compradores do mundo virtual.</p>'+btn("Selecionar veículo","market-tab-go",'data-tab="stock"',"primary")+'</div>'+img(getItem("v24"))+'</div><div class="feature-grid">'+adPlans.map(p=>'<article class="panel"><h2>'+p.name+'</h2><p>'+num(p.reach)+' de alcance potencial</p><h3>'+BRL(p.cost)+'</h3><small>'+Math.round(p.duration/60000*10)/10+' min de duração</small></article>').join("")+'</div><div class="panel"><h2>Meus anúncios</h2>'+(s.ads.length?s.ads.map(a=>'<div class="transaction split"><div><strong>'+esc(getItem(a.modelId).model)+'</strong><small>'+BRL(a.asking)+' · '+num(a.views)+' visualizações · '+a.leads+' leads</small></div>'+tag(a.closed?"Encerrado":"Ativo",a.closed?"":"good")+'</div>').join(""):empty("Sem anúncios","Escolha um veículo do estoque e publique uma campanha."))+'</div>';
}
export function connectProfile(s,id){
 const r=s.rivals.find(r=>r.id===id);
 if(!r)return empty("Perfil indisponível","O vendedor não está mais na rede.");
 return '<div class="contact-profile">'+avatar(r.owner)+'<h1>'+esc(r.name)+'</h1><p>'+esc(r.owner)+' · '+esc(r.style)+' · '+tag("Loja virtual","good")+'</p><div class="spec-grid"><div><small>Vendas</small><b>'+r.sales+'</b></div><div><small>Reputação</small><b>'+Math.max(0,Math.min(100,Math.round(100*(1-(r.defaults||0)/Math.max(1,r.sales||1)))))+'%</b></div><div><small>Nível</small><b>'+r.level+'</b></div></div><h2>Anúncios ativos</h2><div class="car-grid">'+[...new Set(r.garage.map(u=>u.modelId))].filter(id=>!["VIP","Supercoleção"].includes(getItem(id).category)).map(id=>carCard(getItem(id),"",btn("Fazer oferta","contact-listing",'data-rival="'+r.id+'" data-id="'+id+'"',"primary")+btn("Investigar","investigate-model",'data-rival="'+r.id+'" data-id="'+id+'"',"dark-action"))).join("")+'</div></div>';
}
export function tutorialAuctions(s){return head("Leilões • prévia de elite","Demonstração: modelos raros com lances ilustrativos. Negócios reais após desbloquear Leilão.")+'<div class="car-grid">'+cars.filter(c=>eventOnly(c)||c.category==="Supercoleção"||c.price>5000000).sort((a,b)=>b.price-a.price).slice(0,12).map(c=>carCard(c,'<span class="tag">'+esc(c.category)+'</span><p>Lance demonstrativo '+BRL(Math.round(c.price*1.1))+'</p>','<button disabled class="btn outline">Apenas demonstração</button>')).join("")+'</div>';}
export function tutorialMarketplace(s){return head("Seu primeiro anúncio","Escolha um veículo. Nesta demonstração você publica e fecha um anúncio de forma garantida.")+'<div class="car-grid">'+s.inventory.map(u=>carCard(getItem(u.modelId),'<p>Custo '+BRL(u.cost)+' · Oferta '+BRL(Math.round(Math.max(u.cost,getItem(u.modelId).price)*1.2))+'</p>',btn("Publicar e vender","tutorial-listing",'data-id="'+esc(u.id)+'"',"primary"))).join("")+'</div>';}
export function tutorialRewards(s){return head("Missões e recompensas","Experimente as duas pistas. A demonstração não ativa o CarPass.")+'<div class="feature-grid">'+[["free","Trilha livre","R$ 10.000 + 5 pistões"],["premium","Trilha CarPass","R$ 15.000 + 10 pistões"]].map(([id,title,desc])=>'<article class="panel"><img class="tutorial-reward-art" src="assets/reward-fragment.webp" alt=""><h2>'+title+'</h2><h3>'+desc+'</h3>'+btn(s.tutorialClaims?.includes(id)?"Resgatado":"Resgatar","tutorial-claim",'data-id="'+id+'" '+(s.tutorialClaims?.includes(id)?"disabled":""),"primary")+'</article>').join("")+'</div>';}

export function updatesPage(world={},role){const overview=[["hero-market.webp","Showroom automotivo",cars.length+" veículos e variantes cadastrados. Explore modelos, fabricantes, segmentos e coleções."],["hero-sales.webp","Central de negociação","Compre, venda, faça contrapropostas e desenvolva relacionamentos com seus clientes."],["hero-market.webp","Oficina e Estética","Prepare seus exemplares em estágios e personalize as cores de fábrica."],["hero-events.webp","Eventos e recompensas","Campanhas de estreia, desafios empresariais e exposições de coleções."],["hero-auction.webp","Leilões e restaurações","Dispute veículos elegíveis, busque achados e restaure clássicos."],["hero-rank.webp","Bolsa de Valores e rede empresarial","Invista nos serviços do jogo, acompanhe dividendos e cresça com filiais, crédito e reputação."],["hero-market.webp","Detran","Administre documentos, tributos, vistorias e a regularização de seus exemplares."],["hero-rank.webp","Ranking e carreira","Diferencie sua carreira empresarial da posição nas ligas e conquiste novos níveis de operação."],["hero-club.webp","Clube e benefícios","Evolua sua carreira, participe de clubes e descubra vantagens."],["collection-3d.webp","Black Edition","Interface adaptada para computador e celular, com telemetria e navegação rápida."]];return head("O universo Garagem 44K","Conheça a experiência completa")+'<section class="overview762">'+overview.map(([art,title,description])=>'<article class="overview-card762"><img src="assets/'+art+'" alt="" loading="lazy"><div><h2>'+esc(title)+'</h2><p>'+esc(description)+'</p></div></article>').join("")+'</section>'+(role==="admin"?'<details class="panel"><summary>Histórico de versões · Administração</summary>'+btn("Adicionar atualização","update-edit751","","primary")+updates751(world).map(r=>'<article class="panel"><h3>'+esc(r.title)+'</h3><p>'+esc(r.description)+'</p>'+btn("Editar","update-edit751",'data-id="'+esc(r.id)+'"',"outline")+btn("Excluir","update-remove751",'data-id="'+esc(r.id)+'"',"outline")+'</article>').join("")+'</details>':"");}


export function displayedVehicles(s,page=1,size=24){const units=s.inventory.filter(u=>u.displayed),result=listPage(units,page,size);return head("Veículos na coleção","Exemplares expostos não ocupam vagas no estoque. Retirá-los desativa os efeitos da coleção.")+(units.length?'<div class="car-grid">'+result.rows.map(u=>carCard({...getItem(u.modelId),price:vehicleValue(getItem(u.modelId),u.condition,u.tuning)},'<p>'+u.condition+'% de condição</p>',btn("Retirar da coleção","empire-action",'data-op="display" data-id="'+esc(u.id)+'"',"outline"))).join("")+'</div>'+listPager(result,"market-page"):empty("Nenhum veículo na coleção","Exponha veículos nos eventos de coleção."));}

export function paintWorkshop74(s){const units=s.inventory.filter(u=>!u.service&&!u.displayed&&!u.exhibition&&!u.branch72&&!u.warrantyLoan&&paintOptions74(getItem(u.modelId),s).length);return head("Estúdio de pintura","Troque a cor usando renders reais por 5% do preço pago.")+'<div class="feature-grid">'+units.map(u=>{const c=getItem(u.modelId);return '<article class="panel"><div class="detail-image">'+img(c)+'</div><h3>'+esc(c.brand+" "+c.model)+'</h3><p>'+esc(c.color||"Original")+' · '+paintOptions74(c,s).length+' outras cores</p>'+btn("Pintar · "+BRL(paintFee74(u)),"paint-menu",'data-id="'+esc(u.id)+'"',"primary")+'</article>';}).join("")+'</div>'+(units.length?"":'<div class="panel">Nenhum exemplar com outra cor disponível no pátio.</div>');}

function buyerPanel74(s){if(!s.staff.includes("buyer74"))return "";const b=s.buyer74||{},channels={supplier:"Fornecedores",marketplace:"Marketplace",auction:"Leilão",salvage:"Ferro-velho"};return '<section class="panel buyer74"><h2>Especialista em aquisições</h2><p>Compra uma oportunidade a cada cinco minutos, quando conectado. Acompanha somente os modelos escolhidos, inclui taxas no teto e não repete exemplares em estoque ou trânsito. Ofertas a jogadores dependem de aceite; lances dependem do resultado.</p><form data-buyer74><label>Pesquisar e selecionar modelo'+vehicleSelect743("","buyer","","Selecione um modelo","data-buyer-select")+'</label><button type="button" class="btn outline" data-buyer-add>+ Adicionar modelo à lista</button><div data-buyer-basket class="buyer-basket743">'+(b.models||[]).map(getItem).filter(Boolean).map(buyerItem743).join("")+'</div><small data-buyer-status aria-live="polite">'+(b.models||[]).length+' / 30 modelos selecionados</small><label>Margem máxima acima da base (%)<input name="margin" type="number" min="0" max="1500" value="'+(b.margin??10)+'" required></label><div class="buyer-channels74">'+Object.entries(channels).map(([k,l])=>'<label><input type="checkbox" name="channels" value="'+k+'" '+(b.channels?.includes(k)?"checked":"")+'>'+l+'</label>').join("")+'</div><label><input type="checkbox" name="enabled" value="true" '+(b.enabled?"checked":"")+'> Autorizar compras automáticas</label><button class="btn primary">Salvar estratégia de aquisição</button></form>'+(b.history?.length?'<h3>Últimas operações</h3>'+b.history.map(h=>'<div class="split"><span>'+esc(getItem(h.modelId)?.model||h.modelId)+' · '+esc(channels[h.channel]||h.channel)+'</span><b>'+BRL(h.total)+'</b></div>').join(""):"")+'</section>'; }
