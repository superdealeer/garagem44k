// Annual community milestones. Snapshots are scoped to the scheduled window;
// a UID (including all of its branches) contributes at most once to unique goals.
import {OPERATION_METRICS763} from "./event-schema765.js";
import {normalizeScope,goalKey,snapshotGoal} from "../../event-goals743.js";
import {hasCampaignReward,normalizeCampaignReward} from "../../campaign-rewards.js";
export const MILESTONE_METRICS={registered:"Novos jogadores registrados",lifetimeProfit:"Lucro total da carreira",lifetimeRevenue:"Faturamento total da carreira",lifetimeSales:"Vendas totais da carreira",purchases:"Compras de veículos",sales:"Vendas de veículos",revenue:"Faturamento realizado",profit:"Lucro registrado",finance:"Vendas financiadas",auctionBuy:"Arremates no leilão",auctionSell:"Vendas no leilão",marketBuy:"Compras Marketplace",marketSell:"Vendas Marketplace",salvage:"Restaurações concluídas",...OPERATION_METRICS763};
export function milestoneWindow(year,index){
 if(!Number.isSafeInteger(year)||year<2026||year>2100||!Number.isSafeInteger(index)||index<1||index>24)throw Error("Etapa ou ano inválido.");
 const month=Math.floor((index-1)/2),first=index%2===1;
 return {from:Date.UTC(year,month,first?1:16,3),until:Date.UTC(year,month+(first?0:1),first?16:1,3)};
}
export const milestoneEntries=world=>world?.system70?.milestones763||world?.catalog?.__milestones763||{};
const positive=v=>{const n=Number(v);if(!Number.isSafeInteger(n)||n<1||n>1e12)throw Error("Informe uma meta inteira positiva.");return n;};
export function editMilestone(previous,a,lookup,now){
 const year=Number(a.year),index=Number(a.index),id=year+"-"+index,window=milestoneWindow(year,index),old=previous?.[id];
 if(old?.certified)throw Error("Marco já certificado: o prêmio e os resgates precisam ser preservados.");
 if(now>=window.until)throw Error("Quinzena encerrada. Não é possível reabrir uma janela histórica.");
 const next={...previous};if(a.remove==="true"){delete next[id];return next;}
 const metric=String(a.metric),mode=String(a.mode);if(!Object.hasOwn(MILESTONE_METRICS,metric)||!["individual","unique","sum"].includes(mode))throw Error("Condição inválida.");
 if(metric==="registered"&&mode!=="unique")throw Error("Cadastros exigem contagem de jogadores únicos.");
 const reward=normalizeCampaignReward(a,lookup);if(!hasCampaignReward(reward))throw Error("Informe a recompensa.");
 const from=old?.from??Math.max(window.from,now),days=Number(a.durationDays||0);if(!Number.isInteger(days)||days<0||days>16)throw Error("Duração de 1 a 16 dias ou quinzena inteira.");const until=days?Math.min(window.until,from+days*86400000):window.until;if(until<=now)throw Error("Escolha uma duração que termine no futuro.");
 const scope=normalizeScope(metric,a.scope);
 if(metric.startsWith("lifetime")&&scope)throw Error("Metas de carreira não usam filtros de modelo ou operação.");
 const changed=old&&(old.metric!==metric||(old.scope||"")!==scope);
 const revision=changed?(old.progressRevision769||0)+1:(old?.progressRevision769||0);
 next[id]={id,year,index,...window,from,until,progressRevision769:revision,durationDays:days,description:String(a.description||"").trim().slice(0,400),metric,mode,scope,goal:positive(a.goal),perPlayer:mode==="unique"&&metric!=="registered"?positive(a.perPlayer||1):1,minContribution:mode==="individual"?1:positive(a.minContribution||(mode==="unique"&&metric!=="registered"?a.perPlayer||1:1)),verified:a.verified==="true"||a.verified===true,audience:mode!=="individual"&&a.audience==="all"?"all":"contributors",title:String(a.title||"Marco "+index).trim().slice(0,100),reward:{...reward,adminOverride754:true}};
 return next;
}
export const milestoneProgressKey769=t=>t.progressRevision769?t.id+"@"+t.progressRevision769:t.id;
export function prepareMilestones(s,entries,now,read){
 for(const t of Object.values(entries||{})){
  if(now<t.from||now>=t.until||t.metric.startsWith("lifetime")&&!t.resetAt913)continue;
  const p=s.milestoneProgress763??={},id=milestoneProgressKey769(t),key=t.metric==="registered"?"sales":t.metric.startsWith("lifetime")?t.metric.slice(8).toLowerCase():goalKey(t);if(!p[id])p[id]={key,base:!t.resetAt913&&snapshotGoal(key)?0:Number(read(s,key,now))||0,until:t.until,value:0};else p[id].until=t.until;
 }
}
export function updateMilestones(s,now,read){
 for(const p of Object.values(s.milestoneProgress763||{}))if(now<p.until)p.value=Math.round((Number(read(s,p.key,now))||0)-p.base);
}
export function milestonePublic(s){return Object.fromEntries(Object.entries(s.milestoneProgress763||{}).map(([id,p])=>[id,p.value||0]));}
export function milestoneContribution(row,t){
 if(t.resetAt913>=t.until||!row||row.virtual||row.branch||!row.uid||t.verified&&!row.verified763)return 0;
 if(t.metric==="registered")return Number(row.registeredAt763>=t.from&&row.registeredAt763<t.until);
 if(t.metric.startsWith("lifetime")&&!t.resetAt913){const key=t.metric.slice(8).toLowerCase();return Math.max(0,[row,...(row.branches750||[])].reduce((n,p)=>n+(Number(p[key])||0),0));}
 return Math.max(0,[row,...(row.branches750||[])].reduce((n,p)=>n+(Number(p.milestones763?.[milestoneProgressKey769(t)])||0),0));
}
export function milestoneStatus(t,rows,uid,now){
 const real=new Map((rows||[]).filter(r=>r?.uid&&!r.virtual&&!r.branch).map(r=>[r.uid,r]));
 const own=milestoneContribution(real.get(uid),t.metric==="registered"?{...t,metric:"sales"}:t);
 const calculated=t.mode==="individual"?own:[...real.values()].reduce((n,row)=>{const v=milestoneContribution(row,t);return n+(t.mode==="unique"?Number(v>=t.perPlayer):v);},0);
 const total=t.certified?.total??calculated;
 const minimum=t.mode==="individual"?t.goal:t.minContribution;
 const row=real.get(uid);
 const audience=t.audience==="all"&&t.mode!=="individual";
 const eligible=audience?!!t.certified&&!!row&&row.registeredAt763>0&&row.registeredAt763<=t.certified.at:own>=minimum&&(!t.verified||row?.verified763===true);
 return {own,total,ready:now>=t.from&&total>=t.goal&&eligible&&(!t.metric.startsWith("lifetime")||now<t.until||!!t.certified)};
}
export function claimMilestone(root,t,rows,uid,now,grant){
 if(!t||!milestoneStatus(t,rows,uid,now).ready)throw Error("Marco ou contribuição individual ainda não concluído.");
 root.milestoneClaims763??=[];if(root.milestoneClaims763.includes(t.id))throw Error("Recompensa já resgatada.");
 grant(root,t.reward,true);root.milestoneClaims763.push(t.id);return true;
}

