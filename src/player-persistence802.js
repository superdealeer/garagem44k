// Single atomic account aggregate for balance/custody; global definitions
// belong exclusively to world/current. Do not copy catalogs/events into saves.
export const WORLD_FIELDS802=["supplierConfig910","supplier910Enabled","salesConfig900","salesGoalSettings744","adminEvents","eventRewardOverrides","launchCampaigns","missionRewards","salvageSettings","auctionSchedule769","marketClock769","pausedSystems764","lottery767Active"];
export function hydrateWorld802(s,w={}){
 return Object.assign(s,{supplierConfig910:w.system70?.supplierConfig910||{},supplier910Enabled:w.system70?.supplierConfig910?.enabled!==false&&s.tutorialComplete,salesConfig900:w.system70?.salesConfig900||{},salesGoalSettings744:w.salesGoal744||{},adminEvents:w.events||[],eventRewardOverrides:w.eventRewardOverrides||{},launchCampaigns:w.launchCampaigns||[],missionRewards:w.missionRewards||{},salvageSettings:w.theme?.content?.salvage||{},auctionSchedule769:w.system70?.auctionSchedule769||null,marketClock769:w.system70?.marketClock769||null,pausedSystems764:Object.entries(w.system70?.pausedSystems764||{}).filter(([,v])=>v?.paused===true).map(([id])=>id),lottery767Active:!!w.lottery767Active});
}
export function stripWorld802(root){
 const safe=JSON.parse(JSON.stringify(root));
 for(const p of [safe,...Object.values(safe.branchProfiles750||{})])for(const k of [...WORLD_FIELDS802,"uiRole","exhibitionPeers"])delete p[k];
 safe.persistenceVersion802=1;return safe;
}
const equal=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
// Firestore charges per document write, not per field. Field masks minimize
// upload size and index churn, keeping the same atomicity and direct console paths.
export function statePatch802(before,after){
 const patch={};
 for(const k of Object.keys(before||{}))if(!(k in after))return null; // migration/deletion: replace the map safely
 for(const [k,v] of Object.entries(after)){
  if(equal(before?.[k],v))continue;
  if((k==="empire"||k==="branchProfiles750")&&before?.[k]&&v&&typeof v==="object"&&!Array.isArray(v)&&Object.keys(before[k]).every(x=>x in v)){
   for(const [child,value] of Object.entries(v))if(!equal(before[k][child],value)){
    if(/[.~*/\[\]]/.test(child))return null;
    patch["state."+k+"."+child]=value;
   }
  }else{if(/[.~*/\[\]]/.test(k))return null;patch["state."+k]=v;}
 }
 return patch;
}
export function persistPlayer802(tx,ref,root,now,before=null){
 const safe=stripWorld802(root);
 if(tx.persist803?.(ref,safe,now))return safe;
 if(before){const patch=statePatch802(before,safe);if(patch&&Object.keys(patch).length===0)return safe;tx.update(ref,patch?{...patch,updated:now}:{state:safe,updated:now});}
 else tx.set(ref,{state:safe,updated:now});
 return safe;
}
