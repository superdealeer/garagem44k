import {isLead913,advanceLeads913,advanceLead913,touchLead913,negotiationLimit913,trimChats913} from "./systems/sales/leads913.js";
import {advanceSupplierContracts910,noteSupplierContract910} from "./systems/suppliers/contracts910.js";
import {addAffinity910,config910,quote910,supplierChannel910} from "./systems/suppliers/policy910.js";
import {channels903,adQuote903,advanceAd903,closeAd903,adProfile903,factor903} from "./systems/sales/marketing903.js";
import {modernSale901,modifiersConfig901} from "./systems/sales/modifier-policy901.js";
import {quoteCommercial901} from "./systems/sales/settlement901.js";
import {priceForProbability901} from "./negotiation.js";
import {config900} from "./systems/sales/config900.js";
import {enabled900,makeProposal900,fill900,reject900,migrate900,success900,lotUnits900,price900} from "./systems/sales/motor900.js";
import {bankTransfer900,bankVolume900,salesFees900,postFees900} from "./systems/bank/account900.js";
import {gameNow} from "./server-clock806.js";
import {collectionsFor} from "./vehicle-taxonomy804.js";
import {retiredTestAnnouncement771} from "./announcements.js";
import {localSystemPaused} from "./systems/registry.js";
import {MAINTENANCE_MS} from "./systems/scheduler.js";
import {dealerFinanceQuote762,dealerLoan762} from "./dealer-credit762.js";
import {noteService762,discount762,bankPayment762,ownership762,workshopTime767} from "./exchange762.js";
import {staffCanRole762} from "./staff-management.js";
import {paintOptions74} from "./variants74.js";
import {tradeCompatible762,customerCompatible762} from "./customer762.js";
import {financeConfig} from "./final-2026.js";
import {applyCommercial761} from "./negotiation.js";
import {detranOffer762} from "./detran762.js";
import {offerQuote761,soldWorkshop761,offerServices762} from "./workshop761.js";
import {passBenefit753} from "./carpass753.js";
import {xpForLevel} from "./progression.js";
import {preserveCareer750,missionXp750} from "./progression.js";
import {consumeQuota743} from "./quota743.js";
import {tuningPreference74} from "./negotiation.js";
import {restrictedAuction,activePlayerListing,requireAuctionWindow762,auctionWindow762} from "./house73.js";
import {career72,advance72,customer72,noteClient72,count72,SPECIALTIES72} from "./career72.js";
import {stamp72,log72,historyValue72,transfer72} from "./identity72.js";
import {settleBarn} from "./barn71.js";
import {supplierPrice,exclusiveBrand760} from "./contracts71.js";
import {advance70,trackSale70,loyalCustomer70,partnerBoost70,noteUnit70} from "./expansion70.js";
import {rank64Add,rank64Max,rank64Min} from "./rank64.js";
import {vehicleValue,financeBonus,missionEligible,garageCount} from "./official-2026.js";
import {staffHireBlock,staffWage,staffEfficiency,salesTeam,staffSalePrice} from "./staff-management.js";
import {completeSalvage} from "./salvage.js";
import {segmentOf,transmissionOf,accelerationSeconds} from "./vehicle-traits.js";
import {eventOnly,processAdminEvents} from "./admin-events.js";
import {empireState,advanceEmpire,empireNet,availableUnit,noteSpecialty,createReceivable,staffActive,staffAllows,staffCanHandle,historyFor,npcActualCondition,addExpense,localMail,financeQuote} from "./empire.js";
import {licensing} from "./vehicle-groups.js";
import {requiresDelivery,supplierDelivery760,deliveryQuote,auctionQuote,auctionFee,inTransit,transitCount,queueCount,queueLimit762,enqueueDelivery,advanceTransport,routeCount804,routeLimit804,logChannel804} from "./transport.js";
import {variantLocked} from "./variants.js";
import {vipDaily,activateVIP,advanceGarage,requireAvailableUnit,consumeFragments,grantFragments,exchangeFragments,installTuning} from "./garage-evolution.js";
import { processLaunchEvents } from "./launches.js";
/* Motor de simulação independente da interface. Funções de domínio validam cada
   operação; o adapter de persistência salva somente após a operação completar.
   Executado no navegador na edição Spark; o estado autenticado é persistido no Firestore. */
import {
  cars,
  regularCars,
  collectibles,
  getItem,
  npcNames,
  staffCatalog,
  packs, leagueNames, deliveryPack, packageActive,
} from "./catalog.js";
import { MARCH_RELEASE } from "./march.js";
import { careerLevel, xpMultiplier, techBonus, salesBonus, riskReduction, finishResearch, requireFeature, rewardMultiplier, featureUnlocked } from "./progression.js";
import { activeVIP, purchaseBlock, availableAt, requiredLevel, auctionNPCAllowed, EARLY_RELEASE, DAY } from "./season.js";
import { refreshLimits, ensureQuota, noteBuy, noteSale, betaEvents, updateEventBaselines, rankingScore, dayKey, metricValue,quotaLimit } from "./beta.js";
import { chance, requestFor, quoteBasis, compatibleUnits, selectUnit, selectedStock, modelBonus, modelBonusPercent, preferredModelId, IPVA_COST, tradeCredit, offerTrade, saleSettlement, negotiationBounds, priceForChance,dealProbability760,financeTerms760,sameFinanceTerms760 } from "./negotiation.js";
export { chance, requestFor, compatibleUnits, quoteFor, profileFor, negotiationMetrics, selectedStock, matchesRequest, preferredModelId, modelBonus, modelBonusPercent, IPVA_COST, IPVA_BONUS } from "./negotiation.js";
export const VERSION = 4;
export const REWARD_PAGES = 500,
  REWARD_PER_PAGE = 5,
  MAX_REWARD_LEVEL = REWARD_PAGES * REWARD_PER_PAGE;
export const clamp = (n, a, b) => Math.min(b, Math.max(a, n));
export const rand = (a, b) => a + Math.random() * (b - a);
export const pick = (a) => a[Math.floor(Math.random() * a.length)];
export const money = (n) => Math.round(n);
export const uid = () =>
  globalThis.crypto?.randomUUID?.() ||
  gameNow().toString(36) + Math.random().toString(36).slice(2);
export const today = dayKey;
const unit = (modelId, cost, condition = 100, color = "original") => stamp72({
  id: uid(),
  modelId,
  cost,
  purchaseCost74:cost,
  condition,
  acquired: gameNow(), provenance70:[{action:"Entrada no estoque",at:gameNow()}], color:getItem(modelId)?.color||"original", cleanliness:100,tuning:[...(getItem(modelId)?.initialTuning||[])],wearAt:gameNow(),
});
const requireFunds = (s, amount) => {
  if (!Number.isFinite(amount) || amount < 0 || s.cash < amount)
    throw Error("Saldo insuficiente para esta operação.");
};
export const reservedSlots = (s) =>
  (s.auctions?.filter(
    (a) => !a.settled && (a.seller === "player" || a.leader === "player"),
  ).length||0) + ((s.sharedReservations||[]).reduce((n,r)=>n+(r.count||1),0)) + transitCount(s) + (s.empire?.salvage?.length||0) + (s.branchIncoming750||0) || 0;
