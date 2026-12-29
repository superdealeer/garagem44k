import {regionEconomy754} from "./economy754.js";
import {modelRoot73} from "./color73.js";
// Contratos por fabricante: progresso persistente, ofertas rotativas e preços de fornecedor.
import {cars,getItem} from "./catalog.js";
import {collectionModels,hash32} from "./final-2026.js";
import {purchaseBlock,availableAt} from "./season.js";
import {marketListed} from "./market-schedule.js";
import {variantLocked,variantHidden} from "./variants.js";
import {eventOnly} from "./admin-events.js";
export const CONTRACT_PERIOD=72*3600000;
const offset=3*3600000;
export const contractCycle=now=>Math.floor((now-offset)/CONTRACT_PERIOD);
export const contractEnds=now=>(contractCycle(now)+1)*CONTRACT_PERIOD+offset;
const normal=c=>c&&!eventOnly(c)&&!variantLocked(c)&&!variantHidden(c)&&!["CarPass","VIP","Fragmentos","Leilão","Coleção","Supercoleção","Em breve"].includes(c.formerPass753?c.category:c.futureCategory||c.category);
export const brandContract=(s,brand)=>Object.prototype.hasOwnProperty.call(s.brandContracts71||{},brand)?s.brandContracts71[brand]:null;
export const brandDiscount=(s,c)=>c&&c.category!=="Fragmentos"&&!eventOnly(c)?[0,5,10,15][Math.min(3,Math.max(0,Number(brandContract(s,c.brand)?.level)||0))]||0:0;
export const supplierPrice=(s,c)=>c?.category==="Fragmentos"?0:Math.round((c?.price||0)*(1+regionEconomy754(s))*(100-brandDiscount(s,c))/100);
export function eligibleBrands(s,now=Date.now()){
 const brands=new Map();
 for(const c of cars){if(!normal(c)||!availableAt(c,s,now)||!marketListed(c,now)||purchaseBlock(c,s,now))continue;const a=brands.get(c.brand)||[];a.push(c);brands.set(c.brand,a);}
 return brands;
}
export function contractTarget(brand,stage,models){
 const base=(models||cars.filter(c=>c.brand===brand&&normal(c))).map(c=>c.basePrice||c.price).filter(p=>p>0).sort((a,b)=>a-b);
 const expensive=base.length&&base[0]>=1000000;
 const goals=expensive?[[2,0],[4,2],[6,4]]:[[4,0],[8,5],[12,8]];
 return {buys:goals[stage-1][0],sales:goals[stage-1][1],collection:stage===3};
}
export function collectionStatus(s,brand,now=Date.now()){
 const models=collectionModels(brand,now),displayed=new Set((s.inventory||[]).filter(u=>u.displayed).map(u=>modelRoot73(u.modelId)));
 return {total:models.length,done:models.reduce((n,c)=>n+Number(displayed.has(c.id)),0)};
}
export function contractOffers(s,now=Date.now()){
 if(!s.tutorialComplete)return [];
 const cycle=contractCycle(now),eligible=eligibleBrands(s,now);
 const brands=[...eligible.keys()].sort((a,b)=>hash32(a)-hash32(b)||a.localeCompare(b));
 const start=brands.length?((cycle*5)%brands.length+brands.length)%brands.length:0;
 const incomplete=brands.slice(start).concat(brands.slice(0,start)).filter(b=>(brandContract(s,b)?.level||0)<3);
 // Complete offers disappear; a new level is eligible beginning with the next cycle.
 // The rotation itself is deterministic, never based on opening/refreshing a screen.
 return incomplete.filter(b=>brandContract(s,b)?.nextCycle!==cycle).slice(0,5).map(brand=>{
  const p=brandContract(s,brand),stage=(p?.level||0)+1,active=p?.active||null;
  return {brand,stage,active,goal:active?.goal||contractTarget(brand,stage,eligible.get(brand)),buys:active?.buys||0,sales:active?.sales||0,collection:stage===3?collectionStatus(s,brand,now):null,end:contractEnds(now)};
 });
}
export function contractProgress(s,car,kind){
 if(!s.tutorialComplete||!car||!["buy","sale"].includes(kind))return;
 const active=brandContract(s,car.brand)?.active;if(!active)return;
 const key=kind==="buy"?"buys":"sales";active[key]=Math.min(active.goal[key],(active[key]||0)+1);
}
export function contractReady(o){return !!o?.active&&o.buys>=o.goal.buys&&o.sales>=o.goal.sales&&(!o.goal.collection||o.collection?.total>0&&o.collection.done===o.collection.total);}
export function contractCommand(s,args,now=Date.now()){
 if(!s.tutorialComplete)throw Error("Conclua o tutorial.");
 const brand=String(args.id||""),offer=contractOffers(s,now).find(o=>o.brand===brand);
 s.brandContracts71??={};const p=brandContract(s,brand)||{level:0};
 if(args.op==="brandAccept"){
  if(!offer)throw Error("Contrato fora da rodada atual.");if(p.active)throw Error("Contrato já ativo.");
  p.active={stage:offer.stage,goal:offer.goal,buys:0,sales:0,accepted:now};
 }else if(args.op==="brandClaim"){
  const current=activeContractView(s,brand,p,now);if(!contractReady(current))throw Error("As metas ainda não foram concluídas.");
  p.level=current.stage;p.completed=now;p.active=null;p.nextCycle=contractCycle(now);
 }else throw Error("Operação de contrato inválida.");
 Object.defineProperty(s.brandContracts71,brand,{value:p,enumerable:true,configurable:true,writable:true});return true;
}
function activeContractView(s,brand,p,now){const a=p.active;if(!a)return null;return {brand,stage:a.stage,active:a,buys:a.buys,sales:a.sales,goal:a.goal,collection:a.goal.collection?collectionStatus(s,brand,now):null};}
export function activeContracts(s,now=Date.now()){
 const available=new Set(contractOffers(s,now).map(o=>o.brand));
 return Object.entries(s.brandContracts71||{}).filter(([,p])=>p.active).map(([brand,p])=>({...activeContractView(s,brand,p,now),available:available.has(brand)}));
}
