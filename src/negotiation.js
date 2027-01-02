import {ownership762} from "./exchange762.js";
import {modernSale901,modifiersConfig901,servicePoints901,detranMask901,detranCount901} from "./systems/sales/modifier-policy901.js";
import {quoteCommercial901} from "./systems/sales/settlement901.js";
import {PROFILES900,config900} from "./systems/sales/config900.js";
import {price900,patience900,sortedStock900,eligiblePool900,offered900} from "./systems/sales/motor900.js";
import {salesFees900} from "./systems/bank/account900.js";
import {detranBlocked762} from "./detran762.js";
import {commercialBonus761} from "./career72.js";
import {tuningOfferChance761,paintChance762} from "./workshop761.js";
import {historyValue72} from "./identity72.js";
import {vehicleValue,financeBonus} from "./official-2026.js";
import {criteriaMatch,segmentOf,transmissionOf,accelerationSeconds} from "./vehicle-traits.js";
import {modelRoot73} from "./color73.js";
import {eventOnly} from "./admin-events.js";
/* Regras puras para a mesa de negociação. Valores e perfis são balanceamento
   fictício do jogo, não informações financeiras nem tributárias reais. */
import { getItem } from "./catalog.js";
const clamp = (n,min,max)=>Math.max(min,Math.min(max,n));
const round = Math.round;
export const IPVA_BONUS = 15; // pontos percentuais, não multiplicação por 1,15
export const IPVA_COST = 250; // pistões virtuais por tentativa de negociação
export const profiles = Object.freeze({
  "flexível": { base:90, slope:2.375, title:"Flexível", detail:"Aceita negociar com equilíbrio." },
  "econômico": { base:85, slope:3.1, title:"Econômico", detail:"Tem pouca tolerância a preços agressivos." },
  "urgente": { base:95, slope:1.65, title:"Urgente", detail:"Tem interesse em fechar rapidamente." },
  "colecionador": { base:92, slope:1.95, title:"Colecionador", detail:"Valoriza o modelo e suas condições." },
  "prudente": { base:87, slope:2.65, title:"Prudente", detail:"Compara preços e evita riscos." },
  "agressivo": { base:83, slope:3.25, title:"Agressivo", detail:"Busca a melhor margem para si." },
  "premium": { base:92, slope:2.05, title:"Premium", detail:"Valoriza exclusividade e conveniência." },
});
export function tuningPreference74(p,u){if(p.type!=="sell"||!p.tuningPreference74)return 0;const n=new Set(u?.tuning||[]).size;return p.tuningPreference74==="original"?(n?-Math.min(22,6+n*3):8):p.tuningPreference74==="tuned"?(n?Math.min(22,5+n*4):-9):(["colecionador","prudente","agressivo","econômico"].includes(p.style)||/colecionador|revendedor|restaurador/i.test(p.persona72||""))&&n?-Math.min(16,n*2):0;}
export const profileFor = c=>c.sales900?{base:({economico:82,agressivo:80,urgente:95,premium:92,entusiasta:91,colecionador:90}[c.profile900]||90),slope:({economico:3.1,agressivo:3.4,urgente:1.7,premium:2,colecionador:2}[c.profile900]||2.5),title:PROFILES900[c.profile900]?.title||"Cliente",detail:PROFILES900[c.profile900]?.detail||""}:profiles[c.style] || profiles["flexível"];

