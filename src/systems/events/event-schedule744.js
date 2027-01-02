import {gameNow} from "../../server-clock806.js";
export const H744=3600000;
export const dateInput744=t=>new Date(t-10800000).toISOString().slice(0,16);
export const nextDay744=now=>(Math.floor((now-10800000)/86400000)+1)*86400000+10800000;
export function duration744(hours){
 const exact=Number(hours)*H744,n=Math.round(exact);
 if(!Number.isSafeInteger(n)||Math.abs(exact-n)>.001||n<60000||n>365*86400000)throw Error("Duração inválida (entre 1 minuto e 365 dias).");
 return n;
}
export function normalizeSchedule744(a,old={},now=gameNow()){
 const mode=a.scheduleMode744;
 if(!["automatic","scheduled","draft"].includes(mode))throw Error("Escolha o modo de publicação.");
 if(mode!=="scheduled")return {scheduleMode744:mode,scheduledStart744:0,scheduledEnd744:0};
 const start=Number(a.scheduledStart744),end=start+duration744(a.durationHours);
 // Preserve an existing date on edits; a new date requires an explicit future choice.
 if(!Number.isSafeInteger(start)||start<=0||end>9e12||start<now-60000&&start!==old.scheduledStart744)throw Error("Escolha uma data de início futura (horário de Brasília).");
 if(end<=now&&start!==old.scheduledStart744)throw Error("Período inválido.");
 return {scheduleMode744:mode,scheduledStart744:start,scheduledEnd744:end};
}
export function updateSchedulePreview744(form){
 const start=form.elements.scheduledStart744||form.elements.start,duration=form.elements.durationHours,out=form.querySelector("[data-schedule-end744]");
 if(!start||!duration||!out)return;
 const mode=form.elements.scheduleMode744?.value||"scheduled",active=mode==="scheduled";
 const section=form.querySelector("[data-scheduled-fields744]");
 if(section){section.hidden=!active;start.required=active;}
 if(!active){out.textContent=mode==="draft"?"Rascunho · não inicia":"Calendário automático";return;}
 const t=Date.parse(start.value+"-03:00");
 try{out.textContent=Number.isFinite(t)?new Date(t+duration744(duration.value)).toLocaleString("pt-BR",{timeZone:"America/Sao_Paulo"}):"Selecione a data de início";}catch{out.textContent="Informe uma duração válida";}
}
