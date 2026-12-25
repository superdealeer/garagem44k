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
  if(c.type==="sell"&&amount>c.ceiling||c.type==="buy"&&amount<c.floor)return 0;
  const pressure=Math.min(8, Math.max(0,Number(c.attempts||0))*2);
  return round(clamp(p.base - p.slope*adverse - pressure + (boost?IPVA_BONUS:0),1,99));
}

export function requestFor(p,scope="model") {
  if(p.request) return p.request;
  const c=getItem(p.modelId);
  return {
    scope:p.lockedUnit?"unit":scope,
    modelId:c.id, brand:c.brand, category:c.category,
    minYear:scope==="model"?c.year:Math.max(c.year>=2010?2010:1900,c.year-5),
    minPower:scope==="power"?Math.max(50,Math.floor(c.power*.8)):0, fuel:scope==="fuel"?c.fuel:null,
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
export function compatibleUnits(s,p) {
  if(p.type!=="sell") return [];
  const req=requestFor(p);
  return s.inventory.filter(u=>{
    const c=getItem(u.modelId);
    if(!c || s.chat.some(x=>x.id!==p.id&&x.status==="open"&&x.unitId===u.id)) return false;
    if(req.scope==="unit") return u.id===p.unitId;
    if(req.scope==="model"&&c.id!==req.modelId&&(!req.allowAlternatives||c.category!==req.category)) return false;
    if(req.scope==="brand"&&c.brand!==req.brand) return false;
    if(req.scope==="category"&&c.category!==req.category) return false;
    if(c.year<req.minYear || req.minPower&&c.power<req.minPower || req.fuel&&c.fuel!==req.fuel) return false;
    // A unidade original é sempre compatível, se ainda disponível.
    if(u.id===quoteBasis(p).unitId) return true;
    const q=quoteFor(p,u);
    return q.target>=req.minAmount&&q.target<=req.maxAmount;
  });
}

export function selectUnit(s,c,id) {
  if(c.type!=="sell"||c.status!=="open") throw Error("Negociação indisponível.");
  const u=compatibleUnits(s,c).find(x=>x.id===id);
  if(!u) throw Error("Este veículo não está disponível ou não atende ao pedido.");
  if(c.unitId===id) return c;
  c.request=requestFor(c);
  c.quoteBasis=quoteBasis(c);
  const q=quoteFor(c,u);
  c.unitId=u.id; c.modelId=u.modelId; c.condition=u.condition;
  c.target=q.target; c.floor=q.floor; c.ceiling=q.ceiling; c.offer=q.target;
  c.messages.push({by:"npc",text:"Este "+getItem(c.modelId).model+" também atende ao que procuro. Podemos negociar pelo valor indicado."});
  return c;
}
export function negotiationMetrics(s,c,amount,boost=false,trade=false) {
  amount=Number(amount);
  if(!Number.isFinite(amount)||amount<=0) amount=0;
  const car=getItem(c.modelId), u=s.inventory.find(x=>x.id===c.unitId);
  const reference=round(car.price*(c.condition||100)/100);
  const cost=c.type==="sell"?(u?.cost??reference):reference;
  const bonus=c.type==="sell"?round(amount*(c.modelId===(c.request?.modelId||c.modelId)?(c.exactBonus||0):0)/100):0;
  const margin=c.type==="sell"?amount+bonus-cost:reference-amount;
  const delta=c.target>0?round((amount/c.target-1)*100):0;
  const exchange=trade&&c.type==="sell"&&c.tradeId?c.tradeValue:0;
  return {probability:chance(c,amount,boost),delta,margin,reference,cost,cash:amount+bonus-exchange,exchange,bonus,
    label:c.type==="sell"?"Lucro potencial":"Diferença para referência"};
}
