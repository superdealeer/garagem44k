import {BULK_KINDS808,bulkPlan808,salvagePartsCost808} from "./bulk-plan808.js";
import {applyDetranCommand808,advanceDetran762} from "./detran762.js";
import {salvageProjectStep808} from "./empire.js";
import {migrateSalvage} from "./salvage.js";
import {execute} from "./domain-commands.js";
import {assertSystems} from "./systems/registry.js";
const clone=x=>JSON.parse(JSON.stringify(x));
// One parent receipt and one transaction; the submitted IDs are the exact
// snapshot advertised in the button. Never include newly eligible cars.
export function executeBulk808(s,args,world,role,now){
 const {kind,phase,items}=args;
 if(!BULK_KINDS808.includes(kind)||!Array.isArray(items)||!items.length||items.length>1000)throw Error("Lote inválido.");
 const seen=new Set();for(const x of items){if(typeof x.id!=="string"||!x.id||x.id.length>120||seen.has(x.id)||!Number.isSafeInteger(x.quantity)||x.quantity<1||x.quantity>10||!Number.isSafeInteger(x.cost)||x.cost<0)throw Error("Item inválido.");seen.add(x.id);}
 if(kind.startsWith("detran"))advanceDetran762(s,now);
 const plan=new Map(bulkPlan808(s,kind,phase,now).map(x=>[x.id,x]));
 const units=new Map((s.inventory||[]).map(u=>[u.id,u])),projects=new Map((s.empire?.salvage||[]).map(p=>[p.id,p]));
 let count=0,completed=0,spent=0,gained=0,firstError="",requested=items.reduce((n,x)=>n+x.quantity,0);
 for(const item of items){
  const r=plan.get(item.id);if(!r){firstError||="Alguns itens já mudaram de etapa ou não estão disponíveis.";continue;}
  // Per-row cap protects against a changed discount or price between click and commit.
  const quantity=Math.min(r.quantity,item.quantity);let cost=r.cost;
  if(kind==="salvageStep"&&phase===0)cost=salvagePartsCost808(s,migrateSalvage(projects.get(item.id),now),quantity,now);
  if(cost>item.cost){firstError||="Cotação alterada; atualize os valores.";continue;}
  const partial=kind==="salvageStep"&&phase===0||kind==="bills"&&r.args.op==="payDebt";
  if(s.cash<cost&&!partial){firstError||="Saldo insuficiente para alguns itens.";continue;}
  const before=s.cash;
  try{
   assertSystems(world,r.cmd,r.args,role);
   let result;
   if(kind==="detranStep"||kind==="detranRedeem"){
    const u=units.get(item.id);result=applyDetranCommand808(s,u,{...r.args,op:kind==="detranRedeem"?"detranRedeem762":"detranStep762"},now);
   }else if(kind==="salvageStep"){
    result=salvageProjectStep808(s,s.empire,{...r.args,quantity},now,projects.get(item.id));
   }else{
    // Keep the existing domain contract for capacity, quotas, loans and custody;
    // only commit a successful item to the parent transaction.
    const copy=clone(s);result=execute(copy,r.cmd,r.args,role);
    if(before-copy.cash>item.cost)throw Error("Cotação alterada; atualize os valores.");
    for(const k of Object.keys(s))if(!(k in copy))delete s[k];Object.assign(s,copy);
   }
   const delta=s.cash-before;spent+=Math.max(0,-delta);gained+=Math.max(0,delta);
   count+=kind==="salvageStep"&&phase===0?result.count:1;completed++;
  }catch(e){if(e.constructor!==Error)throw e;firstError||=String(e.message).slice(0,180);}
 }
 return {count,requested,completed,items:items.length,spent,gained,error:firstError};
}