// A condição de pagamento faz parte da oferta, inclusive em partidas antigas.
export const tradeCredit=c=>c.type==="sell"&&c.tradeId?Math.max(0,Math.round(Number(c.tradeValue)||0)):0;
export const offerTrade=c=>!!tradeCredit(c)&&!!(c.offerTrade??c.trade??true);
export function negotiationBounds(c,trade=offerTrade(c),carPrice=getItem(c.modelId)?.price||c.target){
  const min=Math.max(1,trade?tradeCredit(c):1,Math.floor(c.target*.25));
  const max=Math.max(min,Math.min(c.jackpot?Math.max(carPrice*16,c.ceiling||0):carPrice*15,Math.ceil(Math.max(c.target*2.25,c.offer||0,c.ceiling||0,trade?tradeCredit(c):0))));
  return {min,max};
}
// Qualidade relativa da alternativa, independente do preço pedido. Os critérios
// obrigatórios continuam em criteriaMatch; nenhum dado técnico ausente é inventado.
export function candidateFit760(p,car=getItem(p.modelId)){
 if(p.type!=="sell"||!p.request?.catalogBudget||!car)return {points:0,reasons:[]};
 const r=p.request,ref=getItem(p.quoteBasis?.modelId||r.modelId||p.modelId),favorite=preferredModelId(p),reasons=[];
 let points=-10;
 const add=(n,label)=>{if(n){points+=n;reasons.push({label,points:n});}};
 if(favorite)add(modelRoot73(car.id)===modelRoot73(favorite)?13:-4,modelRoot73(car.id)===modelRoot73(favorite)?"Modelo favorito":"Outro modelo");
 if(p.desiredBrand)add(car.brand===p.desiredBrand?10:-4,car.brand===p.desiredBrand?"Marca favorita":"Outra marca");
 else if(ref?.brand===car.brand)add(3,"Marca de referência");
 if(r.minYear&&Number.isFinite(Number(car.year)))add(Math.min(10,Math.max(0,(car.year-r.minYear)*.65)),"Ano mais recente");
 if(r.minPower&&car.power>0)add(Math.min(7,Math.max(0,(car.power/r.minPower-1)*13)),"Potência acima do mínimo");
 else if(ref?.power>0&&car.power>0)add(Math.min(3,Math.max(0,(car.power/ref.power-1)*4)),"Potência");
 if(Number.isFinite(p.condition))add(Math.max(-8,Math.min(2,(p.condition-90)*.3)),"Condição");
 const table=Number(car.editableBasePrice||car.basePrice),market=Number(car.price);
 if(table>0&&market>0){const delta=(table-market)/table*100;add(Math.max(-12,Math.min(12,delta*.9)),delta>=0?"Mercado abaixo da tabela":"Mercado acima da tabela");}
 if(p.manufacturer760===car.brand)add(8,"Cliente da fabricante");
 return {points:Math.round(points*10)/10,reasons};
}
export function applyCommercial761(s,c,car=getItem(c.modelId)){if(c.specialtyReference761==null)return c;return {...c,salesBoost:Number(c.salesBoost||0)-Number(c.specialtyReference761||0)+commercialBonus761(s,car),specialtyReference761:commercialBonus761(s,car)};}
export function dealProbability760(c,amount,boost=false,trade=offerTrade(c),options={}){
 if(c.type==="sell"&&(c.sales900||options.modifiers901)){
  const policy=options.modifiers901||modifiersConfig901(),services=servicePoints901(c,options,policy,getItem(options.paintModel)?.color);
  const base=chance({...c,tuningChance74:Number(c.tuningChance74||0)+services.applied+(boost?policy.ipvaImpulse.ppGain:0)},amount,false,trade);
  if(base<=0)return base;
  const warranty=options.warranty?policy.extendedWarranty.ppGain:0,finance=options.finance?Math.min(policy.financing.maxPpGain,financeBonus(base,options.down,options.installments)+(c.wantsFinance?4:0)):0;
  return Math.round(Math.min(100,base+warranty+finance)*10)/10;
 }
 const base=chance({...c,tuningChance74:Number(c.tuningChance74||0)+tuningOfferChance761(c,Number(options.tuningStage)||0)+paintChance762(c,options)+(c.type==="sell"&&options.delivery?5:0)},amount,boost,trade);
 if(base<=0)return base;
 const warranty=c.type==="sell"&&options.warranty?6:0;
 const finance=c.type==="sell"&&options.finance?financeBonus(base,options.down,options.installments)+(c.wantsFinance?4:0):0;
 return Math.min(100,base+warranty+finance+(c.type==="sell"&&options.workshopOwner767&&(options.tuningStage||options.paintModel)?5:0)+(c.type==="sell"?Math.max(0,Math.min(3,Number(options.detranCoverage)||0))*3:0));
}
export function financeTerms760(options={}){
 return {finance:!!options.finance,down:Math.max(1,Math.min(99,Math.round(Number(options.down)||30))),installments:Math.max(1,Math.min(14,Math.round(Number(options.installments)||6))),warranty:!!options.warranty,tuningStage:[1,2,3].includes(Number(options.tuningStage))?Number(options.tuningStage):0,paintModel:typeof options.paintModel==="string"?options.paintModel:"",delivery:!!options.delivery,detranMask:detranMask901(options),detranCoverage:detranCount901(detranMask901(options))};
}
export function sameFinanceTerms760(c,options={}){
 const a=financeTerms760(c.counterTerms760||{}),b=financeTerms760(options);
 return a.finance===b.finance&&(!b.finance||(a.down===b.down&&a.installments===b.installments))&&a.warranty===b.warranty&&a.tuningStage===b.tuningStage&&a.paintModel===b.paintModel&&a.delivery===b.delivery&&a.detranMask===b.detranMask;
}
// Curva contínua: orçamento é uma referência de tolerância, não um corte abrupto.
// Recusar a entrada aumenta a pressão de caixa do comprador.
export function chance(c,amount,boost=false,trade=offerTrade(c)) {
  if(!Number.isFinite(amount)||amount<=0||!Number.isFinite(c.target)||c.target<=0) return 0;
  if(c.tutorialDeal)return 100;
  const credit=tradeCredit(c);
  if(trade&&amount<credit)return 0;
  const p=profileFor(c), adverse=(amount/c.target-1)*100*(c.type==="sell"?1:-1)+(credit&&!trade?credit/c.target*65:0);
  const pressure=Math.min(8, Math.max(0,Number(c.attempts||0))*2);
  const fit=candidateFit760(c),base=p.base+Number(c.salesBoost||0)+Number(c.tuningChance74||0)+fit.points-pressure+(boost?IPVA_BONUS:0);
  let value=base-p.slope*adverse;
  const limit=c.type==="sell"?(Number(c.ceiling)/c.target-1)*100:(1-Number(c.floor)/c.target)*100;
  if(Number.isFinite(limit)){
    const start=Math.max(0,limit*.65),end=Math.max(start+32,limit+20);
    if(adverse>start)value=Math.min(value,Math.max(0,base-p.slope*start)*(end-adverse)/(end-start));
  }
  if(c.type==="sell"&&c.request?.catalogBudget&&!c.jackpot){
    // Um pedido dentro de faixa não torna todos os modelos igualmente atraentes.
    // Compressão contínua no topo evita que a maioria apareça como 100%.
    if(value>91)value=91+8*(1-Math.exp(-(value-91)/19));
    if(value<=0&&adverse<=Math.max(12,Number.isFinite(limit)?limit+12:24)&&amount<=c.request.maxAmount*1.20)value=1;
    // Se o preço exceder muito o orçamento, a probabilidade pode ser zero.
  }
  return round(clamp(value,0,100));
}

