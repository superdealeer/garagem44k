import {gameNow} from "../../server-clock806.js";
export const DEFAULT_LEADS913={minutes:15,abandon:20,impatient:40,stable:40};
export const leadConfig913=s=>({...DEFAULT_LEADS913,...s?.salesConfig900?.leads913});
export const isLead913=c=>!!(c?.connect&&c.type==="sell"&&(c.lockedUnit||c.adId903||c.marketingCost!=null));
const hash=x=>{let h=2166136261;for(const k of String(x))h=Math.imul(h^k.charCodeAt(0),16777619);return (h>>>0)/4294967296*100;};
export function leadCohort913(s,c){
 const cfg=leadConfig913(s),r=hash((s.ownerUid||"local")+":"+c.id);
 return r<cfg.abandon?"abandon":r<cfg.abandon+cfg.impatient?"impatient":"stable";
}
export function negotiationLimit913(c){return c.sales900?Math.max(1,c.rounds900||4):Math.max(1,4-(c.leadLost913||0));}
export function leadMood913(c){
 if(!isLead913(c))return null;
 const initial=Math.max(1,c.leadMax913||c.rounds900||4),left=Math.max(0,negotiationLimit913(c)-(c.attempts||0));
 return {left,initial,label:c.status==="closed"&&c.leadClosed913?(c.leadClosed913==="delay"?"Desistiu":"Veículo indisponível"):left<=1||c.leadLost913>0?"Impaciente":left<initial?"Aguardando":"Tranquilo",tone:c.leadClosed913?"lost":left<=1||c.leadLost913>0?"low":"good"};
}
function addMessage(c,text){(c.messages??=[]).push({by:"npc",text});c.messages=c.messages.slice(-30);}
export function advanceLead913(s,c,now=gameNow()){
 if(!isLead913(c)||c.status!=="open")return;
 // The legacy expiry no longer controls ad leads. Never revive already closed chats.
 delete c.expiresAt;
 c.leadMax913??=Math.max(1,c.rounds900||4);
 c.leadLast913??=Number(c.created)||now;
 c.leadCohort913??=leadCohort913(s,c);
 const cfg=leadConfig913(s),blocks=Math.floor(Math.max(0,now-c.leadLast913)/Math.max(60000,cfg.minutes*60000));
 const handled=c.leadBlocks913||0;if(blocks<=handled||c.leadCohort913==="stable")return;
 c.leadBlocks913=blocks;
 if(c.leadCohort913==="abandon"){
  c.status="closed";c.leadClosed913="delay";c.closedAt913=now;
  addMessage(c,"Esperei sua resposta, mas decidi procurar outra oportunidade.");return;
 }
 const left=Math.max(1,negotiationLimit913(c)-(c.attempts||0)),lost=Math.min(left-1,blocks-handled);
 c.leadLost913=(c.leadLost913||0)+lost;
 if(c.sales900){c.rounds900=Math.max((c.attempts||0)+1,negotiationLimit913(c)-lost);c.patience900=Math.max(1,c.rounds900-(c.attempts||0));}
 if(lost>0)addMessage(c,"Ainda tenho interesse, mas minha paciência diminuiu. Podemos resolver logo?");
}
export function advanceLeads913(s,now=gameNow()){for(const c of s.chat||[])advanceLead913(s,c,now);}
export function touchLead913(c,now=gameNow()){if(isLead913(c)&&c.status==="open"){c.leadLast913=now;c.leadBlocks913=0;}}
export function trimChats913(rows){const open=rows.filter(c=>c.status==="open");return open.concat(rows.filter(c=>c.status!=="open").slice(0,Math.max(0,50-open.length)));}
