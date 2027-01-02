import {gameNow} from "./server-clock806.js";
import {getItem} from "./catalog.js";
import {eventOnly} from "./admin-events.js";
import {garageCount} from "./official-2026.js";
import {inTransit,requiresDelivery} from "./transport.js";
import {hasCampaignReward} from "./campaign-rewards.js";
export const MAIL_TYPES=["Nota de atualização","Anúncio","Presente","Manutenção"];
export function makeMail(a,now,id,reward){
 const title=String(a.title||"").trim().slice(0,100),body=String(a.body||"").trim().slice(0,2500),type=String(a.type||"");
 const start=a.start?Date.parse(a.start+"-03:00"):now,end=a.end?Date.parse(a.end+"-03:00"):Math.max(start,now)+30*86400000;
 if(!title||!body||!MAIL_TYPES.includes(type)||!Number.isFinite(start)||!Number.isFinite(end)||end<=Math.max(start,now)||end>now+365*86400000)throw Error("Informe título, mensagem, tipo e período válido (BRT, até 365 dias).");
 return {id,title,body,type,start,end,createdAt:now,reward};
}
const patchMail73={id:"update-73-2026",title:"Garagem 44K 7.3 · Temporadas e Casa de Leilões",body:"O calendário de 2027, os novos leilões, as conquistas em dez níveis e trilhas de recompensas estão disponíveis. Veja o registro completo em Atualizações. Boas festas!",type:"Nota de atualização",start:Date.parse("2026-12-27T00:00:00-03:00"),end:Date.parse("2027-12-31T23:59:59-03:00"),createdAt:Date.parse("2026-12-27T00:00:00-03:00"),reward:{}};
export const activeMail=(world={},now=gameNow())=>[...new Map([patchMail73,...(world.mail||[])].map(m=>[m.id,m])).values()].filter(m=>m.start<=now&&now<m.end).sort((a,b)=>b.createdAt-a.createdAt);
export const unreadMail=(world,s,now=gameNow())=>activeMail({...world,mail:[...(world.mail||[]),...(s?.empire?.mail||[])]},now).filter(m=>!s?.mailRead?.includes(m.id)).length;
export function mailAction(s,world,id,command,grant,now=gameNow()){
 const m=activeMail({...world,mail:[...(world.mail||[]),...(s.empire?.mail||[])]},now).find(x=>x.id===id);if(!m)throw Error("Mensagem indisponível.");
 s.mailRead??=[];s.mailClaims??=[];
 if(command==="claimMail"){
  if(s.mailClaims.includes(id)||!(hasCampaignReward(m.reward)||m.reward?.carIds?.length||m.medal))throw Error("Presente indisponível ou já resgatado.");
  s.mailProgress??={};s.mailVehicleQueue??=[];
  const progress=s.mailProgress[id]??={remaining:[...Array.from({length:m.reward?.carId?(m.reward.carQuantity||1):0},()=>m.reward.carId),...(m.reward?.carIds||[])],extras:false};
  if(!progress.extras){const {carId,carIds,carQuantity,...extras}=m.reward||{};grant(s,extras,true);progress.extras=true;}
  const left=[];
  for(const carId of progress.remaining){
   const car=getItem(carId);if(!car)continue;
   const room=garageCount(s)+inTransit(s).length<s.capacity&&(!requiresDelivery(car)||inTransit(s).length<2);
   if(room)grant(s,{carId,carQuantity:1,adminOverride754:!!m.reward?.adminOverride754},true);
   else if(eventOnly(car))s.mailVehicleQueue.push(m.reward?.adminOverride754?{carId,adminOverride754:true}:carId);
   else left.push(carId);
  }
  progress.remaining=left;
  if(!left.length){if(m.medal){const e=s.empire;e.collectionMedals??=[];if(!e.collectionMedals.includes(m.medal)){e.collectionMedals.push(m.medal);e.medals.push("Colecionador - "+m.medal);}}s.mailClaims.push(id);delete s.mailProgress[id];}

 }
 if(!s.mailRead.includes(id))s.mailRead.push(id);
 return true;
}

export function mailAll(s,world,grant,now=gameNow()){
 const list=activeMail({...world,mail:[...(world.mail||[]),...(s.empire?.mail||[])]},now);
 let read=0,claimed=0;
 for(const m of list){if(!s.mailRead?.includes(m.id)){mailAction(s,world,m.id,"readMail",grant,now);read++;}
 if(!s.mailClaims?.includes(m.id)&&(hasCampaignReward(m.reward)||m.reward?.carIds?.length)){mailAction(s,world,m.id,"claimMail",grant,now);if(s.mailClaims.includes(m.id))claimed++;}}
 return {read,claimed};
}

export function processMailVehicles(s,grant){const pending=s.mailVehicleQueue||[];while(pending.length&&garageCount(s)+inTransit(s).length<s.capacity&&inTransit(s).length<2){const id=pending.shift();grant(s,typeof id==="object"?{...id,carQuantity:1}:{carId:id,carQuantity:1},true);}return pending.length;}