// Busca monotônica da proposta correspondente a uma chance inteira.
export function priceForChance(c,percent,boost,min,max,trade=offerTrade(c),adjust=p=>p){
 let lo=Math.max(1,Math.ceil(min),trade?tradeCredit(c):0),hi=Math.max(lo,Math.floor(max));
 const target=clamp(Math.round(percent),0,100),sell=c.type==="sell",p=amount=>Math.min(100,adjust(chance(c,amount,boost,trade)));
 const lower=lo;
 if(target===100&&sell||target===0&&!sell){
  while(lo<hi){const mid=Math.ceil((lo+hi)/2);if(sell?p(mid)>=target:p(mid)<=target)lo=mid;else hi=mid-1;}return lo;
 }
 while(lo<hi){const mid=Math.floor((lo+hi)/2);if(sell?p(mid)>target:p(mid)<target)lo=mid+1;else hi=mid;}
 const candidates=[lo,Math.max(lower,lo-1)];
 return candidates.reduce((a,b)=>Math.abs(p(a)-target)<=Math.abs(p(b)-target)?a:b);
}

export function requestFor(p,scope="model") {
  if(p.request) return p.request;
  const c=getItem(p.modelId);
  return {
    scope:p.lockedUnit?"unit":scope,
    modelId:c.id, brand:c.brand, category:c.category,
    minYear:scope==="model"?c.year:Math.max(c.year>=2010?2010:1900,c.year-5),
    segment:scope==="segment"?segmentOf(c):null,transmission:scope==="transmission"?transmissionOf(c):null,maxAcceleration:scope==="acceleration"?accelerationSeconds(c):null,
    minPower:scope==="power"&&c.power>0?Math.max(1,Math.floor(c.power*.8)):0, fuel:scope==="fuel"?c.fuel:null,
    minAmount:round(p.target*.8),
    maxAmount:Math.max(round(p.ceiling*1.12),round(p.target*1.15)),
  };
}
export function quoteBasis(p) {
  return p.quoteBasis || { unitId:p.unitId, modelId:p.modelId, condition:p.condition,
    target:p.target, floor:p.floor, ceiling:p.ceiling, historyFactor:p.historyFactor??1 };
}
// Calcula a proposta individual de cada exemplar a partir da mesma intenção
// do NPC; trocar o veículo não acumula multiplicadores nem cria dinheiro.
export function quoteFor(p,u) {
 if(p.sales900)return price900(p,u);
  const b=quoteBasis(p);
  if(u.id===b.unitId) return {target:b.target,floor:b.floor,ceiling:b.ceiling};
  const ref=getItem(b.modelId), candidate=getItem(u.modelId);
  const ratio=(Math.max(1,vehicleValue(candidate,u.condition,u.tuning)*historyValue72(u,candidate))*(u.history?.factor??1))/(Math.max(1,vehicleValue(ref,b.condition))*(b.historyFactor||1));
  return {target:Math.max(1,round(b.target*ratio)),floor:Math.max(1,round(b.floor*ratio)),ceiling:Math.max(1,round(b.ceiling*ratio))};
}
// A preferência fica vinculada à intenção do cliente, não ao veículo
// atualmente selecionado. Saves 3.2 usam request.modelId como referência.
export function preferredModelId(p){
  if(p.type!=="sell"||p.desiredBrand||!(Number(p.exactBonus)>0))return null;
  const id=p.desiredModelId||p.request?.modelId||p.quoteBasis?.modelId||p.modelId;
  return getItem(id)?id:null;
}
export function modelBonusPercent(p,modelId){
  if(p.type==="sell"&&p.desiredBrand)return getItem(modelId)?.brand===p.desiredBrand?clamp(round(Number(p.brandBonus)||0),5,15):0;
  return modelId&&preferredModelId(p)&&modelRoot73(modelId)===modelRoot73(preferredModelId(p))?clamp(round(Number(p.exactBonus)||0),0,p.tutorialDemo?100:15):0;
}
export const modelBonus=(p,modelId,amount)=>round(Math.max(0,Number(amount)||0)*modelBonusPercent(p,modelId)/100);

