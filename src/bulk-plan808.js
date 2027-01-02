// Read-only eligibility and exact quote builder shared by UI and transaction.
import {gameNow} from "./server-clock806.js";
import {procedure910,DOCUMENT_STEPS762,docCost762,poundCost762} from "./detran762.js";
import {pickupQuote766} from "./transport.js";
import {salvageNextCost,migrateSalvage,salvageOffers} from "./salvage.js";
import {availableUnit} from "./empire.js";
import {discount762,bankPayment762} from "./exchange762.js";
import {repairCost757,cleanCost770} from "./engine.js";
import {stageQuote761} from "./workshop761.js";
import {stageLevel762} from "./progression762.js";
import {cars} from "./catalog.js";
import {themedCollections754,collectionModels,collectionStamp} from "./final-2026.js";
import {modelRoot73} from "./color73.js";
import {careerLevel} from "./progression.js";
export const BULK_KINDS808=Object.freeze(["detranStep","detranRedeem","detranPickup","salvageStep","salvageShell","repair","clean","stage","bills","collection"]);
export const bulkTitle808=(kind,phase)=>({detranStep:([...DOCUMENT_STEPS762,"Legalização"][phase]||"Procedimento")+" em todos",detranRedeem:"Resgatar todos",detranPickup:"Retirar todos disponíveis",salvageStep:phase===0?"Comprar todas as peças":({1:"Montar todos",2:"Polir e pintar todos",3:"Documentar todos",4:"Transportar todos"})[phase],salvageShell:"Comprar carcaças disponíveis",repair:"Consertar todos",clean:"Limpar todos",stage:"Stage "+phase+" em todos",bills:"Pagar todas as contas",collection:"Resgatar todas as coleções completas"})[kind]||"Operação em lote";
const row=(id,cmd,args,cost,quantity=1)=>({id,cmd,args,cost,quantity});
export function salvagePartsCost808(s,v,quantity=v.missing,now=gameNow()){
 const copy={...v};let total=0;
 for(let i=0;i<quantity&&copy.missing>0;i++){const cost=salvageNextCost(copy);total+=Math.round(cost*(1-discount762(s,"salvage",now)));copy.cost+=cost;copy.missing--;}
 return total;
}
export function bulkPlan808(s,kind,phase,now=gameNow(),only=""){
 const rows=[],inventory=s.inventory||[],e=s.empire||{},add=(...args)=>rows.push(row(...args));
 if(!BULK_KINDS808.includes(kind))throw Error("Operação coletiva inválida.");
 if(kind==="detranStep"&&(!Number.isInteger(phase)||phase<0||phase>=DOCUMENT_STEPS762.length+1)||kind==="salvageStep"&&(!Number.isInteger(phase)||phase<0||phase>4)||kind==="stage"&&(!Number.isInteger(phase)||phase<1||phase>3))throw Error("Etapa inválida.");
 if(kind.startsWith("detran"))for(const u of inventory){
  const d=u.detran762;if(!d)continue;
  if(kind==="detranStep"&&!d.poundAt&&!d.finish&&procedure910(u)===[...DOCUMENT_STEPS762,"Legalização"][phase]&&d.step<d.steps)add(u.id,"empire",{op:"detranStep762",id:u.id},docCost762(s,u));
  if(kind==="detranRedeem"&&d.poundAt&&!d.tax)add(u.id,"empire",{op:"detranRedeemOnly770",id:u.id},poundCost762(s,u,now));
  if(kind==="detranPickup"&&u.detranYard766&&!d.poundAt&&!d.finish&&d.step===d.steps&&!d.tax&&!d.import)add(u.id,"empire",{op:"detranPickup766",id:u.id},pickupQuote766(s,u,now).fee);
 }
 if(kind==="salvageStep")for(const project of only?(e.salvage||[]).filter(v=>v.id===only):e.salvage||[]){
  const v=migrateSalvage(project,now);if(v.phase!==phase||v.phaseAt>now||phase===0&&!v.missing)continue;
  const quantity=phase===0?v.missing:1,cost=phase===0?salvagePartsCost808(s,v,quantity,now):Math.round(salvageNextCost(v)*(1-discount762(s,"salvage",now)));
  add(v.id,"empire",{op:"salvageStep",id:v.id,expectedPhase802:phase,partsBatch801:phase===0,quantity},cost,quantity);
 }
 if(kind==="salvageShell")for(const offer of salvageOffers(s,now,s.salvageSettings||{}))if(!(e.salvage||[]).some(v=>v.offer===offer.id))add(offer.id,"empire",{op:"salvage",id:offer.id},Math.round(offer.cost*(1-discount762(s,"salvage",now))));
 if(["repair","clean","stage"].includes(kind))for(const u of inventory){
  if(!availableUnit(u)||u.branchTransfer750||(s.chat||[]).some(c=>c.status==="open"&&c.unitId===u.id))continue;
  if(kind==="repair"&&u.condition<100)add(u.id,"repair",{id:u.id},repairCost757(s,u));
  if(kind==="clean"&&(u.cleanliness??100)<100)add(u.id,"clean",{id:u.id},cleanCost770(s,u));
  if(kind==="stage"&&careerLevel(s)>=stageLevel762(phase)){const q=stageQuote761(u,phase);if(q)add(u.id,"workshop761",{op:"stage",id:u.id,stage:phase},Math.round(q.fee*(1-discount762(s,"workshop",now))));}
 }
 if(kind==="bills"){
  for(const [op,amount] of [["bills",s.bills],["payTax",e.taxDue],["payCollectionTax",e.collectionTaxDue],["payMarketing",e.marketingDue],["paySalary",e.salaryDue],["payDebt",e.debt]])if(amount>0)add(op,op==="bills"?"bills":"empire",{op},op==="payDebt"?amount:bankPayment762(s,amount,now));
  for(const u of inventory)if(u.detran762?.tax>0)add("ipva:"+u.id,"empire",{op:"detranTax770",id:u.id},bankPayment762(s,u.detran762.tax,now));
 }
 if(kind==="collection"){
  const exposed=new Set(inventory.filter(u=>u.displayed).map(u=>modelRoot73(u.modelId)));
  for(const brand of new Set([...themedCollections754(),...cars.map(c=>c.brand)])){const models=collectionModels(brand,now);if(models.length&&e.collectionVersions?.[brand]!==collectionStamp(models)&&models.every(c=>exposed.has(c.id)))add(brand,"empire",{op:"collection",id:brand},0);}
 }
 return only?rows.filter(x=>x.id===only):rows;
}
