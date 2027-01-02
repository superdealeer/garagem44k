// The root is the small economic/transaction guard. Domain documents contain
// the authoritative remaining fields; no complete duplicate of the player.
import {stripWorld802} from "./player-persistence802.js";
export const DOMAINS803=["perfil","veiculos","oficina","logistica","agendamentos","estatisticas","historico","sistemas"];
const hot=new Set(["name","cash","pistons","fragments","bills","revenue","lastSaleDay767","salesOnDay767","servicePostedRound762","servicePosted762","lotteryAuctionPosted767","expansion70","syncRevision","ownerUid","publicWrite754","persistenceVersion802","operationReceipts","supplierEarlyReceipt911","branchId750"]);
const fields={
 perfil:"version level xp score capacity created registeredAt763 verified763 googleLinked802 tutorial tutorialComplete career72 careerFloor750 networkBranches751 club pass vip vipUntil vipGrants vipLevel passGrants marchGrants researchDone researchActive skins decor activeSkin activeDecor claimed eventClaims googleLinkedReward marketPrivacy location",
 veiculos:"inventory collection favorites deliveryUnread sharedReservations",
 oficina:"workshopOrders761 tuningParts salvageCompleted",
 logistica:"transportAdvanced806 transportTrips branchTrips750 branchIncoming750 branchTruckBusyUntil750 deliveryEntitlements branchCapital750",
 agendamentos:"lastTick lastBill day weekStart lastMarketing762 lastMarketPost762 lastLeagueCut lastSaleDay767 quotaRefill743 staffSlots762 staff researchActive proposals chat auctions ads campaigns news houseSpent buyer74 offline757",
 estatisticas:"sales purchases profit dailyPurchases dailySales dailyRevenue dailyProfit dailyDefaults dailyDefaultLoss weekSales popularSales defaults defaultLoss rank64 metrics achievementMetrics milestones763 eventFacts765 eventCounters763 serviceRound762 serviceTotals762 league leaguePeriod leagueScoreBase previousRound periodBase",
 historico:"ledger history purchasesSim historyPages803",
 sistemas:""
};
const byField=new Map(Object.entries(fields).flatMap(([id,keys])=>keys.split(" ").filter(Boolean).map(k=>[k,id])));
const empireFields={salvage:"oficina",exhibitions:"agendamentos",loans:"agendamentos",receivables:"agendamentos",warranties:"agendamentos",avatar:"perfil",specialties:"estatisticas",soldBrands:"estatisticas",expenses:"historico",mail:"sistemas"};
const clone=x=>x==null?x:JSON.parse(JSON.stringify(x));
const equal=(a,b)=>{
 if(a===b)return true;
 if(a==null||b==null||typeof a!=="object"||typeof b!=="object"||Array.isArray(a)!==Array.isArray(b))return false;
 const keys=Object.keys(a);return keys.length===Object.keys(b).length&&keys.every(k=>Object.hasOwn(b,k)&&equal(a[k],b[k]));
};
const safeKey=k=>typeof k==="string"&&k!== "__proto__"&&k!=="constructor"&&k!=="prototype";
const put=(map,k,v)=>{if(!safeKey(k))throw Error("Campo de dados inválido.");map[k]=v;};
const empty=()=>Object.fromEntries(DOMAINS803.map(k=>[k,{state:{},branches:{}}]));
const route=k=>hot.has(k)?"root":byField.get(k)||"sistemas";
function partition(p){
 const root={},maps=Object.fromEntries(DOMAINS803.map(k=>[k,{}]));
 for(const [k,v] of Object.entries(p||{})){
  if(k==="branchProfiles750")continue;
  if(k==="empire"&&v&&typeof v==="object"&&!Array.isArray(v)){
   maps.sistemas.empire={};
   for(const [child,value] of Object.entries(v)){const dest=maps[empireFields[child]||"sistemas"];dest.empire??={};put(dest.empire,child,value);}
  }else {const dest=route(k);put(dest==="root"?root:maps[dest],k,v);}
 }
 return {root,maps};
}
export function splitPlayer803(state){
 const {root,maps}=partition(state);const domains=empty();
 for(const id of DOMAINS803)domains[id].state=maps[id];
 if(Object.hasOwn(state,"branchProfiles750")){
  root.branchProfiles750={};
  for(const [bid,p] of Object.entries(state.branchProfiles750||{})){
   const b=partition(p);put(root.branchProfiles750,bid,b.root);
   for(const id of DOMAINS803)if(Object.keys(b.maps[id]).length)put(domains[id].branches,bid,b.maps[id]);
  }
 }
 return {root,domains};
}
function mergePart(dest,part){
 for(const [k,v] of Object.entries(part||{})){
  if(k==="empire"&&v&&typeof v==="object"&&!Array.isArray(v)){dest.empire??={};for(const [child,value] of Object.entries(v))put(dest.empire,child,clone(value));}
  else put(dest,k,clone(v));
 }
}
export function joinPlayer803(root,domains){
 const state=clone(root);
 for(const id of DOMAINS803){
  const d=domains[id];if(!d)throw Error("Módulo de dados ausente: "+id+". Não foi feita nenhuma alteração.");
  mergePart(state,d.state);
  for(const [bid,p] of Object.entries(d.branches||{})){
   if(!state.branchProfiles750?.[bid])throw Error("Filial inconsistente no módulo "+id+".");
   mergePart(state.branchProfiles750[bid],p);
  }
 }
 return state;
}
export const modular803=d=>d?.schema803===1;
export function enabled803(world,uid){const c=world?.system70||{};return c.storage803Enabled===true||Array.isArray(c.storage803Pilots)&&c.storage803Pilots.includes(uid);}
export function path803(ref){const m=String(ref?.path||"").match(/^players\/([^/]+)$/);return m?.[1]||null;}
export function domainRef803(store,uid,id){return store.d.doc(store.db,"players",uid,"modules803",id);}
export function archiveRef803(store,uid,id){return store.d.doc(store.db,"players",uid,"history803",id);}
export class PlayerStorage803 {
 constructor(store){this.store=store;this.cache=new Map();}
 clear(){this.cache.clear();}
 // Cache keys include the committed manifest revision AND manual refresh epoch.
 // A transaction always reads the root; all normal module changes also write it.
 async hydrate(snapshot,read,{force=false}={}){
  const doc=snapshot.data();if(!modular803(doc))return {snapshot,raw:doc,state:doc?.state,domains:null};
  const uid=path803(snapshot.ref)||snapshot.id,versions=doc.modules803,epoch=doc.refresh803||0;
  if(!versions||DOMAINS803.some(k=>!Number.isSafeInteger(versions[k])||versions[k]<1))throw Error("Manifesto de dados inválido. Contate a administração.");
  const slots=await Promise.all(DOMAINS803.map(async id=>{
   const key=uid+"/"+id,previous=this.cache.get(key);
   if(!force&&previous?.rev===versions[id]&&previous.epoch===epoch&&Date.now()-(previous.at||0)<20*60000){this.store.performance801?.moduleHit803();return [id,clone(previous.content)];}
   const snap=await read(domainRef803(this.store,uid,id)),d=snap.data();
   if(!d||d.rev!==versions[id]||!d.state||!d.branches)throw Error("Dados em atualização ("+id+"). Tente novamente; nenhuma alteração foi perdida.");
   const content={state:d.state,branches:d.branches};
   if(this.cache.size>200)this.cache.delete(this.cache.keys().next().value);this.cache.set(key,{rev:d.rev,epoch,at:Date.now(),content:clone(content)});
   return [id,content];
  }));
  const domains=Object.fromEntries(slots),state=joinPlayer803(doc.state,domains);
  const data={...doc,state};
  return {raw:doc,state,domains,snapshot:{ref:snapshot.ref,id:snapshot.id,exists:()=>snapshot.exists(),data:()=>clone(data),metadata:snapshot.metadata}};
 }
 // Keep a bounded active statement; preserve retired entries in immutable
 // pages, including entries already evicted by the legacy 100/200-item trim.
 archive(tx,uid,before,after,now){
  const prev=before||{},groups=[["matriz",prev,after],...Object.entries(after.branchProfiles750||{}).map(([id,p])=>[id,prev.branchProfiles750?.[id]||{},p])];
  for(const [branch,b,a] of groups){
   if(!Array.isArray(a.ledger))continue;
   const keep=a.ledger.slice(0,100),seen=new Set(keep.map(x=>x.id));
   const retired=[...a.ledger.slice(100),...(b.ledger||[])].filter(x=>x?.id&&!seen.has(x.id));
   const unique=[...new Map(retired.map(x=>[x.id,x])).values()].sort((x,y)=>(y.at||0)-(x.at||0));
   if(!unique.length)continue;
   a.ledger=keep;
   a.historyPages803=(a.historyPages803||0)+Math.ceil(unique.length/100);
   const rev=after.syncRevision||1;
   for(let i=0;i<unique.length;i+=100){
    const id=encodeURIComponent(branch)+"-"+rev+"-"+i; // receipt/revision make retry idempotent
    tx.set(archiveRef803(this.store,uid,id),{branch,rev,at:now,rows:unique.slice(i,i+100)});
   }
  }
 }
 write(tx,ref,next,loaded,world,now,afterCommit){
  const uid=path803(ref);
  if(!uid||!modular803(loaded?.raw)&&!enabled803(world,uid))return false;
  // No direct mutation without the previously read aggregate.
  if(!loaded)throw Error("Leia a conta antes de gravar seus módulos.");
  const safe=stripWorld802(next),previous=loaded.state;
  this.archive(tx,uid,previous,safe,now);
  const {root,domains}=splitPlayer803(safe),raw=loaded.raw,versions={...(raw?.modules803||{})},epoch=raw?.refresh803||0,migration=!modular803(raw);
  for(const id of DOMAINS803){
   if(!migration&&equal(domains[id],loaded.domains[id]))continue;
   const rev=(versions[id]||0)+1;versions[id]=rev;
   tx.set(domainRef803(this.store,uid,id),{rev,updated:now,...domains[id]});
   afterCommit?.push(()=>this.cache.set(uid+"/"+id,{rev,epoch,at:Date.now(),content:clone(domains[id])}));
  }
  if(migration||!equal(root,raw.state)||!equal(versions,raw.modules803))tx.set(ref,{state:root,updated:now,schema803:1,modules803:versions,refresh803:epoch});
  // Return the canonical post-archive state to the caller without a second fetch.
  Object.keys(next).forEach(k=>delete next[k]);Object.assign(next,safe);
  return true;
 }
}
// Apply the existing SDK-compatible state field mask to the hydrated document.
export function applyPlayerPatch803(loaded,patch){
 const doc=clone(loaded?.snapshot?.data()||{});
 for(const [path,value] of Object.entries(patch)){
  const parts=path.split(".");let target=doc;
  for(const k of parts.slice(0,-1)){if(!safeKey(k))throw Error("Campo inválido.");target[k]??={};target=target[k];}
  put(target,parts.at(-1),clone(value));
 }
 return doc;
}
