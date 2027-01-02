import {eventStudioPanel913} from "./systems/events/event-studio-ui913.js";
import {EVENT_LABELS913} from "./systems/events/studio913.js";
import {purchase910UI,purchaseArgs910,updatePurchase910,compareSupplier910,earlyRestockUI911} from "./systems/suppliers/ui910.js";
import {viewStock910} from "./systems/suppliers/stock910.js";
import {lotLimit910,plan910,quote910} from "./systems/suppliers/policy910.js";
import {adForm903,adPreview903,adDetails914,canReactivate914} from "./systems/sales/marketing-ui903.js";
import {localSale902,sourceDeal902,previewDeal902,draftArgs902} from "./systems/sales/draft902.js";
import {stockOptions902} from "./deal-ui.js";
import {readDeal901,syncDeal901} from "./systems/sales/deal-ui901.js";
import {modernSale901} from "./systems/sales/modifier-policy901.js";
import {CommandBatch806} from "./mutation-batch806.js";
import {gameNow} from "./server-clock806.js";
import {preorderAt804,stockChannel804} from "./supplier-stock804.js";
import {LocalBatch802} from "./action-batch802.js";
import {ActionBatch801} from "./action-batch801.js";
import {stockTabs770,viewSelect770,eventGroup770} from "./presentation/navigation770.js";
import {auctionListingPicker770} from "./house73-ui.js";
import {ownership762 as ownershipForBenefit767,bankPayment762 as bankPaymentForUI767} from "./exchange762.js";
import {lotteryNoticeAllowed768,lotteryNoticeDecision768,lotteryNoticeData768,lotteryNoticeMarkup768} from "./systems/bank/lottery-notice.js";
import {LOTTERIES767} from "./systems/bank/lottery767.js";
let bankTab767="overview";
import {bindSalesSwipe} from "./systems/sales/swipe-controller.js";
import {syncShareOrder766} from "./systems/bank/exchange-ui.js";
import {pageSystem,systemPaused,systemMessage,SYSTEMS,loadSystem} from "./systems/registry.js";
import {milestoneEntries} from "./milestones763.js";
import {combinedScope764} from "./systems/event-filter-ui.js";
import {MAINTENANCE_MS,globalMaintenanceDue,preciseDeadlineDue,nextDeadline806} from "./systems/scheduler.js";
import {round762} from "./exchange762.js";
import {rail757} from "./presentation/rail.js";
import {paintChance762} from "./workshop761.js";
import {operationPanel761,restoredSale761,quotaAlternatives761} from "./operations761-ui.js";
import {applyCommercial761} from "./negotiation.js";

import {detranOffer762,detranAuctionEligible762} from "./detran762.js";
import {auctionWindow762} from "./house73.js";
import {offerQuote761,tuningOfferChance761,offerServices762} from "./workshop761.js";
import {organizeCockpit758,cockpitHub758} from "./presentation/cockpit758.js";
import {offlineDialog757} from "./presentation/offline-dialog.js";
import {deviceNotify757,devicePermission757,requestDevicePermission757} from "./systems/device-notifications.js";
import {telemetryEnabled760,organizeSidebar756,toggleGroup756} from "./telemetry756.js";
import {NOTICE_TYPES756,readNoticeState756,saveNoticeState756,collectNotices756} from "./notifications756.js";
import {quotaView743 as quotaNotice756} from "./quota743.js";
import {execute as executeLocal755} from "./domain-commands.js";
import {activeBulk752,bulkRows752,bulkChance752,missingBulk752} from "./sales752.js";
import {updates751} from "./updates751.js";
import {updateSchedulePreview744} from "./event-schedule744.js";
import {mountVariantDeck} from "./variant-deck.js";
import {buyerShared74,buyerActive762} from "./buyer74.js";
import {family74,paintOptions74,paintFee74,variantReason74} from "./variants74.js";
import {houseAuctions,playerLots73,lotCreate73,lotDetails73,myLots73} from "./house73-ui.js";
import {missionRows73,rewardSummaryDetails} from "./reward-summary73.js";
import {setSubmenu757} from "./telemetry756.js";
import {patchDOM} from "./dom73.js";
const clubExtras72=(...args)=>lazyView764("club72-ui",()=>import("./club72-ui.js"),"clubExtras72",args);
import {dossierPanel72,specializations72,branchPanel72,branchCreateForm751,ordersPanel72,customerPanel72,competitionsPanel72,careerGoals72,tuningCashButton72} from "./career72-ui.js";
const contractsPage=(...args)=>lazyView764("contracts71-ui",()=>import("./contracts71-ui.js"),"contractsPage",args);

import {barnDue,barnSlot,lotSlot,LOT_WINDOW,LOT_DURATION} from "./barn71.js";
import {contractCycle} from "./contracts71.js";
const expansion70Page=(...args)=>lazyView764("expansion70-ui",()=>import("./expansion70-ui.js"),"expansion70Page",args);
import {MAINTENANCE_MESSAGE} from "./maintenance.js";

const lazyViews764=new Map();
function lazyView764(id,loader,method,args){
 const state=lazyViews764.get(id);if(state?.module)return state.module[method](...args);
 if(state?.error)return '<section class="panel" role="alert">Departamento temporariamente indisponível. Reabra o módulo para tentar novamente.</section>';
 if(!state){const pending={};lazyViews764.set(id,pending);loadSystem(id,loader).then(module=>{pending.module=module;lastFingerprint="";scheduleWatchRender();}).catch(err=>{pending.error=err;notify("Não foi possível abrir o departamento.",true);lastFingerprint="";scheduleWatchRender();});}
 return '<section class="panel" aria-busy="true"><div class="module-skeleton764"></div></section>';
}
const workshopPage761=(...args)=>lazyView764("workshop-ui",()=>import("./workshop761-ui.js"),"workshopPage761",args);
const barnExplorePage=(...args)=>lazyView764("barn-ui",()=>import("./barn71-ui.js"),"barnExplorePage",args);
const barnLotsPage=(...args)=>lazyView764("barn-ui",()=>import("./barn71-ui.js"),"barnLotsPage",args);
const trackPage=(...args)=>lazyView764("tracks-ui",()=>import("./event-tracks-ui.js"),"trackPage",args);
let milestoneUI764=null;
function loadMilestoneUI764(){return loadSystem("milestones",()=>import("./milestone-ui763.js")).then(m=>milestoneUI764=m);}
import {financeBonus,missionEligible} from "./official-2026.js";
import {filtersForRequest} from "./vehicle-traits.js";
let googleBusy=false,categoryObserver=null;
import {publicGarage} from "./progression-ui.js";
import {nextExhibition,financeConfig,leagueLabel} from "./final-2026.js";
import {playerAvatar} from "./final-ui.js";
import {screenFingerprint,preserveScroll,restoreScroll,parseMoney} from "./final-ui.js";
import {RequestGate,operationKey,deadline,revision} from "./operation-control.js";
import {eventOnly} from "./admin-events.js";
import {stageRow} from "./beta-ui.js";
import {installApp,initPWA} from "./pwa.js";
import {fragmentQuote903,tuningCost} from "./garage-evolution.js";
import {exchangeEvent762,empirePage,empirePages,marketTicker,bulkPanel,shortQuota744,refreshQuotaPanel744} from "./empire-ui.js";
import {financeQuote} from "./empire.js";
import {mobileListSize,readFilters,disclosure} from "./list-ui.js";
import {captureDisclosures,restoreDisclosures,observeCardArt,revealActiveTabs,installMenuScrolling771,activeTabsSnapshot771} from "./mobile-ui.js";
const transportPage=(...args)=>lazyView764("transport-ui",()=>import("./transport-ui.js"),"transportPage",args);
import {versionChooser,colorChooser,purchaseSummary} from "./purchase-ui.js";
import {requiresDelivery,auctionQuote,transportDue} from "./transport.js";
import {applyTheme,SCREENS} from "./theme.js";
import {floatingPage,floatingMarkup} from "./floating.js";
const mailPage=(...args)=>lazyView764("mail-ui",()=>import("./mail-ui.js"),"mailPage",args);
import {marketListed} from "./market-schedule.js";
import {unreadMail} from "./mail.js";
import {variantHidden,variantLocked,variantListed} from "./variants.js";
import {launchBanner,editVehicleConfigModal} from "./launch-ui.js";
import {TUNING} from "./garage-evolution.js";
import {rewardFields} from "./campaign-ui.js";
import {getBackground,chooseBackground} from "./studio.js";
import {editImagesModal} from "./visual-admin-ui.js";
import {announcementBanner,announcementAdmin} from "./announcement-ui.js";
import {announcementsForView771,retiredTestAnnouncement771} from "./announcements.js";
import {normalizeFrame} from "./visual-assets.js";
const optimizeVehicleImage=async(...args)=>(await import("./vehicle-image.js")).optimizeVehicleImage(...args);
const originalCanvas=async(...args)=>(await import("./vehicle-image.js")).originalCanvas(...args);
import {priceForChance, offerTrade, negotiationBounds,dealProbability760,sameFinanceTerms760,financeTerms760,tuningPreference74 as chanceTuning760} from "./negotiation.js";
import {packPrice} from "./catalog.js";
import { featureUnlocked, careerLevel } from "./progression.js";
import { lockedFeature,marchBanner } from "./progression-ui.js";
import { eventWindow } from "./beta.js";
import { availableAt } from "./season.js";
import * as B from "./beta-ui.js";
import { applyCatalog } from "./catalog.js";
/* Controlador do aplicativo: eventos, roteamento, tutorial, persistência.
   Todas as mutações de negócio são realizadas no módulo engine.js. */
import * as E from "./engine.js";
import { getItem, cars, collectibles, packs } from "./catalog.js";
import { storage, localGuest, saveGuest, removeGuest } from "./storage.js";
import * as V from "./views.js";
import { toggleFavorite,variantInfo } from "./vehicle-cards.js";
import { setFlipped, setExpanded, captureCards, restoreCards, syncAuctionCards } from "./card-interactions.js";
import { esc, BRL, compact, btn, clock, tag, img, compactImg, sceneArt, num } from "./ui.js";

const app = document.querySelector("#app"),
  modalRoot = document.querySelector("#modal-root"),
  panelRoot = document.querySelector("#panel-root"),
  toastEl = document.querySelector("#toast"),
  lotteryNoticeRoot768=document.querySelector("#lottery-notice-root");
let floating=null,panelReturn=null,adminTab="accounts",
  s = null,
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
  clubTab = "all",
  eventTab="events",garageTab="vehicles",salvageTab="projects",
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
 ["Dispense uma proposta","Deslize para a esquerda ou use × para dispensar um cliente.","sales"],
 ["Atenda um cliente","Deslize a proposta seguinte para a direita ou use ✓.","sales"],
 ["Negocie um preço","Envie uma contraproposta para praticar a negociação.","chat"],
 ["Explore os fornecedores","Confira os filtros, as versões e a ficha de um veículo.","market"],
 ["Compre seu primeiro carro","Escolha um veículo dentro do orçamento e confirme a compra.","market"],
 ["Proteja seu estoque","Abra o Showroom de um exemplar e proteja-o da equipe. O cadeado evita vendas automáticas.","stock"],
 ["Personalize um veículo","No Showroom, abra Tuning e instale uma peça usando os recursos de treinamento.","stock"],
 ["Anuncie no Marketplace","Selecione um veículo do estoque para abrir o formulário real de anúncio. Defina preço e publique.","chat"],
 ["Gerencie sua concessionária","Confira patrimônio, caixa, capacidade e resultados da loja.","store","summary"],
 ["Contrate sua equipe","Selecione um funcionário e confirme a contratação.","staff","staff"],
 ["Pague as contas","Quite as despesas da concessionária e observe o saldo.","bills","bills"],
 ["Restaure no ferro-velho","Compre uma carcaça real do jogo para iniciar um projeto de restauração. Os prazos funcionam como na conta normal.","salvage"],
 ["Dispute um leilão","Abra um lote disponível e confirme seu lance. O valor será reservado de verdade nesta prática.","auctions"],
 ["Resgate uma missão","Resgate uma recompensa da trilha gratuita. O progresso e o prêmio serão somente de treinamento.","rewards"],
 ["Explore eventos e coleções","Confira os objetivos, as etapas, as próximas estreias e coleções no menu de Eventos.","events"],
 ["Inicie uma pesquisa","Selecione uma pesquisa disponível e invista em evolução empresarial.","progression"],
 ["Conheça o Banco Central","Veja crédito, investimentos e fluxo financeiro; o dinheiro é virtual.","bank"],
 ["Confira seu ranking","Explore sua divisão e os perfis dos competidores virtuais.","rank"],
 ["Sua identidade 44K","Confira seu perfil e conclua o treinamento para criar uma conta com seu próprio progresso.","profile"]
];
const training755=()=>!storage.user&&s&&!s.tutorialComplete&&s.tutorial>=5;
const requiredTraining755=new Set([5,6,7,9,10,11,12,13,15]);
function prepareTraining755(){
 if(!training755()||s.training755)return;
 s.training755=true;s.cash=Math.max(s.cash,2500000);s.pistons=Math.max(s.pistons,3000);
 s.xp=Math.max(s.xp,500);s.level=Math.max(s.level,35);s.capacity=Math.max(s.capacity,16);
 s.tuningParts=Math.max(s.tuningParts||0,5);s.club=true;s.autoSales=false;
 // Existing guest saves can resume from here. No registered account receives these resources.
 s.bills=Math.max(s.bills,1200);s.trainingTasks755={};
 E.spawnAuction(s,0,false,getItem("v1"));
}
function markTraining755(command,args={},result){
 if(!training755())return;
 const step=s.tutorial;let done=step===5&&command==="empire"&&args.op==="protectUnit"&&args.protected||
 step===6&&(command==="workshop761"||command==="tune"||command==="career72"&&args.op==="tuneCash")||
 step===7&&command==="ad"||step===9&&command==="staff"||
 step===10&&command==="bills"||step===11&&command==="empire"&&args.op==="salvage"||
 step===12&&command==="bid"||step===13&&(command==="reward"||command==="empire"&&args.op==="collectAll"&&result>0)||
 step===15&&command==="research";
 if(done){s.trainingTasks755??={};s.trainingTasks755[step]=true;}
}
function trainingCommand755(cmd,args={}){
 const prior=s,copy=structuredClone(s);copy.tutorialComplete=true;
 try{const result=executeLocal755(copy,cmd,args,null);copy.tutorialComplete=false;s=copy;markTraining755(cmd,args,result);save();return Promise.resolve(result);}
 catch(e){s=prior;return Promise.reject(e);}
}

function notify(text, error = false) {
  toastEl.textContent = text;
  toastEl.className = "toast visible " + (error ? "error" : "");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => (toastEl.className = ""), 4000);
}
let salesImmersive752=true,showBulk752=true,salesEntry752="";
let marketFilters={}, stockFilters={}, auctionFilters={}, auctionPage=1,sharedAuctionPage=1, shared={listings:[],offers:[],broadcasts:[]}, admin={players:[]}, serverBusy=false, lastSync=0;
let persistTimer,
  savePending = Promise.resolve();
function save() {if(s&&!storage.user&&!s.tutorialComplete)saveGuest(s);else if(s&&!storage.user&&s.tutorialComplete)saveGuest({tutorialComplete:true});}
async function flush(){if(storage.user)await deadline(storage.queue.catch(()=>{}),5000).catch(()=>{});}
function maintenancePage(){
 closePanel();applyTheme(app,{});
 const msg=storage.world?.maintenance?.message||storage.publicMaintenance?.message||MAINTENANCE_MESSAGE;
 app.innerHTML='<main class="maintenance-screen"><section><img src="assets/logo.svg" alt="Garagem 44K" width="72" height="72"><h1>Em manutenção</h1><p>'+esc(msg)+'</p><p>Seu progresso está preservado. A Garagem voltará assim que os testes forem concluídos.</p><div class="maintenance-actions">'+(storage.user?btn("Sair","logout","","outline"):btn("Entrar como administrador","login","","primary"))+btn("Verificar disponibilidade","maintenance-refresh","","outline")+'</div></section></main>';
}
let accessFailure914="";
function accessRecovery914(error){
 accessFailure914=authError(error,true);
 storage.stopWatch();s=null;stage="access-recovery";closeModal();closePanel();render();
}
function recoveryPage914(){
 closePanel();applyTheme(app,{});
 app.innerHTML='<main class="maintenance-screen"><section><img src="assets/logo.svg" alt="Garagem 44K" width="72" height="72"><h1>Não conseguimos carregar sua garagem</h1><p>Sua conta foi autenticada. O acesso aos dados do jogo ainda não foi confirmado.</p><p role="status">'+esc(accessFailure914)+'</p><p>Seu progresso foi preservado. Tente carregar novamente ou troque de conta.</p><div class="maintenance-actions">'+btn("Tentar novamente","maintenance-refresh","","primary")+btn("Sair / trocar de conta","logout","","outline")+'</div></section></main>';
}
let unlocking=false;
async function resumeAccess(){
 if(unlocking)return;unlocking=true;
 try{if(storage.user){const r=await storage.enter();acceptServer(r);stage=r.maintenance?"maintenance":"game";startWatch();}else if(await storage.refreshAccess()){stage="maintenance";}else{stage="landing";}render();}
 catch(e){if(storage.user)accessRecovery914(e);else notify(authError(e),true);}finally{unlocking=false;}
}
function authGate(){
 app.innerHTML='<main class="auth-gate"><div class="panel"><span class="logo">44K</span><h1>Sua concessionária começa agora</h1><p>Sua jornada rumo ao pódio começa aqui. Desbloqueie novos carros, dispute leilões e siga sua evolução em qualquer dispositivo. Crie sua identidade 44K ou entre. Os recursos utilizados na academia eram somente de treinamento.</p>'+btn("Criar conta","register","","primary")+btn("Entrar","login","","outline")+'</div></main>';
}
let collectingAll=false,pointerHeld=false;
let swipeActive=false,watchFrame=0,reservationSyncTimer=0,interactionUntil=0,backgroundOperation=null;
let nextSyncAttempt=0,syncFailures=0,watchDirty=false,reservationsDirty=false;
const requests=new RequestGate(b=>{serverBusy=b;document.body.classList.toggle("operation-pending",b);});
const remoteInFlight=new Set();
// Capture the actual click/tap (not document.activeElement, unreliable on mobile).
let actionTrigger745=null;
function pendingButton745(button){
 if(!button?.matches?.("button")||button.disabled||button.matches(".nav-item,.mobile-menu,.career-badge"))return ()=>{};
 button.disabled=true;button.setAttribute("aria-busy","true");
 return ()=>{if(!button.isConnected)return;button.removeAttribute("aria-busy");button.disabled=false;};
}
const actions806=new CommandBatch806({change:()=>paintActionStatus808(),send:async(items,local)=>{
 const first=items[0],valid=()=>storage.user?.uid===first.uid&&storage.session===first.session&&(s?.branchId750||"")===first.branch;
 if(!valid())throw Error("Conta ou filial alterada.");
 if(navigator.onLine===false)throw Error("Sem conexão. Reconecte para jogar.");
 const before=storage.state||s,beforeCash=before.cash,beforeIds=new Set(before.inventory.map(u=>u.id));
 const started=performance.now();
 const r=local?await storage.command("localBatch806",{items:items.map(x=>({id:x.id,cmd:x.cmd,args:x.args}))}):await storage.command(first.cmd,{...first.args,requestId:first.id});
 if(!valid())throw Error("Conta ou filial alterada.");acceptServer(r);
 if(local){if(r.result.spent)moneyNotice(r.result.spent,"localBatch806",true);if(r.result.gained)moneyNotice(r.result.gained,"localBatch806");storage.performance801?.group(items.length,r.result.count,performance.now()-started);}
 else if(first.cmd==="bulk808"){if(r.result.spent)moneyNotice(r.result.spent,"localBatch806",true);if(r.result.gained)moneyNotice(r.result.gained,"localBatch806");storage.performance801?.group(r.result.requested,r.result.count,performance.now()-started);}
 else if(first.cmd!=="negotiate"){const delta=s.cash-beforeCash;if(delta)moneyNotice(Math.abs(delta),first.cmd,delta<0);}
 const received=s.inventory.filter(u=>!beforeIds.has(u.id));if(received.length)deliveryNotice(received);
 return local?r.result.rows:[{ok:true,value:r.result}];
}});


const purchaseBatch801=new ActionBatch801({
 onChange:()=>paintPurchaseQueue801(),
 onError:(e,error)=>{if(e.context.uid===storage.user?.uid&&e.context.session===storage.session){notify(error.message,true);paintPurchaseQueue801();}},
 onComplete:(e,result,n)=>{if(e.context.uid!==storage.user?.uid||e.context.session!==storage.session)return;const count=result?.count??(result?.ticket!==undefined?1:n);notify(count+" "+(e.context.kind==="ticket"?"bilhete(s)":"peça(s)")+" confirmados"+(count<n?" de "+n:"")+(result?.legacyRules?" · regras antigas da loteria.":"."));render(true);}
});
function paintActionStatus808(){
 const pending=actions806.pending||[...purchaseBatch801.entries.values()].some(e=>e.queued+e.inFlight)||localBatch802.pending;
 let status=document.getElementById("operation-status808");if(!status){if(!pending)return;status=document.createElement("div");status.id="operation-status808";status.className="purchase-status801";status.setAttribute("role","status");document.body.append(status);}
 const running=actions806.running||[...purchaseBatch801.entries.values()].some(e=>e.inFlight)||localBatch802.running.size;
 const label=running?"Confirmando operações…":"Operações na fila";
 if(status.textContent!==label)status.textContent=label;status.hidden=!pending;
}
function paintPurchaseQueue801(){paintActionStatus808();}
function queuePurchase801(d){
 const uid=storage.user?.uid,branch=s?.branchId750||"",session=storage.session,kind=d.batch801,id=d.id,limit=Math.min(10,Number(d.max801)||0);
 if(!uid||limit<1)return;
 const key=JSON.stringify([uid,session,branch,kind,id]);
 purchaseBatch801.add(key,{limit,context:{uid,branch,session,id,kind},send:async(quantity,c)=>{
  if(storage.user?.uid!==c.uid||storage.session!==c.session||(s?.branchId750||"")!==c.branch)throw Error("A conta ou filial mudou. Compra cancelada.");
  const args={op:c.kind==="ticket"?"lotteryBuy767":"salvageStep",id:c.id,quantity,...(c.kind==="parts"?{partsBatch801:true}:{})};
  const start=performance.now();try{const result=await serverCommand("empire",args,null);storage.performance801?.group(quantity,result?.count??1,performance.now()-start);return result;}catch(e){throw e;}
 }});
}
const localBatch802=new LocalBatch802({delay:240,maxDelay:650,
 change:paintLocalBatch802,
 send:async items=>{
  const c=items[0].context;if(storage.user?.uid!==c.uid||storage.session!==c.session||(s?.branchId750||"")!==c.branch)throw Error("Conta ou filial alterada.");
  const start=performance.now(),payload=items.map(x=>({command:x.command,args:{...x.args,quantity:x.quantity}}));
  // Already debounced: send the specialized transaction directly without nesting.
  const result=await serverCommand("localBatch802",{items:payload},null);
  storage.performance801?.group(items.reduce((n,x)=>n+x.quantity,0),result?.count??1,performance.now()-start);return result;
 },
 complete:(result,items)=>{for(const x of items)x.restore?.();const failed=result?.rows?.filter(x=>!x.ok)||[],count=result?.count??1,requested=items.reduce((n,x)=>n+x.quantity,0);if(items.some(x=>x.command==="workshop761")&&(floating==="workshop"||page==="workshop"))workshopTab761="jobs";notify(count+" de "+requested+" ação(ões) confirmada(s)."+(failed.length?" "+failed[0].error:""),count===0);if(floating==="salvage")refreshSalvage745();else render(true);},
 error:(e,items)=>{for(const x of items)x.restore?.();notify(e.message,true);}
});
function localKey802(command,id,op,phase){return JSON.stringify([storage.user?.uid,storage.session,s?.branchId750||"",command,id,op,phase??""]);}
function queueLocal802(command,args,limit=1,trigger=actionTrigger745){const key=localKey802(command,args.id,args.op,args.expectedPhase802),entry={key,command,args,limit:Math.max(1,Math.min(10,limit)),trigger,context:{uid:storage.user?.uid,session:storage.session,branch:s?.branchId750||""}};if(localBatch802.add(entry)&&limit===1){const q=localBatch802.queued.get(key);if(q)q.restore=pendingButton745(trigger);}}
function paintLocalBatch802(){paintActionStatus808();}
const accountKey=(kind,args)=>String(storage.user?.uid||"guest")+":"+operationKey(kind,args);
const allowWatchRender=()=>!cockpitDeal760&&page!=="admin"&&!serverBusy&&!swipeActive&&!pointerHeld&&!interacting()&&!editingNewModel()&&!modalRoot.firstChild&&!document.querySelector(".menu-open")&&!["INPUT","TEXTAREA","SELECT"].includes(document.activeElement?.tagName)&&stage==="game"&&s;
let lastFingerprint="";
function scheduleWatchRender(){watchDirty=true;if(watchFrame||document.hidden)return;watchFrame=requestAnimationFrame(()=>{watchFrame=0;if(watchDirty&&allowWatchRender()){watchDirty=false;if(storage.state&&revision(storage.state)>revision(s)){s=storage.state;s.uiRole=s.branchId750?null:storage.role;}const next=screenFingerprint(s,page==="profile"&&profileTab!=="overview"?profileTab:page==="stock"&&garageTab==="favorites"?"favorites":page,storage.world,shared,floating==="events"&&eventTab==="collection"?"collection":floating==="events"&&eventTab==="expo"?"exhibitions":floating);if(lastFingerprint!==next)render(true);else showOffline757();}});}

const interacting=()=>gameNow()<interactionUntil;
document.addEventListener("pointerdown",()=>{pointerHeld=true;interactionUntil=gameNow()+600;},{capture:true,passive:true});
document.addEventListener("wheel",()=>{interactionUntil=gameNow()+900;},{capture:true,passive:true});
document.addEventListener("scroll",()=>{interactionUntil=gameNow()+650;},{capture:true,passive:true});
document.addEventListener("pointerup",()=>{pointerHeld=false;interactionUntil=gameNow()+300;},{capture:true,passive:true});
for(const event of ["pointercancel","lostpointercapture"])document.addEventListener(event,()=>{pointerHeld=false;},{capture:true,passive:true});window.addEventListener("blur",()=>{pointerHeld=false;});
const mobileLists=window.matchMedia("(max-width:720px)");
let lastDisclosureScreen="", resetDisclosures=false, moreBalances=false;
const stockScope=()=>page==="stock"||marketTab.startsWith("stock");
const currentList=()=>stockScope()?"stock":page==="auctions"?"auction":"market";
function updateFilters(scope,values){
 const f=readFilters(values);if(f.requestCategory&&f.category!==f.requestCategory)delete f.requestCategory;if(scope==="auction"){auctionFilters=f;auctionPage=sharedAuctionPage=1;}
 else if(scope==="stock"){stockFilters=f;marketPage=1;}
 else {marketFilters=f;marketPage=1;}
}
function listStart(scope=currentList()){
 const el=scope==="shared"?app.querySelector("#shared-auctions-list"):app.querySelector('[data-list-start="'+scope+'"]');
 el?.scrollIntoView({block:"start",behavior:"auto"});
}
function closeListFilters(scope){const panel=app.querySelector('[data-filter-scope="'+scope+'"]');if(panel)panel.open=false;}
// CSS already reflows the proposal and all other non-paginated screens.
// Only views whose page size/layout actually depends on the breakpoint need new markup.
// Never detach a proposal title during a responsive measurement / pointer gesture.
mobileLists.addEventListener?.("change",()=>{
 if(stage!=="game"||!s||modalRoot.firstChild)return;
 if(!["market","stock","auctions","chat"].includes(page))return;
 marketPage=auctionPage=sharedAuctionPage=1;render(true);
});

