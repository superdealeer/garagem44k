import {barnSlot,lotSlot,LOT_WINDOW,LOT_DURATION} from "./barn71.js";
import {contractCycle} from "./contracts71.js";
/* Atualizações silenciosas: comparação de estado realmente visível, não do relógio
   ou dos dados internos do motor. Preserva foco, formulários e rolagem. */
export function screenFingerprint(s,page,world={},shared={},floating=null){
 const screen=floating||page,inventory=()=> (s.inventory||[]).map(u=>[u.id,u.modelId,u.condition,u.cleanliness,u.service,u.displayed,u.exhibition,u.branch72,u.dossier72,u.tuning,u.staffProtected]);
 const common=[s.cash,s.pistons,s.fragments,s.tuningParts,s.xp,s.vipUntil,s.pass,s.club,s.sales,s.purchases,s.capacity];
 const data={expansion70:()=>[s.expansion70,inventory(),s.expansion70?.barn?.revealAt<=Date.now()],sales:()=>[s.proposals?.[0],s.proposals?.length,s.empire?.bulk,s.chat?.filter(c=>c.status==="open").length,s.profit,s.brandContracts71,s.expansion70?.clients,contractCycle(Date.now())],stock:()=>[inventory(),s.transportTrips],market:()=>[world.catalog,s.brandContracts71,Math.floor(Date.now()/600000)],auctions:()=>[s.auctions,shared.listings,Math.floor(Date.now()/10000)],chat:()=>[s.chat,shared.listings,shared.offers,s.ads],mail:()=>[s.empire?.mail,s.mailRead,s.mailClaims,world.mail],transport:()=>[s.transportTrips,s.transportHistory],events:()=>[world.events,s.adminEventProgress,s.eventClaims,s.sales,s.revenue,s.brandContracts71,contractCycle(Date.now()),inventory(),s.expansion70?.competition],bank:()=>[s.empire?.loans,s.empire?.receivables,s.empire?.debt,s.empire?.taxDue,s.empire?.insured,s.empire?.finance],rewards:()=>[s.claimed,s.missionRewards],collection:()=>[inventory(),s.empire?.collectionClaims],profile:()=>[s.name,s.empire?.avatar,s.empire?.medals,s.collection],progression:()=>[s.researchDone,s.researchActive],rank:()=>[s.score,s.sales],salvage:()=>[s.barn71,Object.values(s.barn71?.searches||{}).map(x=>[x.ready<=Date.now(),x.expires<=Date.now(),x.items?.map(i=>i.inspectedAt<=Date.now())]),barnSlot(Date.now()),lotSlot(Date.now()),Date.now()%LOT_WINDOW>=LOT_WINDOW-LOT_DURATION,s.empire?.salvage,s.empire?.salvage?.map(v=>v.phaseAt<=Date.now()),Math.floor(Date.now()/14400000)],investigation:()=>[s.empire?.investigations],store:()=>[s.expansion70?.route,s.expansion70?.franchise,s.staff,s.ledger,s.bills,s.empire?.staffWages,s.empire?.staffPaused,s.empire?.staffRules],garage:()=>[inventory(),s.garageStyle],club:()=>[s.purchasesSim]};
 return JSON.stringify([screen,common,s.branchId750,s.branchTripsView750,s.branchNetwork750?.map(b=>[b.id,b.cash,b.sales,b.staff,b.truck,b.inventory.map(u=>[u.id,u.branch72])]),s.salesGoal744,s.salesGoalSettings744,world.salesGoal744,s.career72,data[screen]?.()||null,s.chat?.filter(c=>c.status==="open").length,s.empire?.mail?.length,s.mailRead,world.mail?.length,s.eventClaims,s.claimed,s.transportTrips?.map(t=>[t.id,t.delivered]),s.deliveryUnread,s.empire?.salvage,s.empire?.medals,world.theme,s.bills,s.quotaSales,s.quotaPurchases]);
}
export function preserveScroll(root){
 const sels=[".sidebar",".sidebar nav",".content",".admin-subnav",".floating-content",".deal-stock-list"];
 return sels.map(sel=>{const el=root.querySelector(sel);return [sel,el?.scrollTop||0,el?.scrollLeft||0]});
}
export function restoreScroll(root,positions){for(const [sel,top,left] of positions){const el=root.querySelector(sel);if(el){el.scrollTop=top;el.scrollLeft=left;}}}
export function parseMoney(v){return Number(String(v??"").trim().replace(/\.(?=\d{3}(?:\.|$))/g,"").replace(/\s/g,"").replace(",","."));}
export function playerAvatar(index,name="Piloto"){
 const n=Math.max(0,Math.min(5,Math.floor(Number(index)||0)));
 return '<span class="pilot-portrait" role="img" aria-label="Avatar" style="--pilot-x:'+((n%3)*50)+'%;--pilot-y:'+Math.floor(n/3)*100+'%"></span>';
}
export function groupCategory(c){if(!c)return "regular";return c.category==="CarPass"?"pass":c.category==="VIP"?"vip":c.category==="Fragmentos"?"fragments":c.category==="Exclusivo de eventos"||c.eventOnly?"eventOnly":["Leilão","Supercoleção"].includes(c.category)?"auction":c.releaseAt&&c.releaseAt>Date.now()||c.category==="Em breve"?"upcoming":"regular";}
