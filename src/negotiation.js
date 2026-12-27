import {historyValue72} from "./identity72.js";
import {vehicleValue} from "./official-2026.js";
import {criteriaMatch,segmentOf,transmissionOf,accelerationSeconds} from "./vehicle-traits.js";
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
export function tuningPreference74(p,u){if(p.type!=="sell"||!p.tuningPreference74)return 0;const n=new Set(u?.tuning||[]).size;return p.tuningPreference74==="original"?(n?-Math.min(22,6+n*3):8):p.tuningPreference74==="tuned"?(n?Math.min(22,5+n*4):-9):0;}
export const profileFor = c=>profiles[c.style] || profiles["flexível"];

// A condição de pagamento faz parte da oferta, inclusive em partidas antigas.
export const tradeCredit=c=>c.type==="sell"&&c.tradeId?Math.max(0,Math.round(Number(c.tradeValue)||0)):0;
export const offerTrade=c=>!!tradeCredit(c)&&!!(c.offerTrade??c.trade??true);
export function negotiationBounds(c,trade=offerTrade(c),carPrice=getItem(c.modelId)?.price||c.target){
  const min=Math.max(1,trade?tradeCredit(c):1,Math.floor(c.target*.25));
  const max=Math.max(min,Math.min(c.jackpot?Math.max(carPrice*16,c.ceiling||0):carPrice*15,Math.ceil(Math.max(c.target*2.25,c.offer||0,c.ceiling||0,trade?tradeCredit(c):0))));
  return {min,max};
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
  const base=p.base+Number(c.salesBoost||0)+Number(c.tuningChance74||0)-pressure+(boost?IPVA_BONUS:0);
  let value=base-p.slope*adverse;
  const limit=c.type==="sell"?(Number(c.ceiling)/c.target-1)*100:(1-Number(c.floor)/c.target)*100;
  if(Number.isFinite(limit)){
    const start=Math.max(0,limit*.65),end=Math.max(start+32,limit+20);
    if(adverse>start)value=Math.min(value,Math.max(0,base-p.slope*start)*(end-adverse)/(end-start));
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
  return modelId&&modelId===preferredModelId(p)?clamp(round(Number(p.exactBonus)||0),0,p.tutorialDemo?100:15):0;
}
export const modelBonus=(p,modelId,amount)=>round(Math.max(0,Number(amount)||0)*modelBonusPercent(p,modelId)/100);

// Compatibilidade partilhada entre estoque real e sugestões de compra.
// A preferência pelo modelo é separada dos requisitos obrigatórios.
export function matchesRequest(p,u){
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
  if(p.type!=="sell")return [];
  return s.inventory.filter(u=>!eventOnly(getItem(u.modelId))&&!u.service&&!u.displayed&&!u.exhibition&&!u.warrantyLoan&&!u.branch72&&(!u.history?.quarantine||p.connect)&&matchesRequest(p,u)&&!(s.chat||[]).some(x=>x.id!==p.id&&x.status==="open"&&x.unitId===u.id));
}
export function selectedStock(s,p){
  if(p.type!=="sell")return null;
  const u=s.inventory.find(u=>u.id===p.unitId&&u.modelId===p.modelId);
  return u&&!eventOnly(getItem(u.modelId))&&!u.service&&!u.displayed&&!u.exhibition&&!u.warrantyLoan&&!u.branch72&&(!u.history?.quarantine||p.connect)&&matchesRequest(p,u)&&!(s.chat||[]).some(x=>x.id!==p.id&&x.status==="open"&&x.unitId===u.id)?u:null;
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
  c.unitId=u.id; c.modelId=u.modelId;c.tuningChance74=tuningPreference74(c,u); c.condition=u.condition;
  c.target=q.target; c.floor=q.floor; c.ceiling=q.ceiling; c.offer=q.target;c.offerTrade=offerTrade(c);
  c.messages.push({by:"npc",text:"Este "+getItem(c.modelId).model+" também atende ao que procuro. Podemos negociar pelo valor indicado."});
  return c;
}
// Dinheiro e patrimônio são registrados separadamente; o bônus de Super Venda
// é pago pelo jogo, não pelo cliente, e nunca duplica o carro de entrada.
export function saleSettlement(s,c,u,amount,trade=offerTrade(c),superSale=false,shortfall=0){
  const exchange=trade?tradeCredit(c):0,bonus=modelBonus(c,u.modelId,amount);
  const customerDue=Math.max(0,amount+bonus-exchange);
  const paid=Math.max(0,customerDue-shortfall);
  const superBonus=superSale?paid+exchange:0;
  const beforeClub=paid+superBonus;
  const clubBonus=s.club?round(Math.max(0,beforeClub-u.cost)*(c.connect?1.4:1)):0;
  const gameBonus=superBonus+clubBonus,cash=paid+gameBonus,gross=cash+exchange;
  return {exchange,bonus,customerDue,paid,gameBonus,cash,gross,margin:cash-u.cost,assetMargin:gross-u.cost};
}
export function negotiationMetrics(s,c,amount,boost=false,trade=offerTrade(c),superSale=false) {
  amount=Number(amount);
  if(!Number.isFinite(amount)||amount<=0)amount=0;
  const car=getItem(c.modelId),u=selectedStock(s,c),sell=c.type==="sell";
  const reference=vehicleValue(car,c.condition??100);
  const cost=sell?(u?.cost??reference):reference;
  const stockAvailable=!sell||!!u;
  const settlement=sell&&u?saleSettlement(s,c,u,amount,trade,superSale):{exchange:0,bonus:0,customerDue:0,gameBonus:0,gross:0,cash:sell?0:amount,margin:sell?0:reference-amount,assetMargin:0};
  const delta=c.target>0?round((amount/c.target-1)*100):0;
  return {...settlement,probability:stockAvailable?chance({...c,tuningChance74:tuningPreference74(c,u)},amount,boost,trade):0,delta,reference,cost,stockAvailable,
    bonusPercent:u?modelBonusPercent(c,u.modelId):0,label:sell?"Lucro em dinheiro":"Diferença para referência"};
}