const requireSpace = (s) => {
  if (garageCount(s) + reservedSlots(s) >= s.capacity)
    throw Error("Estoque lotado. Venda um veículo ou amplie sua loja.");
};
const record = (s, type, amount, description) => {
  s.ledger.unshift({ id: uid(), at: gameNow(), type, amount, description });
  s.ledger = s.ledger.slice(0, 200);
};
const gain = (s, points) => {
  s.score += points;
  s.xp += Math.round(points*xpMultiplier(s));
};
function removeUnit(s, id) {
  const i = s.inventory.findIndex((v) => v.id === id);
  if (i < 0) throw Error("Veículo não está mais no estoque.");
  requireAvailableUnit(s.inventory[i]);
  for(const a of s.ads||[])if(a.unitId===id)closeAd903(s,a);
  return s.inventory.splice(i, 1)[0];
}
export function newGame(name = "Minha concessionária") {
  const s = {
    version: VERSION,
    name,
    cash: 125000,
    pistons: 500,
    fragments: 0,
    score: 0,
    xp: 0,
    capacity: 8,
    level: 1,
    inventory: [unit("v11", 56000, 87), unit("v12", 80000, 92)].filter(u=>!eventOnly(getItem(u.modelId))),
    collection: [],
    staff: [],
    ledger: [],
    sales: 0,
    purchases: 0,
    revenue: 0,
    profit: 0,
    bills: 1200,
    pass: false,
    club: false,
    vip: false, vipUntil:0, vipGrants:[], dailyPurchases:0, defaults:0, defaultLoss:0, ipvaTokens:0, superTokens:0, megaphones:5, league:0,
    passGrants: [], marchGrants: [], researchDone:[], researchActive:null,
    ads: [],
    campaigns: [],
    skins: [],
    decor: [],
    activeSkin: null,
    activeDecor: null,
    claimed: [],
    eventClaims: [],
    purchasesSim: [],
    history: [125000],
    chat: [],
    proposals: [],
    auctions: [],
    rivals: leagueNames.map(({name,league,id}, i) => ({
      id, league:0,
      name: name.split(" ")[1] + " Motors "+name.split(" ")[0],
      owner: name,
      cash: money(rand(50000, 700000)),
      score: 0, revenue:0, profit:0, defaults:0,
      sales: 0,
      purchases: 0,
      stock: Math.floor(rand(2, 10)),
      garage: [],
      level: 1,
      style: pick(["prudente", "agressivo", "premium", "econômico", "urgente", "flexível"]),
      activity: "Procurando oportunidades",
    })),
    news: [],
    lastTick: gameNow(),
    lastBill: today(),
    day: today(),
    dailySales: 0,
    weekSales: 0,
    weekStart: gameNow(),
    popularSales: 0,
    tutorial: 0,
    tutorialComplete: false,
    created: gameNow(),
  };
  for (const r of s.rivals)
    r.garage = Array.from({ length: r.stock }, () => {
      const c = pick(regularCars.filter(c=>auctionNPCAllowed(c)));
      return { modelId: c.id, cost: money(c.price * 0.9) };
    });
  refreshLimits(s); updateEventBaselines(s);
  fillProposals(s);
  for (let i = 0; i < 5; i++) spawnAuction(s, i * 25000, i === 0);
  ensureSpecialAuctions(s);
  return s;
}
export function worth(s) {
  return (
    s.cash + (s.barn71?.lot?.status==="bidding"?s.barn71.lot.bid:0) +
    s.inventory.reduce(
      (n, u) => n + Math.round(vehicleValue(getItem(u.modelId),u.condition,u.tuning)*historyValue72(u)),
      0,
    ) +
    s.collection.reduce((n, c) => n + (getItem(c.modelId)?.price || 0), 0) +
    s.auctions
      .filter(
        (a) => !a.settled && (a.seller === "player" || a.leader === "player"),
      )
      .reduce((n, a) => n + (a.seller === "player" ? a.base : a.bid), 0) -
    s.bills + empireNet(s) + inTransit(s).reduce((n,x)=>n+vehicleValue(getItem(x.unit.modelId),x.unit.condition,x.unit.tuning),0) + (s.sharedReservations||[]).reduce((n,r)=>n+(r.vehicle?vehicleValue(getItem(r.vehicle.modelId),r.vehicle.condition):r.price||0),0)
  );
}
export function buyCar(s, id, color="original",financeParts=0,options={}) {
  const original = getItem(id);
  if (!original || !cars.includes(original)) throw Error("Veículo indisponível.");
  const car=options.preorderAt?{...original,category:original.futureCategory||original.category,customRelease:true,releaseAt:options.preorderAt}:original;
  const purchaseNow=options.preorderAt||gameNow();
  ensureQuota(s,"purchase");
  if(eventOnly(car))throw Error("Exclusivo de eventos.");
  if(variantLocked(car))throw Error("Modelo bloqueado.");
  if (s.tutorialComplete) {const reason=purchaseBlock(car,s,purchaseNow); if(reason)throw Error(reason);}
  if ((car.dynamic||car.customRelease||[2,3].includes(car.season))&&!availableAt(car,s,purchaseNow))throw Error("Lançamento ainda indisponível.");
  if (["Leilão", "Em breve", "Coleção", "Supercoleção"].includes(car.category)&&!(car.season===3&&availableAt(car,s,purchaseNow)))
    throw Error("Disponível somente no leilão ou na coleção.");
  if(car.category==="VIP")requireFeature(s,"vip");
  if(car.category==="Fragmentos")requireFeature(s,"fragments");
  if (car.category === "VIP" && !s.vip) throw Error("Somente membros VIP podem comprar este modelo no mercado.");
  requireSpace(s);
  if (car.category === "CarPass" && !s.pass)
    throw Error("Ative o CarPass para comprar este veículo.");
  if(options.supplier910){
    const q=options.supplier910,now=options.now||gameNow();
    const credit=financeParts?dealerFinanceQuote762(s,q.total,financeParts):null;
    if(q.pistonCost&&credit)throw Error("Financiamento não disponível com pistões.");
    requireFunds(s,credit?.entry??q.total);
    if(q.pistonCost>(s.pistons||0))throw Error("Pistões insuficientes.");
    if(car.category==="Fragmentos")consumeFragments(s,car);
    bankTransfer900(s,-(credit?.entry??q.total),"Compra de fornecedor",car.brand+" "+car.model,{supplier910:true,freight:q.fee,bankFee:q.bank,pistons:q.pistonCost},now);
    bankVolume900(s,credit?.entry??q.total,q.bank,now);if(q.insurance)noteService762(s,"bank",q.insurance,now);
    if(credit)dealerLoan762(s,credit,now,{car,channel:"supplier",origin:"supplier"});
    s.pistons-=q.pistonCost;noteService762(s,"log",q.fee,now);if(q.license)noteService762(s,"detran",q.license,now);
    const u=unit(id,q.bookCost,100,color);u.supplierOrigin910=q.ch;u.dossier72.origin="Fornecedor · "+q.ch;
    if(options.ghost910){u.dossier72.origin+=" · Refugo de fábrica";u.supplierGhost910=true;u.dossier72.km=Math.max(u.dossier72.km||0,120);u.cleanliness=95;}
    if(options.damage910)u.cleanliness=Math.max(0,100-options.damage910);
    const trip=enqueueDelivery(s,u,car,{source:(q.ch==="VIP"?"Avião Premium · 44K Log":q.ch==="CarPass"?"Cegonha da fabricante · 44K Log":"44K Log · "+q.ch)+(q.mode==="local"?" · retirada local":q.mode==="own"?" · frota própria":""),now,price:q.price||q.reference,fee:q.fee,market:q.mode==="log"||q.mode==="local",toDetran:true,channel804:q.channel,earliestStart:options.preorderAt||0,duration910:q.duration,grant:q.ch==="VIP"});
    s.purchases++;noteBuy(s,"physical",q.price>0?car:null,"supplier",{unit:u,origin:"supplier",price:q.price});
    if(q.contract910)noteSupplierContract910(s,car,now);addAffinity910(s,car.brand,config910(s).affinityBuy);gain(s,15);fillProposals(s);return trip;
  }
  const price=Math.round(supplierPrice(s,car)*(1+(options.scarcity||0))),delivery=supplierDelivery760(s,car,price);
  if(delivery&&!options.preorderAt){advanceTransport(s);const route=delivery.channel804||(delivery.manufacturer?"manufacturer:"+delivery.manufacturer:"own");if(routeCount804(s,route)>=routeLimit804(s,route))throw Error("Fila da cegonha cheia. Aguarde a próxima entrega.");}
  const freight=Math.round((delivery?.fee||0)*(1-discount762(s,"log")));
  const cost=price+freight+licensing(car,price);
  const credit=financeParts?dealerFinanceQuote762(s,cost,financeParts):null;requireFunds(s,credit?.entry??cost);
  if(car.category==="Fragmentos")consumeFragments(s,car);
  s.cash-=credit?.entry??cost;if(credit)dealerLoan762(s,credit,gameNow(),{car,channel:"supplier",origin:"supplier"});noteService762(s,"log",freight);
  const u=unit(id,cost,100,color);if(u.dossier72)u.dossier72.origin="Fornecedor";
  if(delivery)enqueueDelivery(s,u,car,{source:delivery.manufacturer?"Cegonha "+delivery.manufacturer:delivery.market?"Cegonha do mercado":"Mercado especial",price:price||car.price,fee:freight,manufacturer:delivery.manufacturer||"",market:!!delivery.market,toDetran:!!delivery.toDetran,channel804:delivery.channel804||"",earliestStart:options.preorderAt||0});
  else s.inventory.push(u);
  s.purchases++; noteBuy(s,"physical",price>0?car:null,"supplier",{unit:u,origin:"supplier",price});
  gain(s, 15);
  record(s, "Compra", -cost, car.brand + " " + car.model);
  fillProposals(s);
}
export function buyBatch762(s,items,{partial=false}={}){
 if(!Array.isArray(items)||!items.length||items.length>15)throw Error("Escolha até 15 veículos.");
 const count=items.reduce((n,row)=>n+(Number.isSafeInteger(row.quantity)&&row.quantity>0?row.quantity:Infinity),0);
 if(count>15)throw Error("Escolha até 15 veículos.");
 if(!partial){
  const draft=JSON.parse(JSON.stringify(s));
  for(const row of items)for(let i=0;i<row.quantity;i++)buyCar(draft,row.id,"original",Number(row.financeParts)||0);
  Object.assign(s,draft);return count;
 }
 // Only explicitly authorised partial orders may leave unfulfilled items.
 // Roll back each rejected attempt; unexpected programming errors abort the
 // entire transaction instead of masquerading as unavailable inventory.
 let draft=JSON.parse(JSON.stringify(s)),purchased=0;const rows=[];
 for(const row of items){
  let bought=0,reason="";
  for(let i=0;i<row.quantity;i++){
   const candidate=JSON.parse(JSON.stringify(draft));
   try{buyCar(candidate,row.id,"original",Number(row.financeParts)||0);draft=candidate;bought++;purchased++;}
   catch(e){if(e.code!=="quota-limit"&&!/Saldo insuficiente|Estoque lotado|Fila da cegonha|Veículo indisponível|Exclusivo de eventos|Modelo bloqueado|Lançamento ainda|Disponível somente|CarPass|VIP|Nível|Em breve|Fora do mercado|Disponível por outra categoria|fragmentos|Fragmentos|financiamento|Financiamento|crédito/i.test(e.message))throw e;reason=e.message;break;}
  }
  rows.push({id:row.id,requested:row.quantity,count:bought,reason});
 }
 if(!purchased)throw Error(rows.find(r=>r.reason)?.reason||"Nenhuma unidade disponível.");
 Object.assign(s,draft);return {count:purchased,requested:count,rows};
}
export function buyCollectible(s, id) {
  const c = getItem(id);
  if (!collectibles.includes(c) && c?.category !== "Coleção")
    throw Error("Item inválido.");
  ensureQuota(s,"purchase"); requireFunds(s, c.price);
  s.cash -= c.price; noteBuy(s);
  s.collection.push(unit(id, c.price));rank64Add(s,"collectibles");rank64Add(s,({"Iates":"yachts","Aeronaves":"aircraft","Imóveis":"property","Relógios":"watches"})[c.category]||"otherCollectibles");
  gain(s, 30);
  record(s, "Coleção", -c.price, c.model);
}
export function sellCollectible(s, id) {
  ensureQuota(s,"sale"); const i = s.collection.findIndex((x) => x.id === id);
  if (i < 0) throw Error("Item indisponível.");
  const u = s.collection[i],
    price = money(getItem(u.modelId).price * rand(0.8, 1.25));
  s.collection.splice(i, 1);
  s.cash += price; s.dailySales++; noteSale(s,price,u.cost);
  gain(s, 20);
  record(s, "Venda de coleção", price, getItem(u.modelId).model);
  return price;
}
export function proposal(s) {
 if(enabled900(s))return makeProposal900(s);
  const stock=s.inventory.filter(u=>!u.history?.quarantine&&!eventOnly(getItem(u.modelId))&&availableUnit(u)&&!s.chat.some(c=>c.unitId===u.id&&c.status==="open"));
  const n=s.proposalCounter=(s.proposalCounter||0)+1;
  const sell=n%10!==0;
  const accessible=regularCars.filter(c=>availableAt(c,s)&&(!s.tutorialComplete||!purchaseBlock(c,s)));
  let pool=accessible.length?accessible:regularCars.filter(c=>c.season!==2&&c.season!==3&&auctionNPCAllowed(c));const focus=s.tutorialComplete&&(s.branchId750?n%3!==0:n%4===0)?SPECIALTIES72[s.career72?.focus]:null;if(focus&&pool.some(focus.match))pool=pool.filter(focus.match);
  const partner=exclusiveBrand760(s),brandPool=partner?accessible.filter(c=>c.brand===partner):[],brandReferral=sell&&s.tutorialComplete&&brandPool.length>0&&n%5<3;
  if(brandReferral)pool=brandPool;
  const candidates=stock.filter(u=>getItem(u.modelId)&&(brandReferral?getItem(u.modelId).brand===partner:!focus||focus.match(getItem(u.modelId))));
  const vehicle=sell&&candidates.length&&(staffActive(s,"marketing762")?n%25!==0:n%5<3)?pick(candidates):null;
  const missing=pool.filter(c=>!stock.some(u=>u.modelId===c.id));const car=vehicle?getItem(vehicle.modelId):pick(missing.length?missing:pool);
  let style=Math.random()*100<techBonus(s,"client")?pick(["flexível","premium","urgente","colecionador"]):pick(["econômico","flexível","colecionador","urgente","prudente","agressivo","premium"]);
  const bands={"econômico":[.76,.92,13],"agressivo":[.72,.91,19],"prudente":[.92,1.07,5],"flexível":[1.01,1.14,2],"urgente":[1.10,1.30,4],"premium":[1.16,1.42,1],"colecionador":[1.18,1.55,0]};
  const vipEligible=c=>[c.category,...collectionsFor(c)].some(k=>/^(VIP|Supercoleção|Edição Limitada|Exclusivo de eventos|Competição|CarPass)$/i.test(k||""));if(sell&&s.tutorialComplete&&vipEligible(car)&&n%4===0)style="VIP";bands.VIP=[1.08,1.25,0];const band=bands[style];if(s.tutorialComplete){band[0]=Math.min(band[0],1.03);band[1]=Math.min(band[1],1.16);} const condition=vehicle?.condition||100;
  let target=money((sell?vehicleValue(car,condition,vehicle?.tuning)*historyValue72(vehicle,car):car.price)*rand(sell?band[0]:.72,sell?band[1]:.95)*(vehicle?.history?.factor??1));
  const jackpot=sell&&s.tutorialComplete&&Math.random()<.025;if(jackpot)target=money((car.editableBasePrice??car.basePrice??car.price)*rand(12,16));
  const ceiling=jackpot?money((car.editableBasePrice??car.basePrice??car.price)*16):money(target*rand(1.08,1.32)),floor=money(target*rand(.84,.98));
  const trade=sell&&[2,5,8].includes(n%10)?(pick(pool.filter(c=>tradeCompatible762(car,c)))):null;

  const p = {
    id: uid(),
    name: pick(npcNames.filter(name=>!s.career72?.customers?.[name]||customerCompatible762(s.career72.customers[name],car)))||pick(npcNames)+" "+(s.proposalCounter||1),
    style, jackpot, defaultRisk:Math.max(0,band[2]-riskReduction(s)), exactBonus:0, salesBoost:salesBonus(s),
    type: sell ? "sell" : "buy",
    wantsFinance:sell&&s.tutorialComplete&&n%4===0,
    modelId: car.id,
    unitId: vehicle?.id || null,
    target,
    ceiling,
    floor,
    tradeId: trade?.id || null,
    tradeValue: trade ? money(Math.min(trade.price*.85,target*.55)) : 0,
    condition: sell ? condition : money(rand(68, 98)), color:"original",
    historyFactor:vehicle?.history?.factor??1,
    created: gameNow(),expiresAt:gameNow()+((vehicle?12:20)*60000),
  };
  if(sell&&s.empire?.debt>0&&Math.random()<.8)p.defaultRisk=Math.max(25,p.defaultRisk);
  if(sell) {
    if(s.tutorialComplete){p.tuningPreference74=n%3===0?"tuned":n%3===1?"original":"neutral";p.tuningChance74=tuningPreference74(p,vehicle);}
    // Aproximadamente metade dos compradores tem preferência por um modelo
    // específico. Outros exemplares que cumpram os requisitos continuam válidos.
    // Todas as exigências partem de um exemplar real do catálogo, evitando
    // combinações impossíveis. Preferência opcional não restringe a busca.
    const scopes=["brand","category","fuel","any",...(car.power>0?["power"]:[]),...(segmentOf(car)?["segment"]:[]),...(transmissionOf(car)?["transmission"]:[]),...(accelerationSeconds(car)?["acceleration"]:[])];
    const scope=style==="VIP"||car.category==="Supercoleção"?"model":pick(scopes);
    const preference=style==="VIP"||car.category==="Supercoleção"?1:n%3;
    p.exactBonus=preference===1?money(rand(5,15)):0;
    p.desiredModelId=preference===1?car.id:null;
    if(preference===2){p.desiredBrand=car.brand;p.brandBonus=money(rand(5,15));}
    p.request=requestFor(p,scope);
    if(s.tutorialComplete){
      p.request.catalogBudget=true;
      if(n%4===0&&car.power>0)p.request.minPower=Math.max(1,Math.floor(car.power*.8));
      if(n%5===0&&transmissionOf(car))p.request.transmission=transmissionOf(car);
      if(n%7===0&&accelerationSeconds(car))p.request.maxAcceleration=accelerationSeconds(car);
      p.request.minAmount=Math.min(p.request.minAmount,Math.round(car.price*.8));
      p.request.maxAmount=Math.max(p.request.maxAmount,Math.round(car.price*1.2));
    }
    p.quoteBasis=quoteBasis(p);
  }
  customer72(s,p,n);p.salesBoost+=(partnerBoost70(s,car));
  if(brandReferral){
   p.manufacturer760=partner;p.desiredBrand=partner;p.brandBonus=8;p.desiredModelId=null;p.exactBonus=0;
   p.persona72=n%7===0?"Revendedor parceiro":"Cliente da fabricante";
   p.request={...p.request,scope:"brand",brand:partner};p.salesBoost+=4;p.defaultRisk=Math.max(0,p.defaultRisk-3);
   if(n%7===0){p.target=money(p.target*.94);p.ceiling=money(p.ceiling*.96);p.floor=money(p.floor*.94);}
  }
  if(p.type==="sell"){if(s.tutorialComplete&&n%5===2){const colors=paintOptions74(car,s);if(colors.length)p.desiredColor762=colors[n%colors.length].color;}const previous=getItem(p.previousModel72);if(previous&&p.tradeId){p.tradeId=tradeCompatible762(car,previous)?previous.id:null;p.tradeValue=p.tradeId?money(Math.min(previous.price*.85,p.target*.55)):0;}p.quoteBasis=quoteBasis(p);}return p;
}
export function fillProposals(s) {
 advanceLeads913(s);
 if(localSystemPaused(s,"sales"))return;
 if(enabled900(s))return fill900(s);
  for (const c of s.chat || [])
    if (
      c.status === "open" &&
      c.type === "sell" &&
      !s.inventory.some((u) => u.id === c.unitId&&(isLead913(c)||availableUnit(u)))
    ) {
      c.status = "closed";
      c.messages.push({
        by: "npc",
        text: "Veículo saiu do estoque; negociação encerrada.",
      });
    }
  // Pedidos sem estoque permanecem na fila até comprar, recusar ou atender com alternativa.
  const now=gameNow();for(const p of s.proposals)p.expiresAt??=now+12*60000;for(const c of s.chat||[])if(c.status==="open"&&!isLead913(c)&&c.expiresAt&&c.expiresAt<=now)c.status="closed";s.proposals = s.proposals.filter(p => !!getItem(p.modelId)&&p.expiresAt>now);
  while (s.proposals.length < 5) s.proposals.push(proposal(s));
}
export function discard(s, id) {
 if(enabled900(s)){const c=s.chat.find(x=>x.id===id&&x.sales900&&x.status==="open");if(c)return closeChat(s,id);if(!s.proposals.some(p=>p.id===id))throw Error("Oferta indisponível.");return reject900(s);}
  const discarded=s.proposals.find(p=>p.id===id);if(discarded){s.lastDiscarded={proposal:discarded,day:today()};if(discarded.type==="sell")s.noRejectStreak765=0;}
  s.proposals = s.proposals.filter((p) => p.id !== id);
  fillProposals(s);
}
export function undoDiscard(s){
 if(enabled900(s))throw Error("A recusa é definitiva no novo motor.");
 if(!s.lastDiscarded||!s.club&&s.undoDay===today())throw Error("Nenhuma proposta para voltar ou limite diário atingido.");
 const p=s.lastDiscarded.proposal;if(!s.proposals.some(x=>x.id===p.id))s.proposals.unshift(p);s.proposals=s.proposals.slice(0,5);s.lastDiscarded=null;s.undoDay=today();
}
// Construct exactly the same negotiation for the local desk and the final transaction.
export function proposalDeal902(s,p) {
  if (!p||p.expiresAt&&p.expiresAt<=gameNow()) throw Error("Proposta expirada.");
  if(p.lot900?.length){const units=lotUnits900(s,p);if(units.some(u=>!u))throw Error("Reúna todos os exemplares solicitados.");return {...p,lotUnitIds900:units.map(u=>u.id),unitId:units[0].id,offer:units.reduce((n,u)=>n+price900(p,u).target,0),status:"open",messages:[],attempts:0};}
  const options = p.type==="sell" ? compatibleUnits(s,p) : [];
  if(p.type==="sell"&&!options.length)throw Error("Compre um veículo compatível antes de atender — consulte as sugestões.");
  const c={...p,offer:p.target,trade:!!p.tradeId,offerTrade:!!p.tradeId,status:"open",messages:[],attempts:0};
  if(c.type==="sell"){
    c.request=requestFor(p);c.quoteBasis=quoteBasis(p);c.desiredModelId=preferredModelId(p);c.salesBoost=Math.max(Number(c.salesBoost)||0,salesBonus(s));
    if(!options.some(u=>u.id===c.unitId))selectUnit(s,c,[...options].sort((a,b)=>modelBonusPercent(c,b.modelId)-modelBonusPercent(c,a.modelId))[0].id);
  }
  c.tuningChance74=tuningPreference74(c,s.inventory.find(u=>u.id===c.unitId));c.messages=[{by:"npc",text:greeting(c)}];return c;
}
export function acceptProposal(s,id){
  const p=s.proposals.find(x=>x.id===id),c=proposalDeal902(s,p);
  s.proposals=p.lot900?.length?[]:s.proposals.filter(x=>x.id!==id);s.chat.unshift(c);s.chat=trimChats913(s.chat);
  if(!p.lot900?.length)fillProposals(s);
  return c;
}
export function selectNegotiationUnit(s,id,unitId) {
  const c=s.chat.find(x=>x.id===id);
  if(!c) throw Error("Negociação indisponível.");
  return selectUnit(s,c,unitId);
}
function greeting(p) {
  const model = getItem(p.modelId).model;
  const phrases =
    p.type === "sell"
      ? [
          `Olá! Estou interessado no ${model}. O valor que tenho em mente é negociável.`,
          `Gostei do ${model}. Podemos conversar sobre o preço e as condições?`,
          `Boa tarde! Estou comparando ofertas para o ${model}. Consegue melhorar o negócio?`,
        ]
      : [
          `Tenho um ${model} disponível. Sua loja tem interesse em comprá-lo?`,
          `Preciso vender meu ${model}. Aceito discutir uma proposta justa.`,
        ];
  return (
    (p.previousDeals72?("Olá, voltei! Já fiz "+p.previousDeals72+" negócio(s) com sua loja. Meu último carro foi "+(getItem(p.previousModel72)?.model||"um veículo")+". "):"")+pick(phrases) + (p.type==="sell"&&p.desiredBrand?" Prefiro a marca "+p.desiredBrand+"; pago "+p.brandBonus+"% a mais.":"") + (p.type==="sell"&&preferredModelId(p)?" Meu modelo preferido é "+getItem(preferredModelId(p)).model+"; pago "+p.exactBonus+"% a mais por ele.":"") +
    (p.tradeId
      ? " Posso incluir meu " + getItem(p.tradeId).model + " na troca."
      : "")
  );
}
// A probabilidade é calculada pelo módulo de negociação e compartilhada com a UI.
export function negotiate(s, id, amount, trade = false, forceTutorial = false, options = {}) {
  const c = s.chat.find((x) => x.id === id);
  advanceLead913(s,c);
  if(c?.sales900&&c.lot900?.length)return negotiateLot900(s,c,amount);
  if (!c || c.status !== "open"||!isLead913(c)&&c.expiresAt&&c.expiresAt<=gameNow()) throw Error("Negociação encerrada.");
  if(eventOnly(getItem(c.modelId))||eventOnly(getItem(c.tradeId)))throw Error("Exclusivo de eventos: não negociável.");
  amount = money(Number(amount));
  if (
    !Number.isFinite(amount) ||
    amount <= 0 ||
    amount > (forceTutorial?1e12:getItem(c.modelId).price * 15)
  )
    throw Error("Informe uma proposta válida.");
  trade = !!trade && !!c.tradeId && c.type === "sell";
  const value = trade ? tradeCredit(c) : 0;
  if (trade && amount < value)
    throw Error("O valor total deve cobrir o veículo de entrada.");
  const freight=c.type==="buy"&&requiresDelivery(getItem(c.modelId))?deliveryQuote(getItem(c.modelId),amount).fee:0;const license=c.type==="buy"?licensing(getItem(c.modelId),amount):0;
  const dealerCredit=c.type==="buy"&&options.dealerFinanceParts?dealerFinanceQuote762(s,amount+freight+license,options.dealerFinanceParts):null;
  if (c.type === "buy") {
    ensureQuota(s,"purchase",c.rivalId||c.connect?"marketplace":"physical"); requireFunds(s, dealerCredit?.entry??amount+freight+license);
    requireSpace(s);
  }
  if (c.type === "sell" && !selectedStock(s,c))
    throw Error("O veículo já não está no estoque disponível ou não atende ao pedido.");
  if(c.type==="sell")ensureQuota(s,"sale",c.connect?"marketplace":"physical");
  if(c.type==="buy" && c.rivalId){const rival=s.rivals.find(r=>r.id===c.rivalId);if(!rival)throw Error("Vendedor indisponível.");if(!rival.garage.some(u=>u.modelId===c.modelId)){rival.garage.push({modelId:c.modelId,cost:Math.round(c.target*.9)});rival.stock=rival.garage.length;}}
  // Aceitar a oferta já declarada é uma confirmação, diferente de uma nova
  // contraproposta. Mantemos o comportamento legado da API sem opções.
  const modern=modernSale901(s,c)&&!forceTutorial,policy=modifiersConfig901(s),terms=financeTerms760(options);
  const acceptCurrent=options.acceptCurrent!==false && amount===c.offer && trade===offerTrade(c)&&sameFinanceTerms760(c,terms)&&!(modern&&options.boost);
  const boosted=!!options.boost && c.type==="sell" && !forceTutorial && !acceptCurrent;
  const finance=!!options.finance&&c.type==="sell"&&!forceTutorial;
  if(modern&&finance&&options.superSale)throw Error("Super Venda não pode ser combinada com financiamento.");
  if(finance&&(!financeConfig(s).enabled||terms.installments>financeConfig(s).installments||terms.down<100-financeConfig(s).maxPercent))throw Error("Ative o financiamento no Banco Central.");
  if(finance){refreshLimits(s);if((s.financeCount||0)>=quotaLimit(s,"finance","sale"))throw Error("Limite de financiamentos atingido. Recarga base de 8 minutos.");}
  const superSale=!finance&&!!options.superSale&&c.type==="sell"&&!forceTutorial;
  if(superSale&&(s.superTokens||0)<1)throw Error("Super Venda indisponível.");
  const modernQuote=modern?quoteCommercial901(s,c,selectedStock(s,c),amount,{...terms,trade,superSale,boost:boosted,modelBonus:c.sales900?0:modelBonus(c,c.modelId,amount)}):null;
  if(modernQuote&&!modernQuote.valid)throw Error(!modernQuote.impulse.valid?"Recursos insuficientes para impulso de negociação.":"Caixa insuficiente ou proposta inválida.");
  const workshopQuote=modernQuote?.workshop??(c.type==="sell"&&!forceTutorial?offerServices762(s,selectedStock(s,c),terms):null);
  if((terms.tuningStage||terms.paintModel||terms.delivery)&&!workshopQuote)throw Error("Serviço indisponível nesta negociação.");
  if(!modern&&boosted&&(s.ipvaTokens||0)<1&&s.pistons<IPVA_COST)throw Error("Pistões insuficientes ou bônus IPVA indisponível.");
  const docFee=modernQuote?.docFee??(c.type==="sell"&&!forceTutorial?detranOffer762(s,selectedStock(s,c),terms.detranCoverage):0);
  if(!modern&&(workshopQuote||docFee)){const u=selectedStock(s,c),preview=saleSettlement(s,c,u,amount,trade,superSale),available=finance?financeQuote(c,preview.customerDue,Math.max(100-financeConfig(s).maxPercent,terms.down),terms.installments).entry+preview.gameBonus:Math.round(preview.cash-(c.defaultRisk>0?preview.customerDue*.65:0));if(s.cash+available<(workshopQuote?.fee||0)+docFee)throw Error("Caixa insuficiente para assumir a preparação do cliente.");}
  c.tuningChance74=tuningPreference74(c,selectedStock(s,c));
  const probability=dealProbability760(applyCommercial761(s,c),amount,boosted,trade,{...terms,cautelar910:selectedStock(s,c)?.cautelar910,origin910:selectedStock(s,c)?.supplierOrigin910,finance,warranty:terms.warranty&&!forceTutorial,workshopOwner767:ownership762(s,"workshop")===100,...(modern?{modifiers901:policy}:{})});
  if(boosted){if(s.ipvaTokens>0)s.ipvaTokens--;else if(!modern||modernQuote.impulse.kind==="pistons")s.pistons-=modern?policy.ipvaImpulse.pistonCost:IPVA_COST;}
  if(superSale)s.superTokens--;
  c.trade=trade;
  c.messages.push({
    by: "you",
    text:
      "Minha proposta: " +
      amount.toLocaleString("pt-BR", { style: "currency", currency: "BRL" }) +
      (trade ? " (com entrada de R$ "+value.toLocaleString("pt-BR")+", diferença de R$ "+Math.max(0,amount-value).toLocaleString("pt-BR")+", antes do bônus de preferência)." : tradeCredit(c)?" (sem veículo de entrada).":".") + (boosted?" Impulso de negociação aplicado.":""),
  });
  touchLead913(c);c.attempts++;
  if (
    forceTutorial ||
    acceptCurrent ||
    (Math.random() * 100 < probability)
  ) {
    if (c.type === "sell") {
      const u = removeUnit(s, c.unitId);
      if(modern){
        settleCommercial901(s,c,u,modernQuote,terms,trade,superSale);
      }else{
      const preview=saleSettlement(s,c,u,amount,trade,superSale,0,{extra:(workshopQuote?.fee||0)+docFee});
      const shortfall=!c.sales900&&!finance&&!forceTutorial&&c.defaultRisk>0&&Math.random()*100<c.defaultRisk?money(preview.customerDue*rand(.2,.65)):0;
      const settlement=saleSettlement(s,c,u,amount,trade,superSale,shortfall,{extra:(workshopQuote?.fee||0)+docFee}),bonus=settlement.bonus;
      if(finance){consumeQuota743(s,"finance:sale");s.financedSales=(s.financedSales||0)+1;const q=financeQuote(c,settlement.customerDue,Math.max(100-financeConfig(s).maxPercent,terms.down),terms.installments);const entry=createReceivable(s,c,u,settlement.customerDue,terms.down,gameNow(),terms.installments);if(!c.sales900)noteService762(s,"bank",Math.max(0,q.total-(settlement.customerDue-q.entry)));settlement.financedTotal=q.final+settlement.gameBonus+settlement.exchange;settlement.cash=entry+settlement.gameBonus-(settlement.fees900?.total||0);settlement.gross=settlement.cash+settlement.exchange;settlement.margin=settlement.cash-u.cost;settlement.assetMargin=settlement.gross-u.cost;if(c.sales900)settlement.margin=settlement.assetMargin;}
      if(options.warranty&&!forceTutorial){const premium=money(amount*.025);settlement.cash+=premium;settlement.gross+=premium;settlement.margin+=premium;settlement.assetMargin+=premium;const e=empireState(s);e.warranties??=[];e.warranties.push({due:gameNow()+Math.round(rand(1,7)*86400000),value:money(Math.max(0,settlement.assetMargin)*rand(.2,.95)),id:uid(),modelId:u.modelId,client:c.name,status:"waiting",returns:Math.random()<(c.sales900?.30:.15)});}
      if(workshopQuote){settlement.cash-=workshopQuote.fee;settlement.margin-=workshopQuote.fee;settlement.assetMargin-=workshopQuote.fee;soldWorkshop761(s,u,c,workshopQuote);noteService762(s,"workshop",workshopQuote.fee-(workshopQuote.delivery?.fee||0));noteService762(s,"log",workshopQuote.delivery?.fee||0);}
      if(docFee){settlement.cash-=docFee;settlement.margin-=docFee;settlement.assetMargin-=docFee;noteService762(s,"detran",docFee);}
      s.bestSaleMargin=Math.max(s.bestSaleMargin||0,Math.round(settlement.assetMargin/Math.max(1,u.cost)*100));if(c.sales900){bankTransfer900(s,settlement.cash,"Venda · transferência",getItem(u.modelId).model,{client:c.name});postFees900(s,settlement.fees900);bankVolume900(s,finance?Math.max(0,settlement.cash):settlement.paid,0);settlement.margin=settlement.assetMargin;settlement.gross=settlement.cash+settlement.exchange;}else s.cash+=settlement.cash;noteSpecialty(s,getItem(u.modelId));trackSale70(s,getItem(u.modelId),c);noteClient72(s,getItem(u.modelId),settlement.gross,u.cost,{...c,defaultLoss:shortfall,delivery762:!!workshopQuote?.delivery});noteUnit70(u,"Venda a cliente");
      noteSale(s,settlement.gross,u.cost+(c.sales900?0:settlement.exchange+(workshopQuote?.fee||0)+docFee),shortfall,c.connect?"marketplace":"physical",getItem(u.modelId),{unit:u,price:amount,counterparty:c.rivalId||c.customer754||c.name,trade,tradeId:c.tradeId,financed:finance,prepared:!!workshopQuote,sales900:!!c.sales900});if(u.salvage)rank64Add(s,"salvageSell");
      Object.assign(c,{defaultLoss:shortfall,received:settlement.gross,cashReceived:settlement.cash,customerDue:settlement.customerDue,
        tradeCredit:settlement.exchange,realizedProfit:settlement.margin,assetMargin:settlement.assetMargin,gameBonus:settlement.gameBonus,modelBonusReceived:bonus,superSale,...(workshopQuote?{workshopStage761:workshopQuote.stage,workshopFee761:workshopQuote.fee}:{}),...(finance?{financedTotal760:settlement.financedTotal+(options.warranty?money(amount*.025):0),projectedProfit760:settlement.financedTotal-settlement.exchange+(options.warranty?money(amount*.025):0)-u.cost-(workshopQuote?.fee||0)-docFee}: {})});
      if (trade) {const tc=getItem(c.tradeId),tu=unit(c.tradeId,value,c.tradeUnit900?.condition??82,c.tradeUnit900?.color);if(c.tradeUnit900)tu.tuning=c.tradeUnit900.tuning||[];tu.dossier72.origin="Entrada por troca";log72(tu,"Recebido em troca",gameNow(),c.name);if(requiresDelivery(tc))enqueueDelivery(s,tu,tc,{source:"Troca"});else s.inventory.push(tu);}
      s.sales++;
      s.dailySales++;
      s.weekSales++;
      if ((getItem(u.modelId).marketClass||getItem(u.modelId).category) === "Populares") s.popularSales++;
      s.revenue += c.received;
      s.profit += settlement.margin;
      gain(s,c.sales900?success900(s,c,u):75);
      if(!c.sales900)record(
        s,
        "Venda",
        settlement.cash,
        getItem(u.modelId).model + (trade ? " + troca" : "") + (bonus? " · bônus de preferência "+modelBonusPercent(c,u.modelId)+"%":""),
      );
      }
    } else {
      if (c.rivalId) {
        const r = s.rivals.find(x => x.id === c.rivalId);
        const idx = r?.garage.findIndex(x => x.modelId === c.modelId) ?? -1;
        if (idx < 0) { c.status = "closed"; throw Error("Este anúncio já foi vendido pelo NPC."); }
        r.garage.splice(idx,1); r.stock=r.garage.length; r.cash+=amount; r.sales++; r.score+=40;
      }
      s.cash -= dealerCredit?.entry??amount+freight+license;if(dealerCredit)dealerLoan762(s,dealerCredit,gameNow(),{car:getItem(c.modelId),channel:c.rivalId||c.connect?"marketplace":"physical",origin:c.rivalId||c.connect?"marketplace":"physical"});
      const u=unit(c.modelId,amount+freight+license,c.actualCondition??c.condition,c.color);u.dossier72.origin="Compra de cliente";u.origin765=c.rivalId||c.connect?"marketplace":"physical";log72(u,"Negociação de compra",gameNow(),c.name);if(c.rivalId&&s.tutorialComplete)u.history=historyFor(c.rivalId,c.modelId);if(requiresDelivery(getItem(c.modelId)))enqueueDelivery(s,u,getItem(c.modelId),{source:"Marketplace",price:amount,fee:freight});else s.inventory.push(u);
      s.purchases++; noteBuy(s,c.rivalId||c.connect?"marketplace":"physical",getItem(c.modelId),c.rivalId||c.connect?"marketplace":"physical",{unit:u,origin:u.origin765,price:amount,counterparty:c.rivalId||c.customer754||c.name});
      gain(s, 20);
      record(s, "Compra negociada", -amount-freight-license, getItem(c.modelId).model);
    }
    c.status = "done";
    c.offer = amount; c.offerTrade=trade;
    c.messages.push({
      by: "npc",
      text: c.defaultLoss>0?"Pagamento parcial recebido. Falta R$ "+c.defaultLoss.toLocaleString("pt-BR")+".":pick([
        "Fechado! Gostei das condições, vamos concluir.",
        "Negócio feito. Obrigado pela flexibilidade!",
        "Perfeito, pode preparar a documentação.",
      ]),
    });
    fillProposals(s);
    return true;
  }
  if(modernQuote?.impulse.cash){bankTransfer900(s,-modernQuote.impulse.cash,"Impulso de negociação","Tentativa sem acordo");bankVolume900(s,0,modernQuote.impulse.cash);s.profit-=modernQuote.impulse.cash;}
  if(c.sales900)c.patience900=Math.max(0,c.rounds900-c.attempts);
  if(c.attempts>=negotiationLimit913(c)){c.status="closed";c.messages.push({by:"npc",text:"Não chegamos a um acordo. Obrigado pela atenção."});if(c.sales900&&!c.connect)reject900(s,gameNow(),true);else fillProposals(s);return false;}
  const bounds=negotiationBounds(c,trade), affordable=modern?priceForProbability901(value=>dealProbability760(applyCommercial761(s,c),value,false,trade,{...terms,modifiers901:policy}),90,bounds.min,bounds.max):priceForChance(c,90,false,bounds.min,bounds.max,trade,p=>p>0?Math.min(100,p+(terms.warranty?6:0)+(finance?financeBonus(p,terms.down,terms.installments)+(c.wantsFinance?4:0):0)):p);
  const middle=money((amount+c.target)/2);
  c.offer=money(clamp(c.type==="sell"?Math.min(middle,affordable):Math.max(middle,affordable),bounds.min,bounds.max));
  c.offerTrade=trade;c.counterTerms760=terms;
  c.messages.push({
    by: "npc",
    text:
      pick([
        c.style === "econômico"
          ? "Meu orçamento está apertado."
          : "Ainda não consigo aceitar esse valor.",
        "Estamos próximos, mas precisamos ajustar.",
        "Comparei com outras lojas e posso oferecer outra condição.",
      ]) +
      " Que tal " +
      c.offer.toLocaleString("pt-BR", { style: "currency", currency: "BRL" }) +
      "?",
  });
  return false;
}
export function closeChat(s, id) {
  let c = s.chat.find((x) => x.id === id);
  if (c && c.status === "open") {
    c.status = "closed";
    if(c.type==="sell")s.noRejectStreak765=0;
    c.messages.push({ by: "npc", text: "Entendo. Obrigado pelo seu tempo." });if(c.sales900&&!c.connect)reject900(s);else fillProposals(s);
  }
}
export function chatMessage(s, id, text) {
  const c = s.chat.find((x) => x.id === id);
  advanceLead913(s,c);
  if (!c || c.status !== "open") throw Error("Conversa indisponível.");
  const t = String(text).trim().slice(0, 300);
  if (!t) return;
  touchLead913(c);c.messages.push({ by: "you", text: t });
  let lower = t.toLowerCase();
  let answer = lower.match(/troca|entrada/)
    ? c.tradeId
      ? "Posso oferecer meu " +
        getItem(c.tradeId).model +
        " e complementar em dinheiro."
      : "Neste negócio prefiro trabalhar à vista."
    : lower.match(/preço|valor|desconto|barato/)
      ? "Podemos rever o valor. Envie uma contraproposta no controle abaixo."
      : lower.match(/condiç|quilometr|estado/)
        ? `O veículo está com condição estimada de ${c.condition}%. Podemos levar isso em conta.`
        : lower.match(/obrigad|valeu/)
          ? "Eu que agradeço! Aguardo sua decisão."
          : pick([
              "Faz sentido. O que você propõe em dinheiro?",
              "Entendi sua condição. Preciso equilibrar preço e orçamento.",
              "Podemos considerar essa opção; envie um valor para eu avaliar.",
            ]);
  c.messages.push({ by: "npc", text: answer });
  c.messages=c.messages.slice(-30);
}
export function hire(s, id) {
  const staff = staffCatalog.find((x) => x.id === id);
  if (!staff || s.staff.includes(id)) throw Error("Funcionário indisponível.");
  const blocked=staffHireBlock(s,id,careerLevel(s));if(blocked)throw Error(blocked);
  requireFunds(s, staff.fee);
  s.cash -= staff.fee;
  s.staff.push(id);
  record(s, "Contratação", -staff.fee, staff.name);
}
export function fire(s, id) {
  s.staff = s.staff.filter((x) => x !== id);
  if(s.empire?.staffPaused)s.empire.staffPaused=s.empire.staffPaused.filter(x=>x!==id);
}
export function payBills(s) {
  if (s.bills <= 0) throw Error("Não há contas pendentes.");
  const paid=bankPayment762(s,s.bills);requireFunds(s,paid);
  s.cash -= paid;noteService762(s,"bank",paid);
  record(s, "Despesas", -paid, "Contas da concessionária"+(paid<s.bills?" · desconto acionista":""));
  s.bills = 0;
}
export function upgrade(s) {
  if(s.level>=100)throw Error("Nível máximo atingido.");
  if(s.tutorialComplete&&s.level>=10&&s.xp<xpForLevel(s.level+1))throw Error("Ganhe XP para liberar a próxima expansão.");
  const price = s.level * s.level * 45000;
  requireFunds(s, price);
  s.cash -= price;
  s.level++;
  s.capacity += 4;
  gain(s, 80);
  record(s, "Expansão", -price, "Nível " + s.level);
}
export function financeExpansion(s,principal){
 const price=s.level*s.level*45000;if(!Number.isSafeInteger(principal)||principal!==price-Math.ceil(price*.2)||s.cash<price-principal)throw Error("Entrada insuficiente.");
 s.cash+=principal;try{upgrade(s);}catch(e){s.cash-=principal;throw e;}
}
export function repairCost757(s,u,missing=100-u.condition){
  return money(
    ((getItem(u.modelId).price * Math.max(0,missing)) / 100) *
      (.18-.08*Math.min(1.5,staffEfficiency(s,"mechanic")))*(1-Math.min(.65,(techBonus(s,"repair")+10*staffEfficiency(s,"detailer"))/100))*(1-discount762(s,"workshop")),
  );
}
export const repairDuration770=(s,u)=>Math.max(60000,(100-u.condition)*30000*(1+Math.log10(1+getItem(u.modelId).price/100000))*workshopTime767(s));
export function repair(s, id) {
  const u = s.inventory.find((x) => x.id === id);
  requireAvailableUnit(u);
  if (u.condition >= 100) throw Error("Veículo em perfeitas condições.");
  const fee = repairCost757(s,u);
  requireFunds(s, fee);
  s.cash -= fee;noteService762(s,"workshop",fee);
  u.service={type:"mechanic",end:gameNow()+repairDuration770(s,u)};
  u.purchaseCost74??=u.cost;u.cost += fee;
  record(s, "Manutenção", -fee, getItem(u.modelId).model);
}
export function simPurchase(s, id) {
  const p = deliveryPack(id);
  if (!p) throw Error("Pacote inválido.");
  if (packageActive(p,s))
    throw Error("Benefício já ativo.");
  s.pistons += p.pistons || 0;
  s.fragments += p.fragments || 0;
  if(p.pass&&!s.pass)s.passStartedAt753=gameNow();
  s.pass = s.pass || !!p.pass;
  s.club = s.club || !!p.club;
  if(p.vip&&!activeVIP(s)){s.vipLevel=1;const now=gameNow();s.vipStartedAt=now;s.vipUntil=now+30*DAY;s.vip=true;s.vipHistory??=[];s.vipHistory.push({start:now,end:s.vipUntil});s.vipHistory=s.vipHistory.slice(-12);}
  s.ipvaTokens=(s.ipvaTokens||0)+(p.ipvaTokens||0);s.superTokens=(s.superTokens||0)+(p.superTokens||0);s.megaphones=(s.megaphones||0)+(p.megaphones||0);
  if(p.collector)s.superCollector=true;
  grantPassCars(s);grantClubCollector(s);
  fillProposals(s);
  s.purchasesSim??=[];s.purchasesSim.unshift({
    id: uid(),
    pack: p.name,
    price: p.price||0, pistonCost:p.pistonCost||0,
    at: gameNow(),
    status: "SIMULADO",
  });
  s.purchasesSim=s.purchasesSim.slice(0,100);
}
export function buyPack(s,id){
 const p=packs.find(x=>x.id===id);if(!p||!p.pistonCost)throw Error("Solicite pistões pelo WhatsApp.");
 if(packageActive(p,s))throw Error("Benefício já ativo.");
 if(s.pistons<p.pistonCost)throw Error("Pistões insuficientes.");
 simPurchase(s,id);s.pistons-=p.pistonCost;
}
export function deliverGrant(s,car,source="Presente",now=gameNow(),immediate=false){
 const u=unit(car.id,0);u.dossier72.origin=source;log72(u,"Aquisição: "+source,now);
 if(!immediate&&s.supplier910Enabled&&(eventOnly(car)||source==="Lançamento")){const q=quote910(s,car,null,{},now);u.supplierOrigin910="Eventos";noteService762(s,"log",q.fee,now);enqueueDelivery(s,u,car,{source:"Eventos · "+source,now,grant:true,price:q.reference,fee:q.fee,market:true,toDetran:true,channel804:"Eventos",duration910:q.duration});s.capacity=Math.max(s.capacity,garageCount(s)+reservedSlots(s));return u;}
 if(!immediate&&(requiresDelivery(car)||car.season===3||["CarPass","VIP","Temporada Março"].includes(source)))enqueueDelivery(s,u,car,{source,now,grant:true,...(s.ownerUid&&s.tutorialComplete?{market:true,toDetran:true,channel804:logChannel804(car,source)}:{})});
 else s.inventory.push(u);
 s.capacity=Math.max(s.capacity,garageCount(s)+reservedSlots(s));
 return u;
}
export function grantClubCollector(s,now=gameNow()){
 if(s.club&&!s.clubWelcome){s.clubWelcome=true;s.pistons+=30000;s.lemansUntil=now+7*DAY;s.lemansBase=s.sales||0;s.lemans743Migrated=true;
  const future=cars.filter(c=>!eventOnly(c)&&!c.dynamic&&c.releaseAt>now),car=future.find(c=>c.id==="v159")||future[0]||regularCars[0];
  s.capacity=Math.max(s.capacity,garageCount(s)+reservedSlots(s)+1);if(car){deliverGrant(s,car,"Super Concessionária",now);record(s,"Super Concessionária",0,car.model+" • presente");}
 }
 if(s.superCollector){s.collectorModels??=(s.collectorGrants?cars.filter(c=>!c.dynamic&&c.season!==3).map(c=>c.id):[]);let added=0;for(const car of cars.filter(c=>!eventOnly(c)&&!variantLocked(c)&&!c.color73&&!s.collectorModels.includes(c.id)&&(!c.releaseAt||now>=c.releaseAt))){for(let i=0;i<5;i++)deliverGrant(s,car,"Super Colecionador",now);s.collectorModels.push(car.id);added+=5;}s.collectorGrants=true;if(added)s.capacity=Math.max(s.capacity,garageCount(s)+reservedSlots(s)+8);}
}
export function redeemPistons(s, amount) {
  if (!Number.isInteger(amount) || amount <= 0 || s.pistons < amount)
    throw Error("Pistões insuficientes.");
  s.pistons -= amount;
  s.cash += amount * 5;
  record(s, "Resgate", amount * 5, "Pistões convertidos");
}
export function cosmetic(s, type, id, cost) {
  const key = type === "skin" ? "skins" : "decor";
  if (s[key].includes(id)) throw Error("Item já obtido.");
  if (s.pistons < cost) throw Error("Pistões insuficientes.");
  s.pistons -= cost;
  s[key].push(id);
  if (key === "skins") s.activeSkin = id;
  else s.activeDecor = id;
}
export function equipCosmetic(s, type, id) {
  const key = type === "skin" ? "skins" : "decor";
  if (!s[key].includes(id)) throw Error("Adquira o item primeiro.");
  if (key === "skins") s.activeSkin = id;
  else s.activeDecor = id;
}
export const rewardFor = (level,premium,s={}) => {
 const scale=Math.min(1+Math.floor((level-1)/10),20),m=(premium?1.3:1)*rewardMultiplier(s);
 const r={required:missionXp750(level,s),cash:Math.round((250+scale*80)*m),pistons:Math.round((3+Math.ceil(scale/2))*m),fragments:0,ipvaTokens:0,superTokens:0,megaphones:0,carId:null,collectibleId:null};
 if(level%5===0)r.ipvaTokens=1;
 if(level%7===0)r.megaphones=1;
 if(level%12===0){r.fragments=1;const models=cars.filter(c=>c.category==="Fragmentos"&&auctionNPCAllowed(c));r.fragmentModelId=models[(Math.floor(level/12)-1)%models.length]?.id||null;}
 if(level%8===0)r.tuningParts=1;
 if(level%15===0)r.superTokens=1;
 if(level%25===0){const max=Math.min(2000000,65000+level*4500);const eligible=regularCars.filter(c=>c.price<=max&&auctionNPCAllowed(c)).sort((a,b)=>b.price-a.price);r.carId=eligible[0]?.id||"v1";}
 if(level%40===0){const eligible=collectibles.filter(c=>c.price<=Math.min(2000000,20000+level*3500)).sort((a,b)=>b.price-a.price);r.collectibleId=eligible[0]?.id||null;}
 const override=s.missionRewards?.[(premium?"p":"f")+level];return override?{...r,...override,required:r.required}:r;
};
export function claimReward(s, level, premium) {
  if (!Number.isInteger(level) || level < 1 || level > MAX_REWARD_LEVEL)
    throw Error("Recompensa inválida.");
  const id = (premium ? "p" : "f") + level,
    r = rewardFor(level, premium,s);
  if (s.claimed.includes(id) || !missionEligible(level,s) || (premium && !s.pass))
    throw Error("Recompensa bloqueada ou já resgatada.");
  s.claimed.push(id);
  grantCampaignReward(s,r);
  record(s, "Prêmio", r.cash, "Trilha " + level);
}
export const eventList=(s,now=gameNow())=>betaEvents(s,now);
export const cleanCost770=(s,u)=>Math.round(Math.max(50,Math.round(getItem(u.modelId).price*.001))*(1-discount762(s,"workshop")));
export function cleanCar(s,id){
 const u=requireAvailableUnit(s.inventory.find(x=>x.id===id));if((u.cleanliness??100)>=100)throw Error("Veículo já está limpo.");
 const fee=cleanCost770(s,u);requireFunds(s,fee);s.cash-=fee;noteService762(s,"workshop",fee);u.purchaseCost74??=u.cost;u.cost+=fee;u.service={type:"detail",end:gameNow()+Math.max(60000,(100-u.cleanliness)*10000*(1+Math.log10(1+getItem(u.modelId).price/100000))*workshopTime767(s))};record(s,"Estética", -fee,getItem(u.modelId).model);
}
export function tuneCar(s,id,kit,pay){const u=s.inventory.find(x=>x.id===id);installTuning(s,u,kit,pay,getItem(u?.modelId)?.price||0);log72(u,"Tuning instalado",gameNow(),kit);count72(s,"tuning");}
export function tuneCash72(s,u,kit){installTuning(s,u,kit,"cash",getItem(u?.modelId)?.price||0);}
export function sellRestored761(s,id){const u=s.inventory.find(x=>x.id===id);requireAvailableUnit(u);if(!u.salvage||s.chat.some(c=>c.status==="open"&&c.unitId===id)||eventOnly(getItem(u.modelId)))throw Error("Restaurado indisponível para revenda.");const price=Math.round(vehicleValue(getItem(u.modelId),u.condition,u.tuning)*.92);sellCareer72(s,u,price,"salvage");rank64Add(s,"salvageSell");return price;}
export function sellCareer72(s,u,price,channel="physical"){ensureQuota(s,"sale",channel);const i=s.inventory.findIndex(x=>x.id===u.id);if(i<0)throw Error("Exemplar não encontrado.");s.inventory.splice(i,1);for(const ad of s.ads||[])if(ad.unitId===u.id)closeAd903(s,ad);const c=getItem(u.modelId);if(enabled900(s)){const f=salesFees900(s,u,price,{marketplace:channel==="marketplace"});bankTransfer900(s,price-f.total,"Venda · transferência",c.model);postFees900(s,f);bankVolume900(s,price);price-=f.total;}else s.cash+=price;s.sales++;s.dailySales++;s.weekSales++;s.revenue+=price;s.profit+=price-u.cost;if((c.marketClass||c.category)==="Populares")s.popularSales++;noteSale(s,price,u.cost,0,channel,c,{unit:u,price,sales900:enabled900(s)});noteSpecialty(s,c);gain(s,75);record(s,"Venda de carreira",price,c.model);fillProposals(s);}
export const ensureSale72=s=>ensureQuota(s,"sale");export const noteQuota72=(s,c)=>noteSale(s,0,0,0,"physical",c);
export function convertFragments(s,id,n){const c=getItem(id);if(c?.category!=="Fragmentos")throw Error("Modelo inválido.");exchangeFragments(s,id,n);}
export function unlockVIP(s,level){activateVIP(s,level);}
export function grantCampaignReward(s,r,eventReward=false){
 for(const k of ["cash","pistons","ipvaTokens","superTokens","megaphones","tuningParts"])s[k]=(s[k]||0)+(r[k]||0);
 if(r.fragments){if(r.fragmentModelId&&getItem(r.fragmentModelId)?.category==="Fragmentos")grantFragments(s,r.fragmentModelId,r.fragments);else s.fragments=(s.fragments||0)+r.fragments;}
 if(r.carId&&getItem(r.carId)&&(!eventOnly(getItem(r.carId))||eventReward||r.adminOverride754)&&(!eventOnly(getItem(r.carId))||!s.exclusiveEventAwards743?.[r.carId]||r.adminOverride754)){if(eventOnly(getItem(r.carId)))(s.exclusiveEventAwards743??={})[r.carId]=true;for(let i=0;i<(r.carQuantity||1);i++)deliverGrant(s,getItem(r.carId),"Recompensa");s.capacity=Math.max(s.capacity,garageCount(s)+reservedSlots(s));}
 if(r.collectibleId&&getItem(r.collectibleId)){for(let i=0;i<(r.collectibleQuantity||1);i++)s.collection.push(unit(r.collectibleId,0));}
 if(r.xp)gain(s,r.xp);
}
export function claimNotice(s,notice,now=gameNow()){
 s.noticeClaims??=[];
 if(!notice||retiredTestAnnouncement771(notice)||!notice.reward||notice.start>now||notice.end<=now||s.noticeClaims.includes(notice.id))throw Error("Comunicado indisponível ou recompensa já resgatada.");
 s.noticeClaims.push(notice.id);grantCampaignReward(s,notice.reward);record(s,"Comunicado",notice.reward.cash||0,notice.title);
}
export function settleAdminEvents(s,now=gameNow()){
 processAdminEvents(s,now,metricValue,(reward,e,stage)=>{grantCampaignReward(s,reward,true);rank64Add(s,"eventCars",reward.carQuantity||0);rank64Add(s,"eventCash",reward.cash||0);rank64Add(s,"eventXP",reward.xp||0);rank64Add(s,"eventPistons",reward.pistons||0);if(!stage)rank64Add(s,"eventCount");record(s,"Evento",reward.cash||0,e.title+(stage?" · "+stage.title:" · concluído"));},betaEvents(s,now).filter(e=>e.autoRewards));
}
export function claimEvent(s,id){
  updateEventBaselines(s); const e=eventList(s).find(x=>x.id===id);
  if(!e||e.disabled74||e.autoRewards||e.start>gameNow()||e.end<=gameNow()||e.progress<e.goal||s.eventClaims.includes(id))throw Error("Evento ainda não concluído ou já resgatado.");
  s.eventClaims.push(id);rank64Add(s,"eventCount");rank64Add(s,"eventCars",e.carQuantity||0);rank64Add(s,"eventCash",e.cash||0);rank64Add(s,"eventXP",e.xp||0);rank64Add(s,"eventPistons",e.pistons||0);if(e.group==="Temporada"){const remaining=Math.max(1,e.end-gameNow());for(let i=0;i<4;i++){const due=gameNow()+Math.floor(remaining*i/4);localMail(s,e.title+" · "+(i+1)+"/4","Recompensa gradual de temporada",{...(i===3?Object.fromEntries(["xp","ipvaTokens","superTokens","megaphones","tuningParts","fragmentModelId","carId","carQuantity","adminOverride754","collectibleId","collectibleQuantity"].filter(k=>e[k]!=null).map(k=>[k,e[k]])):{}),cash:Math.floor(e.cash/4)+(i===3?e.cash%4:0),pistons:Math.floor(e.pistons/4)+(i===3?e.pistons%4:0),fragments:i===3?e.fragments:0},due,id+"-"+i);}}else grantCampaignReward(s,e,e.id.startsWith("admin-"));
  gain(s,100);record(s,"Evento",e.cash,e.title);updateEventBaselines(s);
}
export function spawnAuction(s, delay = 0, exclusive = false, forcedCar = null, now = gameNow()) {
  const car = forcedCar || pick(
    cars.filter(
      (x) => auctionNPCAllowed(x,now)&&(!s.tutorialComplete||!restrictedAuction(x,now))&&((x.category === "Leilão") || (!exclusive && regularCars.includes(x))),
    ),
  );
  if(!car||!auctionNPCAllowed(car,now)||s.tutorialComplete&&(restrictedAuction(car,now)||(!auctionWindow762(now,s.auctionSchedule769).open||now+240000+delay>auctionWindow762(now,s.auctionSchedule769).next)))return false;
  const base = car.price;
  s.auctions.push({
    id: uid(),
    modelId: car.id,
    base, color:car.color||"original",
    condition: money(rand(70, 99)),
    seller: ["Supercoleção","Leilão"].includes(car.category) ? "Casa de Leilões 44K" : pick(npcNames),
    bid: money(base * (car.category==="VIP"?1.1:car.season===2?1:0.8)),
    leader: null,
    bids: [],
    cap: money(
      base * (car.category==="VIP"?2:1) *
        (Math.random() < 0.12
          ? Math.random() < 0.32
            ? 15
            : rand(5, 15)
          : rand(0.85, 2.1)),
    ),
    ends: now + 120000 + delay + money(rand(0, 120000)),
    settled: false,
  });
}
export function listAuction(s, id) {
  requireFeature(s,"auctions");
  const held = s.inventory.find(u => u.id === id);
  if(held?.history?.quarantine)throw Error("Documentação irregular: revenda somente no Marketplace.");
  if(s.tutorialComplete)requireAuctionWindow762(gameNow(),120000,s.auctionSchedule769);if(s.tutorialComplete&&activePlayerListing(s))throw Error("Já existe anúncio ativo.");
  if(held&&restrictedAuction(getItem(held.modelId)))throw Error("Veículos exclusivos não podem ser leiloados.");
  if (held && getItem(held.modelId).category === "Supercoleção") throw Error("Supercolecionáveis só podem ser revendidos pelo chat social.");
  ensureQuota(s,"sale","auction");
  const u = removeUnit(s, id),
    car = getItem(u.modelId);
  s.auctions.push({
    id: uid(),
    modelId: u.modelId,
    base: Math.max(1,vehicleValue(car,u.condition,u.tuning)),
    cost: u.cost,
    condition: u.condition,color:u.color||"original",
    unit: u,
    seller: "player",
    bid: money(car.price * (car.category==="VIP"?1.1:car.season===2?1:.8)),
    leader: null,
    bids: [],
    cap: money(
      car.price * (car.category==="VIP"?2:1) *
        (Math.random() < 0.15
          ? Math.random() < 0.35
            ? 15
            : rand(7, 15)
          : rand(0.8, 2.4)),
    ),
    ends: gameNow() + 120000,
    settled: false,
  });
  fillProposals(s);
}
export const auctionCeiling=a=>a.base*(getItem(a.modelId)?.category==="VIP"?30:15);
export const nextBid = (a) =>
  a.leader
    ? Math.min(auctionCeiling(a), a.bid + Math.max(100, money(a.bid * 0.035)))
    : a.bid;
