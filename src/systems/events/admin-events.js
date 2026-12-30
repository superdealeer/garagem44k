/* Event-only models and staged administrative challenges. All values are virtual.
 * Milestones are measured from first synchronization inside the event window. */
import {OPERATION_METRICS763} from "../../event-counters763.js";
import {goalKey,normalizeScope,snapshotGoal} from "../../event-target743.js";
import {normalizeCampaignReward,hasCampaignReward} from "../../campaign-rewards.js";
export const EVENT_CHANNEL="Exclusivo de eventos";
export const eventOnly=c=>c?.category===EVENT_CHANNEL;
export const EVENT_METRICS={sales:"Vendas",purchases:"Compras",popularSales:"Vendas populares",revenue:"Faturamento",profit:"Lucro",stock:"Estoque",luxury:"Carros de luxo",classics:"Clássicos",collection:"Colecionáveis",safeSales:"Vendas sem calote",auctionBuy:"Arremates",auctionSell:"Vendas no leilão",marketBuy:"Compras Marketplace",marketSell:"Vendas Marketplace",salvage:"Restaurações",finance:"Vendas financiadas",brands:"Marcas negociadas",collectionCount:"Veículos expostos",collectionComplete:"Coleções completas expostas",exhibitions:"Exposições",xp:"Experiência",bestMargin:"Margem recorde",...OPERATION_METRICS763};
export const MAX_STAGES=12;