const editingNewModel=()=>!!document.querySelector(".create-model-form[data-dirty],.announcement-form[data-dirty],.visual-edit-form[data-dirty],.studio-category-form[data-dirty],.admin-form[data-dirty],[data-buyer74][data-dirty]");
function acceptServer(r){if(!r?.state||storage.user&&r.state.ownerUid&&r.state.ownerUid!==storage.user.uid)return;lastSync=Math.max(lastSync,r.now||gameNow());s=storage.state||r.state;s.uiRole=s.branchId750?null:storage.role;applyCatalog(gameNow(),storage.world?.catalog||r.world?.catalog||{},true);}
let noticeCleanup771=null,noticeRetry771=0;
function cleanupTestNotice771(){
 if(storage.role!=="admin"||!storage.user||noticeCleanup771||gameNow()<noticeRetry771||!(storage.world?.announcements||[]).some(retiredTestAnnouncement771))return;
 noticeRetry771=gameNow()+60000;
 noticeCleanup771=storage.admin({operation:"purgeTestAnnouncement771"}).catch(e=>console.warn("Limpeza do comunicado de teste:",e.message)).finally(()=>{noticeCleanup771=null;});
}
function updateTradeScope801(){
 if(!storage.user||stage!=="game"||!s||storage.blocked()){storage.setTradeScope801();return;}
 const screen=floating||page,wantsTrade=["chat","auctions","rank"].includes(screen)||screen==="profile"&&profileTab==="rank";
 storage.setTradeScope801({listings:wantsTrade||buyerActive762(s),offers:screen==="chat",reservations:(s.sharedReservations||[]).map(r=>r.listingId)});
}
function startWatch(){
 shared={listings:[],offers:[],broadcasts:[],detranListings:[]};cleanupTestNotice771();

 storage.watch((kind,data)=>{
  if(kind==="error"){console.warn("Firebase:",data);return;}
  if(kind==="role"){if(data.banned){storage.logout();s=null;stage="landing";closeModal();render();notify("Conta suspensa.",true);return;}storage.role=data.role||null;if(s)s.uiRole=s.branchId750?null:storage.role;}
  else if(kind==="state"){if(data&&!serverBusy){if(s&&revision(data)>0&&revision(data)===revision(s))return;s=storage.state||data;s.uiRole=s.branchId750?null:storage.role;}}
  else if(kind==="world"){storage.world=data;if(s){s.salesConfig900=data.system70?.salesConfig900||{};s.salesGoalSettings744=data.salesGoal744||{};s.adminEvents=data.events||[];s.launchCampaigns=data.launchCampaigns||{};s.eventRewardOverrides=data.eventRewardOverrides||{};}applyCatalog(gameNow(),data.catalog||{},true);}
  else if(kind!=="reservation801")shared[kind]=data;
  if(["role","world"].includes(kind)){
   cleanupTestNotice771();
   if(storage.blocked()){if(stage!=="maintenance"){stage="maintenance";closeModal();closePanel();updateTradeScope801();render();}return;}
   if(stage==="maintenance"){resumeAccess();return;}
  }
  if(stage==="maintenance")return;

  if(["listings","reservation801"].includes(kind)&&s?.sharedReservations?.some(r=>(kind==="listings"?data:[data]).some(l=>l.id===r.listingId&&(l.status!=="open"||r.kind==="bid"&&l.bidId!==r.id)))){
   reservationsDirty=true;clearTimeout(reservationSyncTimer);reservationSyncTimer=setTimeout(()=>{if(storage.user&&!serverBusy&&!backgroundOperation)requestSync();},120);
  }
  const relevant=["state","role","world"].includes(kind)||kind==="broadcasts"&&page==="sales"||["listings","detranListings"].includes(kind)&&["chat","auctions"].includes(page)||kind==="offers"&&page==="chat";
  if(["state","role","world"].includes(kind))updateTradeScope801();
  if(relevant)scheduleWatchRender();
 });
 updateTradeScope801();
}
function serverCommand(cmd,args={},trigger=actionTrigger745){
 if(training755())return trainingCommand755(cmd,args);if(!storage.user)return Promise.reject(Error("Entre na sua conta."));if(storage.blocked())return Promise.reject(Error("Jogo em manutenção."));
 const uid=storage.user.uid;
 if(cmd==="sync"){
  if(backgroundOperation)return backgroundOperation;
  const before=new Set(s.deliveryUnread||[]);const task=storage.command(cmd,args).then(r=>{if(r.deferred)return {deferred:true};if(storage.user?.uid===uid&&!serverBusy){acceptServer(r);const arrived=s.inventory.filter(u=>s.deliveryUnread?.includes(u.id)&&!before.has(u.id));if(arrived.length)deliveryNotice(arrived); }return r.result;}).finally(()=>{if(backgroundOperation===task)backgroundOperation=null;});
  backgroundOperation=task;return task;
 }
 const key=accountKey(cmd,args),restore=pendingButton745(trigger);
 const session=storage.session,branch=s?.branchId750||"";
 return requests.run(key,requestId=>actions806.add({cmd,args,id:requestId,uid,session,branch,scope:JSON.stringify([uid,session,branch])},cmd==="bulk808"||cmd==="localBatch802"||cmd==="empire"&&(args.op==="lotteryBuy767"&&args.quantity!=null||args.op==="marketBuy762"&&args.maxCost808!=null))).then(result=>{restore(true);return result;},error=>{restore(false);if(error.code==="quota-limit"||/Limite de operações de .* atingido/.test(error.message)){const channel=error.channel||({chat:"marketplace",auctions:"auction",salvage:"salvage"})[page]||"physical",type=error.quotaType||(/compras/.test(error.message)?"purchase":"sale");showModal("Cota operacional atingida",'<section class="quota-stop761"><p>'+esc(error.message)+'</p><p>Você pode operar em outros departamentos enquanto a cota recupera.</p>'+quotaAlternatives761(s,channel,type)+'</section>',"quota761");}throw error;});
}
let buyerScan74=0;
function requestSync(){
 if(!storage.user||storage.blocked()||backgroundOperation||serverBusy||purchaseBatch801.pending||localBatch802.pending||navigator.onLine===false||gameNow()<nextSyncAttempt)return;
 nextSyncAttempt=gameNow()+5000;const reconcile=reservationsDirty;reservationsDirty=false;
 serverCommand("sync",{}).then(result=>{if(result?.deferred){if(reconcile)reservationsDirty=true;nextSyncAttempt=gameNow()+1000;return;}syncFailures=0;nextSyncAttempt=gameNow()+5000;scheduleWatchRender();if(gameNow()-buyerScan74>=60000&&buyerActive762(s)){buyerScan74=gameNow();const opportunity=buyerShared74(s,shared.listings||[],storage.user?.uid);if(opportunity)storage.exchange(opportunity).then(r=>{if(r?.state){s=storage.state||r.state;s.uiRole=s.branchId750?null:storage.role;scheduleWatchRender();}}).catch(e=>console.warn("Aquisições:",e.message));}}).catch(e=>{if(reconcile)reservationsDirty=true;syncFailures=Math.min(5,syncFailures+1);nextSyncAttempt=gameNow()+Math.min(60000,3000*2**syncFailures);console.warn("Sincronização:",e.message);});
}
window.addEventListener("online",()=>{nextSyncAttempt=0;syncFailures=0;requestSync();});
document.addEventListener("visibilitychange",()=>{if(!document.hidden){scheduleWatchRender();if(reservationsDirty||globalMaintenanceDue(storage.lastPassiveSync||lastSync,gameNow())||preciseDeadlineDue(s,lastSync,gameNow()))requestSync();}});
async function runAdmin(a){if(!storage.user||!B.privileged(storage.role))throw Error("Acesso restrito.");const actor=storage.user.uid,session=storage.session;const r=await storage.admin(a);if(storage.user?.uid!==actor||storage.session!==session)return;if(r.supplierStock910)admin.supplierStock910=r.supplierStock910;if(a.operation==="list")admin.players=r.players;else if(a.operation==="audit")admin.audit=r.audit;else if(a.operation==="inspect"){if(r.targetUid===a.uid&&r.branchId===(a.branchId||""))admin={...admin,target:a.uid,branch:r.branchId,state:r.inspectedState,role:r.role,banned:r.banned,branches:r.branches,ownerName:r.ownerName,deliveries:r.deliveries,networkPending:r.networkPending};}else{if(r.state&&r.stateUid===actor)s=storage.state;if(admin.target&&a.uid){try{const inspected=admin.target,branch=admin.branch||"",x=await storage.admin({operation:"inspect",uid:inspected,branchId:branch});if(storage.user?.uid===actor&&storage.session===session&&admin.target===inspected&&(admin.branch||"")===branch&&x.targetUid===inspected&&x.branchId===branch)Object.assign(admin,{state:x.inspectedState,role:x.role,banned:x.banned,branches:x.branches,ownerName:x.ownerName,deliveries:x.deliveries,networkPending:x.networkPending});}catch(e){console.warn("Conta:",e.message);}}if(storage.user?.uid!==actor||storage.session!==session)return;if(r.batch)admin.timerBatch769=r.batch;if(r.system70){storage.world={...storage.world,system70:r.system70};s.salesConfig900=r.system70.salesConfig900||{};s.marketClock769=r.system70.marketClock769||null;s.auctionSchedule769=r.system70.auctionSchedule769||null;nextSyncAttempt=0;requestSync();}if(r.theme)storage.world={...storage.world,theme:r.theme};if(r.updates751)storage.world={...storage.world,updates751:r.updates751};if(r.eventTemplates751)storage.world={...storage.world,eventTemplates751:r.eventTemplates751};if(r.salesGoal744){storage.world={...storage.world,salesGoal744:r.salesGoal744};s.salesGoalSettings744=r.salesGoal744;nextSyncAttempt=0;requestSync();}if(r.launchCampaigns){storage.world={...storage.world,launchCampaigns:r.launchCampaigns};s.launchCampaigns=r.launchCampaigns;}if(r.catalog){storage.world={...storage.world,catalog:r.catalog};applyCatalog(gameNow(),r.catalog);}if(r.announcements)storage.world={...storage.world,announcements:r.announcements};if(r.events){storage.world={...storage.world,events:r.events};s.adminEvents=r.events;}if(r.eventRewardOverrides){storage.world={...storage.world,eventRewardOverrides:r.eventRewardOverrides};s.eventRewardOverrides=r.eventRewardOverrides;}if(["catalog","createVehicle","vehicleConfig","vehicleFull","createSegment","editSegment","deleteSegment","vehicleMedia","announcement","editAnnouncement","endAnnouncement","event","editEvent","editEventReward","editBuiltInReward","editBuiltInEvent","editLaunchCampaign","editMissionReward","eventToggle74","endEvent","startEvent","archiveEvent"].includes(a.operation)){nextSyncAttempt=0;requestSync();}notify(r.maintenance&&r.publicStatus===false?"Estado salvo. Publique as regras do Firestore para atualizar também a tela pública.":r.winner?"Sorteio concluído: "+r.winner:r.deliveredCount!==undefined?r.deliveredCount+" veículo(s) entregue(s).":r.expeditedCount!==undefined?r.expeditedCount+" temporizador(es) antecipado(s).":"Operação administrativa concluída.");}if(s)s.uiRole=s.branchId750?null:storage.role;render();return r;}
let eventStudioBusy913=false;
function showEventStudio913(data){
 if(storage.role!=="admin")return;
 showModal(EVENT_LABELS913[data.draft.kind]+" · Editor administrativo",eventStudioPanel913(data),"eventStudio913",data);
}
async function eventStudioAction913(name,d){
 if(storage.role!=="admin"||!storage.user||eventStudioBusy913)return;
 const actor=storage.user.uid,session=storage.session;
 const active=()=>storage.user?.uid===actor&&storage.session===session&&storage.role==="admin";
 eventStudioBusy913=true;
 try{
  if(name==="event-studio913"){
   const r=await storage.admin({operation:"eventStudio913",kind:d.kind,action:"load"});
   if(active())showEventStudio913(r.eventStudio913);return;
  }
  if(modalKind!=="eventStudio913"||!modalData)return;
  const data=modalData,kind=data.draft.kind,cmd=name.slice("event-studio-".length,-3);
  if(cmd==="export"){
   const source=d.source==="live"?"live":"draft",payload=source==="live"?data.live:data.draftExport;
   const url=URL.createObjectURL(new Blob([JSON.stringify(payload,null,2)],{type:"application/json"})),link=document.createElement("a");link.href=url;link.download="garagem44k-"+kind+"-"+source+".json";link.click();setTimeout(()=>URL.revokeObjectURL(url),1000);return;
  }
  const field=modalRoot.querySelector("#event-json913"),file=modalRoot.querySelector("#event-file913")?.files?.[0];
  if(cmd==="repo"){
   const r=await fetch(new URL("src/event-data/"+kind+".json",location.href),{cache:"no-store"});
   if(!r.ok)throw Error("Arquivo do repositório indisponível.");
   const raw=await r.text();if(raw.length>650000)throw Error("Arquivo muito grande.");
   if(active()&&modalData===data){field.value=raw;modalRoot.querySelector("#event-file913").value="";notify("JSON carregado. Importe para o rascunho quando estiver pronto.");}return;
  }
  const args={operation:"eventStudio913",kind,action:cmd,expectedRevision:data.draft.revision};
  if(cmd==="import"){
   if(file&&file.size>650000)throw Error("Arquivo muito grande.");
   if(!window.confirm("Substituir o rascunho deste evento? A versão publicada não será alterada."))return;
   args.payload=file?await file.text():field.value;
  }else if(cmd==="status")args.status=modalRoot.querySelector("#event-status913").value;
  else if(cmd==="publish"){
   if(data.draft.status!=="Completo")throw Error("Marque como Completo.");
   if(!window.confirm("Lançar este modelo para todos os jogadores, preservando progresso e resgates?"))return;
   if(!data.draftExport.entries.length){if(!window.confirm("O arquivo está vazio. Remover toda a lista de etapas publicadas?"))return;args.allowEmpty=true;}
  }else if(cmd==="reset"){
   if(window.prompt("Higienizar apenas este evento? Todos os jogadores terão o progresso e os resgates reiniciados. Digite HIGIENIZAR para confirmar.")!=="HIGIENIZAR")return;
   args.action="hygiene";args.confirm="HIGIENIZAR";
  }else return;
  if(!active())return;
  const r=await runAdmin(args);
  if(active()&&r?.eventStudio913){if(args.action==="publish"||args.action==="hygiene"){nextSyncAttempt=0;requestSync();}showEventStudio913(r.eventStudio913);}
 }finally{eventStudioBusy913=false;}
}
async function runExchange(a,trigger=actionTrigger745){
 if(!storage.user)throw Error("Entre para negociar com jogadores.");
 const uid=storage.user.uid,key=accountKey("exchange",a),opened=modalRoot.firstChild;
 if(requests.has(key))return;
 const restore=pendingButton745(trigger,"Confirmando…");
 return requests.run(key,async requestId=>{if(storage.user?.uid!==uid)throw Error("Sua sessão mudou.");const r=await storage.exchange({...a,requestId});if(storage.user?.uid!==uid)return;if(r?.state){s=storage.state||r.state;s.uiRole=s.branchId750?null:storage.role;}if(modalRoot.firstChild===opened)closeModal();render();if(r?.chatId&&!modalRoot.firstChild){selectedChat=r.chatId;openDeal(r.chatId);}return r;}).then(result=>{restore(true);return result;},error=>{restore(false);if(error.code==="quota-limit"||/Limite de operações de .* atingido/.test(error.message)){const channel=error.channel||({chat:"marketplace",auctions:"auction",salvage:"salvage"})[page]||"physical",type=error.quotaType||(/compras/.test(error.message)?"purchase":"sale");showModal("Cota operacional atingida",'<section class="quota-stop761"><p>'+esc(error.message)+'</p><p>Você pode operar em outros departamentos enquanto a cota recupera.</p>'+quotaAlternatives761(s,channel,type)+'</section>',"quota761");}throw error;});
}
function forceExample(s) {
 const u=s.inventory[0],car=getItem("emp-custom-3"),now=gameNow(),make=(model,unit,target,name,bonus,extra={})=>({id:E.uid(),name,style:"colecionador",type:"sell",modelId:model.id,unitId:unit?.id||null,target,ceiling:target*2,floor:target,tradeId:null,tradeValue:0,condition:unit?.condition||100,defaultRisk:0,exactBonus:bonus,desiredModelId:model.id,created:now,expiresAt:now+24*3600000,tutorialDemo:true,...extra});
 s.proposals=[make(car,null,car.price*16,"Camila Duarte",100,{tutorialProfit:1500}),make(getItem(u.modelId),u,u.cost*2,"Gabriel Lima",15,{tutorialDeal:true}),...s.proposals.slice(0,3)];
}
function closePanel(){
 if(!floating)return;
 const former=floating;floating=null;panelRoot.innerHTML="";app.inert=false;document.body.classList.remove("floating-open");
 const last=panelReturn;panelReturn=null;if(last?.isConnected)last.focus({preventScroll:true});else app.querySelector('.nav-item.active')?.focus({preventScroll:true});
 if(stage==="game"&&s){if(former==="store"&&page==="store")render();else scheduleWatchRender();}
}
function renderPanel(background=false){
 updateTradeScope801();
 if(!floating||!s||!storage.user){closePanel();return;}
 s.salvageSettings=storage.world.theme?.content?.salvage||{};const p=floating,old=panelRoot.querySelector(".floating-content"),scroll=old?.scrollTop||0,opened=!!old,focus=document.activeElement;
 const body=p==="salvage"?operationPanel761(s,"salvage")+salvageHub()+restoredSale761(s):empirePages[p]?empirePage(s,p,others,storage.user):p==="rewards"?V.rewards(s,rewardPage):p==="store"?storeHub():p==="club"?clubHub():p==="events"?eventTabs():p==="progression"?V.progressionPage(s):p==="rank"?V.ranking(s,others,rankDivision,storage.user,storage.rootState750):p==="favorites"?B.favoritesPage(s):p==="garage"?V.vipGarage(s):p==="transport"?transportPage(s):mailPage(s,s.branchId750?{...storage.world,mail:[]}:storage.world,s.branchId750?null:storage.role);
 const panelMarkup=floatingMarkup(p,storage.world.theme?.screens?.[p]?.nav||(empirePages[p]||SCREENS[p]?.[0]||p),body);
 if(background&&opened){const t=document.createElement("template");t.innerHTML=panelMarkup;patchDOM(panelRoot.firstElementChild,t.content.firstElementChild);}else panelRoot.innerHTML=panelMarkup;
 applyTheme(panelRoot.querySelector(".floating-panel"),storage.world.theme||{},p==="events"&&eventTab==="expo"?"exhibitions":p==="events"&&eventTab==="collection"?"collection":p);updateFavoriteMarkers(panelRoot);observeCardArt(app,panelRoot,modalRoot);revealActiveTabs(panelRoot);
 panelRoot.querySelector(".floating-content").scrollTop=scroll;
 app.inert=true;document.body.classList.add("floating-open");
 if(!opened&&!modalRoot.firstChild)panelRoot.querySelector(".floating-close")?.focus({preventScroll:true});
 else if(!background&&old?.contains(focus)&&!modalRoot.firstChild)panelRoot.querySelector(".floating-close")?.focus({preventScroll:true});
}
const subTabs=(rows,active,action)=>'<div class="tabs hub-tabs">'+rows.map(([id,label])=>btn(label,action,'data-tab="'+id+'"',active===id?"active":"ghost")).join("")+'</div>';
function eventTabs(){
 if(!storage.user)return subTabs([["events","Eventos"],["contracts","Contratos"],["season","Temporada"],["milestones","Marcos do Jogo"],["daily","Login Diário"],["expo","Exposições"],["collection","Coleções"]],eventTab,"event-tab")+eventContent770();
 const group=eventGroup770(eventTab),views={events:[["events","Eventos agendados e Le Mans"],["daily","Login Diário"],["missions","Missões"]],season:[["season","Temporada"],["campaigns","Campanhas"],["milestones","Marcos do Jogo"]],contracts:[["contracts","Contratos de fabricantes"],["expo","Exposições"],["collection","Coleções"]]};
 return (views[group]?viewSelect770("Exibir","event",views[group],eventTab):"")+eventContent770();
}
function eventContent770(){
 if(eventTab==="milestones")return milestoneUI764?milestoneUI764.milestonePage(s,storage.world,storage.role,others,storage.user?.uid):'<section class="panel" aria-busy="true">Carregando marcos do jogo…</section>';
 if(eventTab==="season"||eventTab==="daily")return trackPage(s,eventTab,storage.world,storage.role)+(eventTab==="season"?B.seasonPanel754(s):"");
 if(eventTab==="missions")return V.rewards(s,rewardPage);
 if(eventTab==="contracts")return contractsPage(s);
 if(eventTab==="expo")return empirePage(s,"exhibitions",others,storage.user)+competitionsPanel72(s)+expansion70Page(s,[],storage.user?.uid,"contest");
 if(eventTab==="collection")return empirePage(s,"collection",others,storage.user);
 if(eventTab==="launches")return marchBanner(s)+V.events(s,storage.world,"launches");
 if(eventTab==="campaigns")return V.events(s,storage.world,"campaigns");
 return V.events(s,storage.world,storage.user?"system":"all");
}
function salvageHub(){return (storage.user?"":subTabs([["projects","Restaurações"],["explore","Achados de galpão"]],salvageTab,"salvage71-tab"))+(salvageTab==="explore"?barnExplorePage(s):empirePage(s,"salvage",others,storage.user));}
function storeHub(){return V.store(s,storeTab,false,!!storage.user)+(storeTab==="staff"?empirePage(s,"empirestaff"):storeTab==="strategy"?specializations72(s)+branchPanel72(s):"");}
function clubHub(){return (storage.user?"":subTabs([["all","Loja e benefícios"],["community","Clubes de jogadores"]],clubTab==="community"?"community":"all","club71-tab"))+(clubTab==="community"?expansion70Page(s,clubs70,storage.user?.uid,"clubs")+clubExtras72(s,clubs70,storage.user?.uid,shared):V.club(s,clubTab,storage.role));}
function profileHub(){const network=s.branchId750?'<div class="branch-profile750"><b>Você está na filial '+esc(s.name)+'</b>'+btn("Voltar à matriz","branch-switch750",'data-id=""',"primary")+'</div>':(s.branchNetwork750?.length?'<div class="branch-profile750"><b>Minha rede</b>'+s.branchNetwork750.map(b=>btn(b.name,"branch-switch750",'data-id="'+esc(b.id)+'"',"outline")).join("")+'</div>':"");
 return network+(profileTab==="mail"?mailPage(s,s.branchId750?{...storage.world,mail:[]}:storage.world,s.branchId750?null:storage.role):profileTab==="showroom"?V.vipGarage(s):profileTab==="rank"?V.ranking(s,others,rankDivision,storage.user,storage.rootState750):profileTab==="collection"?V.profile(s,storage.user,"collection",collectionCategory):V.profile(s,storage.user,"overview",collectionCategory)+'<section id="profile-evolution770">'+V.progressionPage(s)+careerGoals72(s)+'</section>');
}
function garageHub(listSize,stockSize){if(garageTab==="transport")return transportPage(s);
 const tab=garageTab==="displayed"?"displayed":garageTab==="favorites"?"favorites":"vehicles";
 return (storage.user?stockTabs770(tab):subTabs([["vehicles","Meus Veículos"],["transport","Entregas"],["displayed","Veículos na coleção"],["favorites","Favoritos"]],garageTab,"garage-tab"))+(tab==="displayed"?V.displayedVehicles(s,marketPage,stockSize):V.market(s,tab==="favorites"?"stock:favorites":marketTab.startsWith("stock")&&marketTab!=="stock:favorites"?marketTab:"stock:all",marketFilter,marketQuery,marketPage,marketFavorites,{...stockFilters,black757:lastEdition756,unified770:!!storage.user,featured757,pane758:marketPane758},stockSize,stockSize));
}
function auctionsHub770(listSize){
 const rows=[["active","Ativos"],["ended","Encerrados"],["detran","Apreensões do Detran"],["shareholder","Exclusivos de acionistas"],["lots","Coleções e galpões"]];
 const picker=auctionTab==="mine"?"":viewSelect770("Filtrar lotes","auction",rows,auctionTab);
 const base=V.auctions(s,auctionTab,auctionFavorites,auctionFilters,auctionPage,listSize,true);
 if(auctionTab==="mine")return auctionListingPicker770(s)+base+myLots73(s,shared,storage.user);
 if(auctionTab==="detran")return picker+B.sharedAuctions(s,{...shared,listings:[...new Map([...(shared.listings||[]),...(shared.detranListings||[])].map(l=>[l.id,l])).values()]},storage.user,{},sharedAuctionPage,listSize,true);
 if(auctionTab==="lots")return picker+playerLots73(s,shared,storage.user)+barnLotsPage(s);
 if(auctionTab==="shareholder")return picker+houseAuctions(s,shared,storage.user,"shareholder");
 if(auctionTab==="ended")return picker+base+B.endedSharedAuctions770(s,shared,storage.user);
 return picker+houseAuctions(s,shared,storage.user,"active")+base+B.sharedAuctions(s,shared,storage.user,auctionFilters,sharedAuctionPage,listSize)+playerLots73(s,shared,storage.user);
}
function missionReady(state){if(!state)return [];const claimed=new Set(state.claimed||[]),out=[];for(let n=1;n<=Math.min(E.MAX_REWARD_LEVEL,Math.floor((state.xp||0)/100));n++){if(!missionEligible(n,state))continue;if(!claimed.has("f"+n))out.push("f"+n);if(state.pass&&!claimed.has("p"+n))out.push("p"+n);}return out;}
function checkMissionNotice(){if(!storage.user||!s?.tutorialComplete||noticeSession756()?.state.prefs.mission===false)return;const key="44k-missions-notified:"+storage.user.uid,ready=missionReady(s);let seen=[];try{seen=JSON.parse(localStorage.getItem(key)||"[]");}catch{}const fresh=ready.filter(x=>!seen.includes(x));if(!fresh.length)return;try{localStorage.setItem(key,JSON.stringify([...new Set([...seen,...fresh])].slice(-5000)));}catch{}void deviceNotify757([{id:"mission:"+fresh.join(","),title:fresh.length+" recompensas de missões disponíveis"}]);}
function acknowledgeDeliveries(){if(!storage.user||!s.deliveryUnread?.length)return;const ids=[...s.deliveryUnread];serverCommand("seenDeliveries",{ids}).then(()=>render()).catch(e=>console.warn("Entregas:",e.message));}
let clubs70=[];
async function loadClubs70(){try{clubs70=await storage.listClubs70();if(page==="expansion70"||floating==="club")render();}catch(e){notify(e.message,true);}}
function quickSales752(){
 const count=Object.keys(s.career72?.customers||{}).length;
 return '<nav class="sales-quick752" aria-label="Atalhos comerciais">'+btn("Contratos de fabricantes","nav",'data-page="brand-contracts"',"primary")+btn("Encomendas especiais","sales-orders752","","primary")+btn("Clientes recorrentes · "+count,"sales-customers752","","primary")+'</nav>';
}
let exchangeRefreshing762=false,exchangeRetry762=0;
function refreshExchange762(){
 if(!storage.user||!s||stage!=="game"||s.branchId750||storage.role!=="admin"&&systemPaused(storage.world,"exchange")||exchangeRefreshing762||gameNow()<exchangeRetry762||s.market762Round===round762(gameNow(),s.marketClock769)&&gameNow()-(s.market762ViewedAt||0)<MAINTENANCE_MS)return;
 exchangeRefreshing762=true;
 serverCommand("empire",{op:"marketRefresh762"}).then(()=>{if(["bank","events"].includes(page)||["bank","events"].includes(floating))render(true);}).catch(()=>{exchangeRetry762=gameNow()+30000;}).finally(()=>{exchangeRefreshing762=false;});
}
let lotteryBusy767=false,nextLotteryRefresh767=0,lotteryNoticeUid768="",lotteryNoticeState768={},lotteryNoticeTimer768=0;
function dismissLotteryNotice768(){clearTimeout(lotteryNoticeTimer768);if(lotteryNoticeRoot768?.firstChild)lotteryNoticeRoot768.replaceChildren();}
function loadLotteryNotice768(uid){if(lotteryNoticeUid768===uid)return;dismissLotteryNotice768();lotteryNoticeUid768=uid;lotteryNoticeState768={};try{lotteryNoticeState768=JSON.parse(localStorage.getItem("44k-lottery-notice768:"+uid)||"{}")||{};}catch{}}
function openLotteryNotice768(decision,now){
 if(!lotteryNoticeRoot768)return;
 const data=lotteryNoticeData768(s,storage.world,now,decision.kind);
 lotteryNoticeRoot768.innerHTML=lotteryNoticeMarkup768(data,now);
 lotteryNoticeState768={round:decision.round,result:decision.result,at:now};
 try{localStorage.setItem("44k-lottery-notice768:"+lotteryNoticeUid768,JSON.stringify(lotteryNoticeState768));}catch{}
 // Non-modal and no forced focus. Pause expiration while the player reads/uses it.
 const expire=()=>{clearTimeout(lotteryNoticeTimer768);lotteryNoticeTimer768=setTimeout(()=>{if(lotteryNoticeRoot768.matches(":hover")||lotteryNoticeRoot768.contains(document.activeElement)){expire();return;}dismissLotteryNotice768();},24000);};
 expire();
}
function refreshLottery767(force=false){
 if(!storage.user||!s||stage!=="game"||s.branchId750||lotteryBusy767||!force&&gameNow()<nextLotteryRefresh767)return;
 lotteryBusy767=true;nextLotteryRefresh767=gameNow()+(storage.role==="admin"?60000:120000);
 serverCommand("empire",{op:"lotteryRefresh767"}).then(()=>{if(page==="bank"&&bankTab767==="lottery")render(true);}).catch(e=>{if(page==="bank"&&bankTab767==="lottery")notify(e.message,true);}).finally(()=>{lotteryBusy767=false;});
}
let governanceBusy767=false,governanceRetry767=0;
function governanceTick767(now){
 if(!storage.user||!s||stage!=="game"||s.branchId750||serverBusy||swipeActive||governanceBusy767||now<governanceRetry767)return;
 const slot=Math.floor((now-10800000)/28800000),due=Object.values(s.market762View||{}).find(q=>q.version===2&&q.round===round762(now,s.marketClock769)&&q.qty===100&&q.gov<slot);
 if(!due)return;governanceBusy767=true;governanceRetry767=now+60000;
 serverCommand("empire",{op:"marketGovernance767",id:due.id}).then(()=>{if(page==="bank")render(true);}).catch(()=>{}).finally(()=>{governanceBusy767=false;});
}
function lotteryTick767(now){
 if(!storage.user||stage!=="game"||!s?.tutorialComplete){dismissLotteryNotice768();return;}
 loadLotteryNotice768(storage.user.uid);
 const context={uid:storage.user.uid,stage,complete:s.tutorialComplete,branch:!!s.branchId750,hidden:document.hidden,blocked:storage.blocked(),page,lotteryPage:page==="bank"&&bankTab767==="lottery",floating:!!floating,modal:!!modalRoot.firstChild,negotiating:!!cockpitDeal760,swipe:swipeActive,busy:serverBusy,pointer:pointerHeld,interacting:interacting(),editing:/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName)||!!document.activeElement?.isContentEditable,menu:!!document.querySelector(".menu-open")};
 if(!lotteryNoticeAllowed768({...context,swipe:false,busy:false,pointer:false,interacting:false,editing:false}))dismissLotteryNotice768();
 if(lotteryNoticeAllowed768(context)&&!lotteryNoticeRoot768?.firstChild){const decision=lotteryNoticeDecision768(lotteryNoticeState768,storage.world,now);if(decision)openLotteryNotice768(decision,now);}
 if((page==="bank"&&bankTab767==="lottery"||storage.role==="admin")&&Object.keys(LOTTERIES767).some(type=>{const id=s.lottery767Heads?.[type],draw=s.lottery767View?.[id];return !id||!draw||draw.end<=now;}))refreshLottery767();
}
function watchDetranTab766(){storage.stopDetran();if(storage.user&&page==="auctions"&&auctionTab==="detran")storage.watchDetran(rows=>{shared.detranListings=rows;scheduleWatchRender();});}
function go(p,requestedTab="") {
 if(storage.user){
  if(p==="store"&&(!requestedTab||["summary","vehicles","transport","ledger"].includes(requestedTab))){p="stock";requestedTab=requestedTab==="transport"?"transport":"vehicles";}
  if(p==="favorites"){p="market";requestedTab="favorites";}
  if(p==="garage"||p==="stock"&&requestedTab==="showroom"){p="profile";requestedTab="showroom";}
  if(p==="progression"||p==="profile"&&requestedTab==="progression"){p="profile";requestedTab="overview";}
  if(p==="rewards"||p==="profile"&&requestedTab==="rewards"){p="events";requestedTab="missions";}
  if(p==="profile"&&requestedTab==="staff"){p="store";requestedTab="staff";}
  if(p==="market"&&!requestedTab&&!marketFilters.requestMode&&(marketTab==="all"||marketTab.startsWith("stock")||marketTab==="auction"))requestedTab="regular";
  if(p==="auctions"&&(!requestedTab||requestedTab==="super"))requestedTab="active";
  if(p==="workshop"&&!requestedTab)requestedTab="repair";
  if(p==="bank"&&["clients","loans","emergency","expansion"].includes(requestedTab))requestedTab="credit";
  if(p==="sales"){requestedTab=["orders","vip"].includes(requestedTab)?"vip":["clients","goals","operations"].includes(requestedTab)?"clients":"deal";}
 }
 dismissLotteryNotice768();
 for(const [id,entry] of lazyViews764)if(entry.error)lazyViews764.delete(id);
 const department=pageSystem(p,requestedTab);if(storage.user&&storage.role!=="admin"&&systemPaused(storage.world,department)){notify(SYSTEMS[department]+": "+systemMessage(storage.world,department),true);return;}
 cockpitDeal760=null;
 if(lastEdition756&&p==="sales"){salesPane758="deal";showBulk752=false;}
 if(storage.user&&s?.tutorialComplete){salesImmersive752=p==="sales"&&!lastEdition756;if(p==="sales")showBulk752=!lastEdition756;}

 if(p==="expansion70"&&storage.user)loadClubs70();
 let requested=p;
 if(s?.branchId750&&p==="admin"){notify("Volte à matriz para administrar a conta.",true);return;}
 if(storage.user){
  if(p==="brand-contracts"){eventTab="contracts";p="events";}
  if(p==="barn-explore"){salvageTab="explore";p="salvage";}else if(p==="salvage")salvageTab="projects";
  if(p==="staff"){storeTab="staff";p="store";}
  if(p==="stock"&&requestedTab==="paint"){p="workshop";workshopTab761="paint";}
  if(p==="bills"){p="bank";bankTab767="bills";}
  if(["favorites","garage","transport"].includes(p)){garageTab=p==="garage"?"showroom":p;p="stock";}
  else if(p==="stock")garageTab="vehicles";
  if(["progression","rewards","rank","mail"].includes(p)){profileTab=p;p="profile";}else if(p==="profile")profileTab="overview";
  if(p==="collection"||p==="exhibitions"){eventTab=p==="collection"?"collection":"expo";p="events";}
 }else if(p==="staff"||p==="bills"){storeTab=p;}
 if(p==="market"&&marketTab.startsWith("stock"))marketTab="all";
 if(p==="chat"&&storage.user&&!s.club&&connectTab==="ads"){connectTab="browse";}
 if(p==="chat"&&storage.user&&connectTab==="messages"&&!s.chat.length)connectTab="browse";
 if(p==="stock"){marketTab="stock:all";}
 if(p==="bank"&&requested!=="bills")bankTab767=requestedTab||"overview";
 if(p==="club")clubTab="all";
 if(p==="events"&&requested==="events")eventTab="events";
 if(requestedTab&&(lastEdition756||storage.user)){
  if(p==="sales"){salesPane758=requestedTab;showBulk752=requestedTab==="vip";}

  if(p==="workshop")workshopTab761=requestedTab;
  else if(p==="market"){marketTab=requestedTab;marketFavorites=false;}
  else if(p==="stock")garageTab=requestedTab;
  else if(p==="store")storeTab=requestedTab;
  else if(p==="events")eventTab=requestedTab;
  else if(p==="salvage")salvageTab=requestedTab;
  else if(p==="auctions")auctionTab=requestedTab;
  else if(p==="club")clubTab=requestedTab;
  else if(p==="profile")profileTab=requestedTab;
  else if(p==="admin"&&B.privileged(storage.role))adminTab=requestedTab;
 }
 const key=p==="chat"?"connect":p;
 if(storage.user&&key!=="connect"&&!featureUnlocked(s,key)){showModal("Recurso bloqueado",lockedFeature(s,key));return;}
 if(p==="events"){if(eventTab==="missions"&&requested==="rewards")rewardPage=1;sessionStorage.setItem("44k-event-seen",eventWindow().id);if(eventTab==="milestones"&&storage.user)Promise.all([loadMilestoneUI764(),storage.rank()]).then(([,rows])=>{others=rows;if(eventTab==="milestones"&&(page==="events"||floating==="events")){if(floating)renderPanel();else render();}}).catch(e=>console.warn("Marcos:",e.message));}
 if(p==="stock"||p==="market")marketPage=1;
 if(p==="chat"&&storage.user&&["real","browse"].includes(connectTab))storage.rank().then(rows=>{others=rows;if(page==="chat")render(true);}).catch(e=>console.warn(e.message));
 if(p==="auctions"){auctionPage=sharedAuctionPage=1;if(requestedTab)auctionTab=requestedTab;}
 resetDisclosures=true;moreBalances=false;
 if(requested==="rewards"){rewardPage=1;while(rewardPage<E.REWARD_PAGES&&Array.from({length:5},(_,i)=>(rewardPage-1)*5+i+1).every(l=>s.claimed.includes("f"+l)&&(!s.pass||s.claimed.includes("p"+l))))rewardPage++;}
 closeModal();
 if(storage.user&&floatingPage(p)&&!["store","events","club","salvage","bank","profile","stock"].includes(p)){
  if(p!=="store"&&app.querySelector(".sales-overlay752"))render(true);
  if(p==="store"){closePanel();page="store";stage="game";render();}
  if(!floating)panelReturn=document.activeElement;
  app.querySelector(".app-shell")?.classList.remove("menu-open");
  floating=p;if(p==="rank")rankDivision="all";renderPanel();if(p==="rank"||p==="magnate"){loadRanks();}return;
 }
 closePanel();
 page = p;watchDetranTab766();
  stage = "game";
  if (p === "rank"||p==="profile"&&profileTab==="rank"){rankDivision="all";loadRanks();}
  if(p==="admin"&&B.privileged(storage.role))runAdmin({operation:"list"}).catch(e=>notify(e.message,true));
  render();
  if(p!=="sales")app.querySelector(".content")?.classList.add("screen-enter");
  window.scrollTo(0, 0);
  if(p==="stock"&&garageTab==="vehicles")acknowledgeDeliveries();
 if(p==="bank"&&bankTab767==="exchange")refreshExchange762();if(p==="bank"&&bankTab767==="lottery")refreshLottery767();
}
async function loadRanks() {
  try {
    others = await storage.rank();
    if (stage === "game" && (page === "rank"||page==="profile"&&profileTab==="rank"||floating==="rank"||floating==="magnate"||page==="magnate")) render();
  } catch (e) {
    others = [];
    notify("Ranking de contas não sincronizado: " + e.message, true);
  }
}
function applyGuidePage(force=false) {
  if(s.tutorial>=5&&!s.training755){s.tutorial=5;prepareTraining755();}
  const item = tutorial[s.tutorial];
  if (!item) return;
  
  page = item[2];
  if(page==="stock"){marketTab="stock:all";garageTab="vehicles";}
  if(s.tutorial===7)connectTab="ads";
  if(page==="auctions"){auctionTab="active";auctionPage=1;if(training755()&&!s.trainingTasks755?.[12]){s.auctions=s.auctions.filter(a=>a.ends>gameNow()||a.settled||a.leader==="player");if(!s.auctions.some(a=>!a.settled&&a.ends>gameNow()&&a.base<200000&&a.leader!=="player"))E.spawnAuction(s,0,false,getItem("v1"));}}
  if(page==="events")eventTab="events";
  if (item[3]) storeTab = item[3];
  if (page === "market") {
    marketTab = "all";
    marketFilter = "Todas";
    marketQuery = "";
    marketPage = 1;
  }
  if (page === "profile") profileTab = "overview";
  if (page === "rank"&&storage.user) loadRanks();
}
function advance() {
  if (s.tutorialComplete) return;
  if(requiredTraining755.has(s.tutorial)&&!s.trainingTasks755?.[s.tutorial])return notify("Conclua a ação indicada primeiro.");
  s.tutorial++;
  if (s.tutorial >= tutorial.length) {
    s.tutorialComplete = true;
    page = "sales";
    save();
    render();
    authGate();
    return;
  }
  applyGuidePage();
  save();
  render();
  highlightGuide();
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
    '</p><small>Treinamento local · recursos e resultados não são transferidos à conta.</small><div class="guide-actions">' +
    ([0,1,2,4].includes(s.tutorial) || requiredTraining755.has(s.tutorial)&&!s.trainingTasks755?.[s.tutorial]
      ? (page!==t[2]&&s.tutorial!==7?btn("Voltar à etapa","guide-go","","primary"):"<small>Conclua a ação indicada para avançar.</small>")
      : btn(s.tutorial===tutorial.length-1?"Concluir treinamento →":"Próximo →", "guide-next", "", "primary")) +
    "</div></aside>"
  );
}
function highlightGuide(){
 if(!s||s.tutorialComplete)return;
 const step=s.tutorial,t=tutorial[step];if(!t||![3,5,7,8,9,10,11,12].includes(step)||page===t[2])return;
 const target=app.querySelector('.nav-item[data-page="'+t[2]+'"]');if(target){target.classList.add("tutorial-nav-highlight");target.scrollIntoView({block:"nearest",behavior:"smooth"});}
}
let campaignEntry750="";
function campaignOnEntry750(){if(!storage.user||!s?.tutorialComplete||stage!=="game"||s.branchId750||campaignEntry750===storage.user.uid||modalRoot.firstChild||floating)return;campaignEntry750=storage.user.uid;try{const key="44k-campaign-entry:"+campaignEntry750;if(sessionStorage.getItem(key))return;sessionStorage.setItem(key,"1");}catch{}const body=launchBanner(s);if(body)showModal("Campanhas e próximas estreias",'<div class="entry-campaign750">'+body+'<button class="btn outline" data-action="modal-close">Continuar jogando</button></div>',"campaign750");}
let noticeCache756=null,noticeLast756=0;
let cockpitDeal760=null,workshopSelected761="",workshopTab761="stage";
let lastEdition756=false,featured757="",salesPane758="deal",marketPane758="catalog",hubGroup758="management",cockpitFocus758=false,cockpitTelemetry758=null;
function cockpitSettings758(){return {players:others,uid:storage.user?.uid,salesPane:salesPane758,marketPane:marketPane758,group:hubGroup758,focus:cockpitFocus758,telemetry:cockpitTelemetry758,featured:featured757,bulkReady:activeBulk752(s)?bulkRows752(s).filter(r=>r.unit).length:0,tab:({bank:bankTab767,stock:garageTab,market:marketTab,store:storeTab,events:eventTab,salvage:salvageTab,auctions:auctionTab,club:clubTab,profile:profileTab,admin:adminTab,workshop:workshopTab761})[page]||""};}
// Selections and unopened negotiations belong to this browser/session, not Firestore.
const drafts902=new Map(),commits902=new Set();
const draftKey902=id=>JSON.stringify([storage.user?.uid||"",storage.session,s?.branchId750||"",id]);
const currentDraft902=id=>drafts902.get(draftKey902(id));
function getDeal902(id){const d=currentDraft902(id);return d&&(d.kind==="listing"||sourceDeal902(s,id))?d.deal:s?.chat?.find(c=>c.id===id&&c.status==="open");}
function createDraft902(id,unit){
 const key=draftKey902(id),old=drafts902.get(key),next=previewDeal902(s,id,unit);
 next.stockPage=old?.stockPage??null;drafts902.set(key,next);
 while(drafts902.size>12)drafts902.delete(drafts902.keys().next().value);
 return next;
}
function dealMarkup902(c,inline=false){return V.negotiationDesk(s,c,{inline,stockPage:currentDraft902(c.id)?.stockPage});}
function cockpitDealMarkup902(c){return '<section class="cockpit-negotiation760"><header><div><h1>Mesa de negociação</h1></div>'+btn("Voltar à fila","deal-back760","","outline")+'</header>'+dealMarkup902(c,true)+'</section>';}
function refreshLocalDesk902(id){
 const c=getDeal902(id);if(!c)return;
 const inline=lastEdition756&&page==="sales"&&cockpitDeal760===id,root=inline?app:modalRoot;
 const old=inline?app.querySelector(".cockpit-negotiation760,.content .sales900"):modalKind==="negotiation"?modalRoot.querySelector(".deal-desk901"):null;
 if(!old){openDeal(id);return;}
 const scroll=old.querySelector(".deal-stock-list")?.scrollTop||0,body=modalRoot.querySelector(".modal-body"),bodyScroll=body?.scrollTop||0,template=document.createElement("template");
 template.innerHTML=inline?cockpitDealMarkup902(c):dealMarkup902(c);
 const next=template.content.firstElementChild;if(!next)return;old.replaceWith(next);
 const list=next.querySelector(".deal-stock-list");if(list)list.scrollTop=scroll;if(body)body.scrollTop=bodyScroll;
 bindDealInputs(next);bindSwipe();updateFavoriteMarkers(next);observeCardArt(next);
}
function paintStockPage902(id,pageNo){
 const c=getDeal902(id);if(!c)return;
 let d=currentDraft902(id);if(!d&&localSale902(c))d=createDraft902(id,c.unitId);if(!d)return;
 d.stockPage=Math.max(1,Number(pageNo)||1);
 const list=activeDeal(id)?.querySelector(".deal-stock-list");if(!list)return;
 list.innerHTML=stockOptions902(s,c,d.stockPage);list.scrollTop=0;updateFavoriteMarkers(list);observeCardArt(list);
}
function cockpitSales758(){
 const active=cockpitDeal760&&getDeal902(cockpitDeal760);
 if(active&&salesPane758==="deal")return cockpitDealMarkup902(active);

 if(salesPane758==="vip")return V.sales(s,"",{black757:true,showBulk:true,pane:"vip",orders:ordersPanel72(s).replace("<details ","<details open ")});
 if(["clients","goals","operations"].includes(salesPane758))return V.sales(s,"",{black757:true,showBulk:false,pane:"clients"});
 return V.sales(s,"",{black757:true,showBulk:false,pane:"deal"});

}
let renderFrame806=0;
function renderAfterBatch806(){if(renderFrame806)return;renderFrame806=requestAnimationFrame(()=>{renderFrame806=0;render(true);});}
function render(background=false) {
 const renderStart801=performance.now();updateTradeScope801();
 const edition=stage==="game"&&!storage.blocked()&&telemetryEnabled760(storage.world?.theme,storage.user);
 const editionChanged=edition!==lastEdition756;
 if(editionChanged)background=false;
 if(!swipeActive){lastEdition756=edition;document.documentElement.dataset.edition756=edition?"telemetry":"traditional";}

 // The academy guide is patched independently below, without forcing a full redraw.
 const entry=storage.user&&s?.tutorialComplete?storage.user.uid+"~"+(s.branchId750||""):"";
 if(entry!==salesEntry752||editionChanged){salesEntry752=entry;salesImmersive752=!!entry&&!edition;showBulk752=!edition;}
 const immersive=!!(entry&&page==="sales"&&stage==="game"&&salesImmersive752&&!floating&&!storage.blocked());
 document.body.classList.toggle("sales-immersive752",immersive);
  const previousSheet=app.querySelector(".sales-sheet752"),sheetScroll=previousSheet?.scrollTop||0;
  const oldActiveTabs771=activeTabsSnapshot771(app);const scrollPositions=preserveScroll(app),oldSidebar=app.querySelector(".sidebar"),oldScreen=app.querySelector(".workspace")?.dataset.screen,menuOpen=app.querySelector(".app-shell")?.classList.contains("menu-open");
  if(swipeActive){pendingCardRefresh=true;return;}
  if(stage==="access-recovery"){recoveryPage914();return;}
  if (stage==="maintenance"||storage.blocked()){maintenancePage();return;}
  if (stage === "landing") {
    if(!storage.user){if(campaignEntry750)try{sessionStorage.removeItem("44k-campaign-entry:"+campaignEntry750);}catch{}campaignEntry750="";}closePanel();applyTheme(app,{});
    app.innerHTML = V.landing(storage.publicPlayerCount);
    return;
  }
  if (stage === "intro") {
    app.innerHTML = V.onboarding(intro);
    return;
  }
  if (!s) return;
  if(!storage.user&&s.tutorialComplete){authGate();return;}
  pendingCardRefresh=false;
  const disclosureScreen=page+":"+marketTab+":"+auctionTab+":"+connectTab;
  const savedDisclosures=!resetDisclosures&&lastDisclosureScreen===disclosureScreen?captureDisclosures(app):new Map();
  lastDisclosureScreen=disclosureScreen;resetDisclosures=false;
  const cardStates = captureCards(app);
  const listSize=mobileListSize(mobileLists.matches),stockSize=mobileLists.matches?12:24;
  if(!storage.user)E.migrate(s);
  const demo755=training755();let body;
  if(demo755)s.tutorialComplete=true;
  try { body =
    page==="workshop"?workshopPage761(s,workshopSelected761,workshopTab761):edition&&page==="hub758"?cockpitHub758(s,hubGroup758,storage.role):(edition||storage.user&&salesPane758!=="deal")&&page==="sales"?cockpitSales758():(edition||storage.user)&&page==="salvage"?salvageHub():page==="expansion70"?expansion70Page(s,clubs70,storage.user?.uid):page==="updates"?V.updatesPage(storage.world,s.branchId750?null:storage.role):(storage.user||demo755)&&page==="profile"?profileHub():(storage.user||demo755)&&page==="stock"?garageHub(listSize,stockSize):empirePages[page]?empirePage(s,page,others,storage.user,bankTab767,storage.world)+(page==="bank"&&bankTab767==="overview"&&storage.user?'<section class="panel"><h3>Extrato</h3>'+btn("Consultar histórico","history803","", "outline")+'</section>':""):page === "sales"
      ? V.sales(s,"",{immersive,black757:edition,showBulk:!storage.user&&showBulk752,quick:""})
      : page === "chat"
        ? ('<div class="marketplace903-shell">'+V.chats(s,selectedChat,connectTab,mobileLists.matches)+(["real","browse"].includes(connectTab)&&storage.user?B.socialReal(s,shared,storage.user,others,connectTab):"")+'</div>')
        : (page === "market"||page==="stock")
          ? V.market(s, page==="stock"?(marketTab.startsWith("stock")?marketTab:"stock:all"):marketTab, marketFilter, marketQuery, marketPage, marketFavorites,{...(stockScope()?stockFilters:marketFilters),black757:edition,unified770:!!storage.user,featured757,pane758:marketPane758},stockSize,stockSize)
          : page === "auctions"
            ? storage.user?auctionsHub770(listSize):V.auctions(s,auctionTab,auctionFavorites,auctionFilters,auctionPage,listSize)
            : page === "store"
              ? (floating==="store"?V.store(s,"summary"):storeHub())
              : page === "rank"
                ? V.ranking(s, others, rankDivision, storage.user,storage.rootState750)
                : page === "events"
                  ? (demo755||edition||storage.user?eventTabs():marchBanner(s)+exchangeEvent762(s)+V.events(s,storage.world))
                  : page === "club"
                    ? (edition||storage.user?clubHub():V.club(s, clubTab,storage.role))
                    : page === "rewards"
                      ? V.rewards(s, rewardPage)
                      : page==="staff"?V.store(s,"staff")+empirePage(s,"empirestaff"):page==="bills"?V.store(s,"bills"):page==="progression"?V.progressionPage(s):page==="garage"?V.vipGarage(s):page==="admin"?B.adminPage(s,storage.role,{...admin,performance801:storage.performance801.report()},storage.world,adminTab):page==="favorites"?B.favoritesPage(s):V.profile(
                          s,
                          storage.user,
                          profileTab,
                          collectionCategory,
                        );
  } finally {if(demo755)s.tutorialComplete=false;}
  if((storage.user||demo755)&&["sales","market","chat","auctions","salvage"].includes(page)){
    const channel=({sales:"physical",market:"physical",chat:"marketplace",auctions:"auction",salvage:"salvage"})[page];
    body=operationPanel761(s,channel)+body+(page==="salvage"?restoredSale761(s):"");
  }
  if(storage.user&&page!=="admin"&&page!=="sales"){
   const notices=announcementBanner({...storage.world,announcements:announcementsForView771(storage.world,page,eventTab)},page==="events",gameNow(),s);
   if(notices)body=(page==="events"?notices:disclosure("notices","Comunicados e presentes",notices,"Ver avisos"))+body;
  }
  s.lotteryNews767=storage.world?.lastLottery767||null;s.lotteryNewsResults767=storage.world?.lottery767Results||{};s.lotteryNewsFund767=storage.world?.lotteryAuctionFund767||0;const markup=V.shell(s,page,body,storage.mode,storage.user,guide(),s.branchId750?null:storage.role,unreadMail(storage.world,s),edition,cockpitSettings758());
  const tmp=document.createElement("template");tmp.innerHTML=markup;
  // Reaproveita o menu real, sem redefinir sua rolagem nem reiniciar animações.
  const newSidebar=tmp.content.querySelector(".sidebar");
  const sidebarRoleChanged=!!oldSidebar&&!!newSidebar&&(oldSidebar.querySelectorAll(".nav-item[data-page]").length!==newSidebar.querySelectorAll(".nav-item[data-page]").length||!!oldSidebar.querySelector(".studio-side-link")!==!!newSidebar.querySelector(".studio-side-link"));
  if(sidebarRoleChanged)background=false;
  if(oldSidebar&&newSidebar&&oldScreen&&!editionChanged&&!sidebarRoleChanged){for(const n of newSidebar.querySelectorAll(".nav-item[data-page]")){const o=[...oldSidebar.querySelectorAll(".nav-item[data-page]")].find(x=>x.dataset.page===n.dataset.page);if(o&&o.outerHTML!==n.outerHTML){o.className=n.className;o.innerHTML=n.innerHTML;}}
   if(oldSidebar.querySelectorAll(".nav-item[data-page]").length===newSidebar.querySelectorAll(".nav-item[data-page]").length){for(const sel of [".side-division",".account-row"]){const a=oldSidebar.querySelector(sel),b=newSidebar.querySelector(sel);if(a&&b&&a.innerHTML!==b.innerHTML)a.innerHTML=b.innerHTML;}if(!background)newSidebar.replaceWith(oldSidebar);}}
  if(background&&oldSidebar&&newSidebar&&oldScreen===page){
   const oldWorkspace=app.querySelector(".workspace"),newWorkspace=tmp.content.querySelector(".workspace");
   patchDOM(oldWorkspace.querySelector(".topbar"),newWorkspace.querySelector(".topbar"));
   for(const sel of [".ticker757",".dock757",".rail757",".context758"]){const a=oldWorkspace.querySelector(sel),b=newWorkspace.querySelector(sel);if(a&&b)patchDOM(a,b);}
   const oldContent=oldWorkspace.querySelector(".content"),newContent=newWorkspace.querySelector(".content");
   // Compare markup ignoring interactive countdown text; do not restart unchanged cards.
   if(oldContent&&newContent){patchDOM(oldContent,newContent);}
   const oldGuide=app.querySelector(".guide"),newGuide=tmp.content.querySelector(".guide");
   if(oldGuide&&newGuide)patchDOM(oldGuide,newGuide);
   else if(oldGuide)oldGuide.remove();else if(newGuide)app.querySelector(".app-shell")?.append(newGuide.cloneNode(true));
  }else app.replaceChildren(tmp.content);
  if(menuOpen&&background)app.querySelector(".app-shell")?.classList.add("menu-open");
  restoreScroll(app,oldScreen===page?scrollPositions:scrollPositions.filter(([x])=>x.includes("sidebar")));
  lastFingerprint=screenFingerprint(s,page==="profile"&&profileTab!=="overview"?profileTab:page==="stock"&&garageTab==="favorites"?"favorites":page,storage.world,shared,floating==="events"&&eventTab==="collection"?"collection":floating==="events"&&eventTab==="expo"?"exhibitions":floating);
  restoreDisclosures(app,savedDisclosures);
  revealActiveTabs(app,oldScreen===page?oldActiveTabs771:null);
  if(moreBalances){app.querySelector(".topbar")?.classList.add("balances-expanded");app.querySelector(".balance-more")?.setAttribute("aria-expanded","true");}
  if(storage.user)applyTheme(app,storage.world.theme||{},page==="profile"&&["progression","rewards","rank"].includes(profileTab)?profileTab:page==="stock"&&garageTab==="favorites"?"favorites":page);
  if(edition)organizeCockpit758(app.querySelector(".sidebar"),floating||page,hubGroup758);
  refreshNotices756();
  if(floating)renderPanel(background);
  storage.performance801?.render(performance.now()-renderStart801);
  restoreCards(app,cardStates);paintPurchaseQueue801();paintLocalBatch802();
  observeCardArt(app,panelRoot,modalRoot);
  // O coração acompanha cada imagem do modelo, inclusive propostas e Marketplace.
  updateFavoriteMarkers(app);
  const liveSheet=app.querySelector(".sales-sheet752");if(liveSheet){liveSheet.scrollTop=sheetScroll;if(!previousSheet&&!modalRoot.firstChild)liveSheet.querySelector("#swipe-card,.sales-close752")?.focus({preventScroll:true});}
  mountVariantDeck(app);
  bindSwipe();
  bindInputs();
  checkMissionNotice();
  categoryObserver?.disconnect();const sections=app.querySelectorAll("[data-category-section]");if(sections.length){const tabs=app.querySelector(".category-tabs");if(tabs){const hint=document.createElement("span");hint.className="category-scroll-hint";tabs.after(hint);const observe=categoryObserver=new IntersectionObserver(entries=>{const first=entries.filter(x=>x.isIntersecting).sort((a,b)=>a.boundingClientRect.top-b.boundingClientRect.top)[0];if(first){hint.textContent="Exibindo: "+first.target.textContent;for(const b of tabs.querySelectorAll("button"))b.classList.toggle("viewing-category",b.dataset.tab?.split(":").at(-1)===first.target.dataset.categorySection);}},{rootMargin:"-12% 0px -50% 0px"});sections.forEach(x=>observe.observe(x));}}
  if(!background){highlightGuide();if(!showOffline757()&&!edition)campaignOnEntry750();}
  else if(!modalRoot.firstChild)showOffline757();
  if (page === "chat"&&!background) {
    $("#messages")?.scrollTo(0, 100000);
  }
}
function updateFavoriteMarkers(root){
  const favorites=new Set(s?.favoriteCars||[]);
  root.querySelectorAll("[data-model-image]").forEach(el=>{
    if(!favorites.has(el.dataset.modelImage)||el.closest(".vehicle-flip-card"))return;
    if(el.tagName==="IMG"){el.parentElement?.classList.add("favorite-image-flag");}
    else el.classList.add("favorite-image-flag");
  });
}
function showModal(title, body, kind = "", data = null) {
  dismissLotteryNotice768();
  modalKind = kind;
  modalData = data;
  const customer=kind==="negotiation"?s?.chat?.find(c=>c.id===data):null;
  const risk=Number(customer?.defaultRisk||0);
  const paymentTag=customer?.type==="sell"&&!modernSale901(s,customer)?'<span class="deal-payment-tag '+(risk<=5?'safe':risk>=10?'risky':'')+'">'+(risk===0?'Confiável':risk<=5?'Risco baixo':risk>=10?'Risco alto':'Atenção')+'</span>':"";

  modalRoot.innerHTML =
    '<div class="modal-backdrop" data-action="backdrop"><section class="modal '+(kind === "negotiation" ? "deal-modal" : "")+'" role="dialog" aria-modal="true" aria-label="' +
    esc(title) +
    '"><header><h2>' +
    esc(title) +
    '</h2>'+(kind==='negotiation'?'<div class="deal-header-actions">'+paymentTag:'')+'<button class="close" data-action="modal-close" aria-label="Fechar">×</button>'+(kind==='negotiation'?'</div>':'')+'</header><div class="modal-body">' +
    body +
    "</div></section></div>";
  modalRoot.querySelectorAll(".event-editor742").forEach(updateSchedulePreview744);
  mountVariantDeck(modalRoot);
  updateFavoriteMarkers(modalRoot);
  observeCardArt(app,panelRoot,modalRoot);
  document.body.classList.add("modal-open");
  if(floating)panelRoot.inert=true;
  modalRoot.querySelector(".close")?.focus();
}
function tuningRows745(u){return TUNING.map(k=>'<article class="panel split" data-tune-kit="'+k.id+'"><div><b>'+esc(k.name)+'</b><small>'+(k.level&&careerLevel(s)<k.level?"Nível "+k.level+" · ":"")+((u.tuning||[]).includes(k.id)?"Instalada":num(tuningCost(k,getItem(u.modelId).price))+" pistões ou 1 peça · "+esc(k.description||"Preparação automotiva"))+'</small></div>'+((u.tuning||[]).includes(k.id)?'':btn("Usar peça","execute-tune",'data-id="'+esc(u.id)+'" data-kit="'+k.id+'" data-pay="false" '+((s.tuningParts||0)<1||careerLevel(s)<(k.level||1)?"disabled":""),"outline")+btn("Comprar","execute-tune",'data-id="'+esc(u.id)+'" data-kit="'+k.id+'" data-pay="true" '+(s.pistons<tuningCost(k,getItem(u.modelId).price)||careerLevel(s)<(k.level||1)?"disabled":""),"primary")+tuningCashButton72(s,u,k))+'</article>').join("");}
function refreshTuning745(id){
 const u=s.inventory.find(x=>x.id===id),list=modalRoot.querySelector("[data-tune-list]"),balance=modalRoot.querySelector("[data-tune-balance]");
 if(!u||!list){closeModal();render(true);return;}
 if(balance)balance.textContent="Peças universais disponíveis: "+num(s.tuningParts||0);
 const t=document.createElement("template");t.innerHTML='<div data-tune-list>'+tuningRows745(u)+'</div>';patchDOM(list,t.content.firstElementChild);
 refreshShell745();
 watchDirty=true;notify("Peça instalada!");
}
function refreshShell745(){
 // Update the visible shell without constructing the full market/garage behind a panel.
 const shell=document.createElement("template");shell.innerHTML=V.shell(s,page,"",storage.mode,storage.user,guide(),storage.role,unreadMail(storage.world,s),lastEdition756);
 for(const sel of [".black-hud757",".topbar .top-balances",".topbar .career-badge",".topbar .mobile-menu",".side-division"]){const old=app.querySelector(sel),next=shell.content.querySelector(sel);if(old&&next)patchDOM(old,next);}
 for(const old of app.querySelectorAll(".sidebar .nav-item[data-page]")){
  const next=[...shell.content.querySelectorAll(".sidebar .nav-item[data-page]")].find(el=>el.dataset.page===old.dataset.page);if(!next)continue;
  for(const sel of [".count",".nav-unread",".notification-dot"]){const a=old.querySelector(sel),b=next.querySelector(sel);if(a&&b)patchDOM(a,b);else if(a)a.remove();else if(b)old.append(b.cloneNode(true));}
 }
}
function refreshSalvage745(){
 refreshShell745();renderPanel(true);
 lastFingerprint=screenFingerprint(s,page,storage.world,shared,"salvage");
 watchDirty=false;checkMissionNotice();
}