// Compatibilidade partilhada entre estoque real e sugestões de compra.
// A preferência pelo modelo é separada dos requisitos obrigatórios.
export function matchesRequest(p,u){
 if(p.sales900)return !!u&&eligiblePool900(null,PROFILES900[p.profile900]||PROFILES900.pragmatico,u);
  const req=requestFor(p),c=getItem(u.modelId);
  if(!c||p.type!=="sell")return false;
  if(req.scope==="unit")return u.id===p.unitId&&u.modelId===p.modelId;
  if(!criteriaMatch(c,req))return false;
  if(req.catalogBudget)return c.price>=req.minAmount&&c.price<=req.maxAmount;
  if(u.id===quoteBasis(p).unitId&&u.modelId===quoteBasis(p).modelId)return true;
  const q=quoteFor(p,u);
  return q.target>=req.minAmount&&q.target<=req.maxAmount;
}
export function compatibleUnits(s,p) {
 if(p.sales900)return sortedStock900(s,p);
  if(p.type!=="sell")return [];
  return s.inventory.filter(u=>!detranBlocked762(u)&&!eventOnly(getItem(u.modelId))&&!u.service&&!u.displayed&&!u.exhibition&&!u.warrantyLoan&&!u.branch72&&(!u.history?.quarantine||p.connect)&&matchesRequest(p,u)&&!(s.chat||[]).some(x=>x.id!==p.id&&x.status==="open"&&x.unitId===u.id));
}
export function selectedStock(s,p){
 if(p.sales900){const u=(s.inventory||[]).find(x=>x.id===p.unitId),profile=PROFILES900[p.profile900]||PROFILES900.pragmatico;return u&&offered900(s,u,p.id)&&eligiblePool900(s,profile,u)?u:null;}
  if(p.type!=="sell")return null;
  const u=s.inventory.find(u=>u.id===p.unitId&&u.modelId===p.modelId);
  return u&&!detranBlocked762(u)&&!eventOnly(getItem(u.modelId))&&!u.service&&!u.displayed&&!u.exhibition&&!u.warrantyLoan&&!u.branch72&&(!u.history?.quarantine||p.connect)&&matchesRequest(p,u)&&!(s.chat||[]).some(x=>x.id!==p.id&&x.status==="open"&&x.unitId===u.id)?u:null;
}