export function normalizeStages(raw,lookup,existing=null,uid=()=>Math.random().toString(36).slice(2)){
 if(!Array.isArray(raw)||raw.length>MAX_STAGES)throw Error("Até doze etapas por evento.");
 const used=new Set();
 return raw.map((a,i)=>{
  const metric=String(a.metric||""),goal=Number(a.goal);
  if(!Object.hasOwn(EVENT_METRICS,metric)||!Number.isSafeInteger(goal)||goal<1||goal>1e12)throw Error("Objetivo inválido na etapa "+(i+1)+".");
  const duration=Number(a.hours??((a.duration||0)/3600000))*3600000;if(!Number.isSafeInteger(duration)||duration<0||duration>365*86400000)throw Error("Duração de etapa inválida.");
  const old=existing?.find(t=>t.id===a.id);if(old&&used.has(old.id))throw Error("Etapa duplicada.");if(old)used.add(old.id);
  const conditions=(a.conditions||[]).filter(c=>c.metric).map((c,j)=>{const key=String(c.metric),goal=Number(c.goal);if(!Object.hasOwn(EVENT_METRICS,key)||!Number.isSafeInteger(goal)||goal<1||goal>1e12)throw Error("Condição inválida.");return {id:old?.conditions?.some(x=>x.id===c.id)?c.id:existing?"condition-"+uid():"c"+(j+1),metric:key,scope:normalizeScope(key,c.scope),goal,reward:normalizeCampaignReward(c.reward||{},lookup)};});
  if(conditions.length>4)throw Error("Até cinco condições, incluindo a principal.");
  return {duration,conditions,id:old?.id||(existing?"stage-"+uid():"stage-"+(i+1)),title:String(a.title||"Etapa "+(i+1)).trim().slice(0,100),metric,scope:normalizeScope(metric,a.scope),goal,reward:normalizeCampaignReward(a.reward||{},lookup)};
 });
}
export function exclusiveRewardRegistry(previous,events,event,lookup){
 const registry={...(previous||{})};
 // Existing exclusive awards remain reserved to their original event.
 for(const e of events)for(const r of [e,...(e.stages||[]).flatMap(t=>[t.reward,...(t.conditions||[]).map(c=>c.reward)])])if(r.carId&&eventOnly(lookup(r.carId)))registry[r.carId]??=e.id;
 const exclusive=[event,...(event.stages||[]).flatMap(t=>[t.reward,...(t.conditions||[]).map(c=>c.reward)])].filter(r=>r.carId&&eventOnly(lookup(r.carId)));
 const ids=new Set();
 for(const r of exclusive){if(r.adminOverride754){registry[r.carId]??=event.id;continue;}if(ids.has(r.carId)||Number(r.carQuantity||1)!==1)throw Error("Cada veículo exclusivo pode ser premiado uma única vez por evento, uma unidade por jogador.");ids.add(r.carId);if(registry[r.carId]&&registry[r.carId]!==event.id)throw Error("Este veículo exclusivo já está reservado a outro evento.");registry[r.carId]=event.id;}
 return registry;
}
const amount=(s,key,read,now)=>Number(read(s,key,now))||0;
const targets=t=>[{id:"main",metric:t.metric,scope:t.scope,goal:t.goal},...(t.conditions||[])];
const metrics=e=>[...new Set([goalKey(e),...(e.stages||[]).flatMap(t=>targets(t).map(goalKey))])];
const baseValue=(s,k,read,now)=>snapshotGoal(k)?0:amount(s,k,read,now);
export function adminProgress(s,e,now,read){
 s.adminEventProgress??={};let p=s.adminEventProgress[e.id];
 if(e.sourceId744&&p&&p.schedule744!==String(e.start)){
  const prior=p.stageProgress||{},stageProgress={};
  for(const id of Object.keys(prior))if(prior[id].claims?.length||p.stages?.includes(id))stageProgress[id]={base:{},best:{},claims:[...(prior[id].claims||[])]};
  p=s.adminEventProgress[e.id]={base:{},best:{},stages:[...(p.stages||[])],stageProgress,finished:!!p.finished,schedule744:String(e.start)};
 }
 if(!p&&e.start<=now&&now<e.end)p=s.adminEventProgress[e.id]={base:{},best:{},stages:[],finished:false,...(e.sourceId744?{schedule744:String(e.start)}:{})};
 if(!p||e.start>now||now>=e.end)return p;
 p.base??={};p.best??={};p.stages??=[];p.stageProgress??={};
 for(const k of metrics(e))if(p.base[k]===undefined)p.base[k]=!snapshotGoal(k)&&k===goalKey(e)&&!e.scope&&s.eventBaselines?.[e.id]!=null?s.eventBaselines[e.id]:baseValue(s,k,read,now);
 // Initialize each currently active daily window before any trade executes.
 let offset=0;
 for(const t of e.stages||[]){
  const from=e.start+offset,until=t.duration?Math.min(e.end,from+t.duration):e.end;if(t.duration)offset+=t.duration;
  if(p.stages.includes(t.id)||now<from||now>=until)continue;
  const q=p.stageProgress[t.id]??={base:{},best:{},claims:[]};
  for(const target of targets(t)){const k=goalKey(target);if(q.base[k]===undefined)q.base[k]=t.duration?baseValue(s,k,read,now):p.base[k]||0;}
 }
 return p;
}
export function trackAdminEvent(s,e,now,read){
 const p=adminProgress(s,e,now,read);if(!p)return null;
 if(e.start<=now&&now<e.end)for(const k of metrics(e))p.best[k]=Math.max(p.best[k]||0,amount(s,k,read,now)-(p.base[k]||0));
 return p;
}
export function stageViews743(s,e,now){
 const p=s.adminEventProgress?.[e.id];let offset=0;
 return (e.stages||[]).map(t=>{const from=e.start+offset,until=t.duration?Math.min(e.end,from+t.duration):e.end;if(t.duration)offset+=t.duration;const q=p?.stageProgress?.[t.id],done=!!p?.stages?.includes(t.id);
 return {...t,from,until,progress:q?.best?.[goalKey(t)]||0,conditionProgress:q?.best||{},missed:!done&&(!!q?.missed||now>=until),done};});
}
export function processAdminEvents(s,now,read,award,events=s.adminEvents||[]){
 s.eventClaims??=[];
 for(const e of events){
  if(!e.autoRewards||e.disabled74||e.archived||now<e.start||now>=e.end)continue;
  const p=trackAdminEvent(s,e,now,read);if(!p||p.finished)continue;
  let offset=0;
  for(const t of e.stages||[]){
   const from=e.start+offset,until=t.duration?Math.min(e.end,from+t.duration):e.end;if(t.duration)offset+=t.duration;
   if(p.stages.includes(t.id)||now<from)continue;
   if(now>=until){p.stageProgress[t.id]??={missed:true};p.stageProgress[t.id].missed=true;continue;}
   const q=p.stageProgress[t.id];if(!q||q.missed)continue;
   const conditions=targets(t);
   for(const c of conditions){const k=goalKey(c);q.best[k]=Math.max(q.best[k]||0,amount(s,k,read,now)-(q.base[k]||0));
    if(q.best[k]>=c.goal&&hasCampaignReward(c.reward)&&!q.claims.includes(c.id)){award(c.reward,e,t);q.claims.push(c.id);}
   }
   if(!conditions.every(c=>q.claims.includes(c.id)||(q.best[goalKey(c)]||0)>=c.goal))continue;
   award(t.reward,e,t);p.stages.push(t.id);
  }
  if((p.best[goalKey(e)]||0)>=e.goal&&(e.stages||[]).every(t=>p.stages.includes(t.id)) ){
   if(!s.eventClaims.includes(e.id)){award(e,e,null);s.eventClaims.push(e.id);}p.finished=true;
  }
 }
}
