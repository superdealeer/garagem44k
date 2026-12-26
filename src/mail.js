import {hasCampaignReward} from "./campaign-rewards.js";
export const MAIL_TYPES=["Nota de atualização","Anúncio","Presente","Manutenção"];
export function makeMail(a,now,id,reward){
 const title=String(a.title||"").trim().slice(0,100),body=String(a.body||"").trim().slice(0,2500),type=String(a.type||"");
 const start=a.start?Date.parse(a.start+"-03:00"):now,end=a.end?Date.parse(a.end+"-03:00"):Math.max(start,now)+30*86400000;
 if(!title||!body||!MAIL_TYPES.includes(type)||!Number.isFinite(start)||!Number.isFinite(end)||end<=Math.max(start,now)||end>now+365*86400000)throw Error("Informe título, mensagem, tipo e período válido (BRT, até 365 dias).");
 return {id,title,body,type,start,end,createdAt:now,reward};
}
export const activeMail=(world={},now=Date.now())=>(world.mail||[]).filter(m=>m.start<=now&&now<m.end).sort((a,b)=>b.createdAt-a.createdAt);
export const unreadMail=(world,s,now=Date.now())=>activeMail({...world,mail:[...(world.mail||[]),...(s?.empire?.mail||[])]},now).filter(m=>!s?.mailRead?.includes(m.id)).length;
export function mailAction(s,world,id,command,grant,now=Date.now()){
 const m=activeMail({...world,mail:[...(world.mail||[]),...(s.empire?.mail||[])]},now).find(x=>x.id===id);if(!m)throw Error("Mensagem indisponível.");
 s.mailRead??=[];s.mailClaims??=[];
 if(command==="claimMail"){
  if(s.mailClaims.includes(id)||!hasCampaignReward(m.reward))throw Error("Presente indisponível ou já resgatado.");
  grant(s,m.reward);if(m.reward?.carIds?.length)for(const carId of m.reward.carIds)grant(s,{carId,carQuantity:1});if(m.medal){const e=s.empire;e.collectionMedals??=[];if(!e.collectionMedals.includes(m.medal)){e.collectionMedals.push(m.medal);e.medals.push("Colecionador - "+m.medal);}}s.mailClaims.push(id);
 }
 if(!s.mailRead.includes(id))s.mailRead.push(id);
 return true;
}