export function bidAuction(s, id, amount, now = gameNow(), autoMinimum=false) {
  requireFeature(s,"auctions",now);
  const a = s.auctions.find((x) => x.id === id);
  if (!a || a.settled || a.ends <= now) throw Error("Leilão encerrado.");
  if(s.tutorialComplete){requireAuctionWindow762(now,0,s.auctionSchedule769);if(restrictedAuction(getItem(a.modelId),now))throw Error("Categoria indisponível no leilão.");}else if(eventOnly(getItem(a.modelId)))throw Error("Exclusivo de eventos: não negociável.");
  if (a.seller === "player")
    throw Error("Você não pode dar lance no próprio veículo.");
  if (a.leader === "player") throw Error("Você já lidera este lote.");
  ensureQuota(s,"purchase","auction"); requireSpace(s);
  amount = autoMinimum?nextBid(a):money(Number(amount));
  if (!Number.isFinite(amount) || amount > auctionCeiling(a))throw Error("Lance fora do intervalo permitido.");
  if(amount<nextBid(a))throw Error("O lance mínimo mudou para R$ "+nextBid(a).toLocaleString("pt-BR")+". Abra o lote novamente.");
  const quote=auctionQuote(getItem(a.modelId),amount);
  requireFunds(s,quote.total);
  s.cash-=quote.total;
  a.playerReserved=quote.total;a.playerFreight=quote.fee;
  a.bid = amount;
  a.leader = "player";
  a.bids.unshift({ name: s.name, amount, at: now });rank64Add(s,"bids");rank64Min(s,"minBid",amount);rank64Max(s,"maxBid",amount);
  record(s, "Reserva de lance + taxas", -quote.total, getItem(a.modelId).model);
}
export function npcBid(s, a, now) {
  if (a.settled || a.ends <= now || a.bid >= a.cap || a.bid >= auctionCeiling(a))
    return;
  let amount = Math.min(
    a.cap,
    auctionCeiling(a),
    a.leader
      ? Math.max(
          nextBid(a),
          money(a.bid * rand(1.04, a.cap > 5 * a.base ? 1.9 : 1.15)),
        )
      : a.bid,
  );
  if (amount < nextBid(a)) return;
  const candidates = s.rivals.filter(
    (n) => n.name !== a.leader && n.cash >= amount,
  );
  if (!candidates.length && (getItem(a.modelId).category === "Supercoleção" || getItem(a.modelId).category === "VIP" || (amount > a.base * 3 && a.cap > a.base * 5))) {
    // wealthy collectors are independent of rival dealerships
    candidates.push({ name: "Colecionador Elite " + Math.floor(rand(10, 99)) });
  }
  if (!candidates.length) return;
  if (a.leader === "player") {
    const refund=a.playerReserved||a.bid;s.cash+=refund;
    record(s,"Lance devolvido",refund,getItem(a.modelId).model);delete a.playerReserved;delete a.playerFreight;
  }
  a.bid = amount;
  a.leader = pick(candidates).name;
  a.bids.unshift({ name: a.leader, amount, at: now });
  a.bids = a.bids.slice(0, 30);
}
export function settleAuction(s, a, now = gameNow()) {
  if (a.settled || a.ends > now) return false;
  a.settled = true;
  const car = getItem(a.modelId);
  if (a.seller === "player") {
    if (a.leader) {
      const commission=Math.round(auctionFee(a.bid)*(ownership762(s,"auction",now)>=50?.5:1)),net=a.bid-commission;s.cash+=net;noteService762(s,"auction",commission,now); noteSale(s,net,a.cost,0,"auction",car,{unit:a.unit,price:a.bid,counterparty:a.leader});
      s.sales++;
      s.dailySales++;
      s.weekSales++;
      if ((car.marketClass||car.category) === "Populares") s.popularSales++;
      s.revenue += net;
      s.profit += net - a.cost;
      gain(s, 100);
      record(s, "Leilão vendido (taxa deduzida)", net, car.model);
    } else {
      s.inventory.push(a.unit);
    }
  } else if (a.leader === "player") {
    enqueueDelivery(s,stamp72({...unit(a.modelId,a.playerReserved||a.bid,a.condition,a.color),id:"lot-"+a.id,dossier72:undefined,acquired:a.ends,wearAt:a.ends},"Leilão",a.ends),car,{source:"Leilão",price:a.bid,fee:a.playerFreight||0,now:a.ends,grant:true});advanceTransport(s,now);
    if(a.seller==="Casa de Leilões 44K")s.houseSpent=(s.houseSpent||0)+a.bid;
    s.purchases++; noteBuy(s,"auction",car,"auction",{price:a.bid,origin:"auction",counterparty:a.seller});
    gain(s, 35);
    record(s, "Leilão arrematado", 0, car.model + " • " + a.bid);
  } else if (a.leader) {
    let rival = s.rivals.find((n) => n.name === a.leader);
    if (rival && rival.cash >= a.bid) {
      rival.cash -= a.bid;
      rival.garage ??= [];
      rival.garage.push({ modelId: a.modelId, cost: a.bid });
      rival.stock = rival.garage.length;
      rival.purchases++;
      rival.score += 20;
      if(a.seller==="Casa de Leilões 44K")s.houseSpent=(s.houseSpent||0)+a.bid;
    }
  }
  return true;
}
// Uma pulsação avança o mundo. O tempo é limitado ao período ativo; não existe
// servidor rodando quando o navegador está fechado.
export function tick(s, now = gameNow(), force = false, {deferExhibitions=false}={}) {
  advanceLeads913(s,now);
  settleBarn(s,now,{reservedSlots,uid});advance72(s,now);advance70(s,now);vipDaily(s,now);advanceTransport(s,now);advanceGarage(s,now);advanceEmpire(s,now,{deferExhibitions});
  const researchFinished=finishResearch(s,now);grantLaunchRewards(s,now);grantClubCollector(s,now);
  if (now - s.lastTick < 12000 && !force) return researchFinished;
  s.lastTick = now; refreshLimits(s,now); updateEventBaselines(s,now);
  const day = today(now);
  if (day !== s.day) {
    s.day = day;
    // As métricas diárias são zeradas exclusivamente por refreshLimits.
    const em=empireState(s);if(!s.ownerUid)em.salaryDue=(em.salaryDue||0)+s.staff.reduce((n,id)=>n+staffWage(s,id),0);
    s.bills += money(
      (1200 + s.level * 300) *
        (1-Math.min(.35,.2*staffEfficiency(s,"legal"))),
    );
  }
  if (now - s.weekStart >= 7 * 86400000) {
    s.weekStart = now;
    s.weekSales = 0;
  }
  for (const a of s.auctions) {
    if (!settleAuction(s, a, now) && !a.settled && (!s.tutorialComplete||auctionWindow762(now,s.auctionSchedule769).open&&!restrictedAuction(getItem(a.modelId),now)) && Math.random() < 0.62)
      npcBid(s, a, now);
  }
  s.auctions = s.auctions.filter((a) => !a.settled || now - a.ends < 600000);
  if(!s.tutorialComplete)ensureSpecialAuctions(s, now);
  for(let attempts=0;!s.tutorialComplete&&attempts<5&&s.auctions.filter(a=>!a.settled&&!["Supercoleção","VIP"].includes(getItem(a.modelId)?.category)).length<5;attempts++){const before=s.auctions.length;spawnAuction(s,0,false,null,now);if(s.auctions.length===before)break;}
  if(s.tutorialComplete&&!localSystemPaused(s,"auctions")&&auctionWindow762(now,s.auctionSchedule769).open&&s.auctions.filter(a=>!a.settled&&a.ends>now&&a.seller!=="player").length<2)spawnAuction(s,0,false,null,now);
  grantPassCars(s,now);
  if(!localSystemPaused(s,"staff")&&!localSystemPaused(s,"marketplace")&&staffActive(s,"marketing762")&&now-(s.lastMarketing762||0)>=MAINTENANCE_MS){s.lastMarketing762=now;const u=s.inventory.find(u=>availableUnit(u)&&!u.staffProtected&&!eventOnly(getItem(u.modelId))&&!(s.ads||[]).some(a=>a.unitId===u.id&&!a.closed));if(u)try{publishAd(s,u.id,"custom",getItem(u.modelId).price,now,500*factor903(getItem(u.modelId).price));}catch{}}
  updateAds(s, now);
  if(!localSystemPaused(s,"staff")&&!localSystemPaused(s,"sales"))autoTeamSale(s,now);
  const rivalPool=regularCars.filter(c=>auctionNPCAllowed(c,now));
  for (let i = 0; i < 3 && s.rivals?.length && rivalPool.length; i++) {
    const r = pick(s.rivals),
      car = pick(rivalPool);
    r.garage ??= Array.from({ length: r.stock || 0 }, () => ({
      modelId: pick(rivalPool).id,
      cost: 80000,
    }));
    r.level ??= 1;
    const reserved = s.auctions
      .filter((a) => !a.settled && a.leader === r.name)
      .reduce((t, a) => t + a.bid, 0);
    if (
      r.garage.length > 0 &&
      (r.style === "agressivo" || Math.random() < 0.53)
    ) {
      const free=r.garage.map((u,i)=>({u,i})).filter(({u})=>!s.chat.some(c=>c.status==="open"&&c.type==="buy"&&c.rivalId===r.id&&c.modelId===u.modelId));
      if(!free.length)continue;
      const i=pick(free).i,
        held = r.garage[i],
        vehicle = getItem(held.modelId),
        p = money(vehicle.price * rand(0.82, 1.25));
      r.garage.splice(i, 1);
      r.cash += p;
      r.sales++; r.revenue=(r.revenue||0)+p;r.profit=(r.profit||0)+p-held.cost;
      r.score += money(rand(35, 85));
      r.activity = "Vendeu " + vehicle.model;
    } else if (
      r.cash - reserved >= car.price &&
      r.garage.length < 8 + r.level * 4
    ) {
      const agreed = money(car.price * rand(0.85, 1));
      r.cash -= agreed;
      r.garage.push({ modelId: car.id, cost: agreed });
      r.purchases++;
      r.score += 15;
      r.activity =
        "Comprou " +
        car.model +
        " por " +
        agreed.toLocaleString("pt-BR") +
        " reais";
    } else if (r.cash - reserved > r.level * 25000 && r.score > r.level * 400) {
      r.cash -= r.level * 25000;
      r.level++;
      r.activity = "Ampliou a loja ao nível " + r.level;
    } else {
      r.activity = "Negociando com clientes";
    }
    r.stock = r.garage.length;
    s.news.unshift({ name: r.name, text: r.activity, at: now });
  }
  s.news = s.news.slice(0, 30);
  if (
    !localSystemPaused(s,"staff")&&!localSystemPaused(s,"sales")&&(s.quotaSales||0)+s.auctions.filter(a=>!a.settled&&a.seller==="player").length+(s.sharedReservations||[]).filter(r=>["listing","offerVehicle"].includes(r.kind)).length<quotaLimit(s,"physical","sale") && salesTeam(s).length &&
    s.inventory.length &&
    Math.random() < Math.min(.4,salesTeam(s).reduce((n,id)=>n+.12*staffEfficiency(s,id),0))
  ) {
    const candidate=s.inventory.filter(v=>availableUnit(v)&&staffCanHandle(s,v)&&!s.chat.some(c=>c.status==="open"&&c.unitId===v.id)).map(u=>({u,p:staffSalePrice(s,salesTeam(s).sort((a,b)=>staffEfficiency(s,b)-staffEfficiency(s,a))[0],vehicleValue(getItem(u.modelId),100,u.tuning),u.condition,Math.random())})).find(({u,p})=>staffAllows(s,u,p)&&salesTeam(s).some(role=>staffCanRole762(s,role,u,p)));
    if (candidate) {
      const {u,p}=candidate;
      if(enabled900(s)){sellCareer72(s,u,p);return true;}
      removeUnit(s, u.id);noteSpecialty(s,getItem(u.modelId));
      const finance=!localSystemPaused(s,"bank")&&staffActive(s,"financeSeller750")&&financeConfig(s).enabled&&careerLevel(s)>=15&&(s.financeCount||0)<quotaLimit(s,"finance","sale")&&(s.empire?.receivables?.length||0)<80&&Math.random()<.5;
      let received=p;if(finance){const cfg=financeConfig(s);received=createReceivable(s,{name:"Cliente da equipe",defaultRisk:2},u,p,Math.max(30,100-cfg.maxPercent),now,cfg.installments);consumeQuota743(s,"finance:sale",now);s.financedSales=(s.financedSales||0)+1;}s.cash+=received;
      noteSale(s,received,u.cost,0,"physical",getItem(u.modelId),{unit:u,price:p,financed:finance});
      s.sales++;
      s.dailySales++;
      s.weekSales++;
      if ((getItem(u.modelId).marketClass||getItem(u.modelId).category) === "Populares") s.popularSales++;
      s.revenue += received;
      s.profit += received - u.cost;
      gain(s, 60);
      record(s, finance?"Venda financiada pela equipe":"Venda automática", received, getItem(u.modelId).model);
    }
  }
  fillProposals(s);
  s.history.push(worth(s));
  s.history = s.history.slice(-35);
  return true;
}