// Expensive prizes for the whole server require one audited admin confirmation.
// Individual claims use stable certification and one receipt in the account.
export function certifyMilestone763(t,rows,now){
 if(!t||t.mode==="individual"||t.audience!=="all"||t.certified||now<t.from||t.metric.startsWith("lifetime")&&now>=t.until)throw Error("Marco indisponível para certificação.");
 const {total}=milestoneStatus(t,rows,"",now);
 if(total<t.goal)throw Error("A comunidade ainda não atingiu a meta.");
 return {...t,certified:{total,at:Math.min(now,t.until)}};
}

// A certified all-server prize is delivered exactly once on the next
// authenticated save; no global scan, bulk write, or online presence required.
export function awardCertifiedMilestones763(root,entries,registeredAt,now,grant){
 if(!Number.isFinite(registeredAt)||registeredAt<=0)return [];
 const delivered=[];
 for(const t of Object.values(entries||{})){
  if(t.audience!=="all"||t.mode==="individual"||!t.certified||t.certified.total<t.goal||now<t.certified.at||registeredAt>t.certified.at||(root.milestoneClaims763||[]).includes(t.id))continue;
  grant(root,t.reward,true);(root.milestoneClaims763??=[]).push(t.id);delivered.push(t);
 }
 return delivered;
}
