// All rewards are calculated inside the existing player transaction.
// Account-level cursor prevents duplicate credits from concurrent tabs or branches.
export const OFFLINE_RULES757=Object.freeze({xpInterval:30*60*1000,xpPerInterval:25,refundInterval:12*60*60*1000,repairRate:.25,ipvaRate:.10});
const tax=s=>Math.max(0,s.empire?.taxDue||0)+Math.max(0,s.empire?.collectionTaxDue||0);
const profiles=root=>[["",root],...Object.entries(root.branchProfiles750||{})];
export function offlineSnapshot757(root,now){
 const previous=root.offline757?.lastActiveAt;
 const from=Number.isSafeInteger(previous)&&previous>0?Math.min(previous,now):now;
 const duration=Math.max(0,now-from);
 return {from,to:now,duration,profiles:duration>=OFFLINE_RULES757.refundInterval?profiles(root).map(([id,s])=>({id,tax:tax(s),units:new Map((s.inventory||[]).map(u=>[u.id,{condition:u.condition,modelId:u.modelId}]))})):[]};
}
export function settleOffline757(root,before,repairCost){
 const prior=root.offline757||{},now=before.to;
 if(Number.isFinite(prior.lastActiveAt)&&prior.lastActiveAt>now)return null;
 const from=prior.lastActiveAt||now;
 if(from!==before.from){root.offline757={...prior,lastActiveAt:Math.max(from,now)};return null;}
 root.offline757={...prior,lastActiveAt:now};
 const intervals=Math.floor(before.duration/OFFLINE_RULES757.xpInterval),periods=Math.floor(before.duration/OFFLINE_RULES757.refundInterval);
 if(!intervals)return null;
 let repair=0,ipva=0,units=0;
 if(periods>0)for(const snapshot of before.profiles){
  const s=snapshot.id?root.branchProfiles750?.[snapshot.id]:root;if(!s)continue;
  let incremental=0;
  for(const u of s.inventory||[]){
   const old=snapshot.units.get(u.id);
   if(!old||old.modelId!==u.modelId||!Number.isFinite(old.condition)||!Number.isFinite(u.condition)||u.condition>=old.condition)continue;
   incremental+=Math.max(0,repairCost(s,u,100-u.condition)-repairCost(s,u,100-old.condition));units++;
  }
  const maintenance=Math.round(incremental*OFFLINE_RULES757.repairRate),taxRefund=Math.round(Math.max(0,tax(s)-snapshot.tax)*OFFLINE_RULES757.ipvaRate);
  s.cash+=maintenance+taxRefund;repair+=maintenance;ipva+=taxRefund;
 }
 const xp=intervals*OFFLINE_RULES757.xpPerInterval;root.xp=(root.xp||0)+xp;
 const receipt={id:"offline:"+before.from+":"+now,from:before.from,to:now,duration:before.duration,intervals,periods,repair,ipva,cash:repair+ipva,xp,units};
 root.offline757.receipt=receipt;return receipt;
}
