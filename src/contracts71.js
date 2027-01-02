import {affinity910,config910} from "./systems/suppliers/policy910.js";
import {gameNow} from "./server-clock806.js";
import {collectionsFor} from "./vehicle-taxonomy804.js";
import {garageDiscount762} from "./exchange762.js";
import {regionEconomy754} from "./economy754.js";
import {modelRoot73} from "./color73.js";
// Contratos por fabricante: progresso persistente, ofertas rotativas e preços de fornecedor.
import {cars,getItem} from "./catalog.js";
import {collectionModels,hash32} from "./final-2026.js";
import {purchaseBlock,availableAt} from "./season.js";
import {marketListed} from "./market-schedule.js";
import {variantLocked,variantHidden} from "./variants.js";
import {segmentOf,segmentsFor} from "./vehicle-traits.js";
import {eventOnly} from "./admin-events.js";
export const CONTRACT_PERIOD=72*3600000;
const offset=3*3600000;
export const contractCycle=now=>Math.floor((now-offset)/CONTRACT_PERIOD);
export const contractEnds=now=>(contractCycle(now)+1)*CONTRACT_PERIOD+offset;
const normal=c=>c&&!eventOnly(c)&&!variantLocked(c)&&!variantHidden(c)&&!["CarPass","VIP","Fragmentos","Leilão","Coleção","Supercoleção","Em breve"].includes(c.formerPass753?c.category:c.futureCategory||c.category);
export const brandContract=(s,brand)=>Object.prototype.hasOwnProperty.call(s.brandContracts71||{},brand)?s.brandContracts71[brand]:null;
// O nicho comercial é separado do canal (VIP, CarPass, Mercado).
export function contractSegment760(c){
 if(!c)return "";
 if(["Populares","Clássicos"].includes(c.marketClass||c.category))return c.marketClass||c.category;
 if((c.marketClass||c.category)==="Esportivos"||collectionsFor(c).includes("Esportivos"))return "Esportivos";
 const body=segmentOf(c);
 return ["SUV","Picape","Fastback","Jipe / Off-road"].includes(body)?"SUVs e picapes":["Sedã","Hatch","Perua","Minivan"].includes(body)?"Sedãs e hatches":body||c.category||"Outros";
}
export const exclusiveBrand760=s=>s.exclusiveBrand760?.brand||"";
export const manufacturerDelivery760=(s,c)=>!!c&&!!exclusiveBrand760(s)&&c.brand===exclusiveBrand760(s)&&c.category!=="Fragmentos"&&!eventOnly(c);
function segmentLevel(p,segment){return p?.segmentLevels760?Math.max(p.legacyLevel760||0,p.segmentLevels760[segment]||0):p?.level||0;}
export const brandDiscount=(s,c)=>{
 if(!c||c.category==="Fragmentos"||eventOnly(c))return 0;
 if(exclusiveBrand760(s))return c.brand===exclusiveBrand760(s)?18:0;
 return [0,5,10,15][Math.min(3,Math.max(0,Number(segmentLevel(brandContract(s,c.brand),contractSegment760(c)))||0))]||0;
};
export function exclusiveStatus760(s){
 const x=s.exclusiveBrand760;if(!x)return null;const n=x.trades?.length||0,own=(x.trades||[]).filter(Boolean).length;
 return {brand:x.brand,total:n,own,share:n?Math.round(own/n*1000)/10:100,under:n>=10&&own/n<.51,warning:x.warning||0};
}
function loyaltyTrade760(s,c,now=gameNow()){
 const x=s.exclusiveBrand760;if(!x||!c)return;
 x.trades=[...(x.trades||[]),c.brand===x.brand].slice(-30);x.total=(x.total||0)+1;
 const v=exclusiveStatus760(s);if(!v.under){x.warning=0;return;}
 if(x.total-(x.lastWarning||0)<5)return;
 x.warning=(x.warning||0)+1;x.lastWarning=x.total;
 const e=s.empire??={};e.mail??=[];
 const id="manufacturer:"+x.brand+":"+x.started+":"+x.total;
 if(!e.mail.some(m=>m.id===id)){e.mail.unshift({id,title:"Advertência de fidelidade · "+x.brand,body:"Sua participação nas últimas "+v.total+" compras e vendas é "+v.share+"%. A fabricante exige pelo menos 51%. Concentre novas operações na marca.",type:"Anúncio",start:now,end:now+365*86400000,createdAt:now,reward:{}});e.mail=e.mail.slice(0,150);}
}
export const supplierPrice=(s,c)=>c?.category==="Fragmentos"?0:Math.round((c?.price||0)*(1+regionEconomy754(s))*(100-brandDiscount(s,c))/100*(1-garageDiscount762(s,c)));
export function eligibleBrands(s,now=gameNow()){
 const brands=new Map();
 for(const c of cars){if(!normal(c)||!availableAt(c,s,now)||!marketListed(c,now)||purchaseBlock(c,s,now))continue;const a=brands.get(c.brand)||[];a.push(c);brands.set(c.brand,a);}
 return brands;
}
export function contractTarget(brand,stage,models){
 const base=(models||cars.filter(c=>c.brand===brand&&normal(c))).map(c=>c.basePrice||c.price).filter(p=>p>0).sort((a,b)=>a-b);
 const expensive=base.length&&base[0]>=1000000;
 const goals=expensive?[[2,0],[4,2],[6,4]]:[[15,0],[25,10],[40,20]];
 return {buys:goals[stage-1][0],sales:goals[stage-1][1],collection:stage===3};
}
export function collectionStatus(s,brand,now=gameNow(),segment=null){
 const models=collectionModels(brand,now).filter(c=>!segment||contractSegment760(c)===segment),displayed=new Set((s.inventory||[]).filter(u=>u.displayed).map(u=>modelRoot73(u.modelId)));
 return {total:models.length,done:models.reduce((n,c)=>n+Number(displayed.has(c.id)),0)};
}
export function contractOffers(s,now=gameNow()){
 if(!s.tutorialComplete||exclusiveBrand760(s))return [];
 const cycle=contractCycle(now),eligible=eligibleBrands(s,now);
 const brands=[...eligible.keys()].filter(b=>!s.supplier910Enabled||!config910(s).features.affinity||brandContract(s,b)||affinity910(s,b)>=config910(s).affinityUnlock).sort((a,b)=>hash32(a)-hash32(b)||a.localeCompare(b));
 const start=brands.length?((cycle*5)%brands.length+brands.length)%brands.length:0;
 const incomplete=brands.slice(start).concat(brands.slice(0,start)).filter(b=>{const p=brandContract(s,b);return [...new Set(eligible.get(b).map(contractSegment760))].some(seg=>segmentLevel(p,seg)<3)||p?.active;});
 // Complete offers disappear; a new level is eligible beginning with the next cycle.
 // The rotation itself is deterministic, never based on opening/refreshing a screen.
 return incomplete.filter(b=>brandContract(s,b)?.nextCycle!==cycle).slice(0,5).map(brand=>{
  const p=brandContract(s,brand),active=p?.active||null,models=eligible.get(brand),segments=[...new Set(models.map(contractSegment760))],segment=active?.segment||segments.find(seg=>segmentLevel(p,seg)<3)||segments[0];
  const stage=active?.stage||segmentLevel(p,segment)+1;
  return {brand,segment,stage,active,goal:active?.goal||contractTarget(brand,stage,models.filter(c=>contractSegment760(c)===segment)),buys:active?.buys||0,sales:active?.sales||0,collection:stage===3?collectionStatus(s,brand,now,active&&!active.segment?null:segment):null,end:contractEnds(now)};
 });
}
export function contractProgress(s,car,kind){
 if(!s.tutorialComplete||!car||!["buy","sale"].includes(kind))return;
 loyaltyTrade760(s,car);if(exclusiveBrand760(s))return;
 const active=brandContract(s,car.brand)?.active;if(!active||active.segment&&active.segment!==contractSegment760(car))return;
 const key=kind==="buy"?"buys":"sales";active[key]=Math.min(active.goal[key],(active[key]||0)+1);
}
export function contractReady(o){return !!o?.active&&o.buys>=o.goal.buys&&o.sales>=o.goal.sales&&(!o.goal.collection||o.collection&&o.collection.done===o.collection.total);}
export function contractCommand(s,args,now=gameNow()){
 if(!s.tutorialComplete)throw Error("Conclua o tutorial.");
 const brand=String(args.id||"");
 if(args.op==="brandExclusive760"){
  if(exclusiveBrand760(s))throw Error("Já existe um acordo de exclusividade.");
  const p=brandContract(s,brand);if(!p||Number(p.level)<3)throw Error("Conclua o nível máximo de parceria antes da exclusividade.");
  if(s.supplier910Enabled&&config910(s).features.affinity&&affinity910(s,brand)<100)throw Error("Atingir 100% de afinidade é necessário para exclusividade.");
  s.exclusiveBrand760={brand,started:now,trades:[],total:0,warning:0,lastWarning:0};
  // Exclusividade cancela definitivamente os outros benefícios e acordos.
  s.brandContracts71={[brand]:{...p,active:null}};return true;
 }
 if(args.op==="brandExit760"){
  if(exclusiveBrand760(s)!==brand)throw Error("Acordo não encontrado.");
  delete s.exclusiveBrand760;return true;
 }
 if(exclusiveBrand760(s))throw Error("Encerre a exclusividade antes de firmar outros contratos.");
 const offer=contractOffers(s,now).find(o=>o.brand===brand);
 s.brandContracts71??={};const p=brandContract(s,brand)||{level:0};
 if(args.op==="brandAccept"){
  if(!offer)throw Error("Contrato fora da rodada atual.");if(p.active)throw Error("Contrato já ativo.");
  p.active={stage:offer.stage,segment:offer.segment,goal:offer.goal,buys:0,sales:0,accepted:now};
 }else if(args.op==="brandClaim"){
  const current=activeContractView(s,brand,p,now);if(!contractReady(current))throw Error("As metas ainda não foram concluídas.");
  if(current.active.segment){
   if(!p.segmentLevels760){p.legacyLevel760=p.level||0;p.segmentLevels760={};}
   p.segmentLevels760[current.active.segment]=current.stage;
  }
  p.level=Math.max(Number(p.level)||0,current.stage);p.completed=now;p.active=null;p.nextCycle=contractCycle(now);
 }else throw Error("Operação de contrato inválida.");
 Object.defineProperty(s.brandContracts71,brand,{value:p,enumerable:true,configurable:true,writable:true});return true;
}
function activeContractView(s,brand,p,now){const a=p.active;if(!a)return null;return {brand,segment:a.segment||"Contrato anterior",stage:a.stage,active:a,buys:a.buys,sales:a.sales,goal:a.goal,collection:a.goal.collection?collectionStatus(s,brand,now,a.segment):null};}
export function activeContracts(s,now=gameNow()){
 const available=new Set(contractOffers(s,now).map(o=>o.brand));
 return Object.entries(s.brandContracts71||{}).filter(([,p])=>p.active).map(([brand,p])=>({...activeContractView(s,brand,p,now),available:available.has(brand)}));
}
