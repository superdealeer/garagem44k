// Private draft documents contain only definitions. Live publication happens
// atomically against the current world and never touches player documents.
import {editTrack,loginDay} from "./event-tracks.js";
import {editMilestone,milestoneWindow,milestoneEntries} from "./milestones763.js";
import {EVENT_METRICS} from "../../admin-events.js";
export const EVENT_KINDS913=["daily","season","milestones"];
export const EVENT_STATUS913=["Construção","Balanceamento","Completo"];
export const EVENT_LABELS913={daily:"Login diário",season:"Temporada",milestones:"Marcos do Jogo"};
const clone=x=>JSON.parse(JSON.stringify(x));
export function validateKind913(kind){if(!EVENT_KINDS913.includes(kind))throw Error("Tipo de evento inválido.");return kind;}
export function liveEntries913(world,kind){
 validateKind913(kind);
 return kind==="milestones"?clone(milestoneEntries(world)):Object.fromEntries(Object.entries(world.catalog?.__eventTracks||{}).filter(([,v])=>v.kind===kind).map(([id,v])=>[id,clone(v)]));
}
export function exportEvent913(kind,entries){
 return {schema:"garagem44k.events",version:1,kind:validateKind913(kind),entries:Object.values(entries||{}).map(({certified,progressRevision769,resetAt913,...definition})=>clone(definition))};
}
const stable=x=>JSON.stringify(x,(_k,v)=>v&&typeof v==="object"&&!Array.isArray(v)?Object.fromEntries(Object.keys(v).sort().map(k=>[k,v[k]])):v);
export function signature913(entries){
 const txt=stable(Object.fromEntries(Object.entries(entries||{}).map(([k,{certified,...r}])=>[k,r])));let a=2166136261,b=0;for(let i=0;i<txt.length;i++){a=Math.imul(a^txt.charCodeAt(i),16777619);b=Math.imul(b+txt.charCodeAt(i),31);}return a+":"+b+":"+txt.length;
}
export const eventSize913=x=>new TextEncoder().encode(JSON.stringify(x)).length;
export function normalizeEvent913(kind,payload,lookup,now){
 validateKind913(kind);
 if(typeof payload==="string"){if(payload.length>650000)throw Error("JSON muito grande.");try{payload=JSON.parse(payload);}catch{throw Error("JSON inválido.");}}
 if(!payload||payload.schema!=="garagem44k.events"||payload.version!==1||payload.kind!==kind||!Array.isArray(payload.entries))throw Error("Formato ou modelo de evento incompatível.");
 const limit=kind==="daily"?62:kind==="season"?1000:240;if(payload.entries.length>limit||eventSize913(payload)>650000)throw Error("Limite de etapas ou tamanho do arquivo excedido.");
 let out={};
 for(const row of payload.entries){
  if(!row||typeof row!=="object"||Array.isArray(row)||!row.reward||typeof row.reward!=="object"||Array.isArray(row.reward))throw Error("Etapa ou recompensa inválida.");
  if(kind!=="milestones"){
   if(row.kind!==kind)throw Error("Tipo de etapa incorreto.");
   const id=kind+":"+Number(row.index)+":"+row.tier;if(Object.hasOwn(out,id))throw Error("Etapa duplicada: "+id);
   out=editTrack(out,{...row.reward,...row,kind,index:row.index,tier:row.tier,remove:false},lookup);
   out[id].reward.adminOverride754=true;
  }else{
   const year=Number(row.year),index=Number(row.index),id=year+"-"+index,w=milestoneWindow(year,index);
   if(Object.hasOwn(out,id))throw Error("Marco duplicado: "+id);
   const from=row.from==null?w.from:Number(row.from);
   if(!Number.isSafeInteger(from)||from<w.from||from>=w.until)throw Error("Início fora da quinzena: "+id);
   const saved=editMilestone({}, {...row.reward,...row,year,index,remove:false},lookup,from)[id];
   const until=row.until==null?saved.until:Number(row.until);
   if(!Number.isSafeInteger(until)||until<=from||until>w.until)throw Error("Fim fora da quinzena: "+id);
   out[id]={...saved,from,until};
  }
 }
 if(eventSize913(out)>630000)throw Error("Definições grandes demais para um documento do Firestore.");
 return out;
}
export function draft913(world,kind,stored,now){
 const live=liveEntries913(world,kind);
 return stored?clone(stored):{kind,status:"Construção",revision:0,base:signature913(live),entries:live,updatedAt:now};
}
export function editDraft913(kind,draft,args,lookup,now){
 if(kind==="milestones"){
  const id=Number(args.year)+"-"+Number(args.index),previous=draft.entries,w=milestoneWindow(Number(args.year),Number(args.index));
  // Draft editing is independent of whether a previous live window was certified.
  const editable=Object.fromEntries(Object.entries(previous).map(([k,{certified,...v}])=>[k,v]));
  return editMilestone(editable,args,lookup,previous[id]?.from??Math.min(now,w.until-1));
 }
 const next=editTrack(draft.entries,{...args,kind},lookup),id=kind+":"+args.index+":"+args.tier;
 if(next[id])next[id].reward.adminOverride754=true;return next;
}
export function reconcileMilestones913(live,next,epoch,now,{reset=false}={}){
 const out={};
 for(const [id,row] of Object.entries(next)){
  const old=live[id],scopeChanged=old&&(old.metric!==row.metric||(old.scope||"")!==(row.scope||""));
  const goalChanged=scopeChanged||old&&["mode","goal","perPlayer","minContribution","verified","audience","from","until"].some(k=>old[k]!==row[k]);
  const progressRevision769=(old?.progressRevision769||0)+(reset||scopeChanged?1:0);
  const t={...row,progressRevision769};
  // Do not trust certification/version from an imported JSON. Preserve actual
  // certification only if its validated objective has not been replaced.
  delete t.certified;delete t.resetAt913;
  if(old?.certified&&!reset&&!goalChanged)t.certified=old.certified;
  if(reset||old?.resetAt913||epoch?.at&&row.from<epoch.at){
   t.resetAt913=reset?now:old?.resetAt913||epoch.at;
   if(t.metric==="registered"&&t.resetAt913<t.until)t.from=Math.max(t.from,t.resetAt913);
  }
  // If a deleted ID is recreated after reset, the public progress key must
  // still not collide with a prior edition.
  if(epoch?.revision)t.progressRevision769=Math.max(t.progressRevision769,epoch.revision);
  out[id]=t;
 }
 return out;
}
export function publishEvent913(world,kind,draft,lookup,now,{allowEmpty=false}={}){
 if(draft.status!=="Completo")throw Error("Marque o modelo como Completo antes de lançar.");
 const current=liveEntries913(world,kind);
 if(draft.base!==signature913(current))throw Error("O evento publicado mudou desde a abertura do rascunho. Exporte a versão atual e importe novamente.");
 const entries=normalizeEvent913(kind,exportEvent913(kind,draft.entries),lookup,now);
 if(!Object.keys(entries).length&&!allowEmpty)throw Error("Publicação vazia exige confirmação explícita.");
 if(kind==="milestones"){
  const milestones763=reconcileMilestones913(current,entries,world.system70?.eventEpochs913?.milestones,now);
  return {system70:{...world.system70,milestones763},entries:milestones763};
 }
 const catalog={...(world.catalog||{})},others=Object.fromEntries(Object.entries(catalog.__eventTracks||{}).filter(([,v])=>v.kind!==kind));
 catalog.__eventTracks={...others,...entries};return {catalog,entries};
}
export function resetEvent913(world,kind,now){
 const old=world.system70?.eventEpochs913||{},current=liveEntries913(world,kind),revision=Math.max(old[kind]?.revision||0,...(kind==="milestones"?Object.values(current).map(t=>t.progressRevision769||0):[]))+1;
 const epoch={revision,at:now},system70={...world.system70,eventEpochs913:{...old,[kind]:epoch}};
 if(kind==="milestones")system70.milestones763=reconcileMilestones913(current,current,epoch,now,{reset:true});
 return {system70,epoch};
}
// On the next authenticated operation, reset only the requested event. No
// fan-out writes, no removal of currency/vehicles already received.
export function reconcileEventEpoch913(s,world,now,read){
 const epochs=world?.system70?.eventEpochs913||{};
 for(const kind of EVENT_KINDS913){
  const e=epochs[kind];if(!e?.revision||(s.eventEpochs913?.[kind]||0)>=e.revision)continue;
  if(kind==="milestones"){s.milestoneClaims763=[];s.milestoneProgress763={};}
  else{
   s.trackClaims=(s.trackClaims||[]).filter(id=>!id.startsWith(kind+":"));
   if(kind==="daily")s.loginTrack={day:loginDay(e.at),count:0};
   else s.seasonBase913=Object.fromEntries(Object.keys(EVENT_METRICS).map(metric=>[metric,Number(read({...s,inventory:s.inventory||[],collection:s.collection||[]},metric,now))||0]));
  }
  (s.eventEpochs913??={})[kind]=e.revision;
 }
 return s;
}
