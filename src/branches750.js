import {gameNow} from "./server-clock806.js";
import {detranBlocked762} from "./detran762.js";
// Filiais pertencem à mesma conta autenticada, mas têm caixa, estoque e carreira próprios.
import {cars,getItem} from "./catalog.js";
import {quotaInterval751,refreshQuota743} from "./quota743.js";
import {activeVIP} from "./season.js";
import {careerLevel} from "./progression.js";
import {deliveryQuote} from "./transport.js";
export const BRANCH_TRUCK_PRICE=180000;
export const BRANCH_PISTONS751=1000000,branchPrice751=n=>50000000*3**Math.max(0,n);
export const branchCapitalLimit751=p=>1000000*careerLevel(p);
export function transferBranchCash751(root,id,amount,now=gameNow()){
 const p=root.branchProfiles750?.[id];const n=Number(amount);
 if(!p||!Number.isSafeInteger(n)||n<=0)throw Error("Valor inválido.");
 if(n>branchCapitalLimit751(p)-(p.capitalReceived751||0))throw Error("Limite de aporte da filial atingido. Evolua o nível local.");
 if(root.cash<n)throw Error("Saldo insuficiente na matriz.");
 root.cash-=n;p.cash+=n;p.capitalReceived751=(p.capitalReceived751||0)+n;record(root,-n,"Aporte · "+p.name,now);record(p,n,"Aporte da matriz",now);return n;
}
export const branchKey=s=>s.branchId750||"";
export const branchProfiles=root=>root.branchProfiles750??={};
export const branchFree=u=>u&&!detranBlocked762(u)&&!u.branch72&&!u.service&&!u.displayed&&!u.exhibition&&!u.warrantyLoan&&!u.history?.quarantine;
export function ensureBranches(root,newGame,now=gameNow()){
 const profiles=branchProfiles(root);root.branchTrips750??=[];
 for(const [i,b] of (root.career72?.branches||[]).entries()){
  if(!profiles[b.id]){
   const p=newGame(b.name);p.inventory=[];p.cash=0;p.bills=0;p.history=[p.cash];p.capacity=b.slots||8;p.pistons=0;p.megaphones=0;p.tutorialComplete=true;p.tutorial=14;p.branchId750=b.id;p.created=now;p.lastTick=now;p.sales=b.sales||0;p.revenue=b.revenue||0;p.profit=b.profit||0;p.purchases=0;p.proposals=[];p.auctions=[];p.branchOwner750=root.name;
   // NPCs are deterministic fixtures; independent profiles do not need duplicate 105-rival saves.
   p.rivals=p.rivals.slice(0,12);p.career72={focus:b.group||"popular",branches:[],research:{},orders:{},contests:[],results:[],stats:{},customers:{}};
   if(b.openMode751==="pistons"){
    p.pass=!!root.pass;if(p.pass)p.passStartedAt753=now;p.vip=activeVIP(root,now);p.vipUntil=p.vip?root.vipUntil:0;p.vipLevel=p.vip?root.vipLevel||1:0;p.vipStartedAt=now;p.vipHistory=p.vip?[{start:now,end:p.vipUntil}]:[];
    // Membership access inherited; existing acquisition gifts never duplicate.
    const released=cars.filter(c=>!c.releaseAt||c.releaseAt<=now).map(c=>c.id);
    p.passGrants=p.pass?released:[];p.vipGrants=p.vip?released:[];p.marchGrants=released;p.freightFactor751=.5;
   }
   profiles[b.id]=p;
   for(const u of root.inventory.filter(u=>u.branch72===b.id)){delete u.branch72;p.inventory.push(u);}
   root.inventory=root.inventory.filter(u=>!p.inventory.some(x=>x.id===u.id));
   p.capacity=Math.max(p.capacity,p.inventory.length);
  }
 }
 const count=(root.career72?.branches||[]).length;for(const p of [root,...Object.values(profiles)])if(p.networkBranches751!==count){refreshQuota743(p,now);const old=quotaInterval751(p,"physical:sale",now);p.networkBranches751=count;const next=quotaInterval751(p,"physical:sale",now);for(const k of ["physical:sale","physical:purchase"])if(p.quotaRefill743?.[k]>now)p.quotaRefill743[k]=now+Math.max(1,Math.round((p.quotaRefill743[k]-now)*next/old));}
 return profiles;
}
export function activeProfile(root,id=""){if(!id)return root;const p=root.branchProfiles750?.[id];if(!p)throw Error("Filial indisponível.");return p;}
export function visibleProfile(root,id=""){
 const p=activeProfile(root,id);return {...p,...Object.fromEntries(["supplierPersonal910","pistonPurchases910","localPickupUntil910","supplierReservations910","salesGoalSettings744","adminEvents","eventRewardOverrides","launchCampaigns","missionRewards","salvageSettings"].map(k=>[k,root[k]??p[k]]).filter(([,v])=>v!==undefined)),syncRevision:root.syncRevision,ownerUid:root.ownerUid,branchOwner750:root.name,branchNetwork750:(root.career72?.branches||[]).map(b=>{const x=root.branchProfiles750?.[b.id];return {...b,cash:x?.cash||0,level:x?.level||1,xp:x?.xp||0,inventory:x?.inventory||[],capacity:x?.capacity||b.slots,sales:x?.sales||0,revenue:x?.revenue||0,profit:x?.profit||0,staff:x?.staff?.length||0,truck:!!b.truck750,capitalReceived751:x?.capitalReceived751||0,capitalLimit751:x?branchCapitalLimit751(x):1000000,incoming751:(x?.branchIncoming750||0)+(x?.transportTrips||[]).filter(t=>!t.delivered).reduce((n,t)=>n+t.cargo.length,0)+(x?.deliveryEntitlements||[]).length};}),branchTripsView750:root.branchTrips750||[]};
}
const record=(s,amount,description,now)=>{s.ledger??=[];s.ledger.unshift({id:"freight-"+now+"-"+s.ledger.length,at:now,type:"Logística",amount,description});s.ledger=s.ledger.slice(0,100);};
export function purchaseBranchTruck(root,id,now=gameNow()){
 const b=root.career72?.branches?.find(x=>x.id===id);if(!b||b.truck750)throw Error("Cegonha indisponível.");
 if(root.cash<BRANCH_TRUCK_PRICE)throw Error("Saldo insuficiente.");root.cash-=BRANCH_TRUCK_PRICE;b.truck750=true;record(root,-BRANCH_TRUCK_PRICE,"Cegonha própria · "+b.name,now);
}
export function queueBranchTransfer(root,{branch,direction,ids},reservedSlots,now=gameNow()){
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
  const batch=units.slice(i,i+limit),q=quotes.slice(i,i+limit),duration=Math.round(Math.max(...q.map(a=>a.duration))*(direction==="out"?(p.freightFactor751||1):1)),id="branch-trip-"+now+"-"+carrier+"-"+root.branchTrips750.length+"-"+i;
  const trip={id,branch,direction,carrier,start,pickupAt:start+duration,arrival:start+2*duration,unitIds:batch.map(u=>u.id),modelIds:batch.map(u=>u.modelId),fee:q.reduce((n,a)=>n+Math.max(1,Math.round(a.fee*(direction==="out"?.5:.75))),0)};
  for(const u of batch){u.branch72="transport750:"+id;u.branchTransfer750=id;}
  root.branchTrips750.push(trip);dest.branchIncoming750=(dest.branchIncoming750||0)+batch.length;start=trip.arrival;
 }
 if(direction==="in")root.branchTruckBusyUntil750=start;
 return {fee,count:units.length};
}
export function advanceBranchTrips(root,now=gameNow()){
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
