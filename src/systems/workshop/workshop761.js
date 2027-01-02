import {tier900} from "../sales/config900.js";
import {logDuration767} from "../../exchange762.js";
import {gameNow} from "../../server-clock806.js";
import {countOperation763} from "../../event-counters763.js";
import {discount762,noteService762,ownership762,workshopTime767} from "../../exchange762.js";
import {deliveryQuote} from "../../transport.js";
// Oficina: serviços persistidos no save, concluídos pelo relógio da simulação.
// Kits históricos continuam válidos; os estágios acrescentam apenas peças faltantes.
import {careerLevel} from "../../progression.js";
import {stageLevel762,PAINT_LEVEL762} from "../../progression762.js";
import {getItem} from "../../catalog.js";
import {requireAvailableUnit} from "../../garage-evolution.js";
import {paintOptions74,paintFee74} from "../../variants74.js";
import {log72} from "../../identity72.js";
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
function start(s,u,job,now){const day=Math.floor((now-10800000)/86400000),free=job.type==="paint761"&&ownership762(s,"workshop",now)===100&&s.expressPaintDay767!==day;job.fee=free?0:Math.round(job.fee*(1-discount762(s,"workshop",now)));job.minutes=free?1:job.minutes*workshopTime767(s,now);if(s.cash<job.fee)throw Error("Saldo insuficiente para o serviço.");if((s.tuningParts||0)<(job.parts||0))throw Error("Peças universais insuficientes.");s.cash-=job.fee;if(free)s.expressPaintDay767=day;noteService762(s,"workshop",job.fee);s.tuningParts=(s.tuningParts||0)-(job.parts||0);u.cost+=job.fee;u.service={...job,start:now,end:now+job.minutes*60000};log72(u,"Entrada na oficina",now);return u.service;}
export function workshopCommand761(s,args,now=gameNow()){
 const u=available(s,args.id);
 if(args.op==="stage"){if(s.tutorialComplete&&careerLevel(s)<stageLevel762(args.stage))throw Error("Stage desbloqueado no nível "+stageLevel762(args.stage)+".");const q=stageQuote761(u,args.stage,args.parts===true);if(!q)throw Error("Selecione um estágio superior ao atual.");return start(s,u,{type:"tuning761",...q},now);}
 if(args.op==="paint"){if(s.tutorialComplete&&careerLevel(s)<PAINT_LEVEL762)throw Error("Pintura desbloqueada no nível "+PAINT_LEVEL762+".");const v=paintOptions74(getItem(u.modelId),s,now).find(x=>x.id===args.model);if(!v)throw Error("Pintura indisponível.");u.purchaseCost74??=u.cost;return start(s,u,{type:"paint761",modelId:v.id,color:v.color,fee:paintFee74(u),minutes:3},now);}
 throw Error("Serviço inválido.");
}
export function finishWorkshop761(u,job){if(job.type==="tuning761"){applyStage(u,job.stage);log72(u,"Stage "+job.stage+" concluído",job.end);return true;}if(job.type==="paint761"){u.modelId=job.modelId;u.color=job.color;u.paintSpent74=(u.paintSpent74||0)+job.fee;log72(u,"Pintura · "+job.color,job.end);return true;}return false;}
export function soldWorkshop761(s,u,c,quote,now=gameNow()){
 if(!quote)return;const list=s.workshopOrders761??=[];
 const prepEnd=now+quote.minutes*60000;let end=prepEnd;
 if(quote.delivery){const start=Math.max(prepEnd,s.branchTruckBusyUntil750||0,...(s.transportTrips||[]).filter(t=>!t.manufacturer&&!t.market).map(t=>t.returnAt),...(s.empire?.exhibitions||[]).map(t=>t.returnAt));end=start+quote.delivery.duration;s.branchTruckBusyUntil750=end+quote.delivery.duration;}
 list.push({id:c.id,modelId:quote.paint?.modelId||u.modelId,client:c.name,origin765:u.origin765||u.dossier72?.origin,stage:quote.stage||0,fee:quote.fee,start:now,prepEnd,end,...(quote.paint?{paint:quote.paint.color}:{}),...(quote.delivery?{delivery:true}: {})});
}
export function advanceWorkshop761(s,now){if(!s.workshopOrders761)return;for(const job of s.workshopOrders761)if(!job.completedAt&&now>=job.end){job.completedAt=job.end;if(job.stage){countOperation763(s,"workshopServices764",1,{modelId:job.modelId,service:"tuning"});countOperation763(s,"workshopTuning764",1,{modelId:job.modelId,service:"tuning"});}if(job.paint){countOperation763(s,"workshopServices764",1,{modelId:job.modelId,service:"paint"});countOperation763(s,"workshopPaint764",1,{modelId:job.modelId,service:"paint"});countOperation763(s,"customerPaint764",1,{modelId:job.modelId,service:"paint"});}if(job.delivery)countOperation763(s,"customerDelivery764",1,{modelId:job.modelId});}const done=s.workshopOrders761.filter(x=>x.completedAt).slice(-30);s.workshopOrders761=[...s.workshopOrders761.filter(x=>!x.completedAt),...done];}
export function offerQuote761(s,u,stage){return Number(stage)>0&&(!s.tutorialComplete||careerLevel(s)>=stageLevel762(stage))?stageQuote761(u,stage):null;}
export function tuningOfferChance761(c,stage){if(!stage||c.type!=="sell")return 0;if(c.tuningPreference74==="tuned")return [0,8,15,22][stage]||0;if(c.tuningPreference74==="original"||(["colecionador","prudente","agressivo","econômico"].includes(c.style)||/colecionador|revendedor|restaurador/i.test(c.persona72||"")))return [0,-6,-12,-18][stage]||0;return [0,2,3,4][stage]||0;}

