/* Event-only models and staged administrative challenges. All values are virtual.
 * Milestones are measured from first synchronization inside the event window. */
import {normalizeCampaignReward} from "./campaign-rewards.js";
export const EVENT_CHANNEL="Exclusivo de eventos";
export const eventOnly=c=>c?.category===EVENT_CHANNEL;
export const EVENT_METRICS={sales:"Vendas",purchases:"Compras",popularSales:"Vendas populares",revenue:"Faturamento",profit:"Lucro",stock:"Estoque",luxury:"Carros de luxo",classics:"Clássicos",collection:"Colecionáveis",safeSales:"Vendas sem calote",auctionBuy:"Arremates",auctionSell:"Vendas no leilão",marketBuy:"Compras Marketplace",marketSell:"Vendas Marketplace",salvage:"Restaurações",finance:"Vendas financiadas",brands:"Marcas negociadas",collectionCount:"Veículos expostos",exhibitions:"Exposições",xp:"Experiência",bestMargin:"Margem recorde"};
export const MAX_STAGES=12;
const countMetrics=new Set(["stock","luxury","classics","collection"]);
export function normalizeStages(raw,lookup,existing=null,uid=()=>Math.random().toString(36).slice(2)){
 if(!Array.isArray(raw)||raw.length>MAX_STAGES)throw Error("Até doze etapas por evento.");
 const used=new Set();
 return raw.map((a,i)=>{
  const metric=String(a.metric||""),goal=Number(a.goal);
  if(!Object.hasOwn(EVENT_METRICS,metric)||!Number.isSafeInteger(goal)||goal<1||goal>1e12)throw Error("Objetivo inválido na etapa "+(i+1)+".");
  const duration=Number(a.hours||0)*3600000;if(!Number.isSafeInteger(duration)||duration<0||duration>365*86400000)throw Error("Duração de etapa inválida.");
  const old=existing?.find(t=>t.id===a.id);if(old&&used.has(old.id))throw Error("Etapa duplicada.");if(old)used.add(old.id);
  const conditions=(a.conditions||[]).filter(c=>c.metric).map((c,j)=>{const key=String(c.metric),goal=Number(c.goal);if(!Object.hasOwn(EVENT_METRICS,key)||!Number.isSafeInteger(goal)||goal<1||goal>1e12)throw Error("Condição inválida.");return {id:old?.conditions?.some(x=>x.id===c.id)?c.id:existing?"condition-"+uid():"c"+(j+1),metric:key,goal,reward:normalizeCampaignReward(c.reward||{},lookup)};});
  if(conditions.length>4)throw Error("Até cinco condições, incluindo a principal.");
  return {duration,conditions,id:old?.id||(existing?"stage-"+uid():"stage-"+(i+1)),title:String(a.title||"Etapa "+(i+1)).trim().slice(0,100),metric,goal,reward:normalizeCampaignReward(a.reward||{},lookup)};
 });
}
export function exclusiveRewardRegistry(previous,events,event,lookup){
 const registry={...(previous||{})};
 // Existing exclusive awards remain reserved to their original event.
 for(const e of events)for(const r of [e,...(e.stages||[]).flatMap(t=>[t.reward,...(t.conditions||[]).map(c=>c.reward)])])if(r.carId&&eventOnly(lookup(r.carId)))registry[r.carId]??=e.id;
 const exclusive=[event,...(event.stages||[]).flatMap(t=>[t.reward,...(t.conditions||[]).map(c=>c.reward)])].filter(r=>r.carId&&eventOnly(lookup(r.carId)));
 const ids=new Set();
 for(const r of exclusive){if(ids.has(r.carId)||Number(r.carQuantity||1)!==1)throw Error("Cada veículo exclusivo pode ser premiado uma única vez por evento, uma unidade por jogador.");ids.add(r.carId);if(registry[r.carId]&&registry[r.carId]!==event.id)throw Error("Este veículo exclusivo já está reservado a outro evento.");registry[r.carId]=event.id;}
 return registry;
}
const amount=(s,metric,read)=>Number(read(s,metric))||0;
export function adminProgress(s,e,now,read){
 s.adminEventProgress??={};let p=s.adminEventProgress[e.id];
 if(!p&&e.start<=now&&now<e.end){
  const metrics=[...new Set([e.metric,...(e.stages||[]).flatMap(t=>[t.metric,...(t.conditions||[]).map(c=>c.metric)])])];
  p=s.adminEventProgress[e.id]={base:Object.fromEntries(metrics.map(m=>[m,countMetrics.has(m)?0:m===e.metric&&s.eventBaselines?.[e.id]!=null?s.eventBaselines[e.id]:amount(s,m,read)])),best:{},stages:[],finished:false};
 }
 if(p&&e.start<=now&&now<e.end){for(const metric of [e.metric,...(e.stages||[]).flatMap(t=>[t.metric,...(t.conditions||[]).map(c=>c.metric)])])if(p.base[metric]===undefined)p.base[metric]=countMetrics.has(metric)?0:amount(s,metric,read);}
 return p;
}
export function trackAdminEvent(s,e,now,read){
 const p=adminProgress(s,e,now,read);if(!p)return null;
 if(e.start<=now&&now<e.end){for(const metric of [e.metric,...(e.stages||[]).flatMap(t=>[t.metric,...(t.conditions||[]).map(c=>c.metric)])]){if(p.base[metric]===undefined)p.base[metric]=countMetrics.has(metric)?0:amount(s,metric,read);p.best[metric]=Math.max(p.best[metric]||0,amount(s,metric,read)-(p.base[metric]||0));}}
 return p;
}
export function processAdminEvents(s,now,read,award){
 s.eventClaims??=[];
 for(const e of s.adminEvents||[]){
  if(!e.autoRewards||now<e.start||now>=e.end)continue;
  const p=trackAdminEvent(s,e,now,read);if(!p||p.finished)continue;
  p.stages??=[];
  p.stageProgress??={};let offset=0;
  for(const t of e.stages||[]){
   const from=e.start+offset,until=t.duration?Math.min(e.end,from+t.duration):e.end;if(t.duration)offset+=t.duration;
   if(p.stages.includes(t.id))continue;if(now<from)break;
   if(now>=until){p.stageProgress[t.id]??={missed:true};p.stageProgress[t.id].missed=true;continue;}
   const targets=[{id:"main",metric:t.metric,goal:t.goal},...(t.conditions||[])];
   const q=p.stageProgress[t.id]??={base:Object.fromEntries(targets.map(c=>[c.metric,countMetrics.has(c.metric)?0:t.duration?amount(s,c.metric,read):p.base[c.metric]||0])),best:{},claims:[]};
   if(q.missed)continue;
   for(const c of targets){
    if(q.base[c.metric]===undefined)q.base[c.metric]=countMetrics.has(c.metric)?0:amount(s,c.metric,read);
    q.best[c.metric]=Math.max(q.best[c.metric]||0,amount(s,c.metric,read)-(q.base[c.metric]||0));
    if(q.best[c.metric]>=c.goal&&c.reward&&!q.claims.includes(c.id)){award(c.reward,e,t);q.claims.push(c.id);}
   }
   if(!targets.every(c=>q.claims.includes(c.id)||(q.best[c.metric]||0)>=c.goal))break;
   award(t.reward,e,t);p.stages.push(t.id);
  }
  if((p.best[e.metric]||0)>=e.goal&&(e.stages||[]).every(t=>p.stages.includes(t.id))&&!s.eventClaims.includes(e.id)){
   award(e,e,null);p.finished=true;s.eventClaims.push(e.id);
  }
 }
}