// Compatibilidade de saves antigos: os bônus só são concedidos uma vez por modelo.
export function migrate(s,now=gameNow()) {
 if(!s)return s;if(enabled900(s))migrate900(s,now);preserveCareer750(s);for(const k of ["purchasesSim","claimed","eventClaims","noticeClaims","collection","ledger"])s[k]??=[];for(const k of ["xp","pistons","fragments","ipvaTokens","superTokens","megaphones","sales","purchases"])s[k]??=0;s.researchDone??=[];s.researchActive??=null;s.marchGrants??=[];finishResearch(s,now);grantClubCollector(s,now);s.vip??=false;s.passGrants??=[];s.vipGrants??=[];s.ads??=[];s.campaigns??=[];s.favoriteCars??=[];
  if(s.branchId750)s.rivals??=[];
  // Preserva os IDs e negócios antigos e completa exatamente quinze por liga.
  if(!s.branchId750&&(s.rivals||[]).length<leagueNames.length){
    s.rivals??=[];const existing=new Set(s.rivals.map(r=>r.id)),count=Array(7).fill(0);
    for(const [i,r] of s.rivals.entries()){r.league=Number.isInteger(r.league)&&r.league>=0&&r.league<7?r.league:i%7;count[r.league]++;}
    for(const [i,r] of leagueNames.entries())if(!existing.has(r.id)&&count[r.league]<15){
      const c=regularCars[i%regularCars.length];s.rivals.push({id:r.id,league:0,name:r.name,owner:r.name,cash:150000,score:0,revenue:0,profit:0,defaults:0,sales:0,purchases:0,stock:1,garage:[{modelId:c.id,cost:money(c.price*.9)}],level:1,style:["prudente","agressivo","premium","econômico","urgente"][i%5],activity:"Procurando oportunidades"});count[r.league]++;
    }
  }
  for(const u of s.inventory||[])if(!u.dossier72)stamp72(u,null,now);
  empireState(s,now);if(s.supplier910Enabled)advanceSupplierContracts910(s,now);completeSalvage(s,now);refreshLimits(s,now);vipDaily(s,now);advanceTransport(s,now);advanceGarage(s,now);updateEventBaselines(s,now);s.version=VERSION;if(s.tutorialComplete&&!s.houseMigrated73){s.auctions=(s.auctions||[]).filter(a=>a.seller==="player"||a.leader==="player"||a.settled);s.houseMigrated73=true;}grantPassCars(s,now);grantLaunchRewards(s,now);ensureSpecialAuctions(s,now);if(enabled900(s))fill900(s,now);return s;
}
export function grantPassCars(s,now=gameNow()){
  refreshLimits(s,now);let count=0;
  s.marchGrants??=[];const vipMarch=(s.vipHistory||[]).some(x=>x.start<=now&&x.end>Math.min(...cars.filter(c=>c.season===3).map(c=>c.releaseAt)))||(activeVIP(s,now));
  if(s.pass||vipMarch){const missing=cars.filter(c=>!eventOnly(c)&&c.season===3&&!variantLocked(c)&&now>=c.releaseAt&&(!c.formerPass753||s.pass&&passBenefit753(s,c))&&(s.pass||(s.vipHistory||[]).some(x=>x.start<=c.releaseAt&&x.end>c.releaseAt)||activeVIP(s,now)&&(s.vipStartedAt||0)<=c.releaseAt)&&!s.marchGrants.includes(c.id)&&(!s.ownerUid||!s.tutorialComplete||careerLevel(s)>=requiredLevel(c)));s.capacity=Math.max(s.capacity,garageCount(s)+reservedSlots(s)+missing.length);for(const c of missing){deliverGrant(s,c,"Temporada Março",now);s.marchGrants.push(c.id);record(s,"Temporada Março",0,c.model+" • presente");count++;}}
  const vipAtLaunch=(s.vipHistory||[]).some(x=>cars.some(c=>c.season===2&&x.start<=c.releaseAt&&x.end>c.releaseAt));
  for(const [enabled,key] of [[s.pass,"passGrants"],[activeVIP(s,now)||vipAtLaunch,"vipGrants"]]){
    if(!enabled)continue;s[key]??=[];
    const missing=cars.filter(c=>!eventOnly(c)&&!variantLocked(c)&&(!c.releaseAt||now>=c.releaseAt)&&!c.color73&&(key==="passGrants"&&(c.category==="CarPass"||c.formerPass753&&passBenefit753(s,c))&&c.season!==2&&(!c.dynamic||now>=c.releaseAt)||c.season===2&&now>=c.releaseAt&&(!c.formerPass753||key==="passGrants"&&passBenefit753(s,c))&&(key==="passGrants"||(s.vipHistory||[]).some(x=>x.start<=c.releaseAt&&x.end>c.releaseAt)||activeVIP(s,now)&&(s.vipStartedAt||0)<=c.releaseAt))&&!s[key].includes(c.id)&&(key!=="passGrants"||!s.ownerUid||!s.tutorialComplete||careerLevel(s)>=requiredLevel(c)));
    if(!missing.length)continue;
    s.capacity=Math.max(s.capacity,garageCount(s)+reservedSlots(s)+missing.length+4);
    for(const c of missing){deliverGrant(s,c,key==="passGrants"?"CarPass":"VIP",now);s[key].push(c.id);record(s,key==="passGrants"?"CarPass":"VIP",0,c.model+" • presente");count++;}
  }return count;
}
export function grantLaunchRewards(s,now=gameNow()){
  processLaunchEvents(s,cars,now,c=>{if(s.supplier910Enabled){(s.eventEntitlements910??={})[c.id]={id:c.id,at:now,status:"available"};return;}s.capacity=Math.max(s.capacity,garageCount(s)+reservedSlots(s)+1);deliverGrant(s,c,"Lançamento",now);record(s,"Lançamento",0,c.model+" • evento de peças");});
}
export function ensureSpecialAuctions(s, now = gameNow()) {
  if(s.tutorialComplete)return;
  for (const c of cars.filter(c => c.category === "Supercoleção"&&!c.variantOf)) {
    if (!s.auctions.some(a => !a.settled && a.modelId === c.id && a.seller === "Casa de Leilões 44K"))
      spawnAuction(s, 0, false, c, now);
  }
  // Uma oferta VIP esporádica da casa também permite acesso sem assinatura.
  if(s.tutorialComplete&&featureUnlocked(s,"auctions",now)&&!s.auctions.some(a=>!a.settled&&getItem(a.modelId)?.category==="VIP")&&(!s.nextVIPAuction||now>=s.nextVIPAuction)){
    const eligible=cars.filter(c=>c.category==="VIP"&&auctionNPCAllowed(c,now));if(eligible.length)spawnAuction(s,0,false,pick(eligible),now);
    s.nextVIPAuction=now+15*60000;
  }
}
export const adPlans = [
  {id:"social", name:"Anunciar no Jornal", cost:5000, duration:300000, reach:1000},
  {id:"boost", name:"Anunciar na Televisão", cost:15000, duration:600000, reach:10000},
  {id:"campaign", name:"Anunciar nas Redes Sociais", cost:40000, duration:900000, reach:25000},
];
function openSocialChat(s, p) {
  const existing = s.chat.find(c=>c.status==="open" && c.unitId && p.unitId===c.unitId);
  if(existing) return existing;
  const c={...p, id:p.rivalId&&p.id?p.id:uid(), offer:p.target, trade:!!p.tradeId, offerTrade:!!p.tradeId, status:"open", expiresAt:p.created+15*60000, attempts:0, messages:[{by:"npc",text:greeting(p)}]};
  if(isLead913(c))advanceLead913(s,c,c.created||gameNow());
  s.chat.unshift(c);s.chat=trimChats913(s.chat);return c;
}
export function previewListing903(s,rivalId,modelId) {
  const r=s.rivals.find(x=>x.id===rivalId), car=getItem(modelId);
  const existing=s.chat.find(x=>x.status==="open" && x.rivalId===rivalId && x.modelId===modelId);
  if(existing)return existing;
  if(!r || !r.garage.some(x=>x.modelId===modelId) || !car || eventOnly(car) || ["Supercoleção","VIP"].includes(car.category)) throw Error("Anúncio indisponível.");
  const history=historyFor(rivalId,modelId);if(s.tutorialComplete&&!history.factor)throw Error("Anúncio bloqueado por irregularidade documental.");const known=s.empire?.investigations?.[rivalId+":"+modelId];const target=money(car.price*.98*(known&&(!known.readyAt||known.readyAt<=gameNow())?known.factor||1:1));
  return {id:"listing903-"+rivalId+"-"+modelId,name:r.owner,style:r.style,type:"buy",modelId,unitId:null,rivalId,target,offer:target,status:"open",attempts:0,floor:money(target*0.83),ceiling:money(target*1.15),condition:known&&known.readyAt<=gameNow()?known.condition:100,actualCondition:npcActualCondition(rivalId,modelId),created:gameNow()};
}
export function contactListing(s,rivalId,modelId){const p=previewListing903(s,rivalId,modelId);return s.chat.find(c=>c.id===p.id&&c.status==="open")||openSocialChat(s,p);}
export function publishAd(s,id,planId,asking,now=gameNow(),reach=500,target="all") {
  if(enabled900(s)){
   if(s.tutorialComplete&&!s.club)throw Error("Anunciar exige Super Concessionária.");
   const u=requireAvailableUnit(s.inventory.find(u=>u.id===id)),car=getItem(u.modelId);if(eventOnly(car))throw Error("Veículo indisponível.");
   if(s.ads.some(a=>a.unitId===id&&!a.closed&&(!a.ends||a.ends>now)))throw Error("Esse veículo já está anunciado.");
   planId=({social:"classifieds",boost:"tv903",campaign:"social903"})[planId]||planId;
   const q=adQuote903(s,u,planId,asking,reach,target);
   bankTransfer900(s,-(q.media+q.listFee),"Marketplace · anúncio",car.model);bankVolume900(s,0,q.listFee+(q.custom?0:q.media));
   const a={id:uid(),unitId:id,modelId:u.modelId,asking:q.asking,planId,ends:q.plan.duration?now+q.plan.duration:0,reach:q.reach,cost:q.media,budget:q.media,spent:q.custom?0:q.media,rate:q.rate,target:q.target,profiles:q.plan.profiles,views:0,leads:0,listFee:q.listFee,created:now,sales900:true,marketing903:true,nextLead:now+120000,closed:false};
   s.ads.unshift(a);const active=s.ads.filter(x=>!x.closed||x.marketing903&&x.planId==="custom"&&!x.refunded903);s.ads=[...active,...s.ads.filter(x=>!active.includes(x)).slice(0,Math.max(0,60-active.length))];rank64Add(s,"ads");return null;
  }
  if(s.tutorialComplete&&!s.club)throw Error("Anunciar exige Super Concessionária.");
  const u=s.inventory.find(u=>u.id===id), plan=planId==="custom"?{id:"custom",name:"Campanha personalizada",reach:Math.max(100,Math.min(35000,Math.round(Number(reach)||100))),duration:300000,cost:Math.max(500,Math.min(35000,Math.max(100,Math.round(Number(reach)||100)))*2)}:adPlans.find(p=>p.id===planId);
  if(!u || !plan||eventOnly(getItem(u.modelId)))throw Error("Veículo ou campanha indisponível.");requireAvailableUnit(u);
  const c=getItem(u.modelId);
  asking=money(Number(asking));
  if(!Number.isFinite(asking)||asking<c.price*0.8||asking>c.price*15)throw Error("Preço deve ficar entre 80% e 1.500% da referência.");
  if(s.ads.some(a=>a.unitId===id && !a.closed && a.ends>now))throw Error("Esse veículo já está anunciado.");
  if(enabled900(s)){const listFee=Math.round(asking*config900(s).listFee);bankTransfer900(s,-(plan.cost+listFee),"Marketplace · anúncio",c.model);bankVolume900(s,0,plan.cost+listFee);}else if(planId==="custom"&&s.tutorialComplete){const e=empireState(s),cap=Math.round(35000*Math.pow(1.035,careerLevel(s)-1));if((e.marketingDue||0)+plan.cost>cap)throw Error("Limite de marketing pendente: "+cap.toLocaleString("pt-BR"));e.marketingDue=(e.marketingDue||0)+plan.cost;}else {requireFunds(s,plan.cost);s.cash-=plan.cost;}
  const a={id:uid(),unitId:id,modelId:u.modelId,asking,planId,ends:now+plan.duration,reach:plan.reach,cost:plan.cost,views:0,leads:0,created:now,...(enabled900(s)?{sales900:true,nextLead:now+60000,listFee:Math.round(asking*config900(s).listFee)}:{})};
  s.ads.unshift(a); s.ads=s.ads.slice(0,60);rank64Add(s,"ads");
  if(!enabled900(s))record(s,"Marketing",-plan.cost,c.model+" • "+plan.name);addExpense(s,"Marketing",plan.cost,now);
  // Primeiro lead instantâneo: o jogador vê o retorno do anúncio.
  const chat=asking<=c.price*1.25&&(!s.tutorialComplete||c.price<250000)?adLead(s,a,u):null;
  return chat;
}
function adLead(s,a,u) {
  if(s.chat.filter(c=>c.status==="open").length>=50)return null;
  const car=getItem(u.modelId);
  const fit=money(Math.min(a.asking,vehicleValue(car,u.condition,u.tuning)*rand(0.9, a.planId==="campaign"?1.5:1.18)));
  if(a.sales900){const p=makeProposal900(s,{modelId:u.modelId,vip:"false",profile:a.marketing903?adProfile903(a):"pragmatico"});if(!p)return null;a.leads++;a.views=Math.max(a.views,1);return openSocialChat(s,{...p,lockedUnit:true,connect:true,marketingCost:a.spent??a.cost,adId903:a.id,unitId:u.id,target:fit,floor:Math.round(fit*.8),ceiling:Math.round(fit*1.12),quoteBasis:{unitId:u.id,modelId:u.modelId,condition:u.condition,target:fit,floor:Math.round(fit*.8),ceiling:Math.round(fit*1.12)}});}a.leads=Math.max(1,a.leads); a.views=Math.max(a.views,1);
  return openSocialChat(s,{name:pick(npcNames),style:car.category==="Supercoleção"?"colecionador":"flexível",type:"sell",lockedUnit:true,connect:true,marketingCost:a.cost||0,defaultRisk:2,modelId:car.id,unitId:u.id,target:fit,floor:money(fit*.8),ceiling:money(fit*1.12),condition:u.condition,created:gameNow()});
}
export function updateAds(s,now) {
  s.ads ??= [];
  for(const a of s.ads) {
    const u=s.inventory.find(u=>u.id===a.unitId);
    if(a.marketing903){if(a.closed||!u)closeAd903(s,a,now);else if(availableUnit(u))advanceAd903(s,a,u,now,adLead);continue;}
    if(a.closed || !availableUnit(u)){a.closed=true;continue;}
    if(a.sales900){if(a.ends<=now){a.closed=true;continue;}if(now<a.nextLead)continue;a.nextLead=now+60000;a.views=Math.min(a.reach,Math.max(a.views,Math.floor(a.reach*(now-a.created)/(a.ends-a.created))));if(!s.chat.some(c=>c.status==="open"&&c.unitId===u.id)&&a.asking<=getItem(u.modelId).price*1.25)adLead(s,a,u);continue;}const share=Math.max(0,Math.min(1,(now-a.created)/Math.max(1,a.ends-a.created)));a.views=Math.max(a.views||0,Math.floor(a.reach*share));a.leads=Math.max(a.leads||0,Math.floor(a.reach*.45*share));if(a.ends<=now){a.closed=true;continue;}
    if(!s.chat.some(c=>c.status==="open" && c.unitId===u.id) && a.asking<=getItem(u.modelId).price*1.25 && Math.random()<Math.max(.01,.55/(1+getItem(u.modelId).price/250000))*(a.planId==="custom"?Math.min(3,Math.max(.2,a.reach/2500)):a.planId==="campaign"?1.7:a.planId==="boost"?1.3:1)) adLead(s,a,u);
  }
}

