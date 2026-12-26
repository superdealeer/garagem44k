/* Event-only models and staged administrative challenges. All values are virtual.
 * Milestones are measured from first synchronization inside the event window. */
import {normalizeCampaignReward} from "./campaign-rewards.js";
export const EVENT_CHANNEL="Exclusivo de eventos";
export const eventOnly=c=>c?.category===EVENT_CHANNEL;
export const EVENT_METRICS={sales:"Vendas",purchases:"Compras",popularSales:"Vendas populares",revenue:"Faturamento",profit:"Lucro",stock:"Estoque",luxury:"Carros de luxo",classics:"Clássicos",collection:"Colecionáveis",safeSales:"Vendas sem calote"};
export const MAX_STAGES=8;
const countMetrics=new Set(["stock","luxury","classics","collection"]);
export function normalizeStages(raw,lookup){
 if(!Array.isArray(raw)||raw.length>MAX_STAGES)throw Error("Até oito etapas por evento.");
 return raw.map((a,i)=>{
  const metric=String(a.metric||""),goal=Number(a.goal);
  if(!Object.hasOwn(EVENT_METRICS,metric)||!Number.isSafeInteger(goal)||goal<1||goal>1e12)throw Error("Objetivo inválido na etapa "+(i+1)+".");
  return {id:"stage-"+(i+1),title:String(a.title||"Etapa "+(i+1)).trim().slice(0,100),metric,goal,reward:normalizeCampaignReward(a.reward||{},lookup)};
 });
}
export function exclusiveRewardRegistry(previous,events,event,lookup){
 const registry={...(previous||{})};
 // Existing exclusive awards remain reserved to their original event.
 for(const e of events)for(const r of [e,...(e.stages||[]).map(t=>t.reward)])if(r.carId&&eventOnly(lookup(r.carId)))registry[r.carId]??=e.id;
 const exclusive=[event,...(event.stages||[]).map(t=>t.reward)].filter(r=>r.carId&&eventOnly(lookup(r.carId)));
 const ids=new Set();
 for(const r of exclusive){if(ids.has(r.carId)||Number(r.carQuantity||1)!==1)throw Error("Cada veículo exclusivo pode ser premiado uma única vez por evento, uma unidade por jogador.");ids.add(r.carId);if(registry[r.carId]&&registry[r.carId]!==event.id)throw Error("Este veículo exclusivo já está reservado a outro evento.");registry[r.carId]=event.id;}
 return registry;
}
const amount=(s,metric,read)=>Number(read(s,metric))||0;
export function adminProgress(s,e,now,read){
 s.adminEventProgress??={};let p=s.adminEventProgress[e.id];
 if(!p&&e.start<=now&&now<e.end){
  const metrics=[...new Set([e.metric,...(e.stages||[]).map(t=>t.metric)])];
  p=s.adminEventProgress[e.id]={base:Object.fromEntries(metrics.map(m=>[m,countMetrics.has(m)?0:m===e.metric&&s.eventBaselines?.[e.id]!=null?s.eventBaselines[e.id]:amount(s,m,read)])),best:{},stages:[],finished:false};
 }
 return p;
}
export function trackAdminEvent(s,e,now,read){
 const p=adminProgress(s,e,now,read);if(!p)return null;
 if(e.start<=now&&now<e.end){for(const metric of [e.metric,...(e.stages||[]).map(t=>t.metric)])p.best[metric]=Math.max(p.best[metric]||0,amount(s,metric,read)-(p.base[metric]||0));}
 return p;
}
export function processAdminEvents(s,now,read,award){
 s.eventClaims??=[];
 for(const e of s.adminEvents||[]){
  if(!e.autoRewards||now<e.start||now>=e.end)continue;
  const p=trackAdminEvent(s,e,now,read);if(!p||p.finished)continue;
  p.stages??=[];
  for(const t of e.stages||[]){
   if(p.stages.includes(t.id))continue;
   if((p.best[t.metric]||0)<t.goal)break;
   award(t.reward,e,t);p.stages.push(t.id);
  }
  if((p.best[e.metric]||0)>=e.goal&&(e.stages||[]).every(t=>p.stages.includes(t.id))&&!s.eventClaims.includes(e.id)){
   award(e,e,null);p.finished=true;s.eventClaims.push(e.id);
  }
 }
}