export function selectUnit(s,c,id) {
  if(c.type!=="sell"||c.status!=="open") throw Error("Negociação indisponível.");
  const u=compatibleUnits(s,c).find(x=>x.id===id);
  if(!u) throw Error("Este veículo não está disponível ou não atende ao pedido.");
  if(c.unitId===id) return c;
  c.request=requestFor(c);
  c.quoteBasis=quoteBasis(c);
  c.desiredModelId=preferredModelId(c);
  const q=quoteFor(c,u);
  if(c.sales900)delete c.counterTerms760;
  c.unitId=u.id; c.modelId=u.modelId;c.tuningChance74=tuningPreference74(c,u); c.condition=u.condition;
  if(c.sales900){c.initialRounds901??=c.rounds900;const limit=patience900({...c,rounds900:c.initialRounds901},u)-(c.leadLost913||0);c.rounds900=Math.max(c.attempts+1,limit);c.patience900=Math.max(1,c.rounds900-c.attempts);}c.target=q.target; c.floor=q.floor; c.ceiling=q.ceiling; c.offer=q.target;c.offerTrade=offerTrade(c);
  c.messages.push({by:"npc",text:"Este "+getItem(c.modelId).model+" também atende ao que procuro. Podemos negociar pelo valor indicado."});
  return c;
}
// Dinheiro e patrimônio são registrados separadamente; o bônus de Super Venda
// é pago pelo jogo, não pelo cliente, e nunca duplica o carro de entrada.
export function saleSettlement(s,c,u,amount,trade=offerTrade(c),superSale=false,shortfall=0,options={}){
 if(modernSale901(s,c)){return quoteCommercial901(s,c,u,amount,{...options,trade,superSale,shortfall,modelBonus:c.sales900?0:modelBonus(c,u.modelId,amount)});}
  const exchange=trade?tradeCredit(c):0,bonus=modelBonus(c,u.modelId,amount)+Math.round(amount*(c.manufacturer760&&c.manufacturer760===getItem(u.modelId)?.brand&&s.exclusiveBrand760?.brand===c.manufacturer760?0.04:0));
  const customerDue=Math.max(0,amount+bonus-exchange);
  const paid=Math.max(0,customerDue-shortfall);
  const superBonus=superSale?paid+exchange:0;
  const beforeClub=paid+superBonus;
  const clubBonus=s.club?round(Math.max(0,beforeClub-u.cost)*(c.connect?1.4:1)):0;
  const gameBonus=superBonus+clubBonus,cash=paid+gameBonus,gross=cash+exchange;
  return {exchange,bonus,customerDue,paid,gameBonus,cash,gross,margin:cash-u.cost,assetMargin:gross-u.cost};
}
export function negotiationMetrics(s,c,amount,boost=false,trade=offerTrade(c),superSale=false,options={}) {
  amount=Number(amount);
  if(!Number.isFinite(amount)||amount<=0)amount=0;
  const car=getItem(c.modelId),u=selectedStock(s,c),sell=c.type==="sell";
  const reference=vehicleValue(car,c.condition??100);
  const cost=sell?(u?.cost??reference):reference;
  const stockAvailable=!sell||!!u;
  const settlement=sell&&u?saleSettlement(s,c,u,amount,trade,superSale,0,{...options,boost}):{exchange:0,bonus:0,customerDue:0,gameBonus:0,gross:0,cash:sell?0:amount,margin:sell?0:reference-amount,assetMargin:0};
  const delta=c.target>0?round((amount/c.target-1)*100):0;
  return {...settlement,probability:stockAvailable?(modernSale901(s,c)?dealProbability760({...applyCommercial761(s,c),tuningChance74:tuningPreference74(c,u)},amount,boost,trade,{...options,cautelar910:u?.cautelar910,origin910:u?.supplierOrigin910,workshopOwner767:ownership762(s,"workshop")===100,modifiers901:modifiersConfig901(s)}):chance({...applyCommercial761(s,c),tuningChance74:tuningPreference74(c,u)},amount,boost,trade)):0,delta,reference,cost,stockAvailable,
    bonusPercent:u?modelBonusPercent(c,u.modelId):0,label:sell?(modernSale901(s,c)?(options.finance?"Lucro líquido projetado":"Lucro líquido"):"Lucro em dinheiro"):"Diferença para referência"};
}

// Invert the exact displayed probability, including modifiers and the service cap.
export function priceForProbability901(probability,percent,min,max,sell=true){
 let lo=Math.max(1,Math.ceil(min)),hi=Math.max(lo,Math.floor(max));const start=lo,target=Math.max(0,Math.min(100,Number(percent)||0));
 while(lo<hi){const mid=Math.floor((lo+hi)/2);if(sell?probability(mid)>target:probability(mid)<target)lo=mid+1;else hi=mid;}
 const prior=Math.max(start,lo-1);return Math.abs(probability(prior)-target)<=Math.abs(probability(lo)-target)?prior:lo;
}