function showOffline757(){
 const r=storage.rootState750?.offline757?.receipt,uid=storage.user?.uid;if(!r||!uid||modalRoot.firstChild||floating||stage!=="game")return false;
 const key="44k-offline-seen757:"+uid;try{if(localStorage.getItem(key)===r.id)return false;localStorage.setItem(key,r.id);}catch{}
 showModal("★ Bem-vindo de volta!",offlineDialog757(r),"offline757");return true;
}
function closeModal() {
  modalRoot.innerHTML = "";
  modalKind = null;
  modalData = null;
  document.body.classList.remove("modal-open");
  panelRoot.inert=false;
  if(stage==="game"&&page==="sales")bindSwipe();
}
function openDeal(id) {
  const c=getDeal902(id);
  if(!c||c.status!=="open") throw Error("Negociação encerrada.");
  selectedChat=c.id;
  if(lastEdition756&&page==="sales"){cockpitDeal760=c.id;salesPane758="deal";closeModal();if(localSale902(c)&&app.querySelector(".cockpit-negotiation760,.content .sales900"))refreshLocalDesk902(c.id);else render(true);app.querySelector(".content")?.scrollTo(0,0);return;}
  showModal(modernSale901(s,c)?"Negociação":c.name,dealMarkup902(c),"negotiation",c.id);
  bindDealInputs(modalRoot);bindSwipe();
}
function activeDeal(id) {
  const root=modalKind==="negotiation"?modalRoot:app;
  return [...root.querySelectorAll("[data-deal-id]")].find(x=>x.dataset.dealId===id);
}
function syncDeal(desk,activeControl=null) {
  if(!desk) return;
  const c=getDeal902(desk.dataset.dealId);
  if(!c) return;
  if(desk.hasAttribute("data-modern-deal901"))return syncDeal901(desk,s,c,parseMoney,activeControl);
  const input=desk.querySelector("[data-deal-input]");
  const slider=desk.querySelector("[data-deal-slider]");
  const boost=desk.querySelector("[data-deal-boost]");
  const trade=desk.querySelector("[data-deal-trade]");
  const amount=parseMoney(input.value);
  const bounds=negotiationBounds(c,!!trade?.checked);
  const min=Math.min(bounds.min,amount>0?amount:bounds.min),max=Math.max(bounds.max,amount<=Number(input.max)?amount:bounds.max,min+1);
  if(activeControl!==slider){if(Number(slider.min)!==min)slider.min=min;if(Number(slider.max)!==max)slider.max=max;slider.value=amount;}
  const fields=desk.querySelector(".finance-fields");if(fields)fields.hidden=!desk.querySelector("[data-deal-finance]")?.checked;
  const financing=!!desk.querySelector("[data-deal-finance]")?.checked,warranty=!!desk.querySelector("[data-deal-warranty]")?.checked;
  const deliveryControl=desk.querySelector("[data-deal-delivery]"),hasService=Number(desk.querySelector("[data-deal-tuning]")?.value)>0||!!desk.querySelector("[data-deal-paint]")?.value;if(deliveryControl){deliveryControl.disabled=!hasService;if(!hasService)deliveryControl.checked=false;}
  const terms=financeTerms760({finance:financing,warranty,detranCoverage:Number(desk.querySelector("[data-deal-detran]")?.value)||0,paintModel:desk.querySelector("[data-deal-paint]")?.value||"",delivery:!!deliveryControl?.checked,tuningStage:Number(desk.querySelector("[data-deal-tuning]")?.value)||0,down:Number(desk.querySelector("[data-deal-down]")?.value),installments:Number(desk.querySelector("[data-deal-installments]")?.value)});
  const m=E.negotiationMetrics(s,c,amount,!!boost?.checked,!!trade?.checked,!!desk.querySelector("[data-deal-super]")?.checked&&!financing);
  m.probability=m.stockAvailable?dealProbability760({...applyCommercial761(s,c),tuningChance74:chanceTuning760(c,E.selectedStock(s,c))},amount,!!boost?.checked,!!trade?.checked,{...terms,workshopOwner767:ownershipForBenefit767(s,"workshop")===100}):0;
  if(financing){
   const q=financeQuote(c,m.customerDue,Math.max(100-financeConfig(s).maxPercent,terms.down),terms.installments);m.cash=q.entry+m.gameBonus;m.gross=q.final+m.gameBonus+m.exchange;m.margin=q.final+m.gameBonus-m.cost;m.assetMargin=m.gross-m.cost;
   const el=desk.querySelector("[data-finance-summary]");if(el)el.innerHTML="<b>Entrada "+BRL(q.entry)+"</b><br>"+q.count+" parcelas de até "+BRL(q.installment)+" · juros "+Math.round(q.rate*100)+"%<br>Recebível "+BRL(q.total)+" · "+esc(q.name)+"<br>Lucro projetado se todas as parcelas forem pagas. Caixa imediato separado.";
  }
  if(warranty){const fee=Math.round(amount*.025);m.cash+=fee;m.gross+=fee;m.margin+=fee;m.assetMargin+=fee;}
  let quote=null;try{if(m.stockAvailable&&c.type==="sell")quote=offerServices762(s,E.selectedStock(s,c),terms);}catch{}if(quote){m.cash-=quote.fee;m.margin-=quote.fee;m.assetMargin-=quote.fee;}if(c.type==="sell"){const cost=detranOffer762(s,E.selectedStock(s,c),terms.detranCoverage);m.cash-=cost;m.margin-=cost;m.assetMargin-=cost;}
  const put=(sel,txt)=>{for(const el of desk.querySelectorAll(sel))el.textContent=txt;};
  put("[data-deal-tuning-cost]",quote?"Custo "+BRL(quote.fee)+" · "+quote.minutes+" min · "+(tuningOfferChance761(c,quote.stage)>=0?"+":"")+tuningOfferChance761(c,quote.stage)+" p.p. de tuning"+(quote.paint?" · pintura":"")+(quote.delivery?" · frete incluído":""):"Sem serviço adicional");
  put("[data-deal-profit-label]",financing?"Lucro projetado":m.label);put("[data-deal-cash-label]",financing?"Entrada em caixa agora":c.type==="sell"?"Recebimento em dinheiro":"Total a pagar");
  put("[data-deal-delta]",(m.delta>0?"+":"")+m.delta+"%");
  put("[data-deal-chance]",m.probability+"%");
  put("[data-mobile-chance]",m.probability+"%");
  const probabilitySlider=desk.querySelector("[data-probability-slider]");if(probabilitySlider){if(activeControl!==probabilitySlider)probabilitySlider.value=m.probability;probabilitySlider.setAttribute("aria-valuetext",m.probability+"%");probabilitySlider.disabled=!m.stockAvailable;probabilitySlider.style.setProperty("--range",m.probability+"%");}
  put("[data-mobile-margin]",compact(m.margin));
  put("[data-deal-formatted]",compact(amount));
  put("[data-deal-bonus]",m.bonus?("+"+compact(m.bonus)):"—");
  put("[data-deal-gross]",compact(m.gross));
  put("[data-deal-exchange]",compact(m.exchange));
  put("[data-deal-due]",compact(m.customerDue));
  put("[data-deal-game-bonus]",compact(m.gameBonus));
  put("[data-deal-asset-margin]",compact(m.assetMargin));
  put("[data-deal-payment]",trade?.checked?"O cliente paga somente a diferença.":"Sem entrada: cliente precisa pagar o total; chance diminui.");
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
  const valid=m.stockAvailable&&Number.isFinite(amount)&&amount>0&&amount<=Number(input.max)&&(!m.exchange||amount>=m.exchange);
  desk.querySelector('[data-action="negotiate"]').disabled=!valid;
  const accept=desk.querySelector('[data-action="accept-price"]');
  const changed=!!trade?.checked!==offerTrade(c)||!sameFinanceTerms760(c,terms);
  accept.disabled=!m.stockAvailable||changed||!!(m.exchange&&c.offer<m.exchange);
  accept.title=changed?"A forma de pagamento mudou. Envie uma contraproposta.":"Aceitar as condições atuais do cliente.";
  accept.textContent=changed?"Envie a nova condição":"Aceitar oferta do cliente";
}
// Atualiza propriedades de inputs realmente editados pelo jogador após uma contraproposta.
function resetDeal760(id){
 const c=getDeal902(id),desk=activeDeal(id);if(!c||!desk)return;
 if(!desk.querySelector("[data-deal-input]"))return;desk.querySelector("[data-deal-input]").value=c.offer;
 const terms=financeTerms760(c.counterTerms760||{});
 for(const [key,value] of [["trade",offerTrade(c)],["boost",false],["super",false],["finance",terms.finance],["warranty",terms.warranty]]){
  const input=desk.querySelector("[data-deal-"+key+"]");if(input)input.checked=value;
 }
 for(const el of desk.querySelectorAll("[data-deal-detran-item]"))el.checked=!!(terms.detranMask&(1<<Number(el.dataset.dealDetranItem)));
 const tuning=desk.querySelector("[data-deal-tuning]");if(tuning)tuning.value=String(terms.tuningStage);const paint=desk.querySelector("[data-deal-paint]"),delivery=desk.querySelector("[data-deal-delivery]");if(paint)paint.value=terms.paintModel;if(delivery)delivery.checked=terms.delivery;
 if(terms.finance)for(const key of ["down","installments"]){const input=desk.querySelector("[data-deal-"+key+"]");if(input)input.value=String(terms[key]);}
 syncDeal(desk);
}
function bindDealInputs(root) {
  for(const desk of (root.matches?.("[data-deal-id]")?[root]:root.querySelectorAll("[data-deal-id]"))) {
    const input=desk.querySelector("[data-deal-input]"),slider=desk.querySelector("[data-deal-slider]");
    if(!input||!slider)continue;
    if(desk.hasAttribute("data-modern-deal901")){input.oninput=()=>syncDeal(desk,input);slider.oninput=()=>{input.value=slider.value;syncDeal(desk,slider);};const prob=desk.querySelector("[data-probability-slider]");if(prob)prob.oninput=()=>syncDeal(desk,prob);for(const el of desk.querySelectorAll("input[type=checkbox],select,[data-deal-down],[data-deal-installments]"))el.onchange=()=>syncDeal(desk,el);syncDeal(desk);continue;}
    input.oninput=()=>{syncDeal(desk,input);};
    slider.oninput=()=>{input.value=slider.value;syncDeal(desk,slider);};
    const probability=desk.querySelector("[data-probability-slider]");if(probability)probability.oninput=e=>{
     const c=s.chat.find(x=>x.id===desk.dataset.dealId);if(!c)return;
     const trade=!!desk.querySelector("[data-deal-trade]")?.checked,bounds=negotiationBounds(c,trade);
     input.value=priceForChance({...applyCommercial761(s,c),tuningChance74:chanceTuning760(c,E.selectedStock(s,c))+tuningOfferChance761(c,Number(desk.querySelector("[data-deal-tuning]")?.value)||0)+paintChance762(c,{paintModel:desk.querySelector("[data-deal-paint]")?.value||""})+(desk.querySelector("[data-deal-delivery]")?.checked?5:0)},Number(e.target.value),!!desk.querySelector("[data-deal-boost]")?.checked,bounds.min,Math.max(bounds.max,Number(slider.max)),trade,p=>p>0?Math.min(100,p+(desk.querySelector("[data-deal-warranty]")?.checked?6:0)+(desk.querySelector("[data-deal-finance]")?.checked?financeBonus(p,Number(desk.querySelector("[data-deal-down]")?.value),Number(desk.querySelector("[data-deal-installments]")?.value))+(c.wantsFinance?4:0):0)):p);
     syncDeal(desk,e.target);
    };
    for(const toggle of desk.querySelectorAll("[data-deal-boost],[data-deal-trade],[data-deal-super],[data-deal-finance],[data-deal-down],[data-deal-installments],[data-deal-warranty],[data-deal-tuning],[data-deal-paint],[data-deal-delivery],[data-deal-detran]"))toggle.onchange=()=>syncDeal(desk);
    syncDeal(desk);
  }
}
function updateAuctionEstimate(){
 const el=modalRoot.querySelector("[data-auction-estimate]");if(!el)return;
 const c=getItem(el.dataset.model),input=modalRoot.querySelector("#bid-input,.exchange-form [name=price]"),amount=Number(input?.value);
 if(!c||!Number.isFinite(amount)||amount<1)return;
 const q=auctionQuote(c,amount);
 for(const [key,val] of [["fee",q.auction],["freight",q.fee],["total",q.total+Number(el.dataset.detranDebt||0)]]){const x=el.querySelector("[data-auction-"+key+"]");if(x)x.textContent=BRL(val);}
}
document.addEventListener("input",e=>{
if(e.target.matches("#bid-input,.exchange-form [name=price]"))updateAuctionEstimate();});
function confirm(title, body, action, attrs = "") {
  showModal(
    title,
    body +
      '<div class="modal-actions">' +
      btn("Cancelar", "modal-close", "", "outline") +
      btn("Confirmar", action.startsWith("execute-")?action:"execute-"+action, attrs, "primary") +
      "</div>",
  );
}
function authModal(type) {
  if(storage.blocked()&&type==="register"){notify("Cadastros fechados durante a manutenção.",true);return;}
  const register = type === "register";
  showModal(
    register ? "Criar conta" : "Entrar na conta",
    '<div class="auth-brand"><span class="logo">44K</span><b>GARAGEM 44K</b></div><p class="muted">' +
      (storage.configured?"Conta Firebase · progresso na nuvem.":"Firebase não configurado. Somente a introdução está disponível.") +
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
      '</button><p class="muted" id="auth-status" role="status"></p></form>'+(register?"":btn("Esqueci minha senha","auth-reset914","","ghost"))+btn("Continuar com Google","google-auth","","outline large")+'<div class="split"><span>' +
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
const remoteCommands={"execute-paint":["paint74"],"activate-vip":["activateVIP"],"execute-clean":["clean"],"execute-tune":["tune"],"execute-fragment-convert":["convertFragments"],research:["research"],undo:["undo"],"auto-sales":["autoSales"],"garage-style":["garageStyle"],"execute-purchase-pack":["purchasePack"],"npc-broadcast":["contactBroadcast"],
 "refresh-proposals":["refresh"],reject:["reject"],accept:["accept"],"deal-unit":["selectUnit"],"close-chat":["closeChat"],"contact-listing":["contact"],"execute-buy":["buy"],repair:["repair"],"execute-auction":["auction"],bid:["bid"],"execute-upgrade":["upgrade"],"execute-staff":["staff"],"execute-bills":["bills"],"claim-event":["event"],"claim-notice":["claimNotice"],"claim-mail":["claimMail"],"read-mail":["readMail"],"execute-pack":["pack"],redeem:["redeem"],cosmetic:["cosmetic"],"equip-cosmetic":["equip"],"claim-reward":["reward"],"execute-collectible":["collectible"],"execute-sellcollectible":["sellCollectible"],negotiate:["negotiate"],"accept-price":["negotiate"]
};
// Transient cart is isolated by signed-in account and branch. The domain
// validates every item, with explicit opt-in to partial fulfilment.
const batchCarts762=new Map(),supplierCompare910=new Map();
function batchCart762(){const key=(storage.user?.uid||"guest")+":"+(s.branchId750||"")+":"+(s.supplier910Enabled?marketTab:"all");if(!batchCarts762.has(key))batchCarts762.set(key,new Map());return batchCarts762.get(key);}
function openCart762(){const cart=batchCart762();showModal("Compras em lote",cart.size?'<form data-cart762><p>O motor confere estoque, cotas, caixa, benefícios e vagas. Marque a autorização abaixo para adquirir somente as unidades disponíveis em caso de falta de saldo, cotas ou vagas.</p>'+[...cart].map(([id,qty])=>{const c=getItem(id);return c?'<label>'+esc(c.brand+" "+c.model+" · "+(c.color||""))+'<input type="number" min="0" max="'+(s.supplier910Enabled?lotLimit910(s,plan910(c,s).channel):15)+'" name="'+esc(id)+'" value="'+qty+'" required><small>'+BRL(c.price)+' por unidade · 0 remove</small></label>':"";}).join("")+(s.supplier910Enabled?'<label>Orçamento máximo (R$)<input type="number" name="__budget910" min="0" value="'+Math.floor(s.cash||0)+'"></label><button type="button" class="btn outline" data-action="supplier-budget910">Ajustar lote ao orçamento</button><label>Pagamento<select name="__payment910"><option value="cash">Transferência bancária</option><option value="pistons">Pistões</option></select></label><label>Transporte<select name="__transport910"><option value="log">44K Log</option><option value="own">Cegonha própria (Mercado)</option></select></label><label><input type="checkbox" name="__insurance910" value="true"> Seguro da cegonha própria</label><label><input type="checkbox" name="__express910" value="true"> Frete expresso</label>':'')+'<label><input type="checkbox" name="__partial801" value="true"> Autorizo compra parcial, sem cobrar exemplares indisponíveis.</label><button class="btn primary" type="submit">Confirmar lote</button></form>':'<p>Adicione modelos no showroom usando Adicionar ao lote.</p>',"cart762");}
let historySession803=null;
function showHistory803(index=0){
 const ctx=historySession803;if(!ctx||ctx.uid!==storage.user?.uid||ctx.branch!==(s.branchId750||""))return;
 const entry=ctx.pages[index];if(!entry)return;ctx.index=index;const rows=entry.rows||[];
 showModal("Extrato · "+(index===0?"Movimentações recentes":"Arquivo "+index),'<section class="panel"><p>'+(index===0?"Últimas movimentações da conta.":"Registros anteriores preservados no arquivo.")+'</p><div class="table-wrap"><table><thead><tr><th>Data</th><th>Descrição</th><th>Valor</th></tr></thead><tbody>'+rows.map(l=>'<tr><td>'+esc(new Date(l.at).toLocaleDateString("pt-BR"))+'</td><td>'+esc(l.type||"")+' · '+esc(l.description||"")+'</td><td>'+BRL(l.amount||0)+'</td></tr>').join("")+'</tbody></table></div>'+(!rows.length?'<p>Nenhum registro nesta página.</p>':"")+'<div class="split">'+(index>0?btn("Mais recentes","history803-prev","","outline"):"")+(entry.more?btn("Mais antigas","history803-next","","primary"):"")+'</div></section>');
}
function action(name,d={}){
 if(name==="history803"){historySession803={uid:storage.user?.uid,branch:s.branchId750||"",pages:[{rows:(s.ledger||[]).slice(0,100),more:(s.historyPages803||0)>0,next:null}],index:0};showHistory803();return;}
 if(name==="history803-prev"){showHistory803(Math.max(0,(historySession803?.index||0)-1));return;}
 if(name==="history803-next"){
  const c=historySession803;if(!c||c.busy||c.uid!==storage.user?.uid||c.branch!==(s.branchId750||""))return;
  const i=c.index+1;if(c.pages[i]){showHistory803(i);return;}
  c.busy=true;storage.historyPage803(c.pages[c.index].next,c.branch).then(p=>{if(historySession803!==c||c.uid!==storage.user?.uid)return;c.pages.push({...p,more:!!p.next&&i<(s.historyPages803||0)});showHistory803(i);}).catch(e=>notify(e.message,true)).finally(()=>c.busy=false);return;
 }

 if(name==="lottery-notice-dismiss"){dismissLotteryNotice768();return;}
 if(name==="lottery-notice-open"){dismissLotteryNotice768();go("bank","lottery");return;}

 if(name==="supplier-budget910"){const form=modalRoot.querySelector("[data-cart762]");if(!form)return;const data=new FormData(form),budget=Math.min(s.cash,Math.max(0,Number(data.get("__budget910"))||0)),opts={payment:data.get("__payment910"),transport:data.get("__transport910"),insurance:data.get("__insurance910")==="true",express:data.get("__express910")==="true",lot:true};let spent=0,n=0;try{const list=[...form.querySelectorAll('input[type="number"]')].filter(el=>!el.name.startsWith("__")).map(el=>({el,c:getItem(el.name)})).filter(x=>x.c).map(x=>({...x,q:quote910(s,x.c,viewStock910(s,x.c),opts)})).sort((a,b)=>a.q.total-b.q.total);for(const {el,c,q} of list){const v=viewStock910(s,c),max=Math.min(v.available,v.personal,lotLimit910(s,plan910(c,s).channel)-n);let qty=0;while(qty<max&&spent+q.total<=budget&&n<lotLimit910(s,plan910(c,s).channel)){spent+=q.total;qty++;n++;}el.value=qty;}notify(n+" unidades sugeridas · "+BRL(spent)+" estimados. Revalidação ao confirmar.");}catch(e){notify(e.message,true);}return;}
 if(name==="supplier-compare910"){const list=supplierCompare910.get(marketTab)||[];if(!list.includes(d.id))list.push(d.id);if(list.length>2)list.shift();supplierCompare910.set(marketTab,list);showModal("Comparar fornecedores",compareSupplier910(s,list));return;}
 if(name==="supplier-contract-cancel910"){if(window.confirm("Cancelar o contrato e perder a caução?"))serverCommand("supplierContract910",{op:"cancel",id:d.id},null).then(()=>{render(true);notify("Contrato encerrado.");}).catch(e=>notify(e.message,true));return;}
 if(name==="early-restock911"){
  serverCommand("earlyRestock911",{id:d.id,maxFee:Number(d.fee)},null).then(()=>{closeModal();render(true);notify("Reposição antecipada concluída.");}).catch(e=>notify(e.code==="permission-denied"?"Antecipação exige as regras Firestore 9.1.2 publicadas.":e.message,true));return;
 }
 if(name==="supplier-claim910"||name==="supplier-reserve910"){serverCommand(name==="supplier-claim910"?"eventClaim910":"reserve910",{id:d.id},null).then(()=>{closeModal();render(true);notify(name==="supplier-claim910"?"Prêmio em transporte.":"Reserva registrada.");}).catch(e=>notify(e.message,true));return;}
 if(name==="cart762-open"){if(!storage.user)return authModal("register");openCart762();return;}
 if(name==="cart762-add"){if(!storage.user)return authModal("register");const cart=batchCart762(),n=[...cart.values()].reduce((a,b)=>a+b,0);if(n>=(s.supplier910Enabled?lotLimit910(s,plan910(getItem(d.id),s).channel):15))return notify("Limite de unidades por lote atingido.",true);cart.set(d.id,(cart.get(d.id)||0)+1);notify("Adicionado ao lote · "+(n+1)+" unidade(s).");return;}
 if(storage.user&&s?.tutorialComplete&&name==="contact-listing"){
  try{const p=E.previewListing903(s,d.rival,d.id);if(!s.chat.some(c=>c.id===p.id&&c.status==="open")){drafts902.set(draftKey902(p.id),{kind:"listing",deal:{...p,messages:[],trade:false,offerTrade:false}});while(drafts902.size>12)drafts902.delete(drafts902.keys().next().value);}openDeal(p.id);}catch(e){notify(e.message,true);}return;
 }
 if(name==="close-chat"&&currentDraft902(d.id)?.kind==="listing"){drafts902.delete(draftKey902(d.id));closeModal();return;}
 if(storage.user&&s?.tutorialComplete&&["accept","deal-unit","deal-open","close-chat","deal-stock-page902"].includes(name)){
  const source=sourceDeal902(s,d.id),key=draftKey902(d.id);
  if(localSale902(source)){
   if(commits902.has(key)){notify("A proposta enviada está sendo confirmada.");return;}
   try{
    if(name==="accept"||name==="deal-open"){
     if(!currentDraft902(d.id)||currentDraft902(d.id).kind!==(source.status==="open"?"chat":"proposal")||currentDraft902(d.id).deal.attempts!==(source.attempts||0))createDraft902(d.id);
     openDeal(d.id);return;
    }
    if(name==="deal-unit"){
     if(getDeal902(d.id)?.unitId===d.unit)return;
     createDraft902(d.id,d.unit);refreshLocalDesk902(d.id);return;
    }
    if(name==="deal-stock-page902"){paintStockPage902(d.id,d.page);return;}
    if(name==="close-chat"){drafts902.delete(key);if(source.status!=="open"){cockpitDeal760=null;closeModal();action("reject",{id:d.id});return;}}
   }catch(e){notify(e.message,true);return;}
  }
 }
 if(name==="deal-back760"){cockpitDeal760=null;render(true);return;}
 if(name==="sales-pane758"){if(storage.user){go("sales",d.pane);return;}cockpitDeal760=null;if(!lastEdition756||!["deal","contracts","orders","clients","goals","operations"].includes(d.pane))return;salesPane758=d.pane;render();app.querySelector(".content")?.scrollTo(0,0);return;}
 if(name==="market-pane758"){if(!lastEdition756||!["showroom","catalog"].includes(d.pane))return;marketPane758=d.pane;render();app.querySelector(".content")?.scrollTo(0,0);return;}
 if(name==="hub758"){if(!lastEdition756||!["management","progression","admin"].includes(d.group)||d.group==="admin"&&!B.privileged(storage.role))return;hubGroup758=d.group;go("hub758");return;}
 if(name==="cockpit-focus758"||name==="cockpit-telemetry758"){const shell=app.querySelector(".cockpit758");if(!shell)return;if(name==="cockpit-focus758"){cockpitFocus758=!cockpitFocus758;cockpitTelemetry758=null;shell.classList.toggle("focus758",cockpitFocus758);shell.classList.remove("telemetry-open758","telemetry-closed758");}else{const currently=cockpitTelemetry758??(!cockpitFocus758&&innerWidth>=1024&&!["admin","hub758","updates","market","stock","events"].includes(page));cockpitTelemetry758=!currently;shell.classList.toggle("telemetry-open758",cockpitTelemetry758===true);shell.classList.toggle("telemetry-closed758",cockpitTelemetry758===false);}shell.querySelector('[data-action="'+name+'"]')?.setAttribute("aria-pressed",String(name==="cockpit-focus758"?cockpitFocus758:cockpitTelemetry758));return;}

 if(name==="edition-group756"){toggleGroup756(app.querySelector(".sidebar"),d.id);return;}
 
 if(name==="notices756"){openNotices756();return;}
 if(name==="notice-pref756"){const n=noticeSession756();if(!n||!Object.hasOwn(NOTICE_TYPES756,d.id))return;n.state.prefs[d.id]=!n.state.prefs[d.id];saveNoticeState756(localStorage,n.uid,n.branch,n.state);openNotices756();return;}
 if(name==="notice-read756"){const n=noticeSession756();if(!n)return;for(const item of n.state.data.items)item.read=true;saveNoticeState756(localStorage,n.uid,n.branch,n.state);refreshNotices756(true);openNotices756();return;}

 if(name==="sales-close752"){salesImmersive752=false;render(true);app.querySelector('[data-action="sales-open752"]')?.focus({preventScroll:true});return;}
 if(name==="showroom-select757"){featured757=d.id;marketPane758="showroom";render(true);return;}
 if(name==="device-enable757"){requestDevicePermission757().then(permission=>{if(permission==="granted")void deviceNotify757([{id:"permission757",title:"Notificações do dispositivo ativadas."}]);}).catch(console.warn).finally(()=>{if(modalKind==="notices756")openNotices756();});return;}
 if(name==="submenu757"){setSubmenu757(app.querySelector(".sidebar"),d.id);return;}
 if(name==="route757"){if(!d.page)return;if(d.page==="market"){marketFilters={};marketFavorites=false;marketPage=1;}go(d.page,d.tab||"");if(d.page==="club"&&d.tab==="community")loadClubs70();return;}
 if(name==="sales-open752"){salesImmersive752=true;render();return;}
 if(name==="sales-bulk-toggle752"){if(storage.user){go("sales",salesPane758==="vip"?"deal":"vip");return;}showBulk752=!showBulk752;render(true);return;}
 if(name==="sales-orders752"){if(storage.user){go("sales","vip");return;}showModal("Encomendas especiais",ordersPanel72(s).replace("<details ","<details open "));return;}
 if(name==="sales-customers752"){if(storage.user){go("sales","clients");return;}showModal("Clientes recorrentes",customerPanel72(s).replace("<details ","<details open "));return;}
 if(name==="find-bulk752"){const b=activeBulk752(s);if(!b||b.id!==d.id||!missingBulk752(s).length)return;marketFilters={requestMode:true,bulkId752:b.id};marketTab="all";marketFavorites=false;marketFilter="Todas";marketQuery="";closeModal();go("market");return;}

 if(name==="branch-switch750"){if(serverBusy||backgroundOperation||storage.foreground||localBatch802.pending||purchaseBatch801.pending){notify("Aguarde a operação atual.",true);return;}closeModal();closePanel();storage.selectBranch750(d.id||"").then(r=>{acceptServer(r);page="sales";storeTab="summary";profileTab="overview";selectedChat=null;resetDisclosures=true;others=[];render();notify(d.id?"Filial carregada.":"Você voltou à matriz.");}).catch(e=>notify(e.message,true));return;}
 if(name==="branch-create751"){showModal("Expansão 44K",branchCreateForm751(s),"branch-create751");return;}
 if(name==="branch-truck750"){showModal("Cegonha da filial",'<p>Investimento de R$ 180.000 · 5 vagas por viagem. Frete de 50% da tarifa padrão.</p>'+btn("Confirmar compra","branch-truck-confirm750",'data-id="'+esc(d.id)+'"',"primary"));return;}
 if(name==="branch-truck-confirm750"){serverCommand("branchTruck750",{branch:d.id}).then(()=>{closeModal();render();notify("Cegonha adquirida.");}).catch(e=>notify(e.message,true));return;}

 if(d.id==="bulk"&&name==="accept"){const b=activeBulk752(s);if(!b||!bulkRows752(s).every(r=>r.unit)){notify("O pedido permanece aberto. Aguarde as entregas ou adquira os modelos faltantes.",true);return;}showModal("Negociação VIP",bulkPanel(s));return;}
 if(d.id==="bulk"&&name==="reject"){serverCommand("empire",{op:"bulkDismiss",id:activeBulk752(s)?.id}).then(()=>render()).catch(e=>notify(e.message,true));return;}
 if(name==="market-more"){marketPage=Number(d.page);render();listStart();return;}
 if(name==="deal-step"){const desk=activeDeal(d.id),input=desk?.querySelector("[data-deal-input]"),c=getDeal902(d.id);if(input&&c){input.value=Math.max(1,Math.min(Number(input.max),parseMoney(input.value)+Number(d.value)*Math.max(100,Math.round(c.target*.01))));syncDeal(desk);}return;}

 if(name==="milestone-certify"){if(storage.role!=="admin")return;if(!confirm("Confirmar recompensa do marco para todos os jogadores existentes?"))return;runAdmin({operation:"certifyMilestone763",id:d.id}).catch(e=>notify(e.message,true));return;}
 if(name==="event-studio913"||name.startsWith("event-studio-")&&name.endsWith("913")){
  eventStudioAction913(name,d).catch(e=>notify(e.message,true));return;
 }
 if(name==="milestone-edit"){if(storage.role!=="admin")return;loadMilestoneUI764().then(m=>showModal("Configurar Marco do Jogo",m.milestoneEditor(milestoneEntries(storage.world)[d.id]))).catch(e=>notify(e.message,true));return;}
 if(name==="milestone-refresh"){if(!storage.user)return;storage.rank(true).then(rows=>{others=rows;if(eventTab==="milestones"){if(floating)renderPanel();else render();}}).catch(e=>notify(e.message,true));return;}
 if(name==="milestone-claim"){serverCommand("milestoneClaim763",{id:d.id}).then(()=>{render();notify("Recompensa resgatada.");}).catch(e=>notify(e.message,true));return;}
 if(name==="event-track-claim"){serverCommand("eventTrack",{id:d.id}).then(()=>{render();notify("Recompensa resgatada.");}).catch(e=>notify(e.message,true));return;}
 if(name==="contract71-action"){if(d.op==="brandExclusive760"&&!confirm("Tornar-se exclusivo de "+d.id+"? Todos os contratos e descontos das outras marcas serão cancelados. A meta será 51% das operações."))return;if(d.op==="brandExit760"&&!confirm("Encerrar a exclusividade e perder o desconto de 18%?"))return;serverCommand("brandContract",{op:d.op,id:d.id}).then(()=>{render();notify(d.op==="brandClaim"?"Desconto ativado nos Fornecedores.":d.op==="brandExclusive760"?"Exclusividade ativada.":d.op==="brandExit760"?"Exclusividade encerrada.":"Contrato aceito.");}).catch(e=>notify(e.message,true));return;}
 if(name==="salvage71-tab"){salvageTab=d.tab;floating?renderPanel():render();return;}
 if(name==="reward-preview73"){const entries=storage.world.catalog?.__eventTracks||{},rows=d.kind==="missions"?missionRows73(s,E.MAX_REWARD_LEVEL,E.rewardFor):d.kind.startsWith("event:")?((e)=>e?[e,...(e.stages||[]).flatMap(t=>[t.reward,...(t.conditions||[]).map(c=>c.reward)])]:[])(E.eventList(s).find(x=>x.id===d.kind.slice(6))):Object.values(entries).filter(t=>t.kind===d.kind).map(t=>t.reward);showModal("Todas as recompensas",rewardSummaryDetails(rows)+btn("OK","modal-close","","primary"));return;}
 if(name==="achievement73"){serverCommand("achievement73",{id:d.id}).then(()=>{render();notify("Troféu e recompensa conquistados!");}).catch(e=>notify(e.message,true));return;}
 if(name==="barn71-action"){serverCommand("barn71",{op:d.op,id:d.id}).then(()=>{render(true);if(d.op==="recover"){salvageTab="projects";renderPanel();notify("Projeto encaminhado para restauração.");}}).catch(e=>notify(e.message,true));return;}
 if(name==="club71-tab"){clubTab=d.tab;floating?renderPanel():render();if(d.tab==="community")loadClubs70();return;}
 if(name==="event-tab"){eventTab=d.tab;if(training755()||!floating)render();else renderPanel();if(eventTab==="milestones"&&storage.user)Promise.all([loadMilestoneUI764(),storage.rank(true)]).then(([,rows])=>{others=rows;if(eventTab==="milestones"){if(floating)renderPanel();else render();}}).catch(e=>notify(e.message,true));return;}
 if(name==="sales-channel"){go(d.tab);return;}
 if(name==="bank-tab767"){if(storage.user){go("bank",d.tab);return;}dismissLotteryNotice768();bankTab767=d.tab;render(true);if(d.tab==="exchange")refreshExchange762();if(d.tab==="lottery")refreshLottery767(true);return;}
 if(name==="garage-tab"){if(storage.user){go("stock",d.tab);return;}if(d.tab==="paint"){workshopTab761="paint";go("workshop");return;}garageTab=d.tab;resetDisclosures=true;render();if(garageTab==="vehicles")acknowledgeDeliveries();return;}
 if(name==="mission-notice"){document.querySelector(".mission-notice")?.remove();go("rewards");return;}
 if(name==="dismiss-mission"){document.querySelector(".mission-notice")?.remove();return;}
 if(name==="market-privacy"){serverCommand("empire",{op:"marketPrivacy",mode:d.mode}).then(()=>render()).catch(e=>notify(e.message,true));return;}
 if(name==="marketplace-benefits"){showModal("Marketplace • Super Concessionária",'<div class="modal-car">'+img(getItem("v30"))+'</div><h2>Classificados para todos.</h2><p>Consulte e compre veículos gratuitamente. Super Concessionária libera anúncios, negociação de margens, bônus comerciais dentro do teto global de lucro positivo nas vendas NPC e equipe automática.</p><h3>Super Concessionária · R$ 24,90</h3>'+btn("Solicitar pelo WhatsApp","pack",'data-id="club"',"primary"));return;}
 if(name==="edit-pilot"){showModal("Escolha seu piloto",empirePage(s,"pilot"));return;}
 if(name==="investigate-model"){if(!storage.user)return;showModal("Investigação",B.investigationCard(s,d.rival,d.id));return;}
 if(name==="invite-expo"){serverCommand("empire",{op:"expoInvite",id:d.id}).then(()=>{closeModal();eventTab="expo";floating="events";renderPanel();}).catch(e=>notify(e.message,true));return;}
 if(name==="dismiss-broadcast"){document.querySelector(".broadcast-pop")?.remove();return;}
 if(name==="find-order901"){marketFilters={requestMode:true,orderId901:d.id,lotModel901:d.lotModel||""};marketTab="all";marketFavorites=false;marketFilter="Todas";marketQuery="";closeModal();go("market");requestAnimationFrame(()=>listStart("market"));return;}
 if(name==="find-request"){const p=s.proposals.find(x=>x.id===d.id)||s.chat.find(x=>x.id===d.id);if(!p)return;marketFilters=p.sales900?{requestMode:true,requestId752:p.id,lotModel901:d.lotModel||""}:{...filtersForRequest(E.requestFor(p)),requestId752:p.id};marketTab="all";marketFavorites=false;marketFilter="Todas";marketQuery="";closeModal();go("market");requestAnimationFrame(()=>listStart("market"));return;}

 if(name==="auth-reset914"){
  if(busy||googleBusy)return;const email=modalRoot.querySelector('#auth-form input[name="email"]')?.value||"";
  showModal("Recuperar senha",'<form id="auth-reset914"><label>E-mail cadastrado<input name="email" type="email" required autocomplete="email" value="'+esc(email)+'"></label><p>Enviaremos um link de recuperação se a conta puder receber o e-mail. O progresso e a identificação da conta não mudam.</p><button type="submit" class="btn primary">Enviar link de recuperação</button><p id="auth-status" role="status"></p></form>'+btn("Voltar ao login","login","","outline"),"auth");return;
 }
 if(name==="google-auth"||name==="link-google"){if(!storage.configured){notify("Firebase indisponível.",true);return;}if(googleBusy)return;googleBusy=true;storage.google(name==="link-google").then(r=>{if(!r.maintenance){acceptServer(r);removeGuest();}startWatch();stage=r.maintenance?"maintenance":"game";page="sales";closeModal();render();notify(name==="link-google"?"Google vinculado. Bônus de 250 pistões, uma vez por conta.":"Conta conectada.");}).catch(e=>{if(storage.user&&e.gameAccess914)accessRecovery914(e);else notify(authError(e),true);}).finally(()=>googleBusy=false);return;}

 if(name==="install-app"){installApp(notify);return;}
 if(name==="admin-add-stage"||name==="admin-remove-stage")return;

 if(name==="sales-goal-admin744"){if(storage.role==="admin")showModal("Meta de vendas · CarPass",B.salesGoalForm744(storage.world.salesGoal744));return;}
 if(name==="protect-unit"||name==="showroom-display744"){const opened=modalRoot.firstChild,unit=s.inventory.find(u=>u.id===d.id),showroom=modalRoot.querySelector("[data-showroom-unit]"),idx=modalRoot.querySelector('[data-deck-position="active"]')?.dataset.deckIndex||"0",scroll=modalRoot.querySelector(".modal-body")?.scrollTop||0;if(!unit)return;const op=name==="protect-unit"?"protectUnit":"display";serverCommand("empire",{op,id:d.id,...(op==="protectUnit"?{protected:!unit.staffProtected}:{})}).then(()=>{render();if(showroom&&modalRoot.firstChild===opened){const u=s.inventory.find(x=>x.id===d.id);if(!u)return closeModal();const c=getItem(u.modelId);showModal("Showroom · "+c.model,variantInfo(c,s,"stock",u),"versions74");modalRoot.querySelector('[data-deck-select="'+idx+'"]')?.click();const body=modalRoot.querySelector(".modal-body");if(body)body.scrollTop=scroll;}else if(modalRoot.firstChild===opened&&opened)closeModal();}).catch(e=>notify(e.message,true));return;}
 if(name==="mail-all"){serverCommand("mailAll",{}).then(r=>{render();notify(r.claimed+" presentes resgatados. "+r.read+" mensagens lidas.");}).catch(e=>notify(e.message,true));return;}
 if(name==="club70-refresh"){loadClubs70();return;}
 if(name==="club70-action"){if(d.op==="clubLeave70"&&!window.confirm("Sair do clube?"))return;runExchange({operation:d.op,id:d.id}).then(loadClubs70).catch(e=>notify(e.message,true));return;}
 if(name==="expansion70-action"){if(!storage.user)return authModal("register");serverCommand("expansion70",{op:d.op,id:d.id}).then(()=>render()).catch(e=>notify(e.message,true));return;}
 if(name==="career72-action"){const opened=modalRoot.firstChild;serverCommand("career72",{op:d.op,id:d.id,branch:d.branch||"",kit:d.kit||"",kind:d.kind||""}).then(()=>{if(d.op==="certificate"||d.op==="rarityCertificate754")closeModal();if(d.op==="tuneCash"&&modalKind==="tuning74"&&modalRoot.firstChild===opened){refreshTuning745(d.id);return;}render(true);notify("Concluído!");}).catch(e=>notify(e.message,true));return;}
 if(name==="house-bid73"){runExchange({operation:"houseBid73",id:d.id}).catch(e=>notify(e.message,true));return;}
 if(name==="lot73-create"){showModal("Leiloar uma coleção",lotCreate73(s));return;}
 if(name==="lot73-detail"){showModal("Leilão em lote",lotDetails73((shared.listings||[]).find(l=>l.id===d.id),storage.user));return;}
 if(name==="shared-bid72"){if([...(shared.detranListings||[]),...shared.listings].find(l=>l.id===d.id)?.detran762)return action("offer-listing",d);runExchange({operation:"makeOffer",id:d.id,autoMinimum:"true"}).catch(e=>notify(e.message,true));return;}
 if(name==="history70"){const u=s.inventory.find(x=>x.id===d.id);if(u)showModal("Histórico do exemplar",dossierPanel72(u,getItem(u.modelId),s));return;}
 if(name==="bulk808"){
  if(!storage.user)return authModal("register");
  if(purchaseBatch801.pending||localBatch802.pending||serverBusy){notify("Aguarde as operações anteriores.",true);return;}
  let args;try{args=JSON.parse(d.bulk808);}catch{notify("Lote inválido; atualize a página.",true);return;}
  serverCommand("bulk808",args).then(r=>{notify(r.count+" de "+r.requested+" ação(ões) confirmada(s)."+(r.error?" "+r.error:""),r.count===0);if(floating==="salvage")refreshSalvage745();else renderAfterBatch806();}).catch(e=>notify(e.message,true));return;
 }
 if(name==="empire-action"){if(storage.user&&d.batch802){queueLocal802("empire",{op:"salvageStep",id:d.id,expectedPhase802:Number(d.phase802)},Number(d.max802)||1);return;}if(storage.user&&d.batch801){queuePurchase801(d);return;}if(!storage.user&&!training755())return authModal("register");const oldClaims=new Set(s.claimed||[]);if(d.op==="collectAll"){if(collectingAll)return;collectingAll=true;}serverCommand("empire",d).then(result=>{if(d.op==="investigate"){showModal("Investigação",B.investigationCard(s,d.rival,d.id));}if(d.op==="collectAll"){while(rewardPage<E.REWARD_PAGES&&Array.from({length:5},(_,i)=>(rewardPage-1)*5+i+1).every(l=>s.claimed.includes("f"+l)&&(!s.pass||s.claimed.includes("p"+l))))rewardPage++;if(result)rewardReceipt(s.claimed.filter(x=>!oldClaims.has(x)));else notify("Nenhuma recompensa disponível.");}if(floating==="salvage"&&["salvage","salvageStep","part","polish","restore"].includes(d.op)){refreshSalvage745();if(d.op==="salvage")notify("Carcaça comprada. Restauração iniciada!");}else renderAfterBatch806();}).catch(e=>notify(e.message,true)).finally(()=>{if(d.op==="collectAll")collectingAll=false;});return;}
 if(name==="delivery-select753"){const f=app.querySelector(".admin-deliveries753");if(!f)return;const inputs=[...f.querySelectorAll("[data-delivery-row753]:not([hidden]) input[type=checkbox]")],select=inputs.some(x=>!x.checked);inputs.forEach(x=>x.checked=select);updateDeliverySelection753(f);return;}
 if(name==="admin-audit"){runAdmin({operation:"audit"}).catch(e=>notify(e.message,true));return;}
 if(name==="admin-tab"){if(!B.privileged(storage.role))return;adminTab=d.tab;render();return;}
 if(name==="close-panel"){closePanel();return;}
 if(name==="panel-backdrop")return;

 if(name==="back-landing"){stage="landing";closeModal();render();return;}
 if(name==="clear-filters"){updateFilters(d.scope,{});closeListFilters(d.scope);render();listStart(d.scope);return;}
 if(name==="toggle-balances"){moreBalances=!moreBalances;app.querySelector(".topbar")?.classList.toggle("balances-expanded",moreBalances);app.querySelector(".balance-more")?.setAttribute("aria-expanded",String(moreBalances));return;}
 if(name==="auction-page"||name==="shared-auction-page"){if(name==="auction-page")auctionPage=Number(d.page);else sharedAuctionPage=Number(d.page);render();listStart(name==="auction-page"?"auction":"shared");return;}
 if(name==="find-car"){const c=getItem(d.id);if(!c)return;if(variantHidden(c)&&storage.role!=="admin")return;if(c.variantOf&&!variantListed(c)){const parent=getItem(c.variantOf);if(parent)showModal("Versão alternativa · "+parent.model,variantInfo(parent,s));return;}marketTab=eventOnly(c)?"all":availableAt(c,s)&&c.category!=="Em breve"?(c.category==="CarPass"?"pass":c.category==="VIP"?"vip":c.category==="Fragmentos"?"fragments":c.category==="Leilão"||c.category==="Supercoleção"?"favorites":"all"):"upcoming";if(c.category==="Leilão"||c.category==="Supercoleção"){showModal(c.brand+" "+c.model,'<p>Modelo ofertado exclusivamente na Casa de Leilões.</p>');return;}marketFilters={query:c.model};marketQuery="";marketFilter="Todas";marketFavorites=false;marketPage=1;closeModal();go("market");return;}
 if(name==="pack"||name==="purchase-pack"){
 const p=packs.find(x=>x.id===d.id);if(!p)throw Error("Pacote indisponível.");
 if(p.pistonCost){if(!storage.user){authGate();return;}confirm("Resgatar "+p.name,"<p>Valor: "+num(p.pistonCost)+" pistões. Saldo atual: "+num(s.pistons)+".</p>","execute-purchase-pack",'data-id="'+esc(p.id)+'"');return;}
 const price=packPrice(p,s||{});
 window.open(B.whatsappURL.split("?")[0]+"?text="+encodeURIComponent(p.id==="club"?"Quero adquirir o pacote Super Concessionária":"Olá, gostaria de comprar "+p.name+" no Garagem44k"),"_blank","noopener,noreferrer");return;
}
if(name==="test-pack"){if(storage.role!=="admin")throw Error("Acesso restrito.");confirm("Entrega de teste","<p>Entrega administrativa sem custo.</p>","execute-pack",'data-id="'+esc(d.id)+'"');return;}
if(name==="variant-detail"){const u=d.unit?s.inventory.find(u=>u.id===d.unit):null,c=getItem(u?.modelId||d.id);if(d.unit&&!u||!c||!u&&variantHidden(c)&&storage.role!=="admin")return;showModal("Showroom · "+c.model,variantInfo(c,s,u?"stock":"browse",u),"versions74");return;}
if(name==="broadcast-contact"){document.querySelector(".broadcast-pop")?.remove();
 const x=shared.broadcasts.find(v=>v.id===d.id);if(!x)throw Error("Mensagem indisponível.");
 if(x.virtual){const r=s.rivals.find(r=>r.id===x.rivalId||r.name===x.name||r.name.replace(" · "," ")===x.name.replace(" · "," ")||r.owner===x.name);
 if(!r)throw Error("Loja virtual indisponível.");const model=x.modelId||(x.intent==="sell"?r.garage[0]?.modelId:null);
 if(model){action("npc-broadcast",{rival:r.id,model,intent:x.intent||"buy"});return;}showModal("Contatar "+x.name,'<p>'+esc(x.text)+'</p>'+btn("Negociar com a loja","npc-broadcast",'data-rival="'+esc(r.id)+'" data-model="'+esc(model||"")+'" data-intent="'+esc(x.intent||"buy")+'"',"primary"));return;}
 showModal("Contato · "+x.name,'<div class="panel"><p>'+esc(x.text)+'</p>'+btn("Ver estoque e perfil","real-profile", 'data-uid="'+esc(x.uid)+'"',"outline")+'</div><form class="exchange-form" data-operation="broadcastReply"><input type="hidden" name="id" value="'+esc(x.id)+'"><label>Resposta pública ao anunciante<textarea name="text" required maxlength="160"></textarea></label><button class="btn primary">Enviar resposta</button></form>');return;
}
 if(!storage.user&&s?.tutorialComplete&&!["register","login","modal-close","start","intro-next"].includes(name)){authGate();return;}
 if(name==="replay-tutorial"&&storage.user){showModal("Como jogar",'<p>Arraste as propostas, compre o veículo solicitado no mercado e negocie. O seu progresso real fica preservado; o tutorial de demonstração não altera sua conta.</p>');return;}
 if(name==="nav"&&!storage.user&&s&&!s.tutorialComplete&&s.tutorial<5&&d.page!==tutorial[s.tutorial]?.[2]){notify("Conclua a etapa do tutorial primeiro.");return;}
 if(name==="nav"&&d.page==="admin"&&!B.privileged(storage.role))return;
 if(name==="nav"&&d.page==="market"){marketFilters={};marketTab="all";}
 if(["market-tab","market-tab-go"].includes(name)){const key=d.tab;marketFilters={};}
 if(name.startsWith("admin-")&&!["admin-event-reward","admin-mission-reward"].includes(name)){
  if(!B.privileged(storage.role)){notify("Acesso restrito.",true);return;}
  const map={"admin-complete-transport":{operation:"completeTransport",uid:d.uid,trip:d.trip,branchId:d.branchId||""},"admin-refresh":{operation:"list"},"admin-inspect":{operation:"inspect",uid:d.uid,branchId:d.branchId||""},"admin-ban":{operation:"ban",uid:d.uid},"admin-unban":{operation:"unban",uid:d.uid},"admin-end-event":{operation:"endEvent",id:d.id},"admin-start-event":{operation:"startEvent",id:d.id},"admin-archive-event":{operation:"archiveEvent",id:d.id},"admin-end-announcement":{operation:"endAnnouncement",id:d.id},"admin-purge-test-announcement771":{operation:"purgeTestAnnouncement771"}};
  if(name==="admin-vehicle-config"||name==="admin-vehicle-config-select"){if(storage.role!=="admin")throw Error("Somente administrador.");const c=getItem(name==="admin-vehicle-config-select"?document.querySelector("[data-admin-vehicle-config-select]")?.value:d.id);if(!c||!cars.includes(c))throw Error("Escolha um modelo.");showModal("Gerenciar · "+c.model,editVehicleConfigModal(c));return;}
  if(name==="admin-images"||name==="admin-images-select"){
   if(storage.role!=="admin")throw Error("Somente administrador.");
   const id=name==="admin-images-select"?document.querySelector("[data-admin-image-select]")?.value:d.id,c=getItem(id);
   if(!c)throw Error("Escolha um veículo.");showModal("Imagens · "+c.brand+" "+c.model,editImagesModal(c));const f=modalRoot.querySelector(".visual-edit-form");if(f)updateImagePreview(f);return;
  }
  if(name==="admin-catalog"){adminTab="cars";const c=getItem(d.id);if(!c)throw Error("Modelo inválido.");closeModal();go("admin");showModal("Editar ficha · "+c.model,'<form class="admin-form" data-admin-operation="catalog"><input type="hidden" name="model" value="'+esc(c.id)+'">'+["price","power","year","seats","fuel","transmission","engine","displacement","cylinders","torque","gearbox","drive","weight","acceleration","speed","body","trunk","consumption","battery","range","production","dimensions","notes"].map(k=>'<label>'+k+'<input name="'+k+'" value="'+esc(c.specs?.[k]??c[k]??"")+'"></label>').join("")+'<button class="btn primary">Salvar ficha</button></form>');return;}
  if(["admin-end-event","admin-archive-event"].includes(name)&&!window.confirm("Encerrar este evento? Os prêmios já recebidos permanecem entregues."))return;if(name==="admin-end-announcement"&&!window.confirm("Remover este comunicado? Presentes já resgatados serão preservados."))return;if(map[name])runAdmin(map[name]).then(()=>{if(["admin-end-announcement","admin-purge-test-announcement771"].includes(name)&&modalRoot.querySelector(".announcement-admin"))closeModal();}).catch(e=>notify(e.message,true));return;
 }
 if(["want-car","real-sell","real-auction","offer-listing","megaphone"].includes(name)){
  if(storage.user&&name==="real-auction"&&page!=="auctions"){go("auctions","mine");return;}
  if(storage.user&&name==="real-sell"&&!s.club){showModal("Super Concessionária",'<p>A publicação de classificados está incluída na Super Concessionária.</p>'+btn("Ver benefícios","nav",'data-page="club"',"primary"));return;}

  if(!storage.user){authModal("register");return;}
  if(name==="megaphone"){showModal("Enviar megafone",'<form class="exchange-form" data-operation="megaphone"><label>Mensagem pública<textarea name="text" maxlength="160" required></textarea></label><button class="btn primary">Enviar · 1 megafone</button></form>');return;}
  const l=[...(shared.detranListings||[]),...shared.listings].find(x=>x.id===d.id);const u=s.inventory.find(x=>x.id===d.id);const c=getItem(name==="want-car"?d.id:l?.modelId||u?.modelId);
  if(!c){notify("Veículo indisponível.",true);return;}
  const op=name==="want-car"?"want":name==="real-sell"?"offerCar":name==="real-auction"?"auctionCar":"makeOffer";
  const quantity=op==="offerCar"?'<label>Quantidade do mesmo modelo<input name="quantity" type="number" min="1" max="'+Math.min(10,s.inventory.filter(x=>x.modelId===c.id).length)+'" value="1" required></label>':"";
  const units=l?.kind==="want"?'<label>Seu veículo<select name="unit" required>'+s.inventory.filter(u=>u.modelId===c.id).map(u=>'<option value="'+esc(u.id)+'">'+esc(c.model)+' · '+u.condition+'%</option>').join("")+'</select></label>':'<input type="hidden" name="unit" value="'+esc(u?.id||"")+'">';
  showModal("Negociação entre jogadores",'<form class="exchange-form" data-operation="'+op+'"><input type="hidden" name="model" value="'+esc(c.id)+'"><input type="hidden" name="id" value="'+esc(l?.id||"")+'">'+units+quantity+(op==="offerCar"?'<label>Descrição do anúncio<textarea name="description" maxlength="400" placeholder="Descreva o veículo"></textarea></label><label>Condição anunciada (%)<input name="advertisedCondition" type="number" min="0" max="100" value="'+(u?.condition??100)+'"></label>':"")+'<h2>'+esc(c.model)+'</h2>'+(l?.kind==="auction"?'<input type="hidden" name="autoMinimum" value="true">':'')+'<label>Valor (R$)<input type="number" name="price" min="1" required '+(l?.kind==="auction"?'readonly':'')+' value="'+(l?.price?l.kind==="auction"?(l.leader?l.price+Math.max(100,Math.round(l.price*.035)):l.price):l.price:Math.round(c.price*(op==="auctionCar"&&c.category==="VIP"?1.1:1)))+'"></label>'+(l?.kind==="auction"?'<div class="auction-estimate" data-auction-estimate data-detran-debt="'+(l.detranDebt762||0)+'" data-model="'+esc(c.id)+'"><div class="split"><span>Taxa 5%</span><b data-auction-fee></b></div><div class="split"><span>Frete</span><b data-auction-freight></b></div>'+(l.detranDebt762?'<div class="split"><span>Regularização Detran</span><b>'+BRL(l.detranDebt762)+'</b></div>':"")+'<div class="split"><strong>Reserva total</strong><strong data-auction-total></strong></div></div>':"")+'<button class="btn primary">Confirmar</button></form>');updateAuctionEstimate();return;
 }
 if(name==="public-garage"){if(!storage.user)return notify("Perfis de jogadores reais ficam disponíveis após o cadastro.");storage.profile(d.uid).then(p=>showModal("Garagem 3D · "+p.name,publicGarage(p))).catch(e=>notify(e.message,true));return;}
 if(name==="rank-branches751"){const local=d.uid===storage.user?.uid?(s.branchNetwork750||[]).map(b=>({uid:d.uid+"~"+b.id,name:b.name})):others.find(x=>x.uid===d.uid)?.branches750||[];showModal("Filiais",local.map(b=>'<div class="panel split"><b>'+esc(b.name)+'</b>'+btn("Ver filial","real-profile",'data-uid="'+esc(b.uid)+'"',"outline small")+'</div>').join("")||"<p>Sem filiais.</p>");return;}
 if(name==="real-profile"){
  if(!storage.user)return;
  storage.profile(d.uid).then(p=>{if(p.marketPrivacy==="hidden")throw Error("Perfil privado.");const stock=p.stockPublic||[],list=p.marketPrivacy==="public"||!p.marketPrivacy?(shared.listings||[]).filter(l=>l.uid===(p.ownerUid||d.uid)&&(l.branch750||"")===(p.branch?d.uid.split("~")[1]:"")&&l.status==="open"&&l.kind==="sell"):[];showModal("Perfil · "+p.name,'<div class="panel">'+playerAvatar(p.avatar,p.name)+'<h2>'+esc(p.name)+'</h2>'+(p.branch?'<p>Filial de '+esc(p.ownerName)+'</p>'+btn("Ver proprietário","real-profile",'data-uid="'+esc(p.ownerUid)+'"',"outline"):"")+btn("Ver garagem 3D","public-garage",'data-uid="'+esc(d.uid)+'"',"outline")+'<p>Vendas: '+num(p.sales||0)+' · Patrimônio: '+compact(p.wealth)+'</p><h3>Estoque exposto</h3>'+stock.map(u=>'<div class="profile-stock-row">'+compactImg(getItem(u.modelId))+'<span>'+esc(getItem(u.modelId)?.model||"Veículo")+' · '+num(u.quantity)+' unidade(s)</span></div>').join("")+'</div><h3>Anúncios disponíveis</h3>'+[...new Set(list.map(l=>l.modelId))].map(id=>{const group=list.filter(l=>l.modelId===id);return '<div class="panel"><div class="split"><b>'+esc(getItem(id)?.model||"Veículo")+' · '+group.length+' disponíveis</b>'+btn("Fazer oferta","offer-listing",'data-id="'+esc(group[0].id)+'"',"primary")+'</div>'+(group.length>1?'<form class="exchange-form" data-operation="bulkOffer"><input type="hidden" name="ids" value="'+esc(group.slice(0,10).map(l=>l.id).join(","))+'"><label>Quantidade (máx. 10)<input name="quantity" type="number" min="1" max="'+Math.min(10,group.length)+'" value="'+Math.min(10,group.length)+'"></label><label>Oferta por unidade<input name="price" type="number" min="1" value="'+group[0].price+'"></label><button class="btn outline">Oferecer pelo lote</button></form>':"")+'</div>';}).join("")+(list.length?"":'<p class="muted">O anunciante ainda não publicou unidades para venda. Responda pelo megafone para solicitar uma oferta.</p>'));}).catch(e=>notify(e.message,true));return;
 }
 if(name==="cancel-listing"||name==="accept-offer"){runExchange({operation:name==="cancel-listing"?"cancel":"acceptOffer",id:d.id,offer:d.offer}).catch(e=>notify(e.message,true));return;}
 if(name==="vip-info"){clubTab="benefits";go("club");return;}
 if(name==="event-manager742"){if(storage.role==="admin")showModal("Central de eventos",B.eventManager742(s,storage.world)+announcementAdmin(storage.world,"events"));return;}
 if(name==="event-edit742"){if(!B.privileged(storage.role))return;try{showModal(d.kind==="launch"?"Editar campanha":"Editar evento",B.eventEditor742(d.kind,d.id,s,storage.world));}catch(e){notify(e.message,true);}return;}
 if(name==="update-edit751"){if(storage.role!=="admin")return;const r=updates751(storage.world).find(x=>x.id===d.id)||{};showModal("Atualização",'<form class="admin-form" data-admin-operation="saveUpdate751"><input type="hidden" name="id" value="'+esc(r.id||"")+'"><label>Título<input name="title" maxlength="100" required value="'+esc(r.title||"")+'"></label><label>Descrição<textarea name="description" maxlength="3000" required>'+esc(r.description||"")+'</textarea></label><button class="btn primary">Salvar</button></form>');return;}
 if(name==="update-remove751"){if(storage.role==="admin"&&confirm("Remover esta atualização?"))runAdmin({operation:"deleteUpdate751",id:d.id}).catch(e=>notify(e.message,true));return;}
 if(name==="event-create74"){if(storage.role==="admin")showModal("Criar evento",B.eventCreate74(storage.world));return;}
 if(name==="event-template-use751"||name==="event-template-edit751"){if(storage.role==="admin")showModal(name==="event-template-use751"?"Criar a partir de modelo":"Editar modelo",B.eventEditor742(name==="event-template-use751"?"reuse751":"saved751",d.id,s,storage.world));return;}
 if(name==="event-template-remove751"){if(storage.role==="admin"&&confirm("Remover modelo salvo?"))runAdmin({operation:"deleteEventTemplate751",id:d.id}).then(()=>showModal("Central de eventos",B.eventManager742(s,storage.world)+announcementAdmin(storage.world,"events"))).catch(e=>notify(e.message,true));return;}
 if(name==="event-toggle74"){if(storage.role==="admin")runAdmin({operation:"eventToggle74",id:d.id,disabled:d.disabled}).catch(e=>notify(e.message,true));return;}
 if(name==="event-template74"){if(storage.role!=="admin")return;const r=E.eventList(s).find(x=>x.id===d.id);if(!r)return;showModal("Recompensas das próximas rodadas",'<form class="admin-form" data-admin-operation="editBuiltInReward"><input type="hidden" name="id" value="template-'+esc(d.template)+'">'+rewardFields(r,"Prêmio padrão")+'<button class="btn primary">Salvar futuras rodadas</button></form>'+btn("Desativar futuras rodadas","event-toggle74",'data-id="template-'+esc(d.template)+'" data-disabled="true"',"outline")+btn("Reativar futuras rodadas","event-toggle74",'data-id="template-'+esc(d.template)+'" data-disabled="false"',"outline"));return;}
 if(name==="admin-event-reward"||name==="admin-mission-reward"){
  if(storage.role!=="admin")return;const isMission=name==="admin-mission-reward",id=d.id;
  const r=isMission?E.rewardFor(Number(id.slice(1)),id[0]==="p",s):E.eventList(s).find(x=>x.id===id);if(!r)return;
  const op=isMission?"editMissionReward":id.startsWith("admin-")?"editEventReward":"editBuiltInReward";
  showModal("Editar recompensa",'<form class="admin-form" data-admin-operation="'+op+'"><input type="hidden" name="id" value="'+esc(id)+'">'+rewardFields(r,"Recompensas",{event:op==="editEventReward"}).replace('<details class="campaign-reward-fields"','<details open class="campaign-reward-fields"')+'<button type="submit" class="btn primary">Salvar recompensa</button></form>');return;
 }
 if(name==="ad-details914"){const a=s.ads?.find(x=>x.id===d.id);if(a)showModal("Detalhes da campanha",adDetails914(s,a),"ad-details914",a.id);return;}
 if(name==="ad-reactivate914"){const a=s.ads?.find(x=>x.id===d.id);if(!a||!canReactivate914(s,a)){notify("O exemplar precisa estar disponível e sem outro anúncio ativo.",true);return;}const u=s.inventory.find(x=>x.id===a.unitId),c=getItem(u.modelId);showModal("Reativar anúncio",adForm903(s,u,c,a));return;}
 if(name==="ad-chat914"){if(!s.chat?.some(x=>x.id===d.id))return;selectedChat=d.id;connectTab="messages";closeModal();go("chat");return;}
 if(name==="ad-control903"){
  const a=s.ads.find(x=>x.id===d.id);if(!a)return;
  if(d.op==="budget"){showModal("Ajustar orçamento",'<form id="ad-budget903" data-id="'+esc(a.id)+'"><label>Novo teto (R$)<input name="budget" type="number" min="'+(a.spent||0)+'" value="'+a.budget+'" required></label><button class="btn primary">Salvar teto</button></form>');return;}
  if(d.op==="end"&&!window.confirm("Encerrar a campanha? Os compradores já em negociação serão preservados."))return;
  serverCommand("adControl903",{id:d.id,op:d.op}).then(()=>{render(true);if(modalKind==="ad-details914"){const updated=s.ads.find(x=>x.id===d.id);if(updated)showModal("Detalhes da campanha",adDetails914(s,updated),"ad-details914",d.id);}}).catch(e=>notify(e.message,true));return;
 }
 if(name==="fragment-convert"){
  const c=getItem(d.id);if(!c)return;const q=fragmentQuote903(s,c),need=q.missing;if(!q.free||!need){notify(need?"Sem fragmentos livres.":"Já possui todas as peças específicas.");return;}
  confirm("Fragmentos · "+c.model,'<div class="fragment-exchange"><img src="assets/reward-fragment.webp" alt="Peça de quebra-cabeça laranja"><div><h3>'+esc(c.model)+'</h3><p>'+num(q.own)+' / '+num(q.needed)+' peças específicas. Saldo livre: '+num(s.fragments)+'</p><label>Quantidade a converter<input type="number" min="1" max="'+Math.max(1,s.fragments)+'" value="'+Math.min(need,Math.max(1,s.fragments))+'" data-fragment-amount></label></div></div>',"fragment-convert",'data-id="'+esc(c.id)+'"');return;
 }
 if(name==="clean"){confirm("Estética automotiva","<p>O veículo ficará indisponível até terminar a limpeza.</p>","clean",'data-id="'+esc(d.id)+'"');return;}
 if(name==="salvage-sale761"){const u=s.inventory.find(x=>x.id===d.id);if(!u)return;confirm("Revender restaurado", "<p>Venda direta do "+esc(getItem(u.modelId).model)+" por 92% da avaliação. Usa uma cota do ferro-velho.</p>","salvage-sale-confirm761",'data-id="'+esc(d.id)+'"');return;}
 if(name==="execute-salvage-sale-confirm761"){serverCommand("salvageSale761",{id:d.id}).then(()=>{closeModal();render();notify("Restaurado vendido.");}).catch(e=>notify(e.message,true));return;}
 if(name==="workshop-tab761"){if(storage.user){go("workshop",d.tab);return;}workshopTab761=d.tab;render();return;}
 if(name==="workshop-open770"){workshopSelected761=d.id;go("workshop",d.tab||"repair");return;}
 if(name==="workshop-repair770"){if(page!=="workshop")return;confirm("Consertar veículo?", "<p>O exemplar ficará indisponível até a conclusão do serviço.</p>","repair770",'data-id="'+esc(d.id)+'"');return;}
 if(name==="execute-repair770"){if(page!=="workshop")return;serverCommand("repair",{id:d.id}).then(()=>{closeModal();workshopTab761="jobs";render();notify("Veículo encaminhado para conserto.");}).catch(e=>notify(e.message,true));return;}
 if(name==="auction-pick770"){const select=document.querySelector("[data-auction-unit770]");if(page==="auctions"&&select?.value)action("real-auction",{id:select.value});return;}
 if(name==="workshop-start761"){const args={op:d.op,id:d.id,stage:Number(d.stage)||0,model:d.model||"",parts:d.parts==="true"};if(storage.user&&["stage","paint","repair"].includes(d.op)){queueLocal802("workshop761",args);return;}serverCommand("workshop761",args).then(()=>{workshopTab761="jobs";render(true);notify("Serviço agendado na oficina.");}).catch(e=>notify(e.message,true));return;}
 if(name==="paint-menu"||name==="tune-menu"){if(s.tutorialComplete||training755()){workshopSelected761=d.id;workshopTab761=name==="paint-menu"?"paint":"stage";go("workshop",workshopTab761);return;}}
 if(name==="paint-menu"){const u=s.inventory.find(x=>x.id===d.id);if(!u)return;const c=getItem(u.modelId),options=paintOptions74(c,s);showModal("Estúdio de pintura · "+c.model,'<p>Escolha uma pintura real. Custo fixo de 5% do valor pago pelo exemplar: <b>'+BRL(paintFee74(u))+'</b>.</p><div class="version-track74">'+options.map(v=>'<article class="version-card74"><div class="version-art74">'+img(v)+'</div><div class="version-body74"><h3>'+esc(v.color)+'</h3>'+btn("Pintar · "+BRL(paintFee74(u)),"execute-paint",'data-id="'+esc(u.id)+'" data-model="'+esc(v.id)+'"',"primary")+'</div></article>').join("")+'</div>'+(options.length?"":'<p>Não há outra pintura liberada para esta configuração.</p>'),"versions74");return;}
 if(name==="tune-menu"){const u=s.inventory.find(x=>x.id===d.id);if(!u)return;
  showModal("Oficina de tuning · "+getItem(u.modelId).model,'<div class="modal-car">'+img(getItem(u.modelId))+'</div><p data-tune-balance>Peças universais disponíveis: '+num(s.tuningParts||0)+'</p>'+ '<div data-tune-list>'+tuningRows745(u)+'</div>',"tuning74",u.id);return;}
 if(storage.user&&name==="repair"&&page!=="workshop"){workshopSelected761=d.id;go("workshop","repair");return;}
 if((storage.user||training755())&&remoteCommands[name]){
  // Capture valores na hora do toque, antes de qualquer espera ou redesenho.
  (async()=>{let actionKey=null,commitKey902=null;const initialUid=storage.user?.uid;try{
   const args={...d};if(name==="execute-buy"){args.quantity=Number(modalRoot.querySelector("[data-buy-quantity762]")?.value||1);args.financeParts=Number(modalRoot.querySelector("[data-buy-finance762]")?.value||0);if(s.supplier910Enabled)Object.assign(args,purchaseArgs910(modalRoot));if(args.quantity>1&&args.maxScarcity!=null){if(!window.confirm("O preço de cada unidade pode variar com a escassez (até +20%). Confirmar?"))return;args.maxScarcity=.2;}}if(name==="execute-fragment-convert")args.amount=Number(document.querySelector("[data-fragment-amount]")?.value);if(name==="execute-tune")args.pay=d.pay==="true";if(name==="auto-sales")args.enabled=d.enabled==="true";if(name==="bid"){args.autoMinimum=d.autoMinimum==="true";args.amount=args.autoMinimum?0:Number($("#bid-input")?.value);}if(name==="redeem")args.amount=1000;if(name==="claim-reward"){args.level=Number(d.level);args.premium=d.premium==="true";}
   const wasModal=modalKind==="negotiation",wasInline=!!cockpitDeal760&&lastEdition756&&page==="sales";
   if(name==="negotiate"||name==="accept-price"){const c=getDeal902(d.id),desk=activeDeal(d.id);if(!c)throw Error("Conversa indisponível.");args.acceptCurrent=name==="accept-price";args.dealerFinanceParts=Number(desk?.querySelector("[data-dealer-finance762]")?.value)||0;args.detranCoverage=Number(desk?.querySelector("[data-deal-detran]")?.value)||0;args.amount=args.acceptCurrent?c.offer:parseMoney(desk?.querySelector("[data-deal-input]")?.value);args.trade=!!desk?.querySelector("[data-deal-trade]")?.checked;args.boost=!args.acceptCurrent&&!!desk?.querySelector("[data-deal-boost]")?.checked;args.superSale=!!desk?.querySelector("[data-deal-super]")?.checked;args.finance=!!desk?.querySelector("[data-deal-finance]")?.checked;args.down=Number(desk?.querySelector("[data-deal-down]")?.value||30);args.warranty=!!desk?.querySelector("[data-deal-warranty]")?.checked;args.tuningStage=Number(desk?.querySelector("[data-deal-tuning]")?.value)||0;args.paintModel=desk?.querySelector("[data-deal-paint]")?.value||"";args.delivery=!!desk?.querySelector("[data-deal-delivery]")?.checked;args.installments=Number(desk?.querySelector("[data-deal-installments]")?.value||6);if(desk?.hasAttribute("data-modern-deal901")){const o=readDeal901(desk);Object.assign(args,o,{boost:!args.acceptCurrent&&o.boost});}const draft=currentDraft902(d.id);if(draft)Object.assign(args,draftArgs902(draft));if(localSale902(c)||draft?.kind==="listing"){const key=draftKey902(d.id);if(commits902.has(key))return;commitKey902=key;commits902.add(key);}}

   actionKey=accountKey(remoteCommands[name][0],args);
   if(remoteInFlight.has(actionKey)){actionKey=null;return;}
   remoteInFlight.add(actionKey);
   const before=s,openedModal=modalRoot.firstChild,origin=page;
   // Preview the next known card while Firestore validates; no money/stock is
   // mutated optimistically. Sale preview controls are disabled until commit.
   if(name==="reject"&&!serverBusy){s={...s,proposals:s.proposals.filter(p=>p.id!==d.id)};render();}
   if(name==="close-chat"&&!serverBusy&&s.chat.some(x=>x.id===d.id&&x.sales900)){s={...s,chat:s.chat.map(x=>x.id===d.id?{...x,status:"closed"}:x)};cockpitDeal760=null;closeModal();render(true);}
   if(name==="accept"&&!serverBusy){try{const preview=structuredClone(s);const c=E.acceptProposal(preview,d.id);s=preview;openDeal(c.id);(lastEdition756&&page==="sales"?app.querySelector(".cockpit-negotiation760"):modalRoot)?.querySelectorAll("button,input,select").forEach(el=>{if(!["modal-close","deal-back760"].includes(el.dataset.action))el.disabled=true;});const previewCard=(lastEdition756&&page==="sales"?app:modalRoot).querySelector("#swipe-card");if(previewCard)previewCard.dataset.pending901="true";}catch(e){s=before;throw e;}}
   let result;try{result=await serverCommand(remoteCommands[name][0],args);}catch(e){if(initialUid===storage.user?.uid){s=storage.state||before;if(name==="accept"&&modalKind==="negotiation"&&modalData===d.id)closeModal();if(name==="accept"&&cockpitDeal760===d.id)cockpitDeal760=null;if(name==="accept"||name==="reject"||name==="close-chat")render(true);if(commitKey902&&/proposta ou o estoque mudou|Proposta indisponível|Exemplar indisponível|Reúna todos/.test(e.message)){drafts902.delete(commitKey902);try{createDraft902(d.id);refreshLocalDesk902(d.id);}catch{cockpitDeal760=null;closeModal();render(true);}}}throw e;}
   if(initialUid!==storage.user?.uid)return;
   if(commitKey902)drafts902.delete(commitKey902);
   const sameModal=modalRoot.firstChild===openedModal||name==="accept"&&modalKind==="negotiation"&&modalData===d.id;
   if(name==="accept"||name==="npc-broadcast"){selectedChat=result;if(page===origin&&lastEdition756&&page==="sales"&&(cockpitDeal760===d.id||name==="npc-broadcast")){cockpitDeal760=result;render(true);}else {render();if(page===origin&&(sameModal||!modalRoot.firstChild)&&!(name==="accept"&&lastEdition756&&page==="sales"))openDeal(result);}}
   else if(name==="contact-listing"){selectedChat=result;connectTab="messages";closeModal();go("chat");}
   else if(name==="deal-unit"){render(wasInline);if(wasInline)resetDeal760(d.id);if(wasModal&&sameModal)openDeal(d.id);}
   else if(name==="negotiate"||name==="accept-price"){const c=s.chat.find(x=>x.id===d.id);if(sameModal&&wasModal)closeModal();if(wasInline&&(result||c?.status!=="open"))cockpitDeal760=null;render(wasInline);if(!result&&c?.status==="open"&&wasInline)resetDeal760(d.id);if(!result&&c?.status==="open"&&wasModal&&sameModal)openDeal(d.id);if(result&&c?.type==="sell")saleCelebration(c);else notify(result?"Negócio concluído!":c?.status==="closed"?"Cliente encerrou a negociação.":"Cliente fez contraproposta.");}
   else {if(name==="close-chat"&&cockpitDeal760===d.id)cockpitDeal760=null;if(name==="claim-reward"&&rewardPage<E.REWARD_PAGES&&Array.from({length:5},(_,i)=>(rewardPage-1)*5+i+1).every(l=>s.claimed.includes("f"+l)&&(!s.pass||s.claimed.includes("p"+l))))rewardPage++;if(name==="execute-tune"&&sameModal&&!training755()){refreshTuning745(d.id);return;}if(sameModal)closeModal();render(true);if(name==="execute-paint")notify("Pintura agendada na oficina.");if(name==="execute-buy"&&(requiresDelivery(getItem(d.id))||s.exclusiveBrand760?.brand===getItem(d.id)?.brand))notify("Compra registrada. Acompanhe em Entregas.");if(["execute-purchase-pack","execute-pack","claim-reward","claim-event","claim-notice","claim-mail"].includes(name))notify(name==="execute-pack"?"Entrega administrativa concluída.":name==="execute-purchase-pack"?"Benefício adquirido.":"Recompensa resgatada.");}
  }catch(e){if(initialUid===storage.user?.uid)notify(e.message,true);}finally{if(actionKey)remoteInFlight.delete(actionKey);if(commitKey902)commits902.delete(commitKey902);}})();return;
 }
 return actionLocal(name,d);
}
function actionLocal(name,d) {
  switch (name) {
    case "start":
      if (localGuest()) {
        s = localGuest();
        stage = "game";
        if(!s.tutorialComplete)applyGuidePage();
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
    case "maintenance-refresh":
      resumeAccess();break;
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
      if(!storage.user&&!s.tutorialComplete&&s.tutorial===3&&d.page==="market"){s.tutorial=4;save();}if(training755()&&s.tutorial===7&&d.page==="chat")connectTab="ads";
      go(d.page,d.tab||"");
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
      applyGuidePage(true);render();
      break;
    case "guide-next":
      advance();
      break;
    case "skip-tutorial":
      confirm(
        "Pular tutorial?",
        "<p>O treinamento é opcional. Ao criar sua conta, você começa com os recursos normais do jogo.</p>",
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
      connectTab=d.tab; render(); if(storage.user&&["real","browse"].includes(connectTab))storage.rank().then(rows=>{others=rows;if(page==="chat"&&["real","browse"].includes(connectTab))render(true);}).catch(e=>notify(e.message,true)); break;
    case "connect-profile":
      showModal("Perfil no Marketplace", V.connectProfile(s, d.id)); break;
    case "contact-profile": {
      const c=s.chat.find(x=>x.id===d.id);
      if(!c)break;
      const rival=s.rivals.find(r=>r.id===c.rivalId||r.owner===c.name);
      if(rival)showModal("Perfil no Marketplace",V.connectProfile(s,rival.id));
      else showModal("Perfil do cliente",'<h1>'+esc(c.name)+'</h1><p>Loja virtual · '+esc(c.style)+'</p><h3>'+ (c.type==="sell"?"Interesse em comprar":"Interesse em vender")+'</h3>'+img(getItem(c.modelId))+'<p>'+esc(getItem(c.modelId).model)+'</p>');
      break;
    }
    case "contact-listing": {
      const c=E.contactListing(s,d.rival,d.id); selectedChat=c.id; connectTab="messages"; closeModal(); save(); go("chat"); notify("Negociação iniciada."); break;
    }
    case "advertise": {
      const u=s.inventory.find(u=>u.id===d.id), c=getItem(u?.modelId);
      if(!c)throw Error("Veículo indisponível.");
      showModal("Publicar no Marketplace",s.tutorialComplete?adForm903(s,u,c):'<form id="ad-form" data-id="'+esc(u.id)+'"><label>Preço<input name="asking" type="number" value="'+c.price+'"></label><label>Campanha<select name="plan">'+E.adPlans.map(p=>'<option value="'+p.id+'">'+esc(p.name)+'</option>').join("")+'</select></label><button class="btn primary">Publicar anúncio</button></form>');
      break;
    }
    case "redeem-large":
      showModal("Converter pistões",'<form id="redeem-form"><label>Quantidade de pistões (disponível: '+s.pistons+')<input type="number" name="amount" min="1" max="'+s.pistons+'" value="'+Math.min(s.pistons,1000000)+'" required></label><p>Cada pistão vale R$ 5 de caixa virtual.</p><button class="btn primary" type="submit">Converter</button></form>');break;
    case "select-chat":
      connectTab="messages";
      selectedChat = d.id;
      const inbox=app.querySelector('[data-quick-disclosure="chat-inbox"]');if(inbox)inbox.open=false;render();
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
      input.value=Math.min(Number(input.max),Math.max(1,(d.delta?parseMoney(input.value)+Number(d.delta):Number(d.value))));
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
      const amount=acceptCurrent?c.offer:parseMoney(input?.value);
      const boost=!acceptCurrent&&!!desk?.querySelector("[data-deal-boost]")?.checked;
      const inTutorial=!s.tutorialComplete&&s.tutorial===2;
      const wasModal=modalKind==="negotiation";
      const success=E.negotiate(s,d.id,amount,trade,inTutorial,{acceptCurrent,boost,superSale:!!desk?.querySelector("[data-deal-super]")?.checked});
      save();
      if(success) {
        closeModal();
        if(inTutorial){page="sales";advance();} else render();
      } else {
        render();
        if(wasModal) openDeal(d.id);
      }
      if(success&&c.type==="sell")saleCelebration(c);else notify(success?"Negócio concluído!":"Cliente fez uma contraproposta.");
      break;
    }
    case "close-chat":
      doMutation(()=>E.closeChat(s,d.id),"Conversa encerrada.");
      break;
    case "market-favorites":
      marketFavorites=!marketFavorites; marketPage=1; render(); break;
    case "auction-favorites":
      auctionFavorites=!auctionFavorites; auctionPage=1;render(); break;
    case "market-tab":
      page=d.tab.startsWith("stock")?"stock":"market";garageTab="vehicles";marketTab = d.tab;resetDisclosures=true;
      marketPage = 1;
      marketFavorites = false;
      marketQuery = "";
      marketFilter = "Todas";
      render();
      break;
    case "market-tab-go":
      if(d.id){const c=getItem(d.id);marketFilters={brand:c.brand,model:c.model};}
      closeModal();
      marketTab = d.tab;
      marketPage = 1;
      marketFavorites = false;
      go(d.tab.startsWith("stock")?"stock":"market");
      break;
    case "market-page":
      marketPage = Number(d.page);
      render();
      listStart();
      break;
    case "detail": {
      const c = getItem(d.id);
      if(!c||variantLocked(c)&&storage.role!=="admin"&&!s.inventory.some(u=>u.modelId===c.id))return;
      showModal(c.brand + " " + c.model, V.detail(c,s));
      break;
    }
    case "preorder804": case "buy": case "choose-version": case "choose-color": {
      const c=getItem(d.id);if(!c||variantLocked(c))throw Error("Modelo bloqueado.");
      if(name==="buy"&&family74(c,s.uiRole==="admin").length>1){showModal("Escolha sua versão · "+c.model,variantInfo(c,s),"versions74");break;}
      if(name==="choose-color"&&variantReason74(c,s))throw Error(variantReason74(c,s));
      const preorder=name==="preorder804",at=preorder?preorderAt804(c,s):0;
      if(preorder&&!at)throw Error("Encomenda indisponível.");
      const display=preorder?{...c,category:stockChannel804(c)}:c;
      const show=stock=>{if(stock&&stock.remaining<=0)throw Error("Estoque compartilhado esgotado.");confirm((preorder?"Encomendar ":"Comprar ")+c.model+"?",(preorder?'<p>Pagamento agora. Cegonha liberada após '+new Date(at).toLocaleString("pt-BR",{timeZone:"America/Sao_Paulo"})+'.</p>':"")+purchaseSummary(display,s,stock),"buy",'data-id="'+esc(c.id)+'"'+(preorder?' data-preorder="true"':"")+(stock?' data-max-scarcity="'+stock.scarcity+'"':""));};
      if(s.supplier910Enabled){const q=viewStock910(s,c);const renderPurchase910=stock=>{if(stock.remaining<=0){showModal("Estoque esgotado",'<section data-supplier-view911="'+esc(c.id)+'"><p>Próxima reposição programada.</p>'+btn("Reservar para a próxima reposição","supplier-reserve910",'data-id="'+esc(c.id)+'"',"primary")+earlyRestockUI911(s,c,stock)+'</section>');return;}confirm((preorder?"Encomendar ":"Comprar ")+c.model+"?",purchase910UI(s,display,stock)+(stock.remaining<=Math.ceil(stock.capacity*.2)?btn("Reservar próxima reposição","supplier-reserve910",'data-id="'+esc(c.id)+'"',"outline"):""),"buy",'data-id="'+esc(c.id)+'"'+(preorder?' data-preorder="true"':""));};renderPurchase910(q);const uid=storage.user?.uid;storage.stockQuote910(c.id).then(stock=>{if(storage.user?.uid===uid&&modalRoot.querySelector('[data-supplier-view911="'+c.id+'"]')){const el=modalRoot.querySelector('[data-supplier910="'+c.id+'"]');if(!el||stock.remaining<=0){renderPurchase910(stock);return;}const early=el.querySelector("[data-early-restock911]");if(early)early.innerHTML=earlyRestockUI911(s,c,stock);const summary=el.querySelector("[data-stock910]");if(summary)summary.textContent=stock.rarity+" · "+stock.remaining+"/"+stock.capacity+" no estoque · limite diário "+stock.personal;updatePurchase910(s,el);}}).catch(()=>{});}else if(s.stock804Enabled){const uid=storage.user?.uid,initialPage=page;storage.stockQuote804(c.id).then(q=>{if(storage.user?.uid===uid&&page===initialPage)show(q);}).catch(e=>notify(e.message,true));}else show(null);

      break;
    }
    case "execute-buy":
      doMutation(() => E.buyCar(s, d.id), requiresDelivery(getItem(d.id))?"Compra registrada · acompanhe a cegonha.":"Veículo adquirido!", {
        next: !s.tutorialComplete && s.tutorial === 4,
      });
      break;
    case "repair":
      doMutation(() => E.repair(s, d.id), "Veículo enviado à oficina.");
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
      go("auctions","mine");
      break;
    case "auction-tab":
      auctionTab = d.tab;watchDetranTab766();
      auctionFavorites=false;auctionPage=sharedAuctionPage=1;resetDisclosures=true;
      render();
      break;
    case "auction-detail": {
      const a = s.auctions.find((x) => x.id === d.id);
      showModal(
        "Lote · " + getItem(a.modelId).model,
        V.auctionDetail(s, a),
        "auction",
        a.id,
      );updateAuctionEstimate();
      break;
    }
    case "bid": {
      let amount = Number($("#bid-input")?.value);
      doMutation(
        () => E.bidAuction(s, d.id, amount,gameNow(),d.autoMinimum==="true"),
        "Lance reservado. Boa sorte!",
      );
      break;
    }
    case "store-tab":
      if(storage.user){go("store",d.tab);return;}
      storeTab = d.tab;
      render();
      break;
    case "upgrade":
      confirm(
        "Expandir loja",
        "<p>Investimento de " +
          BRL(s.level * s.level * 45000) +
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
        "<p>Liquidar " + BRL(s.bills) + " em despesas por " + BRL(bankPaymentForUI767(s,s.bills)) + "?</p>",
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
      if(!storage.user||storage.role!=="admin")throw Error("Entrega de teste exclusiva do administrador.");
      const p = packs.find((x) => x.id === d.id);
      if (!p) throw Error("Pacote inválido.");
      showModal(
        "Entrega administrativa de teste",
        '<div class="sandbox-notice"><b>ACESSO EXCLUSIVO DO ADMINISTRADOR</b><p>Nenhum cartão, boleto, Pix ou dado financeiro será solicitado. A confirmação apenas concede os benefícios virtuais.</p></div><h2>' +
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
      throw Error("A entrega de teste exige autenticação administrativa.");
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
      
      if(storage.user){go("profile",d.tab);return;}
      if(storage.user&&floating==="events"&&d.tab==="overview"){eventTab="events";renderPanel();return;}
      profileTab = d.tab;
      if(profileTab==="rank"){rankDivision="all";loadRanks();}
      if(profileTab==="rewards"){rewardPage=1;while(rewardPage<E.REWARD_PAGES&&Array.from({length:5},(_,i)=>(rewardPage-1)*5+i+1).every(l=>s.claimed.includes("f"+l)&&(!s.pass||s.claimed.includes("p"+l))))rewardPage++;}
      render();
      break;
    case "collection-filter":
      if(storage.user){collectionCategory=d.id;profileTab="collection";page="profile";closePanel();render();return;}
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
          [...cars.filter(c=>!variantLocked(c)||storage.role==="admin"), ...collectibles]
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
        "<p>Operações já confirmadas ficam salvas. Se houver uma conexão lenta, confira a última operação ao entrar novamente.</p>",
        "logout",
      );
      break;
    case "execute-logout":
      (async () => {
        try {
          await flush();
          purchaseBatch801.clear();localBatch802.clear();actions806.clear();await storage.logout();requests.clear();remoteInFlight.clear();backgroundOperation=null;watchDirty=false;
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
function bindSwipe(){
 const root=modalKind==="negotiation"?modalRoot:app,card=root.querySelector("#swipe-card"),stamp=root.querySelector("#swipe-stamp"),stage=card?.closest(".swipe-stage");
 bindSalesSwipe({card,stamp,stage,onDrag:v=>{swipeActive=v;},onRefresh:()=>{if(pendingCardRefresh)requestAnimationFrame(()=>{if(!swipeActive&&pendingCardRefresh)render(true);});},onAction:action,onError:message=>notify(message,true)});
}
function bindInputs() {
  // Filtros são aplicados de uma só vez pelo evento submit; não reconstruímos a tela a cada escolha.

  const search = $("#market-search");
  if (search)
    search.oninput = () => {
      marketQuery = search.value;
      marketPage = 1;
      const pos = search.selectionStart;
      render();
      const inp = $("#market-search");
      inp?.focus();
      inp?.setSelectionRange(pos, pos);
    };
  const filter=$("#market-filter");if(filter)filter.onchange=(e) => {
    marketFilter = e.target.value;
    marketPage = 1;
    render();
  };
  bindDealInputs(app);
}
function startInlineEdit(el){
 if(!storage.user||storage.role!=="admin"||el.querySelector("input"))return;
 const original=el.textContent,input=document.createElement("input"),ok=document.createElement("button"),number=["price","power","year","seats","level"].includes(el.dataset.inlineKey);
 input.type=number?"number":"text";input.min="1";input.maxLength=100;input.value=el.dataset.inlineValue;input.setAttribute("enterkeyhint","done");input.setAttribute("aria-label","Editar "+el.parentElement.querySelector("small").textContent+"; Enter salva");
 ok.type="button";ok.className="inline-spec-confirm";ok.textContent="OK";ok.setAttribute("aria-label","Salvar alteração");
 let committed=false;el.textContent="";el.append(input,ok);input.focus();input.select();
 const cancel=()=>{if(!committed){el.textContent=original;}};
 // Um botão de confirmação também atende teclados móveis que não enviam Enter.
 async function commit(){
  if(committed)return;const value=input.value.trim();if(!value||(number&&(!Number.isFinite(Number(value))||Number(value)<1))){notify("Informe um valor válido.",true);return;}
  committed=true;input.disabled=true;ok.disabled=true;const {inlineModel:model,inlineKey:field,inlineVariant}=el.dataset;
  try{const r=await storage.admin({operation:"catalog",model,...(inlineVariant==="true"?{variant:true,field,value}:{[field]:value})});if(r.catalog){storage.world={...storage.world,catalog:r.catalog};applyCatalog(gameNow(),r.catalog);}if(r.announcements)storage.world={...storage.world,announcements:r.announcements};el.dataset.inlineValue=value;el.textContent=field==="price"?compact(Number(value)):field==="power"?value+" cv":value;}
  catch(err){el.textContent=original;notify(err.message,true);}
 }
 input.addEventListener("blur",e=>{if(e.relatedTarget===ok)return;cancel();});
 ok.addEventListener("blur",e=>{if(e.relatedTarget!==input)cancel();});
 ok.addEventListener("pointerdown",e=>e.preventDefault());
 ok.addEventListener("click",e=>{e.stopPropagation();commit();});
 input.addEventListener("click",e=>e.stopPropagation());
 input.addEventListener("keydown",e=>{if(!["Enter","Escape"].includes(e.key))return;e.preventDefault();e.stopPropagation();if(e.key==="Escape")cancel();else commit();});
}
document.addEventListener("click", (e) => {
  const inline=e.target.closest("[data-inline-key]");if(inline){if(!e.target.matches("input"))startInlineEdit(inline);return;}
  const flip=e.target.closest("[data-flip-control]");
  if(flip) {
    const card=flip.closest(".vehicle-flip-card");
    if(!card) return;
    switch(flip.dataset.flipControl) {
      case "open": {
        const c=getItem(card.dataset.modelId),key=card.dataset.vehicleKey||"";
        if((s?.tutorialComplete||training755())&&c&&(key.startsWith("stock:")||family74(c,s.uiRole==="admin").length>1)&&/^(market|stock):/.test(key)&&!e.target.closest(".vehicle-info")){action("variant-detail",{id:c.id,unit:key.startsWith("stock:")?key.slice(6):undefined});break;}
        setFlipped(card,true,true);break;
      }
      case "close":
        setFlipped(card,false,true);
        card.classList.add("is-turning");
        setTimeout(()=>card.classList.remove("is-turning"),600);
        break;
      case "expand": setExpanded(card,flip.getAttribute("aria-expanded")!=="true"); break;
      case "favorite": {
        const id=card.dataset.modelId;
        if(storage.user){serverCommand("favorite",{id},flip).then(()=>render(true)).catch(e=>notify(e.message,true));break;}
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
  if(e.target.closest(".vehicle-back")&&!e.target.closest("button,a,input,select,textarea,label,.vehicle-back-scroll")){const card=e.target.closest(".vehicle-flip-card");if(card){setFlipped(card,false,true);return;}}
  const target = e.target.closest("[data-action]");
  if (!target) return;
  if (target.dataset.action === "backdrop") {
    if (e.target === target) closeModal();
    return;
  }
  if (target.disabled) return;
  try {
    actionTrigger745=target;action(target.dataset.action, {...target.dataset});
  } catch (err) {
    notify(err.message, true);
  }finally{actionTrigger745=null;}
});
document.addEventListener("keydown", (e) => {
  if(e.key==="Enter"&&e.target.matches("[data-inline-key]")){e.preventDefault();startInlineEdit(e.target);return;}
  if(e.key==="Tab"&&floating&&!modalRoot.firstChild){
   const focusable=[...panelRoot.querySelectorAll("button:not(:disabled),a[href],input:not(:disabled),select:not(:disabled),textarea:not(:disabled),[tabindex='0']")].filter(n=>n.getClientRects().length);
   if(focusable.length){if(e.shiftKey&&document.activeElement===focusable[0]){e.preventDefault();focusable.at(-1).focus();}else if(!e.shiftKey&&document.activeElement===focusable.at(-1)){e.preventDefault();focusable[0].focus();}}
  }
  if(e.key==="Tab"&&!floating&&!modalRoot.firstChild&&app.querySelector(".sales-sheet752")){
   const focusable=[...app.querySelectorAll(".sales-sheet752 button:not(:disabled),.sales-sheet752 summary,.sales-sheet752 input:not(:disabled),.sales-sheet752 [tabindex='0']")].filter(n=>n.getClientRects().length);
   if(focusable.length){const first=focusable[0],last=focusable.at(-1);if(!focusable.includes(document.activeElement)||e.shiftKey&&document.activeElement===first||!e.shiftKey&&document.activeElement===last){e.preventDefault();(e.shiftKey?last:first).focus();}}
  }
  if (e.key !== "Escape") return;
  if(lotteryNoticeRoot768?.firstChild&&!modalRoot.firstChild){dismissLotteryNotice768();return;}
  if (modalRoot.firstChild) closeModal();
  else if(floating)closePanel();
  else if(app.querySelector(".sales-sheet752"))action("sales-close752");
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
const visualForm=el=>el.closest?.(".create-model-form,.visual-edit-form");
function updateImagePreview(form){
 const frame=normalizeFrame(Object.fromEntries(new FormData(form)));
 const pane=form.querySelector("[data-preview-main]"),mini=form.querySelector("[data-preview-compact]");
 if(!pane||!mini)return;
 const primary=form._images?.main?.data||form.querySelector('[data-image-url="main"]')?.value;
 const sprite=form._images?.compact?.data||form.querySelector('[data-image-url="compact"]')?.value;
 const safe=v=>/^https:\/\/|^data:image\/webp;base64,/.test(String(v||""));
 // Cache original markup for edits and preserve a stored compact image if main changes.
 pane._original??=pane.innerHTML;mini._original??=mini.innerHTML;
 if(safe(primary))pane.innerHTML='<span class="vehicle-photo-frame custom-vehicle-frame"><img class="car-photo custom-model-photo" alt="Prévia" src="'+esc(primary)+'"></span>';
 else pane.innerHTML=pane._original;
 const setFrame=root=>{for(const node of [root,...root.querySelectorAll(".vehicle-photo-frame,.car-render")]){node.style.setProperty("--photo-zoom",String(frame.zoom/100));node.style.setProperty("--photo-x",frame.x+"%");node.style.setProperty("--photo-y",frame.y+"%");node.style.setProperty("--photo-fit",frame.fit);}};
 setFrame(pane);
 if(safe(sprite))mini.innerHTML='<span class="compact-car explicit-cutout"><img class="car-photo" alt="Prévia compacta" src="'+esc(sprite)+'"></span>';
 else if(form.elements.clearCompact?.checked||!mini._original.includes("explicit-cutout"))mini.innerHTML='<span class="compact-car automatic-cutout">'+pane.innerHTML+'</span>';
 else mini.innerHTML=mini._original;
 setFrame(mini);
 const studio=form.querySelector("[data-studio-preview]"),bg=getBackground(form.elements.background?.value);
 if(studio){const c=getItem(form.elements.model?.value),src=safe(sprite)?sprite:form.elements.clearCompact?.checked?null:c?.media?.compactImage;
  if(bg&&src){studio.innerHTML='<span class="studio-scene"><img class="studio-background" src="'+bg.file+'" alt=""><span class="studio-scene-subject">'+(src?'<img class="studio-subject" src="'+esc(src)+'" alt="Prévia do render">':mini.innerHTML)+'</span></span>';}
  else studio.innerHTML='<small>'+(bg?"Envie um render transparente para visualizar a composição.":"Escolha um cenário para visualizar a composição.")+'</small>';
 }
 const v=form.querySelector('[data-frame-value="zoom"]');if(v)v.textContent=frame.zoom+"%";
}
function filterAdminCars(){
 const q=document.querySelector("[data-admin-car-search]"),list=document.querySelector("[data-admin-vehicle-config-select]");if(!q||!list)return;
 const norm=v=>String(v||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
 const cat=document.querySelector("[data-admin-car-category]")?.value||"",state=document.querySelector("[data-admin-car-state]")?.value||"";
 const selected=list.value;list._options??=[...list.options].map(o=>o.cloneNode(true));const options=list._options.filter(o=>norm(o.text+" "+o.value).includes(norm(q.value))&&(!cat||o.dataset.category===cat)&&(!state||o.dataset.state===state));list.replaceChildren(...options.map(o=>o.cloneNode(true)));if(options.some(o=>o.value===selected))list.value=selected;else if(options.length)list.value=options[0].value;else list.add(new Option("Nenhum modelo encontrado",""));
}
document.addEventListener("click",e=>{const b=e.target.closest?.('[data-action="admin-add-stage"],[data-action="admin-remove-stage"]');if(!b)return;e.preventDefault();const list=b.closest("form")?.querySelector("[data-stage-list]");if(!list)return;b.closest("form").dataset.dirty="true";if(b.dataset.action==="admin-remove-stage"){b.closest("[data-event-stage]").remove();return;}const rows=[...list.querySelectorAll("[data-event-stage]")];if(rows.length>=12){notify("Até doze etapas por evento.",true);return;}const i=Math.max(-1,...rows.map(r=>Number(r.dataset.stageIndex)))+1;list.insertAdjacentHTML("beforeend",stageRow(i));});
function updateDeliverySelection753(f){const count=f.querySelectorAll('input[name="units"]:checked').length;const label=f.querySelector("[data-delivery-count753]");if(label)label.textContent=count+" selecionados";const submit=f.querySelector('button[value="selected"]');if(submit)submit.disabled=!count;}
document.addEventListener("input",e=>{
 if(e.target.matches?.("[data-admin-account-search753]")){const q=e.target.value.trim().toLowerCase();app.querySelectorAll("[data-admin-account753]").forEach(x=>x.hidden=!x.dataset.search.includes(q));}
 const deliveries=e.target.closest?.(".admin-deliveries753");if(deliveries){const q=deliveries.querySelector("[data-delivery-search753]").value.toLowerCase(),c=deliveries.querySelector("[data-delivery-category753]").value;deliveries.querySelectorAll("[data-delivery-row753]").forEach(x=>x.hidden=!(x.dataset.search.includes(q)&&(!c||x.dataset.category===c)));updateDeliverySelection753(deliveries);}
 if(e.target.matches?.("[data-admin-car-search]"))filterAdminCars();
 if(e.target.matches?.("[data-admin-stock-search],[data-admin-stock-category]")){const q=document.querySelector("[data-admin-stock-search]")?.value.toLowerCase()||"",c=document.querySelector("[data-admin-stock-category]")?.value||"";document.querySelectorAll("[data-admin-stock-unit]").forEach(x=>x.hidden=!(x.dataset.search.includes(q)&&(!c||x.dataset.category===c)));}
 const bulk=e.target.closest?.('[data-empire-op="bulk"]');if(bulk){
  const prices=[...bulk.querySelectorAll('input[name^="price"]')],totalInput=bulk.elements.total,bases=s.empire.bulk.models.map(id=>getItem(id).price),base=bases.reduce((a,b)=>a+b,0);
  if(e.target===totalInput){let remaining=Math.max(5,Math.min(Math.round(base*2.5),Math.round(Number(totalInput.value)||0)));prices.forEach((x,i)=>{const future=prices.slice(i+1),maxRest=future.reduce((n,v)=>n+Number(v.max),0),minRest=future.length;const value=Math.max(1,remaining-maxRest,Math.min(Number(x.max),remaining-minRest,i===prices.length-1?remaining:Math.round(Number(totalInput.value)*bases[i]/base)));x.value=value;remaining-=value;});}
  const total=prices.reduce((n,x)=>n+(Number(x.value)||0),0);if(e.target!==totalInput)totalInput.value=total;
  bulk.querySelector("[data-bulk-summary]").textContent="Valor total: "+BRL(total)+" · Chance estimada "+bulkChance752(total,base)+"%";
 }
 const dirty=e.target.closest?.(".create-model-form,.visual-edit-form,.announcement-form,.studio-category-form,.admin-form");if(dirty)dirty.dataset.dirty="true";
 const form=visualForm(e.target);if(form&&e.target.matches("[data-frame-control]"))updateImagePreview(form);
});
document.addEventListener("change",async e=>{
 const el=e.target;
 if(el.matches?.("[data-admin-car-category],[data-admin-car-state]")){filterAdminCars();return;}
 if(el.matches?.("[data-variant-enable]")){el.closest("form").querySelector("[data-variant-fields]").disabled=!el.checked;return;}
 if(el.matches?.("[data-notice-select],.announcement-form [data-studio-background]")){const preview=el.closest("form").querySelector("[data-notice-preview]"),c=getItem(el.closest("form").elements.modelId.value);if(preview){preview.hidden=!c;preview.innerHTML=c?sceneArt(c,el.closest("form").elements.background.value):"";}return;}const form=visualForm(el);if(!form)return;form.dataset.dirty="true";
 if(el.name==="segment"&&form.elements.background){form.elements.background.value=chooseBackground({segment:el.value}).id;updateImagePreview(form);return;}
 if(el.matches("[data-image-file]")){
  const kind=el.dataset.imageFile,file=el.files?.[0],status=form.querySelector("[data-image-status]"),submit=form.querySelector("button[type=submit]");
  form._images??={};delete form._images[kind];
  if(!file){updateImagePreview(form);return;}
  form._pending=(form._pending||0)+1;submit.disabled=true;status.textContent="Otimizando imagem…";
  try{const data=await optimizeVehicleImage(file,{compact:kind==="compact"});if(el.files?.[0]!==file)return;form._images[kind]={file,data};updateImagePreview(form);status.textContent="Imagem pronta · "+Math.round(data.length*.75/1024)+" KB";}
  catch(err){status.textContent=err.message;}
  finally{form._pending--;submit.disabled=form._pending>0;}
 }else if(el.matches("[data-image-url],[data-frame-control],[name=clearCompact],[name=resetImage],[data-studio-background],[name=layered]"))updateImagePreview(form);
});
document.addEventListener("submit", async (e) => {
  e.preventDefault();
  const form = e.target,
    data = new FormData(form);
  if(form.matches("[data-branch-transfer750]")){try{const r=await serverCommand("branchTransfer750",{branch:form.dataset.branch,direction:form.dataset.direction,ids:data.getAll("unit")},e.submitter);render(true);notify(r.count+" veículo(s) na fila · "+BRL(r.fee));}catch(err){notify(err.message,true);}return;}
  if(form.matches("[data-branch-capital751]")){try{await serverCommand("branchCapital751",{branch:form.dataset.branch,amount:data.get("amount")},e.submitter);render(true);notify("Capital transferido.");}catch(err){notify(err.message,true);}return;}
  if(form.matches("[data-career72]")){const button=e.submitter||form.querySelector("button[type=submit],button");if(button?.disabled)return;try{await serverCommand("career72",{...Object.fromEntries(data),op:form.dataset.career72},button);if(form.dataset.career72==="branch")closeModal();render(true);notify("Concluído!");}catch(err){notify(err.message,true);}return;}
 if(form.matches(".lot73-form")){try{await runExchange({operation:"auctionLot73",units:data.getAll("unit"),price:Number(data.get("price"))},e.submitter);}catch(err){notify(err.message,true);}return;}
 if(form.matches("[data-barn71-bid]")){try{await serverCommand("barn71",{op:"lotBid",amount:Number(data.get("amount"))},e.submitter);render(true);notify("Lance reservado.");}catch(err){notify(err.message,true);}return;}
 if(form.matches("[data-club72]")){try{await runExchange({operation:form.dataset.club72,...Object.fromEntries(data)},e.submitter);await loadClubs70();}catch(e){notify(e.message,true);}return;}
 if(form.matches("[data-club70-create]")){try{await runExchange({operation:"clubCreate70",name:data.get("name")},e.submitter);await loadClubs70();}catch(e){notify(e.message,true);}return;}
 if(form.matches("[data-buyer74]")){try{await serverCommand("buyerConfig74",{models:data.getAll("models").join(","),channels:data.getAll("channels").join(","),margin:data.get("margin"),enabled:data.get("enabled")||"false"},e.submitter);render(true);notify("Estratégia de aquisição salva.");}catch(e){notify(e.message,true);}return;}
 if(form.matches("[data-supplier-contract910]")){try{await serverCommand("supplierContract910",{...Object.fromEntries(data)},e.submitter);render(true);notify("Contrato de fornecimento ativo.");}catch(err){notify(err.message,true);}return;}
 if(form.matches("[data-cart762]")){try{const rows=[...data].filter(([id])=>!id.startsWith("__")).map(([id,quantity])=>({id,quantity:Number(quantity)})).filter(x=>x.quantity>0);if(!rows.length){batchCart762().clear();closeModal();return;}const result=await serverCommand("buyBatch762",{items:rows,partial:data.get("__partial801")==="true",payment:data.get("__payment910")||"cash",transport:data.get("__transport910")||"log",insurance:data.get("__insurance910")==="true",express:data.get("__express910")==="true"},e.submitter);const cart=batchCart762();cart.clear();for(const row of result?.rows||[])if(row.requested>row.count)cart.set(row.id,row.requested-row.count);closeModal();render(true);notify(typeof result==="number"?"Lote adquirido e entregas agendadas.":result.count+"/"+result.requested+" veículos adquiridos. Restantes mantidos no carrinho.");}catch(err){notify(err.message,true);}return;}
 if(form.matches("[data-empire-op]")){let lotKey902=null;try{const id=data.get("id"),draft=form.dataset.empireOp==="lot900"?currentDraft902(id):null;if(draft){const key=draftKey902(id);if(commits902.has(key))return;lotKey902=key;commits902.add(key);await serverCommand("negotiate",{id,amount:Number(data.get("amount")),...draftArgs902(draft)},e.submitter);drafts902.delete(key);}else await serverCommand("empire",{...Object.fromEntries(data),op:form.dataset.empireOp},e.submitter);if(["avatar","bulk","lot900"].includes(form.dataset.empireOp))closeModal();if(form.dataset.empireOp==="lot900"){cockpitDeal760=null;notify("Venda do lote concluída!");}render(true);}catch(err){if(lotKey902&&/proposta ou o estoque mudou|Proposta indisponível|Reúna todos|estoque do lote mudou/.test(err.message)){drafts902.delete(lotKey902);cockpitDeal760=null;closeModal();render(true);}notify(err.message,true);}finally{if(lotKey902)commits902.delete(lotKey902);}return;}
  if(form.matches(".filter-form")){
    const scope=form.closest("[data-filter-scope]").dataset.filterScope;updateFilters(scope,Object.fromEntries(data));
    closeListFilters(scope);render();listStart(scope);return;
  }
  if(form.id==="auth-reset914"){
   if(busy)return;busy=true;const submit=form.querySelector("[type=submit]");submit.disabled=true;
   try{await storage.resetPassword(String(data.get("email")));form.querySelector("#auth-status").textContent="Se o e-mail estiver habilitado para recuperação, o link será enviado. Confira a caixa de entrada e o spam.";}
   catch(e){form.querySelector("#auth-status").textContent=authError(e);}
   finally{busy=false;submit.disabled=false;}return;
  }
  if (form.id === "auth-form") {
    if (busy) return;
    busy = true;
    const submit = form.querySelector("[type=submit]");
    submit.disabled = true;
    try {
      const result=form.dataset.type==="register"?await storage.register(String(data.get("email")),String(data.get("password")),String(data.get("name"))):await storage.login(String(data.get("email")),String(data.get("password")));
      if(!result.maintenance){acceptServer(result);removeGuest();}startWatch();
      stage = result.maintenance?"maintenance":"game";
      page = "sales";
      closeModal();
      render();
      notify("Conta conectada.");
    } catch (err) {
      if(storage.user&&err.gameAccess914){accessRecovery914(err);}
      else {const status=$("#auth-status");if(status)status.textContent=authError(err);notify(authError(err),true);}
    } finally {
      busy = false;
      submit.disabled = false;
    }
    return;
  }
  if(form.matches(".admin-form")){const submit=e.submitter||form.querySelector("button[type=submit],button");if(submit?.disabled)return;if(submit)submit.disabled=true;try{let a=Object.fromEntries(data);a.operation=form.dataset.adminOperation;if(a.operation==="editMilestone763"||a.operation==="eventStudio913"&&a.kind==="milestones"&&a.action==="edit")a.scope=combinedScope764(a);if(a.operation==="adminCompleteDeliveries753"){a.mode=e.submitter?.value||"selected";a.units=data.getAll("units");if(a.mode==="selected"&&!a.units.length){notify("Selecione pelo menos um veículo.",true);return;}if(a.mode!=="selected"&&!confirm(a.mode==="network"?"Concluir as entregas de toda a rede desta conta?":"Concluir todas as entregas desta garagem?"))return;}if(["createVehicle","vehicleMedia"].includes(a.operation)){for(const [kind,key] of [["main","image"],["compact","compactImage"]]){const file=form.querySelector('[data-image-file="'+kind+'"]')?.files?.[0];if(file)a[key]=form._images?.[kind]?.file===file?form._images[kind].data:await optimizeVehicleImage(file,{compact:kind==="compact"});}if(a.operation==="createVehicle"&&a.addVariant){
 for(const [name,key,compact] of [["variantFile","variant_image",false],["variantCompactFile","variant_compactImage",true]]){const file=form.elements[name]?.files?.[0];if(file)a[key]=await optimizeVehicleImage(file,{compact});}
 delete a.variantFile;delete a.variantCompactFile;
 }if(a.operation==="vehicleMedia"){a.layered=form.elements.layered.checked;if(a.clearCompact)a.layered=false;}delete a.uid;}if(a.operation==="maintenance"&&a.enabled==="false"&&!window.confirm("Liberar o Garagem 44K para todos os jogadores?"))return;if(["removeCar","adminSalvageRemove","revokeVip"].includes(a.operation)&&!window.confirm("Confirmar alteração destrutiva na conta?"))return;if(a.operation==="deleteSegment"&&!window.confirm("Excluir a categoria e reclassificar seus veículos?"))return;if(form.matches(".event-editor742")||["event","editEvent"].includes(a.operation))a=B.serializeEvent742(form,a);if(e.submitter?.dataset.saveTemplate751==="true"){a.operation="saveEventTemplate751";a.templateId751=form.dataset.templateId751||"";}if(a.operation==="setRole")a.role=a.role||null;if(a.operation==="adminTimerBatch769"){a.uids=data.getAll("uids");if(!a.uids.length)throw Error("Selecione as contas.");if(!window.confirm("Antecipar os serviços pagos selecionados em "+a.uids.length+" contas?"))return;}if(a.operation==="adminMarketAdvance769"&&!window.confirm("Avançar a rodada global? Só será possível sem acionistas."))return;if(a.operation==="adminAuctionSchedule769"&&!window.confirm("Alterar horários da Casa de Leilões para todos os jogadores?"))return;const r=await runAdmin(a);if(a.operation==="eventStudio913"&&r?.eventStudio913)showEventStudio913(r.eventStudio913);else closeModal();}catch(err){notify(err.message,true);}finally{if(submit)submit.disabled=false;}return;}
  if(form.matches(".exchange-form")){try{const a=Object.fromEntries(data);a.operation=form.dataset.operation;a.price=a.price?Number(a.price):0;await runExchange(a,e.submitter);}catch(err){notify(err.message,true);}return;}
  if(form.id==="ad-budget903"){try{await serverCommand("adControl903",{id:form.dataset.id,op:"budget",budget:Number(data.get("budget"))},e.submitter);closeModal();render(true);}catch(err){notify(err.message,true);}return;}
  if((storage.user||training755())&&["ad-form","redeem-form","chat-form","rename-form"].includes(form.id)){
   try{if(form.id==="ad-form"){selectedChat=await serverCommand("ad",{id:form.dataset.id,plan:data.get("plan"),asking:Number(data.get("asking")),reach:Number(data.get("reach")),target:data.get("target")||"all"},e.submitter);connectTab=selectedChat?"messages":"ads";closeModal();go("chat");}
   else if(form.id==="redeem-form"){await serverCommand("redeem",{amount:Number(data.get("amount"))},e.submitter);closeModal();render();}
   else if(form.id==="chat-form"){await serverCommand("chat",{id:selectedChat||s.chat[0]?.id,text:data.get("message")},e.submitter);render(true);}
   else {await serverCommand("rename",{name:data.get("name")},e.submitter);closeModal();render();}
   }catch(err){notify(err.message,true);}return;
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
  if (s && !storage.user) save();
});
async function boot(){
 applyCatalog(gameNow());
 try{await storage.init();if(storage.user){const r=await storage.enter();acceptServer(r);stage=r.maintenance?"maintenance":"game";startWatch();}else if(storage.blocked()){stage="maintenance";}else if(localGuest()){s=localGuest();stage="game";if(!s.tutorialComplete)applyGuidePage();}render();}
 catch(e){
   if(storage.user){accessRecovery914(e);return;}
   s=localGuest();stage=s?"game":"landing";if(s&&!s.tutorialComplete)applyGuidePage();render();notify(authError(e),true);
 }
}
document.addEventListener("change",e=>{if(e.target.matches("[data-view770]")){const key=e.target.dataset.view770,tab=e.target.value;if(key==="event")go("events",tab);else if(key==="auction"){go("auctions",tab);}return;}if(e.target.matches("[data-workshop-unit761]")){workshopSelected761=e.target.value;render();}});
boot();
let visibilitySignature="",lastVisibilityCheck=0;
let lastMarketBucket=-1;
let deadlineIndex806={},poundIndex806={};
setInterval(()=>{
 if(storage.user&&stage==="game"&&!document.hidden&&!serverBusy&&!swipeActive&&!pointerHeld&&!interacting()&&!modalRoot.firstChild&&gameNow()-lastVisibilityCheck>=5000){
  const now=gameNow(),screen=floating||page;lastVisibilityCheck=now;
  if(["market","auctions"].includes(screen)){
   const bucket=Math.floor(now/(screen==="auctions"?10000:60000));
   const sig=screen+":"+bucket;
   if(sig!==visibilitySignature){visibilitySignature=sig;if(screen==="market")applyCatalog(now,storage.world.catalog||{},true);scheduleWatchRender();}
  }else if(["salvage","events","mail","profile"].includes(screen)){
   const sig=screen+":"+Math.floor(now/60000)+":"+contractCycle(now)+":"+barnSlot(now)+":"+lotSlot(now);
   if(sig!==visibilitySignature){visibilitySignature=sig;scheduleWatchRender();}
  }else visibilitySignature=screen;
 }
 if(document.hidden){if(storage.user&&stage==="game"&&s&&devicePermission757()==="granted")refreshNotices756();return;}
 const now=gameNow();lotteryTick767(now);governanceTick767(now);if(page==="events"||page==="bank"&&bankTab767==="exchange"||floating==="events")refreshExchange762();if(!swipeActive)document.querySelectorAll("[data-countdown]").forEach(x=>{const closed=x.closest("details:not([open])");if(closed&&!x.closest("summary")||x.closest("[inert]"))return;const value=x.dataset.countdownFormat==="short"?shortQuota744(Number(x.dataset.countdown)-now):clock(Number(x.dataset.countdown)-now);if(x.textContent!==value)x.textContent=value;});
 if(storage.user&&stage==="game"&&s&&!swipeActive&&!pointerHeld){refreshQuotaPanel744(app,s,now);refreshNotices756();}
 if(watchDirty&&allowWatchRender())scheduleWatchRender();
 if(storage.user&&stage==="game"&&!document.hidden&&!serverBusy&&!backgroundOperation&&!swipeActive&&!pointerHeld&&!interacting()&&now>=nextSyncAttempt){
  const auctionWindow=auctionWindow762(now,s.auctionSchedule769),minute=Math.floor(now/60000);if(poundIndex806.state!==s||poundIndex806.minute!==minute){poundIndex806={state:s,minute,due:auctionWindow.open&&now+600000<=auctionWindow.next&&(s.inventory||[]).some(u=>detranAuctionEligible762(s,u,now))};}const poundDue=poundIndex806.due&&now-lastSync>=60000;
  const passive=storage.lastPassiveSync||lastSync;
  if(deadlineIndex806.state!==s||deadlineIndex806.world!==storage.world||deadlineIndex806.last!==lastSync||deadlineIndex806.passive!==passive){
   deadlineIndex806={state:s,world:storage.world,last:lastSync,passive,next:nextDeadline806(s,storage.world,cars,lastSync,passive,now)};
  }
  const due=poundDue||reservationsDirty||now>=deadlineIndex806.next;
  if(due)requestSync();
 }

},1000);

// Exportação da arte original inteira. Para atlas, isola apenas a célula do modelo.
function studioSource(form){
 const item=getItem(form.elements.model?.value),primary=form.elements.image?.value;
 const file=form.querySelector('[data-image-file="main"]')?.files?.[0];
 const atlas=!file&&!primary?item?.media?.render:null;
 const source=primary||atlas?.file||item?.media?.local||item?.media?.image;
 if(!file&&!source)throw Error("Selecione uma imagem principal.");
 return {source,atlas,file};
}
function downloadData(data,name){const a=document.createElement("a");a.href=data;a.download=name;a.click();}
document.addEventListener("click",async e=>{
 const b=e.target.closest?.('[data-studio-download="original"]');if(!b)return;
 const form=visualForm(b);if(!form||storage.role!=="admin")return;
 e.preventDefault();const status=form.querySelector("[data-image-status]");b.disabled=true;
 try{
  const name=getItem(form.elements.model?.value)?.model||"modelo";
  const {source,atlas,file}=studioSource(form);
  if(file){const url=URL.createObjectURL(file);downloadData(url,file.name);setTimeout(()=>URL.revokeObjectURL(url),60000);}
  else if(atlas){const canvas=await originalCanvas(source,atlas,Number.MAX_SAFE_INTEGER);downloadData(canvas.toDataURL("image/png"),name+"-original.png");}
  else {const response=await fetch(source);if(!response.ok)throw Error("Fonte indisponível.");const blob=await response.blob(),url=URL.createObjectURL(blob),ext=blob.type.split("/")[1]?.replace("jpeg","jpg")||"webp";downloadData(url,name+"-original."+ext);setTimeout(()=>URL.revokeObjectURL(url),60000);}
  status.textContent="Arte original preparada, sem recorte.";
 }catch(err){status.textContent="Não foi possível baixar diretamente. Abra a URL original e salve a imagem, se a origem bloquear downloads.";try{const {source}=studioSource(form);if(/^https:\/\//.test(source||"")){const a=document.createElement("a");a.href=source;a.target="_blank";a.rel="noopener";a.textContent=" Abrir imagem original ↗";status.append(a);}}catch{}}
 finally{b.disabled=false;}
});

// Separate backdrop; nested purchase/confirmation dialogs stay above the floating panel.
panelRoot.addEventListener("click",e=>{if(e.target.classList.contains("floating-backdrop"))closePanel();});

initPWA();

function authError(e,loading=false){
 const c=String(e?.code||"");
 if(["auth/invalid-credential","auth/wrong-password","auth/user-not-found","auth/invalid-login-credentials"].includes(c))return "O Firebase não aceitou as credenciais. Confira o e-mail e a senha, use o provedor original da conta ou recupere a senha.";
 if(c.includes("permission-denied"))return "O servidor recusou o acesso aos dados da garagem. Confira as regras do Firestore e a disponibilidade do jogo.";
 if(c.includes("network-request-failed")||c.includes("unavailable")||c.includes("deadline-exceeded"))return "Não foi possível conectar ao servidor. Verifique a internet e tente novamente.";
 if(c.includes("too-many-requests")||c.includes("resource-exhausted"))return "O servidor limitou temporariamente as solicitações. Aguarde um pouco antes de tentar novamente.";
 if(c.includes("user-disabled"))return "Esta conta está desativada. Contate a administração.";
 if(c.includes("operation-not-allowed"))return "Este método de login não está habilitado no Firebase Authentication.";
 if(c.includes("email-already-in-use"))return "Já existe uma conta com este e-mail. Entre pelo método original.";
 if(c.includes("popup-closed")||c.includes("cancelled-popup"))return "A janela Google foi fechada. Tente novamente.";
 if(c.includes("popup-blocked"))return "O navegador bloqueou a janela Google. Permita janelas pop-up ou use o e-mail cadastrado.";
 return String(e?.message||(loading?"Não foi possível carregar os dados.":"Não foi possível conectar. Tente novamente."));
}
let saleAudio;
function moneyNotice(value,cmd,spend=false){const names={localBatch806:"Operações agrupadas",buy:"Compra de veículo",bid:"Lance reservado",empire:"Operação da concessionária",repair:"Oficina",claimReward:"Recompensa",purchasePack:"Pacote"};const el=document.createElement("div");el.className="sale-celebration "+(spend?"spend":"gain");el.innerHTML='<b>'+(spend?"− ":"+ ")+BRL(value)+'</b><span>'+esc(names[cmd]||"Movimentação do caixa")+'</span>';document.body.append(el);setTimeout(()=>el.remove(),3000);effectSound(false);}
function effectSound(engine=false){try{saleAudio??=new (window.AudioContext||window.webkitAudioContext)();saleAudio.resume();const a=saleAudio,o=a.createOscillator(),g=a.createGain(),now=a.currentTime;o.type=engine?"sawtooth":"triangle";o.frequency.setValueAtTime(engine?65:700,now);o.frequency.exponentialRampToValueAtTime(engine?160:1450,now+.18);g.gain.setValueAtTime(.0001,now);g.gain.exponentialRampToValueAtTime(.035,now+.04);g.gain.exponentialRampToValueAtTime(.0001,now+.35);o.connect(g).connect(a.destination);o.start(now);o.stop(now+.36);}catch{}}
function deliveryNotice(units){if(!storage.user)return;refreshNotices756(true);const n=noticeSession756();if(n?.state.prefs.delivery===false)return;/* Delivery IDs are deduplicated by collectNotices756. */}
function rewardReceipt(ids){const totals={},models={};for(const id of ids){const r=E.rewardFor(Number(id.slice(1)),id[0]==="p",s);for(const k of ["cash","pistons","fragments","tuningParts","ipvaTokens","superTokens","megaphones"])if(r[k])totals[k]=(totals[k]||0)+r[k];for(const k of ["carId","collectibleId"])if(r[k])models[r[k]]=(models[r[k]]||0)+1;}const items=Object.entries(totals).map(([k,n])=>{const names={cash:["cash","Dinheiro"],pistons:["pistons","Pistões"],fragments:["fragment","Fragmentos"],tuningParts:["tuning","Peças"],ipvaTokens:["ipva","IPVA pago"],superTokens:["super","Super venda"],megaphones:["pistons","Megafones"]},a=names[k];return '<article><img src="assets/reward-'+a[0]+'.webp" alt=""><strong>'+(k==="cash"?BRL(n):num(n))+" "+a[1]+'</strong></article>';}).concat(Object.entries(models).map(([id,n])=>'<article>'+img(getItem(id))+'<strong>×'+n+" "+esc(getItem(id)?.model)+'</strong></article>'));showModal("Recompensas conquistadas",'<div class="reward-receipt">'+items.join("")+'</div>'+btn("Continuar","modal-close","","primary"));}
function saleCelebration(c){const amount=c.received||c.offer||0,profit=c.financedTotal760?c.projectedProfit760:c.realizedProfit||0;const el=document.createElement("div");el.className="sale-celebration "+(profit<0?"loss":"gain");el.innerHTML='<b>💵 '+BRL(amount)+'</b><span>'+(c.financedTotal760?"Lucro projetado · ":profit<0?"Prejuízo ":"Lucro ")+BRL(profit)+'</span>'+(c.workshopStage761?'<small>Stage '+c.workshopStage761+' · cliente retira na oficina</small>':"");document.body.append(el);setTimeout(()=>el.remove(),5000);
 try{saleAudio??=new (window.AudioContext||window.webkitAudioContext)();saleAudio.resume();const a=saleAudio,now=a.currentTime;for(let i=0;i<3;i++){const o=a.createOscillator(),g=a.createGain();o.type="triangle";o.frequency.value=[800,1100,1550][i];g.gain.setValueAtTime(.0001,now+i*.055);g.gain.exponentialRampToValueAtTime(.065,now+i*.055+.015);g.gain.exponentialRampToValueAtTime(.0001,now+i*.055+.18);o.connect(g).connect(a.destination);o.start(now+i*.055);o.stop(now+i*.055+.2);}}catch{}
}
let lastBroadcastId="",broadcastInitialized=false;
function showBroadcast(rows){if(!rows?.length)return;const x=rows[0];if(!broadcastInitialized){broadcastInitialized=true;lastBroadcastId=x.id;if(gameNow()-x.at>60000)return;}else if(x.id===lastBroadcastId)return;lastBroadcastId=x.id;
 document.querySelector(".broadcast-pop")?.remove();const el=document.createElement("aside");el.className="broadcast-pop";el.setAttribute("role","status");el.innerHTML='<div class="broadcast-heading">'+playerAvatar(x.avatar,x.name)+'<div><small>Megafone</small><strong>'+esc(x.name)+'</strong></div></div><p>'+esc(x.text)+'</p><div class="broadcast-actions">'+btn("Contatar","broadcast-contact",'data-id="'+esc(x.id)+'"',"primary")+btn("Fechar","dismiss-broadcast","","outline")+'</div>';document.body.append(el);setTimeout(()=>el.remove(),5000);
}

// Navegação horizontal móvel independente dos cartões e controles. Tanto
// Pointer Events quanto Touch Events usam a mesma máquina de estados.
installMenuScrolling771(document);
let navGesture=null;
const ignoreGesture=target=>!target?.closest||target.closest("#swipe-card,.swipe-stage,button,a,input,select,textarea,summary,[contenteditable],.tabs,.hud-navigation770 nav,.stock-tabs770,.view-mode770,.vehicle-flip-card,.deal-desk,.filter-form,.table-wrap,.admin-form,.studio-body,.mission-board,.broadcast-pop")||document.querySelector(".menu-open,.sales-overlay752")||modalRoot.firstChild;
function navStart(target,x,y,id,type){
 if(!s?.tutorialComplete||stage!=="game"||!target?.closest(".workspace")||ignoreGesture(target))return;
 if(navGesture)return;
 navGesture={id,type,x,y,lastX:x,lastY:y,t:performance.now(),screen:floating||page,axis:null};interactionUntil=gameNow()+2000;
}
function navMove(x,y){
 const g=navGesture;if(!g)return;g.lastX=x;g.lastY=y;
 const dx=x-g.x,dy=y-g.y;
 if(!g.axis&&Math.max(Math.abs(dx),Math.abs(dy))>10)g.axis=Math.abs(dx)>Math.abs(dy)*1.35?"x":"y";
 if(g.axis==="y"){navGesture=null;return false;}interactionUntil=gameNow()+2000;return g.axis==="x";
}
function navFinish(x,y){
 const g=navGesture;navGesture=null;interactionUntil=gameNow()+220;
 if(!g||!s||g.screen!==(floating||page)||g.axis==="y")return;
 const dx=x-g.x,dy=y-g.y;
 if(Math.abs(dx)<65||Math.abs(dx)<Math.abs(dy)*1.5||performance.now()-g.t>2500)return;
 const ids=[...app.querySelectorAll(".sidebar .nav-item[data-page]")].flatMap(b=>b.dataset.page==="sales"?["sales","chat"]:b.dataset.page==="store"?["stock","store"]:[b.dataset.page]).filter(id=>!["admin","staff","bills"].includes(id)&&featureUnlocked(s,id==="chat"?"connect":id));
 const i=ids.indexOf(g.screen),next=ids[i+(dx<0?1:-1)];if(i<0||!next)return;
 if(next==="market"){marketTab="all";marketFilters={};marketFavorites=false;marketQuery="";}
 go(next);
}
document.addEventListener("pointerdown",e=>{if(e.pointerType==="touch"&&e.isPrimary)navStart(e.target,e.clientX,e.clientY,e.pointerId,"pointer");},{capture:true,passive:true});
document.addEventListener("pointermove",e=>{const g=navGesture;if(g?.type==="pointer"&&g.id===e.pointerId)navMove(e.clientX,e.clientY);},{capture:true,passive:true});
document.addEventListener("pointerup",e=>{const g=navGesture;if(g?.type==="pointer"&&g.id===e.pointerId)navFinish(e.clientX,e.clientY);},{capture:true,passive:true});
document.addEventListener("pointercancel",e=>{const g=navGesture;if(g?.type==="pointer"&&g.id===e.pointerId&&g.axis==="y")navGesture=null;},{capture:true,passive:true});
document.addEventListener("touchstart",e=>{
 if(e.touches.length!==1){navGesture=null;return;}const t=e.touches[0];navStart(e.target,t.clientX,t.clientY,t.identifier,"touch");
},{capture:true,passive:true});
document.addEventListener("touchmove",e=>{
 if(!navGesture)return;if(e.touches.length!==1){navGesture=null;return;}
 const t=e.touches[0];if(navMove(t.clientX,t.clientY)&&e.cancelable)e.preventDefault();
},{capture:true,passive:false});
document.addEventListener("touchcancel",()=>{const g=navGesture;if(g?.axis==="x")navFinish(g.lastX,g.lastY);else navGesture=null;},{capture:true,passive:true});
document.addEventListener("touchend",e=>{if(navGesture&&e.changedTouches.length){const t=e.changedTouches[0];navFinish(t.clientX,t.clientY);}},{capture:true,passive:true});

document.addEventListener("input",e=>{const f=e.target.closest?.(".event-editor742");if(f)updateSchedulePreview744(f);});
document.addEventListener("change",e=>{const f=e.target.closest?.(".event-editor742");if(f)updateSchedulePreview744(f);});



function noticeSession756(){
 const uid=storage.user?.uid,branch=s?.branchId750||"";if(!uid||!s?.tutorialComplete||stage!=="game"){noticeCache756=null;return null;}
 if(!noticeCache756||noticeCache756.uid!==uid||noticeCache756.branch!==branch){noticeCache756={uid,branch,state:readNoticeState756(localStorage,uid,branch)};noticeLast756=0;}
 return noticeCache756;
}
function refreshNotices756(force=false){
 const n=noticeSession756();if(!n)return;
 const now=gameNow();
 const quota={sales:quotaNotice756(s,"physical:sale",now).used,buys:quotaNotice756(s,"physical:purchase",now).used};
 const dueCargo=document.hidden?(s.transportTrips||[]).filter(t=>!t.delivered&&t.arrival<=now).flatMap(t=>(t.cargo||[]).filter(x=>!x.toDetran)):[];
 const deliverySet=new Set([...(s.deliveryUnread||[]),...dueCargo.map(x=>x.unit.id)]),seen=new Set(n.state.data.seen||[]);
 const changedQuota=Object.keys(quota).some(k=>quota[k]!==n.state.data.quota?.[k]);
 if(force||now-noticeLast756>=15000||changedQuota||[...deliverySet].some(id=>!seen.has("delivery:"+id))){
  noticeLast756=now;
  const snapshot={deliveries:[...s.inventory.filter(u=>deliverySet.has(u.id)).map(u=>({id:u.id,title:(getItem(u.modelId)?.model||"Veículo")+" entregue à garagem"})),...dueCargo.map(x=>({id:x.unit.id,title:(getItem(x.unit.modelId)?.model||"Veículo")+" chegou ao horário de entrega · abra o jogo para confirmar"}))],
   quota,
   launches:cars.filter(c=>c.releaseAt&&c.releaseAt>n.state.data.at&&c.releaseAt<=now&&!c.variantHidden).map(c=>({id:c.id,at:c.releaseAt,title:c.brand+" "+c.model+" chegou ao catálogo"})),
   events:E.eventList(s,now).filter(e=>e.start<=now&&e.end>now&&!e.disabled74).map(e=>({id:e.id,title:"Novo evento: "+e.title})),
   mail:unreadMail(storage.world,s)};
  const result=collectNotices756(n.state.data,n.state.prefs,snapshot,now);
  n.state.data=result.data;saveNoticeState756(localStorage,n.uid,n.branch,n.state);
  if(result.fresh.length)void deviceNotify757(result.fresh);
 }
 const count=n.state.data.items.filter(x=>!x.read).length;
 for(const el of app.querySelectorAll("[data-notice-count756]")){el.hidden=!count;el.textContent=count>99?"99+":String(count);}
}
function openNotices756(){
 const n=noticeSession756();if(!n)return;const expanded=!!modalRoot.querySelector(".notice-center756 details[open]");refreshNotices756(true);
 const prefs=Object.entries(NOTICE_TYPES756).map(([id,label])=>'<button type="button" class="btn outline notice-pref756" data-action="notice-pref756" data-id="'+id+'" aria-pressed="'+(n.state.prefs[id]!==false)+'"><span>'+esc(label)+'</span><b>'+(n.state.prefs[id]===false?"Desativado":"Ativado")+'</b></button>').join("");
 const list=n.state.data.items.map(x=>'<div class="notice-item756'+(x.read?"":" unread756")+'"><b>'+esc(x.title)+'</b><small>'+new Date(x.at).toLocaleString("pt-BR",{timeZone:"America/Sao_Paulo"})+'</small></div>').join("");
 const permission=devicePermission757(),device='<div class="device-settings757"><b>Alertas no dispositivo</b><p>'+({granted:"Permissão concedida. Os alertas são enviados enquanto o jogo estiver em execução.",denied:"Permissão bloqueada. Altere nas configurações do navegador.",default:"Autorize para receber notificações reais do sistema.",unsupported:"Este navegador não permite alertas deste tipo. No iPhone, instale o aplicativo na tela inicial."}[permission]||"")+"</p>"+(permission==="default"?btn("Permitir notificações do dispositivo","device-enable757","","primary"):"")+"</div>";
 showModal("Notificações",'<div class="notice-center756">'+device+'<details'+(expanded?" open":"")+'><summary>Preferências de alertas</summary>'+prefs+'</details>'+btn("Marcar todas como lidas","notice-read756","","outline")+'<div class="notice-list756">'+(list||'<p>Nenhuma notificação por enquanto.</p>')+'</div></div>',"notices756");
}

document.addEventListener("input",e=>{if(e.target.matches("[data-share-quantity766],[data-share-range766]"))syncShareOrder766(e.target);});

function refreshMedia903(e){const form=e.target.closest?.("#ad-form.media903-form");if(!form)return;const d=new FormData(form),u=s.inventory.find(x=>x.id===form.dataset.id);if(!u)return;form.querySelector("[data-custom903]").hidden=d.get("plan")!=="custom";form.querySelector("[data-ad-preview903]").innerHTML=adPreview903(s,u,d.get("plan"),Number(d.get("asking")),Number(d.get("reach")),d.get("target"));}
document.addEventListener("input",refreshMedia903);document.addEventListener("change",refreshMedia903);

 document.addEventListener("input",e=>{if(e.target.closest?.("[data-supplier910]"))updatePurchase910(s,e.target);if(e.target.matches?.("[data-search910]")){const value=e.target.value,pos=e.target.selectionStart;clearTimeout(searchTimer910);searchTimer910=setTimeout(()=>{marketFilters={...marketFilters,query:value};marketPage=1;render();const el=app.querySelector("[data-search910]");if(el){el.focus();el.setSelectionRange(pos,pos);}},160);}});
 document.addEventListener("change",e=>{if(e.target.closest?.("[data-supplier910]"))updatePurchase910(s,e.target);});

let searchTimer910;
