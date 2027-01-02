import {gameNow} from "./server-clock806.js";
/* Comunicados globais no mesmo documento world/current, com as permissões
   administrativas já usadas para catálogo/eventos. Não são ofertas nem sorteios. */
import {sceneId} from "./studio.js";
const DAY=86400000;
export const ANNOUNCEMENT_TYPES=["Comunicado","Aviso importante","Novidade","Manutenção","Evento"];
const text=(v,max)=>String(v??"").trim().slice(0,max);
const dateBRT=(v,fallback)=>v?Date.parse(String(v)+"-03:00"):fallback;
export function makeAnnouncement(a,now,id,modelExists,extra={}){
 const title=text(a.title,90),message=text(a.message,500),modelId=text(a.modelId,100),type=text(a.type,40);
 if(!title||!message||!ANNOUNCEMENT_TYPES.includes(type)||!modelId||!modelExists(modelId))throw Error("Informe título, mensagem, tipo e um veículo do catálogo.");
 const start=dateBRT(a.start,now),end=dateBRT(a.end,Math.max(now,start)+3*DAY);
 if(!Number.isFinite(start)||!Number.isFinite(end)||end<=Math.max(start,now)||end>now+365*DAY)throw Error("Informe um período válido (até 365 dias, horário de Brasília).");
 return {id,title,message,modelId,type,start,end,createdAt:now,...extra,...(a.background?{background:sceneId(a.background)}:{})};
}
// Retirada administrativa única do comunicado de teste identificado pelo proprietário.
export const retiredTestAnnouncement771=a=>a?.type==="Evento"&&(!a.createdAt||a.createdAt<Date.parse("2027-01-01T00:00:00-03:00"))&&String(a.title||"").normalize("NFC").trim().toLocaleLowerCase("pt-BR")==="fim de ano milionário";
export const eventAnnouncement771=a=>a?.type==="Evento"||!!a?.eventId;
export function announcementsForView771(world={},page,eventTab){
 return (world.announcements||[]).filter(a=>!retiredTestAnnouncement771(a)&&
  (eventAnnouncement771(a)?page==="events"&&eventTab==="campaigns":page!=="events"||eventTab==="events"));
}
export function activeAnnouncements(world={},now=gameNow()){
 return (world.announcements||[]).filter(a=>!retiredTestAnnouncement771(a)&&a.start<=now&&now<a.end).sort((a,b)=>b.createdAt-a.createdAt||a.id.localeCompare(b.id));
}
