import {salvageProjectStep808} from "./empire.js";
import {gameNow} from "./server-clock806.js";
// Local-only operations share one transaction. Shared custody, bids and lottery
// must use their own transactional protocols and are deliberately excluded.
import {execute} from "./domain-commands.js";
import {assertSystems} from "./systems/registry.js";
const clone=x=>JSON.parse(JSON.stringify(x));
export function executeLocalBatch802(state,args,world,role){
 const items=args.items;
 if(!Array.isArray(items)||!items.length||items.length>40)throw Error("Lote inválido.");
 const rows=[],seen=new Set();
 for(const item of items){
  const {command,args:a}=item||{};
  if(!a||typeof a.id!=="string"||!a.id||a.id.length>100||a.id.includes("/"))throw Error("Item inválido.");
  const salvage=command==="empire"&&a.op==="salvageStep",workshop=command==="workshop761"&&["repair","paint","stage"].includes(a.op);
  if(!salvage&&!workshop)throw Error("Operação fora do lote local.");
  const key=command+":"+a.id;if(seen.has(key))throw Error("Veículo repetido no lote.");seen.add(key);
  if(salvage&&(!Number.isInteger(a.expectedPhase802)||a.expectedPhase802<0||a.expectedPhase802>4||!Number.isInteger(a.quantity)||a.quantity<1||a.quantity>10||a.expectedPhase802!==0&&a.quantity!==1))throw Error("Etapa inválida.");
  const copy=salvage?state:clone(state);
  try{
   assertSystems(world,command,a,role);
   if(salvage){const v=copy.empire?.salvage?.find(x=>x.id===a.id);if(!v||v.phase!==a.expectedPhase802)throw Error("Etapa atualizada; consulte o projeto novamente.");}
   const result=salvage?salvageProjectStep808(state,state.empire,{...a,partsBatch801:a.expectedPhase802===0},gameNow()):execute(copy,command,a,role);
   // Replace only after the domain operation succeeds; failed items cannot
   // leak cash, counters or partially modified vehicles into subsequent items.
   if(!salvage){for(const k of Object.keys(state))if(!(k in copy))delete state[k];Object.assign(state,copy);}
   rows.push({id:a.id,ok:true,count:result?.count??1});
  }catch(e){if(e.constructor!==Error)throw e;rows.push({id:a.id,ok:false,error:String(e.message).slice(0,180),count:0});}
 }
 return {count:rows.reduce((n,r)=>n+r.count,0),confirmed:rows.filter(r=>r.ok).length,rows};
}
