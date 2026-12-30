// Oficina: serviços persistidos no save, concluídos pelo relógio da simulação.
// Kits históricos continuam válidos; os estágios acrescentam apenas peças faltantes.
import {getItem} from "./catalog.js";
import {requireAvailableUnit} from "./garage-evolution.js";
import {paintOptions74,paintFee74} from "./variants74.js";
import {log72} from "./identity72.js";
export const STAGES761=Object.freeze([
 {id:1,percent:33.3,rate:.03,minutes:2,kits:["engine","wheels"],value:5},
 {id:2,percent:66.66,rate:.06,minutes:4,kits:["engine","wheels","aero","suspension"],value:13},
 {id:3,percent:99.99,rate:.09,minutes:6,kits:["engine","wheels","aero","suspension","brakes","interior"],value:20}
]);
export function currentStage761(u){return Math.max(Number(u?.workshopStage761)||0,Math.min(3,Math.floor(new Set(u?.tuning||[]).size/2)));}
export function stageQuote761(u,stage,useParts=false){
 const target=STAGES761[Number(stage)-1],from=currentStage761(u);
 if(!u||!target||target.id<=from)return null;
 const car=getItem(u.modelId),base=Number(car?.editableBasePrice||car?.basePrice||car?.price||u.cost)||0;
 const steps=target.id-from,fee=Math.max(1,Math.round(base*.03*steps*(useParts ? .8 : 1)));
 return {stage:target.id,fee,parts:useParts?steps:0,minutes:2*steps,percent:target.percent,value:target.value,kits:target.kits};
}
function applyStage(u,stage){const target=STAGES761[stage-1];if(!target)return;u.tuning=[...new Set([...(u.tuning||[]),...target.kits])];u.workshopStage761=stage;if(u.dossier72?.certificate)delete u.dossier72.certificate;}
function available(s,id){const u=requireAvailableUnit(s.inventory.find(x=>x.id===id));if(s.chat?.some(c=>c.status==="open"&&c.unitId===id))throw Error("Encerre a negociação antes de enviar à oficina.");return u;}
function start(s,u,job,now){if(s.cash<job.fee)throw Error("Saldo insuficiente para o serviço.");if((s.tuningParts||0)<(job.parts||0))throw Error("Peças universais insuficientes.");s.cash-=job.fee;s.tuningParts=(s.tuningParts||0)-(job.parts||0);u.cost+=job.fee;u.service={...job,start:now,end:now+job.minutes*60000};log72(u,"Entrada na oficina",now);return u.service;}
export function workshopCommand761(s,args,now=Date.now()){
 const u=available(s,args.id);
 if(args.op==="stage"){const q=stageQuote761(u,args.stage,args.parts===true);if(!q)throw Error("Selecione um estágio superior ao atual.");return start(s,u,{type:"tuning761",...q},now);}
 if(args.op==="paint"){const v=paintOptions74(getItem(u.modelId),s,now).find(x=>x.id===args.model);if(!v)throw Error("Pintura indisponível.");u.purchaseCost74??=u.cost;return start(s,u,{type:"paint761",modelId:v.id,color:v.color,fee:paintFee74(u),minutes:3},now);}
 throw Error("Serviço inválido.");
}
export function finishWorkshop761(u,job){if(job.type==="tuning761"){applyStage(u,job.stage);log72(u,"Stage "+job.stage+" concluído",job.end);return true;}if(job.type==="paint761"){u.modelId=job.modelId;u.color=job.color;u.paintSpent74=(u.paintSpent74||0)+job.fee;log72(u,"Pintura · "+job.color,job.end);return true;}return false;}
export function soldWorkshop761(s,u,c,quote,now=Date.now()){
 if(!quote)return;const list=s.workshopOrders761??=[];list.push({id:c.id,modelId:u.modelId,client:c.name,stage:quote.stage,fee:quote.fee,start:now,end:now+quote.minutes*60000});
}
export function advanceWorkshop761(s,now){if(!s.workshopOrders761)return;for(const job of s.workshopOrders761)if(!job.completedAt&&now>=job.end)job.completedAt=job.end;const done=s.workshopOrders761.filter(x=>x.completedAt).slice(-30);s.workshopOrders761=[...s.workshopOrders761.filter(x=>!x.completedAt),...done];}
export function offerQuote761(s,u,stage){return Number(stage)>0?stageQuote761(u,stage):null;}
export function tuningOfferChance761(c,stage){if(!stage||c.type!=="sell")return 0;if(c.tuningPreference74==="tuned")return [0,8,15,22][stage]||0;if(c.tuningPreference74==="original"||(["colecionador","prudente","agressivo","econômico"].includes(c.style)||/colecionador|revendedor|restaurador/i.test(c.persona72||"")))return [0,-6,-12,-18][stage]||0;return [0,2,3,4][stage]||0;}
