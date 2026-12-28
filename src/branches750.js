// Filiais pertencem à mesma conta autenticada, mas têm caixa, estoque e carreira próprios.
import {getItem} from "./catalog.js";
import {STAGES72} from "./career72.js";
import {deliveryQuote} from "./transport.js";
export const BRANCH_TRUCK_PRICE=180000;
export const branchKey=s=>s.branchId750||"";
export const branchProfiles=root=>root.branchProfiles750??={};
export const branchFree=u=>u&&!u.branch72&&!u.service&&!u.displayed&&!u.exhibition&&!u.warrantyLoan&&!u.history?.quarantine;
export function ensureBranches(root,newGame,now=Date.now()){
 const profiles=branchProfiles(root);root.branchTrips750??=[];
 for(const [i,b] of (root.career72?.branches||[]).entries()){
  if(!profiles[b.id]){
   const p=newGame(b.name);p.inventory=[];p.cash=Math.round((STAGES72[i+1]?.cost||80000)*.5);p.history=[p.cash];p.capacity=b.slots||8;p.pistons=0;p.megaphones=0;p.tutorialComplete=true;p.tutorial=14;p.branchId750=b.id;p.created=now;p.lastTick=now;p.sales=b.sales||0;p.revenue=b.revenue||0;p.profit=b.profit||0;p.purchases=0;p.proposals=[];p.auctions=[];p.branchOwner750=root.name;
   // NPCs are deterministic fixtures; independent profiles do not need duplicate 105-rival saves.
   p.rivals=p.rivals.slice(0,12);p.career72={focus:b.group||"popular",branches:[],research:{},orders:{},contests:[],results:[],stats:{},customers:{}};
   profiles[b.id]=p;
   for(const u of root.inventory.filter(u=>u.branch72===b.id)){delete u.branch72;p.inventory.push(u);}
   root.inventory=root.inventory.filter(u=>!p.inventory.some(x=>x.id===u.id));
   p.capacity=Math.max(p.capacity,p.inventory.length);
  }
 }
 return profiles;
}
export function activeProfile(root,id=""){if(!id)return root;const p=root.branchProfiles750?.[id];if(!p)throw Error("Filial indisponível.");return p;}
export function visibleProfile(root,id=""){
 const p=activeProfile(root,id);return {...p,...Object.fromEntries(["salesGoalSettings744","adminEvents","eventRewardOverrides","launchCampaigns","missionRewards","salvageSettings"].map(k=>[k,root[k]??p[k]])),syncRevision:root.syncRevision,ownerUid:root.ownerUid,branchOwner750:root.name,branchNetwork750:(root.career72?.branches||[]).map(b=>{const x=root.branchProfiles750?.[b.id];return {...b,cash:x?.cash||0,level:x?.level||1,xp:x?.xp||0,inventory:x?.inventory||[],capacity:x?.capacity||b.slots,sales:x?.sales||0,revenue:x?.revenue||0,profit:x?.profit||0,staff:x?.staff?.length||0,truck:!!b.truck750};}),branchTripsView750:root.branchTrips750||[]};
}
const record=(s,amount,description,now)=>{s.ledger??=[];s.ledger.unshift({id:"freight-"+now+"-"+s.ledger.length,at:now,type:"Logística",amount,description});s.ledger=s.ledger.slice(0,100);};
export function purchaseBranchTruck(root,id,now=Date.now()){
 const b=root.career72?.branches?.find(x=>x.id===id);if(!b||b.truck750)throw Error("Cegonha indisponível.");
 if(root.cash<BRANCH_TRUCK_PRICE)throw Error("Saldo insuficiente.");root.cash-=BRANCH_TRUCK_PRICE;b.truck750=true;record(root,-BRANCH_TRUCK_PRICE,"Cegonha própria · "+b.name,now);
}
export function queueBranchTransfer(root,{branch,direction,ids},reservedSlots,now=Date.now()){
 const b=root.career72?.branches?.find(x=>x.id===branch),p=root.branchProfiles750?.[branch];
 if(!b||!p||!["out","in"].includes(direction))throw Error("Rota inválida.");
 if(direction==="out"&&!b.truck750)throw Error("Adquira a cegonha própria da filial.");
 const source=direction==="out"?root:p,dest=direction==="out"?p:root,carrier=direction==="out"?branch:"main",limit=direction==="out"?5:2;
 const selected=Array.isArray(ids)?ids:[],unique=[...new Set(selected)];
 if(!unique.length||unique.length!==selected.length||unique.length>50)throw Error("Selecione entre 1 e 50 veículos.");
 const units=unique.map(id=>source.inventory.find(u=>u.id===id));if(units.some(u=>!branchFree(u)||!getItem(u.modelId)))throw Error("Exemplar indisponível para transferência.");
 if(dest.inventory.filter(u=>!u.displayed).length+reservedSlots(dest)+units.length>dest.capacity)throw Error("Destino sem vagas para a entrega.");
 const quotes=units.map(u=>deliveryQuote(getItem(u.modelId),u.cost||getItem(u.modelId).price)),fee=quotes.reduce((n,q)=>n+Math.max(1,Math.round(q.fee*(direction==="out"?.5:.75))),0);
 if(root.cash<fee)throw Error("Saldo insuficiente para o frete.");root.cash-=fee;record(root,-fee,"Transferência · "+b.name,now);
 let start=Math.max(now+15000,...root.branchTrips750.filter(t=>t.carrier===carrier).map(t=>t.arrival),...(direction==="in"?(root.transportTrips||[]).map(t=>t.returnAt):[]),...(direction==="in"?(root.empire?.exhibitions||[]).map(t=>t.returnAt||0):[]));
 for(let i=0;i<units.length;i+=limit){
  const batch=units.slice(i,i+limit),q=quotes.slice(i,i+limit),duration=Math.max(...q.map(a=>a.duration)),id="branch-trip-"+now+"-"+carrier+"-"+root.branchTrips750.length+"-"+i;
  const trip={id,branch,direction,carrier,start,pickupAt:start+duration,arrival:start+2*duration,unitIds:batch.map(u=>u.id),modelIds:batch.map(u=>u.modelId),fee:q.reduce((n,a)=>n+Math.max(1,Math.round(a.fee*(direction==="out"?.5:.75))),0)};
  for(const u of batch){u.branch72="transport750:"+id;u.branchTransfer750=id;}
  root.branchTrips750.push(trip);dest.branchIncoming750=(dest.branchIncoming750||0)+batch.length;start=trip.arrival;
 }
 if(direction==="in")root.branchTruckBusyUntil750=start;
 return {fee,count:units.length};
}
export function advanceBranchTrips(root,now=Date.now()){
 for(const t of root.branchTrips750||[]){
  if(t.arrival>now)continue;
  const p=root.branchProfiles750?.[t.branch];if(!p)continue;
  const source=t.direction==="out"?root:p,dest=t.direction==="out"?p:root;
  for(const id of t.unitIds){
   const u=source.inventory.find(x=>x.id===id&&x.branchTransfer750===t.id);
   if(u){source.inventory=source.inventory.filter(x=>x.id!==id);delete u.branch72;delete u.branchTransfer750;u.wearAt=now;if(!dest.inventory.some(x=>x.id===id)){dest.inventory.push(u);(dest.deliveryUnread??=[]).push(id);}}
   dest.branchIncoming750=Math.max(0,(dest.branchIncoming750||0)-1);
  }
  (root.branchHistory750??=[]).unshift({...t,deliveredAt:now});root.branchHistory750=root.branchHistory750.slice(0,30);
 }
 root.branchTrips750=(root.branchTrips750||[]).filter(t=>t.arrival>now);
 if((root.branchTruckBusyUntil750||0)<=now)delete root.branchTruckBusyUntil750;
}
export function publicBranches(root,uid,summary,now){return Object.entries(root.branchProfiles750||{}).map(([id,p])=>({...summary(p,uid+"~"+id,now),ownerUid:uid,ownerName:root.name,branch:true}));}
