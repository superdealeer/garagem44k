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
export const profileFor = c=>profiles[c.style] || profiles["flexível"];

// 90% no valor inicial e 52% em +16% para um comprador flexível.
// O sinal é invertido quando o jogador compra: pagar menos reduz a chance.
export function chance(c,amount,boost=false) {
  if(!Number.isFinite(amount)||amount<=0||!Number.isFinite(c.target)||c.target<=0) return 0;
  const p=profileFor(c), adverse=(amount/c.target-1)*100*(c.type==="sell"?1:-1);
  const pressure=Math.min(8, Math.max(0,Number(c.attempts||0))*2);
  const base=p.base+Number(c.salesBoost||0)-pressure+(boost?IPVA_BONUS:0);
  let value=base-p.slope*adverse;
  const limit=c.type==="sell"?(Number(c.ceiling)/c.target-1)*100:(1-Number(c.floor)/c.target)*100;
  if(Number.isFinite(limit)&&limit>0){
    if(adverse>=limit)return 0;
    // A hard budget is reached gradually, rather than jumping from 60% to 0%.
    // Preserve the original profile over the first 65% of its tolerance.
    const start=limit*.65;
    if(adverse>start)value=Math.min(value,Math.max(0,base-p.slope*start)*(limit-adverse)/(limit-start));
  }else if(Number.isFinite(limit)&&adverse>=limit)return 0;
  return round(clamp(value,0,100));
}

// Binary search on monotone acceptance curve to select a specific integer %.
export function priceForChance(c,percent,boost,min,max){
 let lo=Math.max(1,Math.ceil(min)),hi=Math.max(lo,Math.floor(max));
 const target=clamp(Math.round(percent),0,100),sell=c.type==="sell";
 if(target===100&&sell||target===0&&!sell){
  while(lo<hi){const mid=Math.ceil((lo+hi)/2),p=chance(c,mid,boost);if(sell?p>=target:p<=target)lo=mid;else hi=mid-1;}return lo;
 }
 while(lo<hi){const mid=Math.floor((lo+hi)/2),p=chance(c,mid,boost);if(sell?p>target:p<target)lo=mid+1;else hi=mid;}
 const candidates=[lo,Math.max(Math.ceil(min),lo-1)];
 return candidates.reduce((a,b)=>Math.abs(chance(c,a,boost)-target)<=Math.abs(chance(c,b,boost)-target)?a:b);
}

export function requestFor(p,scope="model") {
  if(p.request) return p.request;
  const c=getItem(p.modelId);
  return {
    scope:p.lockedUnit?"unit":scope,
    modelId:c.id, brand:c.brand, category:c.category,
    minYear:scope==="model"?c.year:Math.max(c.year>=2010?2010:1900,c.year-5),
    minPower:scope==="power"&&c.power>0?Math.max(1,Math.floor(c.power*.8)):0, fuel:scope==="fuel"?c.fuel:null,
    minAmount:round(p.target*.8),
    maxAmount:Math.max(round(p.ceiling*1.12),round(p.target*1.15)),
  };
}
export function quoteBasis(p) {
  return p.quoteBasis || { unitId:p.unitId, modelId:p.modelId, condition:p.condition,
    target:p.target, floor:p.floor, ceiling:p.ceiling };
}
// Calcula a proposta individual de cada exemplar a partir da mesma intenção
// do NPC; trocar o veículo não acumula multiplicadores nem cria dinheiro.
export function quoteFor(p,u) {
  const b=quoteBasis(p);
  if(u.id===b.unitId) return {target:b.target,floor:b.floor,ceiling:b.ceiling};
  const ref=getItem(b.modelId), candidate=getItem(u.modelId);
  const ratio=(candidate.price*Math.max(1,u.condition))/(ref.price*Math.max(1,b.condition));
  return {target:Math.max(1,round(b.target*ratio)),floor:Math.max(1,round(b.floor*ratio)),ceiling:Math.max(1,round(b.ceiling*ratio))};
}
// A preferência fica vinculada à intenção do cliente, não ao veículo
// atualmente selecionado. Saves 3.2 usam request.modelId como referência.
export function preferredModelId(p){
  if(p.type!=="sell"||!(Number(p.exactBonus)>0))return null;
  const id=p.desiredModelId||p.request?.modelId||p.quoteBasis?.modelId||p.modelId;
  return getItem(id)?id:null;
}
export function modelBonusPercent(p,modelId){
  return modelId&&modelId===preferredModelId(p)?clamp(round(Number(p.exactBonus)||0),0,15):0;
}
export const modelBonus=(p,modelId,amount)=>round(Math.max(0,Number(amount)||0)*modelBonusPercent(p,modelId)/100);

