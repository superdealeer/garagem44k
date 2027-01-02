import {gameNow} from "../../server-clock806.js";
// Only accelerate operations that already exist and were paid for.
// Never modify wall clock, cash, debts, claims, bids or unpaid restoration steps.
import {advanceGarage} from "../../garage-evolution.js";
import {advanceDetran762} from "../../detran762.js";
import {completeSalvage} from "../../salvage.js";
import {finishResearch} from "../../progression.js";
import {getItem} from "../../catalog.js";
const name=v=>{const c=getItem(v.modelId);return c?c.brand+" "+c.model:String(v.modelId||v.id||"");};
export const ADMIN_TIMER_TYPES769={workshop:"Oficina",customer:"Serviços de clientes",detran:"Detran",salvage:"Ferro-velho",research:"Pesquisa"};
function entries(s,now){
 const out=[],add=(type,id,label,obj,key)=>{if(typeof obj?.[key]==="number"&&obj[key]>now)out.push({type,id:String(id),label,end:obj[key],obj,key});};
 for(const u of s.inventory||[]){if(u.branchTransfer750)continue;add("workshop",u.id,name(u),u.service,"end");add("detran",u.id,name(u),u.detran762,"finish");}
 for(const j of s.workshopOrders761||[])if(!j.completedAt&&!j.delivery)add("customer",j.id,j.client||name(j),j,"end");
 for(const v of s.empire?.salvage||[])add("salvage",v.id,name(v)+" · etapa "+(v.phase+1),v,"phaseAt");
 if(s.researchActive)add("research",s.researchActive.id,String(s.researchActive.id),s.researchActive,"end");
 return out;
}
export const adminTimerRows769=(s,now=gameNow())=>entries(s,now).map(({obj,key,...v})=>v);
export function expediteTimers769(s,args,now=gameNow()){
 const type=String(args.timerType||""),all=type==="all";
 if(!all&&!Object.hasOwn(ADMIN_TIMER_TYPES769,type))throw Error("Tipo de temporizador inválido.");
 const id=String(args.timerId||""),rows=entries(s,now).filter(r=>(all||r.type===type)&&(!id||r.id===id));
 if(!rows.length){if(id)throw Error("Temporizador inexistente ou já concluído.");return [];}
 for(const r of rows){r.obj[r.key]=now;if(r.type==="customer"&&r.obj.prepEnd>now)r.obj.prepEnd=now;}
 const types=new Set(rows.map(r=>r.type));
 if(types.has("workshop")||types.has("customer"))advanceGarage(s,now);
 if(types.has("detran"))advanceDetran762(s,now);
 if(types.has("salvage"))completeSalvage(s,now);
 if(types.has("research"))finishResearch(s,now);
 return rows.map(({obj,key,...r})=>r);
}
