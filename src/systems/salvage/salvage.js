import {gameNow} from "../../server-clock806.js";
import {recordFact765} from "../events/event-facts765.js";
import {ownership762} from "../../exchange762.js";
import {salvageTimeFactor762} from "../../progression762.js";
import {stamp72,log72} from "../../identity72.js";
import {count72} from "../../career72.js";
import {rank64Add,rank64Max} from "../../rank64.js";
import {garageCount} from "../../official-2026.js";
// Restauro em seis fases com base congelada e orçamento inteiro de até 75%.
import {regularCars,getItem} from "../../catalog.js";
import {requiredLevel,auctionNPCAllowed} from "../../season.js";
import {careerLevel} from "../../progression.js";
const H=3600000;
export const SALVAGE_PHASES=[["shell","Compra da carcaça"],["parts","Compra e chegada das peças"],["assembly","Montagem"],["paint","Polimento e pintura"],["docs","Documentação e vistoria"],["delivery","Transporte à garagem"]];
const cumulative=[5,35,50,60,68,75],timeShares=[.05,.32,.26,.17,.12,.08];
const hash=v=>{let h=2166136261;for(const ch of String(v))h=Math.imul(h^ch.charCodeAt(0),16777619);return h>>>0;};
export function salvageBudget(base){const amounts=cumulative.map(p=>Math.floor(base*p/100));return amounts.map((n,i)=>n-(amounts[i-1]||0));}
export function salvageDuration(c){return Math.round((24+144*Math.max(0,Math.min(1,(requiredLevel(c)-1)/29)))*H);}
const eligibleAtLevel=(c,level,now,owner=false)=>!!c&&(owner?c.year>=2020:c.year<=2015)&&requiredLevel(c)<=level&&auctionNPCAllowed(c,now)&&!c.variantOf;
export function salvageEligible(c,s,now){return !!c&&regularCars.some(x=>x.id===c.id)&&eligibleAtLevel(c,careerLevel(s),now,ownership762(s,"salvage")===100);}
export function salvageOffers(s,now=gameNow(),settings={}){
 const level=careerLevel(s),slot=Math.floor(now/(4*H)),pool=regularCars.filter(c=>eligibleAtLevel(c,level,now,ownership762(s,"salvage")===100)).sort((a,b)=>requiredLevel(a)-requiredLevel(b)||a.price-b.price);
 const validIds=new Set(pool.map(c=>c.id)),pinned=(settings.models||[]).map(x=>getItem(x)).filter(c=>validIds.has(c?.id));
 const band=pool.filter(c=>requiredLevel(c)>=Math.max(1,level-8));const fallback=band.length?band:pool;
 const rotated=fallback.length?Array.from({length:fallback.length},(_,i)=>fallback[(hash(slot)+i)%fallback.length]):[];
 return [...new Map([...pinned,...rotated].map(c=>[c.id,c])).values()].slice(0,4).map(c=>{const base=c.basePrice||c.price,duration=Math.round(salvageDuration(c)*salvageTimeFactor762(level));return {id:slot+":"+c.id,modelId:c.id,base,cost:salvageBudget(base)[0],parts:10,duration};});
}
export function newSalvage(offer,id,now){return {...offer,id,offer:offer.id,phase:0,missing:10,phaseAt:now+Math.round(offer.duration*timeShares[0]),createdAt:now,restorationVersion:2};}
export function migrateSalvage(v,now){if(v.restorationVersion===2)return v;const c=getItem(v.modelId);const base=v.base||c?.basePrice||c?.price||v.cost;const phase=v.missing?0:v.polished?3:2;return {...v,base,duration:salvageDuration(c||{price:base}),phase,phaseAt:Math.max(now,v.repairAt||0),createdAt:now,restorationVersion:2,legacy:true};}
export function salvageNextCost(v){const plan=salvageBudget(v.base);const next=v.phase+1;if(next===1){const completed=10-v.missing;return Math.max(0,Math.min(Math.floor(v.base*.75)-v.cost,Math.floor(plan[1]*(completed+1)/10)-Math.floor(plan[1]*completed/10)));}return Math.max(0,Math.min(Math.floor(v.base*.75)-v.cost,plan[next]||0));}
export function salvageStep(v,now,charge){
 if(v.phaseAt>now)throw Error("Aguarde a conclusão da etapa atual.");
 if(v.phase>=5)throw Error("O transporte já está em andamento.");
 const cost=salvageNextCost(v);charge(cost);v.cost+=cost;
 if(v.phase===0&&v.missing>0){v.missing--;if(v.missing>0)return;}
 v.phase++;v.phaseAt=now+Math.round(v.duration*timeShares[v.phase]);return v;
}
// A parts batch never advances the next paid stage, even if it completes the
// puzzle. Each piece retains its original rounded price and discount.
export function salvageParts801(v,now,quantity,canPay,charge){
 if(!Number.isSafeInteger(quantity)||quantity<1||quantity>10)throw Error("Quantidade de peças inválida.");
 if(v.phase!==0||v.missing<=0)throw Error("A compra de peças já foi concluída.");
 if(v.phaseAt>now)throw Error("Aguarde a conclusão da etapa atual.");
 let count=0;
 while(count<quantity&&v.phase===0&&v.missing>0){
  const cost=salvageNextCost(v);
  if(!canPay(cost))break;
  salvageStep(v,now,charge);count++;
 }
 if(!count)throw Error("Saldo insuficiente.");
 return {count,requested:quantity,remaining:v.missing};
}
export function completeSalvage(s,now){const e=s.empire;if(!e?.salvage)return 0;let count=0;e.salvage=e.salvage.map(v=>migrateSalvage(v,now));
 e.salvage=e.salvage.filter(v=>{if(v.phase!==5||v.phaseAt>now||garageCount(s)>=s.capacity)return true;if(!s.inventory.some(u=>u.id==="restore-"+v.id)){const u={id:"restore-"+v.id,modelId:v.modelId,cost:v.paidCost767??v.cost,condition:v.preserveOriginal?v.preservedCondition:100,cleanliness:v.preserveOriginal?50:100,tuning:[],salvage:!v.preserveOriginal,acquired:v.phaseAt,wearAt:v.phaseAt,color:getItem(v.modelId)?.color||"original"};stamp72(u,v.barnSource||"Ferro-velho",now);log72(u,v.preserveOriginal?"Preservação original":"Restauro concluído",now);s.inventory.push(u);(s.deliveryUnread??=[]).push("restore-"+v.id);count++;recordFact765(s,"salvage",1,{unit:u,origin:"salvage",channel:"salvage"});rank64Add(s,"salvage");rank64Max(s,"salvageBest",v.base);}return false;});if(count){for(const u of s.inventory.filter(x=>x.salvage&&!x.dossier72)){stamp72(u,"Ferro-velho",now);log72(u,"Restauro concluído",now);}count72(s,"restored",count);}s.salvageCompleted=(s.salvageCompleted||0)+count;return count;}
