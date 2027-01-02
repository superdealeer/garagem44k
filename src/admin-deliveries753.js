import {gameNow} from "./server-clock806.js";
import {activeProfile} from "./branches750.js";
// List only real, already-awarded cargo and transfers destined for this garage.
// No future campaign rewards or pending auctions can be created by this command.
export function adminDeliveryRows753(root,branchId=""){
 const s=activeProfile(root,branchId),rows=[];
 for(const t of s.transportTrips||[])if(!t.delivered)for(const x of t.cargo||[])rows.push({id:x.unit.id,modelId:x.unit.modelId,source:x.source||"Cegonha",at:t.arrival,kind:"cargo"});
 for(const x of s.deliveryEntitlements||[])rows.push({id:x.unit.id,modelId:x.unit.modelId,source:x.source||"Benefício",at:null,kind:"entitlement"});
 for(const t of root.branchTrips750||[]){
  if((t.direction==="out"?t.branch:"")!==branchId)continue;
  const from=activeProfile(root,t.direction==="out"?"":t.branch);
  t.unitIds.forEach((id,i)=>{const u=from.inventory.find(v=>v.id===id&&v.branchTransfer750===t.id);if(u)rows.push({id,modelId:u.modelId||t.modelIds?.[i],source:"Transferência · "+from.name,at:t.arrival,kind:"branch"});});
 }
 return rows;
}
export function adminCompleteDeliveries753(root,branchId,options,now=gameNow()){
 const all=options.all===true,network=options.network===true;
 if(network&&(!all||branchId))throw Error("Selecione a matriz para concluir a rede.");
 const targets=network?["",...Object.keys(root.branchProfiles750||{})]:[branchId];
 const ids=options.ids||[];
 if(!all&&(!Array.isArray(ids)||!ids.length||ids.some(x=>typeof x!=="string"||!x||x.length>128)||new Set(ids).size!==ids.length))throw Error("Selecione os veículos a entregar.");
 const selected=new Set(ids),delivered=[];
 const add=(s,u,source,fee=0,transfer=false)=>{
  if(s.inventory.some(v=>v.id===u.id))return;
  const v={...u,wearAt:now};if(!transfer)v.acquired=now;
  else {delete v.branch72;delete v.branchTransfer750;}
  s.inventory.push(v);s.deliveryUnread??=[];if(!s.deliveryUnread.includes(u.id))s.deliveryUnread.push(u.id);
  if(!transfer){s.transportHistory??=[];s.transportHistory.unshift({id:u.id,modelId:u.modelId,at:now,source,fee,admin:true});s.transportHistory=s.transportHistory.slice(0,40);}
  delivered.push(u.id);
 };
 for(const id of targets){
  const s=activeProfile(root,id),want=x=>all||selected.has(x),transferHistory=[];
  for(const t of s.transportTrips||[])if(!t.delivered){
   const cargo=t.cargo||[];
   for(const x of cargo)if(want(x.unit.id))add(s,x.unit,x.source||"Cegonha",x.fee||0);
   t.cargo=cargo.filter(x=>!want(x.unit.id));
   if(!t.cargo.length){t.delivered=true;t.arrival=now;t.returnAt=now;}
  }
  s.transportTrips=(s.transportTrips||[]).filter(t=>!t.delivered||t.returnAt>now);
  s.deliveryEntitlements=(s.deliveryEntitlements||[]).filter(x=>{if(!want(x.unit.id))return true;add(s,x.unit,x.source||"Benefício",x.fee||0);return false;});
  for(const t of root.branchTrips750||[]){
   if((t.direction==="out"?t.branch:"")!==id)continue;
   const from=activeProfile(root,t.direction==="out"?"":t.branch),done=[],remaining=[],doneModels=[],remainingModels=[];
   t.unitIds.forEach((uid,i)=>{
    const u=want(uid)&&from.inventory.find(v=>v.id===uid&&v.branchTransfer750===t.id);
    if(!u){remaining.push(uid);remainingModels.push(t.modelIds?.[i]||from.inventory.find(v=>v.id===uid)?.modelId||"");return;}
    from.inventory=from.inventory.filter(v=>v.id!==uid);add(s,u,"Transferência",0,true);done.push(uid);doneModels.push(u.modelId);s.branchIncoming750=Math.max(0,(s.branchIncoming750||0)-1);
   });
   if(done.length){transferHistory.push({...t,unitIds:done,modelIds:doneModels,deliveredAt:now,admin:true});t.unitIds=remaining;t.modelIds=remainingModels;}
  }
  root.branchTrips750=(root.branchTrips750||[]).filter(t=>t.unitIds.length);
  if(transferHistory.length)root.branchHistory750=[...transferHistory,...(root.branchHistory750||[])].slice(0,30);
  // Existing reservations already account for these cars; preserve any remaining slots.
  s.capacity=Math.max(s.capacity||0,s.inventory.filter(u=>!u.displayed).length);
 }
 const busy=Math.max(0,...(root.branchTrips750||[]).filter(t=>t.direction==="in").map(t=>t.arrival));
 if(busy>now)root.branchTruckBusyUntil750=busy;else delete root.branchTruckBusyUntil750;
 return {count:delivered.length,ids:delivered};
}