export function autoTeamSale(s,now=gameNow()){
 if((s.quotaSales||0)>=quotaLimit(s,"physical","sale")||!s.club||!s.autoSales||now-(s.lastAutoSale||0)<600000)return false;
 const candidate=s.inventory.filter(v=>availableUnit(v)&&getItem(v.modelId)?.price<=150000&&staffCanHandle(s,v)&&!s.chat.some(c=>c.status==="open"&&c.unitId===v.id)).map(u=>{const c=getItem(u.modelId),price=money(Math.max(u.cost,c.price*u.condition/100)*1.025);return {u,c,price,total:price+Math.max(0,price-u.cost)};}).find(({u,total})=>staffAllows(s,u,total));
 if(!candidate)return false;const {u,c,total}=candidate;if(enabled900(s)){sellCareer72(s,u,candidate.price);s.lastAutoSale=now;return true;}removeUnit(s,u.id);noteSpecialty(s,c);s.cash+=total;s.sales++;s.dailySales++;s.weekSales++;s.revenue+=total;s.profit+=total-u.cost;
 if((c.marketClass||c.category)==="Populares")s.popularSales++;noteSale(s,total,u.cost,0,"physical",c,{unit:u,price:total});gain(s,75);s.lastAutoSale=now;record(s,"Equipe automática",total,c.model);fillProposals(s);return true;
}
export function contactBroadcastNPC(s,rivalId,modelId,intent){
 requireFeature(s,"connect");const r=s.rivals.find(x=>x.id===rivalId);if(!r)throw Error("Loja virtual indisponível.");
 if(intent==="sell"||(!intent&&r.garage.some(u=>u.modelId===modelId)))return contactListing(s,r.id,modelId);
 const u=s.inventory.find(v=>!eventOnly(getItem(v.modelId))&&!v.service&&!v.branch72&&(!modelId||v.modelId===modelId)&&!s.chat.some(c=>c.status==="open"&&c.unitId===v.id));
 if(!u)throw Error("Você não tem um veículo disponível para oferecer.");
 const target=money(getItem(u.modelId).price*u.condition/100*1.04);
 return openSocialChat(s,{name:r.owner,style:r.style,type:"sell",lockedUnit:true,connect:true,defaultRisk:2,modelId:u.modelId,unitId:u.id,target,floor:money(target*.8),ceiling:money(target*1.15),condition:u.condition,created:gameNow()});
}

