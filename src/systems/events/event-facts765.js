import {gameNow} from "../../server-clock806.js";
import {matchLegacyCollection806,matchSegment} from "../../vehicle-taxonomy804.js";
// Exact combined targets use bounded, target-specific counters instead of a
// transaction history. No extra Firestore documents or per-operation queries.
import {requiredLevel} from "../../season.js";
import {getItem} from "../../catalog.js";
import {vehicleGroups} from "../../vehicle-groups.js";
import {segmentsFor} from "../../vehicle-traits.js";
import {parseFilterScope764} from "./event-target743.js";
import {ADVANCED_FILTERS765} from "./event-schema765.js";
export const BASE_TRADE765=new Set(["sales","purchases","revenue","profit","safeSales"]);
const limited=128,age=45*86400000;
export const reference765=c=>Number(c?.editableBasePrice??c?.basePrice??c?.price)||0;
export function origin765(u){
 if(["trade","salvage","auction","supplier","marketplace","physical","reward"].includes(u?.origin765))return u.origin765;
 const o=String(u?.dossier72?.origin||u?.origin765||"").toLowerCase();
 if(/troca/.test(o))return "trade";
 if(/ferro|galpão|restauro/.test(o)||u?.salvage)return "salvage";
 if(/leilão/.test(o))return "auction";
 if(/fornecedor|cegonha do mercado/.test(o))return "supplier";
 if(/marketplace|transferência entre jogadores/.test(o))return "marketplace";
 if(/cliente/.test(o))return "physical";
 if(/evento|campanha|prêmio/.test(o))return "reward";
 return "";
}
export function unitStates765(u){
 if(!u)return [];
 const states=[];
 if(u.workshopStage761>0||u.tuning?.length)states.push("tuned");
 if(u.paintSpent74>0||u.painted765)states.push("painted");
 if(u.salvage)states.push("restored");
 if(!states.length)states.push("original");
 return states;
}
export function matchFact765(f,x){
 const c=x.car||getItem(x.unit?.modelId||x.modelId),price=reference765(c);
 if(f.model&&c?.id!==f.model||f.brand&&c?.brand!==f.brand||
 f.collection&&!matchLegacyCollection806(c,f.collection,x.unit)||
 f.category&&(!c||!vehicleGroups(c).includes(f.category))||
 f.segment&&(!c||!matchSegment(c,f.segment))||
 f.color&&(x.unit?.color||c?.color)!==f.color||
 f.minYear!=null&&!(c?.year>=f.minYear)||f.maxYear!=null&&!(c?.year<=f.maxYear)||
 f.minPrice!=null&&!(price>=f.minPrice&&c)||f.maxPrice!=null&&!(price<=f.maxPrice&&c)||
 f.minLevel!=null&&!(c&&requiredLevel(c)>=f.minLevel)||f.maxLevel!=null&&!(c&&requiredLevel(c)<=f.maxLevel))return false;
 if(f.channel&&f.channel!==x.channel||f.origin&&f.origin!==(x.origin||origin765(x.unit))||
 f.state&&!(x.states||unitStates765(x.unit)).includes(f.state)||
 f.profitable&&!(x.profit>0)||f.minTicket!=null&&!(x.price>=f.minTicket)||
 f.discountPct!=null&&!(x.side==="buy"&&price>0&&x.price>0&&(price-x.price)*100>=price*f.discountPct)||
 f.premiumPct!=null&&!(x.side==="sale"&&price>0&&x.price>0&&(x.price-price)*100>=price*f.premiumPct)||
 f.company&&f.company!==x.company||f.procedure&&f.procedure!==x.procedure||
 f.service&&f.service!==x.service)return false;
 return true;
}
export function usesFacts765(metric,scope){
 if(!scope)return false;
 const f=parseFilterScope764(scope);
 return !BASE_TRADE765.has(metric)||ADVANCED_FILTERS765.some(k=>f[k]!==undefined);
}
export function readFact765(s,metric,scope,now=gameNow()){
 const key=metric+"|"+scope,all=s.eventFacts765??={};
 if(!all[key]){
  for(const [k,v] of Object.entries(all))if(now-v.seen>age)delete all[k];
  if(Object.keys(all).length>=limited)return 0;
  all[key]={n:0,seen:now};
 }
 if(now-all[key].seen>=86400000)all[key].seen=now;
 return all[key].n||0;
}
export function recordFact765(s,metric,amount=1,x={}){
 if(!Number.isSafeInteger(amount)||!amount)return;
 for(const [key,row] of Object.entries(s.eventFacts765||{})){
  if(!key.startsWith(metric+"|"))continue;
  const f=parseFilterScope764(key.slice(metric.length+1));
  if(!matchFact765(f,x))continue;
  if(f.uniqueCounterparty){
   if(!x.counterparty)continue;
   const raw=String(x.counterparty).trim().toLowerCase().slice(0,150);let a=2166136261,b=0x9e3779b9;for(const ch of raw){a=Math.imul(a^ch.charCodeAt(0),16777619);b=Math.imul(b^ch.charCodeAt(0),31);}const id=raw?(a>>>0).toString(36)+"-"+(b>>>0).toString(36):"";
   const seen=row.partners??=[];
   // Stop counting rather than silently allowing duplicated counterparties.
   if(!id||seen.includes(id)||seen.length>=200||Object.values(s.eventFacts765).reduce((n,r)=>n+(r.partners?.length||0),0)>=2048)continue;
   seen.push(id);
  }
  row.n=Math.max(-Number.MAX_SAFE_INTEGER,Math.min(Number.MAX_SAFE_INTEGER,(row.n||0)+amount));
 }
}
export function addExtra765(s,key,amount=1,x={}){
 if(!Number.isSafeInteger(amount)||amount<=0)return;
 const counters=s.eventCounters763??={};
 counters[key]=Math.min(Number.MAX_SAFE_INTEGER,(counters[key]||0)+amount);
 recordFact765(s,key,amount,x);
}
export function recordTradeFacts765(s,car,type,received,cost,loss,channel,meta={}){
 const side=type==="buy"?"buy":"sale",profit=received-cost;
 const x={...meta,car,side,channel,profit,price:meta.price??(side==="sale"?received:undefined)};
 if(side==="buy"){
  recordFact765(s,"purchases",1,x);
  if(channel==="auction")recordFact765(s,"auctionBuy",1,x);
  if(channel==="marketplace")recordFact765(s,"marketBuy",1,x);
  if(x.price>0&&x.price<reference765(car))addExtra765(s,"discountBuys765",1,x);
  return;
 }
 if(received<=0)return;
 for(const [k,n] of [["sales",1],["revenue",Math.round(received)],["profit",Math.round(profit)],["safeSales",loss?0:1]])recordFact765(s,k,n,x);
 if(channel==="auction")recordFact765(s,"auctionSell",1,x);
 if(channel==="marketplace")recordFact765(s,"marketSell",1,x);
 if(profit>=0&&!loss){addExtra765(s,"positiveSales765",1,x);s.positiveStreak765=(s.positiveStreak765||0)+1;}else s.positiveStreak765=0;
 if(x.price>reference765(car)&&reference765(car)>0)addExtra765(s,"premiumSales765",1,x);
 if(x.trade)addExtra765(s,"tradeIns765",1,{...x,car:getItem(x.tradeId)||car,origin:"trade"});
 s.noRejectStreak765=(s.noRejectStreak765||0)+1;
 if(profit>0&&origin765(x.unit)==="trade")addExtra765(s,"tradeResold765",1,x);
 if(x.prepared||unitStates765(x.unit).some(k=>k!=="original"))addExtra765(s,"preparedSales765",1,x);
 if(x.financed)recordFact765(s,"finance",1,x);
}
export function snapshot765(s,metric,f,now){
 const units=s.inventory||[];
 if(metric==="distinctColors765")return new Set(units.filter(u=>u.displayed&&matchFact765(f,{unit:u})).map(u=>u.color||getItem(u.modelId)?.color).filter(v=>v&&v!=="original")).size;
 if(metric==="positiveStreak765")return s.positiveStreak765||0;
 if(metric==="noRejectStreak765")return s.noRejectStreak765||0;
 if(metric==="debtFreeDays765")return hasOverdue765(s)||!s.debtFreeSince765?0:Math.max(0,Math.floor((now-s.debtFreeSince765)/86400000));
 if(metric==="noPound765")return Number(!units.some(u=>u.detran762?.poundAt));
 if(metric==="staffActive765")return (s.staffSlots762||[]).filter(x=>!x.paused&&x.hours<24).length;
 if(metric==="branches765")return (s.career72?.branches||[]).length;
 if(metric==="companyPosition765"){const pos=s.market762View?.[f.company];return pos?.round===Math.floor((now-10800000)/(48*3600000))?Number(pos.qty)||0:0;}
 return 0;
}

// At most one timestamp; no hourly/daily counter write. A tax has one 12h
// instalment to be paid, salaries are late when the 24h grace expires.
export function hasOverdue765(s){
 return !!(s.empire?.debt>0||(s.staffSlots762||[]).some(x=>x.hours>=24)||(s.inventory||[]).some(u=>u.detran762?.taxCount>=2||u.detran762?.importCount>=2||u.detran762?.poundAt));
}
export function updateDebtStreak765(s,now){if(hasOverdue765(s))s.debtFreeSince765=0;else s.debtFreeSince765||=now;}