// Compatibilidade partilhada entre estoque real e sugestões de compra.
// A preferência pelo modelo é separada dos requisitos obrigatórios.
export function matchesRequest(p,u){
  const req=requestFor(p),c=getItem(u.modelId);
  if(!c||p.type!=="sell")return false;
  if(req.scope==="unit")return u.id===p.unitId&&u.modelId===p.modelId;
  if(req.scope==="model"&&c.id!==req.modelId&&(!req.allowAlternatives||c.category!==req.category))return false;
  if(req.scope==="brand"&&c.brand!==req.brand)return false;
  if(req.scope==="category"&&c.category!==req.category)return false;
  if(c.year<req.minYear||req.minPower&&c.power<req.minPower||req.fuel&&c.fuel!==req.fuel)return false;
  if(u.id===quoteBasis(p).unitId&&u.modelId===quoteBasis(p).modelId)return true;
  const q=quoteFor(p,u);
  return q.target>=req.minAmount&&q.target<=req.maxAmount;
}
export function compatibleUnits(s,p) {
  if(p.type!=="sell")return [];
  return s.inventory.filter(u=>!u.service&&matchesRequest(p,u)&&!(s.chat||[]).some(x=>x.id!==p.id&&x.status==="open"&&x.unitId===u.id));
}
export function selectedStock(s,p){
  return p.type==="sell"?compatibleUnits(s,p).find(u=>u.id===p.unitId&&u.modelId===p.modelId):null;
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
  c.unitId=u.id; c.modelId=u.modelId; c.condition=u.condition;
  c.target=q.target; c.floor=q.floor; c.ceiling=q.ceiling; c.offer=q.target;
  c.messages.push({by:"npc",text:"Este "+getItem(c.modelId).model+" também atende ao que procuro. Podemos negociar pelo valor indicado."});
  return c;
}
export function negotiationMetrics(s,c,amount,boost=false,trade=false,superSale=false) {
  amount=Number(amount);
  if(!Number.isFinite(amount)||amount<=0)amount=0;
  const car=getItem(c.modelId),u=selectedStock(s,c),sell=c.type==="sell";
  const reference=round(car.price*(c.condition||100)/100);
  const cost=sell?(u?.cost??reference):reference;
  const stockAvailable=!sell||!!u;
  const bonus=sell&&u?modelBonus(c,u.modelId,amount):0;
  const multiplier=sell&&superSale?2:1;
  const baseGross=stockAvailable?(amount+bonus)*multiplier:0;
  const gross=baseGross+(sell&&s.club&&stockAvailable?round(Math.max(0,baseGross-cost)*(c.connect?1.4:1)):0);
  const margin=sell?(stockAvailable?gross-cost:0):reference-amount;
  const delta=c.target>0?round((amount/c.target-1)*100):0;
  const exchange=trade&&sell&&c.tradeId?c.tradeValue:0;
  return {probability:stockAvailable?chance(c,amount,boost):0,delta,margin,reference,cost,
    cash:stockAvailable?gross-exchange:0,exchange,bonus,gross,stockAvailable,bonusPercent:u?modelBonusPercent(c,u.modelId):0,
    label:sell?"Lucro potencial":"Diferença para referência"};
}