const norm762=x=>String(x||"").trim().toLowerCase();
export function offerServices762(s,u,terms,now=gameNow()){
 if(!u)return null;
 const tuning=offerQuote761(s,u,terms.tuningStage);
 if(terms.tuningStage&&!tuning)throw Error("Stage indisponível para este nível ou exemplar.");
 let paint=null;
 if(terms.paintModel){const v=(!s.tutorialComplete||careerLevel(s)>=PAINT_LEVEL762)&&paintOptions74(getItem(u.modelId),s,now).find(c=>c.id===terms.paintModel);if(!v)throw Error("Pintura não disponível para o exemplar.");paint={modelId:v.id,color:v.color,fee:paintFee74(u),minutes:3};}
 if(!tuning&&!paint){if(terms.delivery)throw Error("A entrega requer um serviço da oficina.");return null;}
 let delivery=terms.delivery?deliveryQuote(getItem(u.modelId)):null;
 if(delivery&&s.tutorialComplete)delivery={...delivery,fee:Math.round(Math.max(delivery.fee,tier900(careerLevel(s)).freight)*(1-discount762(s,"log",now))),duration:Math.round(delivery.duration*logDuration767(s,now))};
 const factor=1-discount762(s,"workshop",now),workshopFee=Math.round(((tuning?.fee||0)+(paint?.fee||0))*factor),tuningFee=Math.round((tuning?.fee||0)*factor),paintFee=workshopFee-tuningFee;
 return {stage:tuning?.stage||0,paint,delivery,tuningFee,paintFee,fee:workshopFee+(delivery?.fee||0),minutes:((tuning?.minutes||0)+(paint?.minutes||0))*workshopTime767(s,now)};
}
export function paintChance762(c,terms){
 if(c.type!=="sell"||!c.desiredColor762)return 0;
 const chosen=terms.paintModel?getItem(terms.paintModel):getItem(c.modelId);
 return norm762(chosen?.color)===norm762(c.desiredColor762)?10:-7;
}