function negotiateLot900(s,c,amount){
 if(c.status!=="open")throw Error("Negociação encerrada.");
 const units=lotUnits900(s,c);if(units.some(u=>!u))throw Error("Um exemplar não está disponível.");
 if(Number(amount)!==c.offer)throw Error("Confirme o valor integral do lote.");
 const quotes=units.map(u=>quoteCommercial901(s,c,u,price900(c,u).target,{}));if(quotes.some(q=>!q.valid))throw Error("Não foi possível liquidar o lote.");
 c.status="done";const totals={received:0,cashReceived:0,realizedProfit:0,assetMargin:0,gameBonus:0};for(let i=0;i<units.length;i++){const u=units[i],q=quotes[i];ensureQuota(s,"sale","physical");removeUnit(s,u.id);settleCommercial901(s,c,u,q,financeTerms760(),false,false);totals.received+=q.gross;totals.cashReceived+=q.cash;totals.realizedProfit+=q.realizedProfit;totals.assetMargin+=q.projectedProfit;totals.gameBonus+=q.gameBonus;}Object.assign(c,totals);fillProposals(s);return true;
}

function settleCommercial901(s,c,u,q,terms,trade,superSale){
 if(q.finance){consumeQuota743(s,"finance:sale");s.financedSales=(s.financedSales||0)+1;createReceivable(s,{...c,sales900:true},u,q.customerDue,terms.down,gameNow(),terms.installments);}
 if(terms.warranty){const w=q.policy.extendedWarranty,e=empireState(s);e.warranties??=[];e.warranties.push({id:uid(),modelId:u.modelId,client:c.name,status:"waiting",sale901:true,due:gameNow()+Math.round(rand(...w.claimWindowDays)*86400000),value:money(rand(q.claimMin,q.claimMax)),returns:Math.random()<w.returnProb});}
 if(q.workshop){soldWorkshop761(s,u,c,q.workshop);noteService762(s,"workshop",q.workshop.fee-(q.workshop.delivery?.fee||0));noteService762(s,"log",q.workshop.delivery?.fee||0);}
 if(q.docFee)noteService762(s,"detran",q.docFee);
 if(q.impulse.cash)bankVolume900(s,0,q.impulse.cash);
 bankTransfer900(s,q.cash,"Venda · transferência",getItem(u.modelId).model,{client:c.name,breakdown901:{sale:q.price,trade:q.exchange,paid:q.paid,receivable:q.receivable,bankFees:q.fees900.total,services:q.serviceCost,impulse:q.impulse.cash,premium:q.premium,bonus:q.gameBonus,netProfit:q.realizedProfit}});
 postFees900(s,q.fees900);bankVolume900(s,q.paid+q.premium);
 s.bestSaleMargin=Math.max(s.bestSaleMargin||0,Math.round(q.realizedProfit/Math.max(1,u.cost)*100));noteSpecialty(s,getItem(u.modelId));trackSale70(s,getItem(u.modelId),c);noteClient72(s,getItem(u.modelId),q.gross,u.cost,{...c,defaultLoss:0,delivery762:!!q.workshop?.delivery});noteUnit70(u,"Venda a cliente");
 noteSale(s,q.gross,u.cost,0,c.connect?"marketplace":"physical",getItem(u.modelId),{unit:u,price:q.price,counterparty:c.rivalId||c.customer754||c.name,trade,tradeId:c.tradeId,financed:!!q.finance,prepared:!!q.workshop,sales900:true});
 if(u.salvage)rank64Add(s,"salvageSell");
 Object.assign(c,{defaultLoss:0,received:q.gross,cashReceived:q.cash,customerDue:q.customerDue,tradeCredit:q.exchange,realizedProfit:q.realizedProfit,assetMargin:q.projectedProfit,gameBonus:q.gameBonus,modelBonusReceived:q.bonus,superSale,settlement901:{fees:q.totalFees,cost:u.cost,premium:q.premium,receivable:q.receivable,services:q.serviceCost,bonus:q.gameBonus},...(q.workshop?{workshopStage761:q.workshop.stage,workshopFee761:q.workshop.fee}:{}),...(q.finance?{financedTotal760:q.financedTotal,projectedProfit760:q.projectedProfit}:{})});
 if(trade){const tc=getItem(c.tradeId),tu=unit(c.tradeId,q.exchange,c.tradeUnit900?.condition??82,c.tradeUnit900?.color);if(c.tradeUnit900)tu.tuning=c.tradeUnit900.tuning||[];tu.dossier72.origin="Entrada por troca";log72(tu,"Recebido em troca",gameNow(),c.name);if(requiresDelivery(tc))enqueueDelivery(s,tu,tc,{source:"Troca"});else s.inventory.push(tu);}
 s.sales++;s.dailySales++;s.weekSales++;if((getItem(u.modelId).marketClass||getItem(u.modelId).category)==="Populares")s.popularSales++;
 s.revenue+=q.gross;s.profit+=q.realizedProfit;gain(s,c.sales900?success900(s,c,u):75);
 if(c.sales900&&q.services.capped){const e=s.sales900;e.reputation=Math.min(100,e.reputation+1);if(c.primary900)e.niches[c.primary900]=Math.min(100,(e.niches[c.primary900]||0)+1);}
}
