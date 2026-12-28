import {getItem,cars} from "./catalog.js";
import {supplierPrice} from "./contracts71.js";
import {purchaseBlock} from "./season.js";
import {requiresDelivery,deliveryQuote,auctionQuote,inTransit} from "./transport.js";
import {licensing} from "./vehicle-groups.js";
import {employed} from "./staff-management.js";
import {salvageOffers} from "./salvage.js";
import {eventOnly} from "./admin-events.js";
import {houseSchedule,houseStanding,restrictedAuction} from "./house73.js";
export const BUY_CHANNELS74=["supplier","marketplace","auction","salvage"];
export function buyerConfig74(s,a){
 if(!(s.staff||[]).includes("buyer74"))throw Error("Contrate o especialista em aquisições.");
 const models=[...new Set(String(a.models||"").split(",").filter(id=>cars.some(c=>c.id===id&&!eventOnly(c))))].slice(0,30);
 const channels=[...new Set(String(a.channels||"").split(",").filter(x=>BUY_CHANNELS74.includes(x)))];
 const margin=Number(a.margin);if(!Number.isInteger(margin)||margin<0||margin>1500)throw Error("Margem entre 0% e 1500%.");
 if(a.enabled==="true"&&(!models.length||!channels.length))throw Error("Escolha pelo menos um modelo e um canal.");
 s.buyer74={...s.buyer74,models,channels,margin,enabled:a.enabled==="true",nextAt:0};return true;
}
export function buyerCan74(s,c,channel,total,now=Date.now()){
 const b=s.buyer74;if(!b?.enabled||!employed(s,"buyer74")||!s.tutorialComplete||now<(b.nextAt||0)||!b.channels.includes(channel)||!c||!b.models.includes(c.id)||eventOnly(c))return false;
 if(!Number.isFinite(total)||total<1||total>(c.editableBasePrice??c.basePrice??c.price)*(1+b.margin/100)||s.cash<total)return false;
 return !s.inventory.some(u=>u.modelId===c.id)&&!inTransit(s).some(x=>x.unit?.modelId===c.id)&&!(s.sharedReservations||[]).some(r=>r.modelId===c.id)&&!(s.empire?.salvage||[]).some(r=>r.modelId===c.id);
}
export function buyerDone74(s,c,channel,total,now=Date.now()){
 const b=s.buyer74;b.nextAt=now+300000;b.history=[{modelId:c.id,channel,total,at:now},...(b.history||[])].slice(0,20);
}
export function buyerLocal74(s,api,now=Date.now()){
 const b=s.buyer74;if(!b?.enabled||!employed(s,"buyer74")||now<(b.nextAt||0)||now-(b.lastScan||0)<60000)return false;b.lastScan=now;
 if(b.channels.includes("salvage"))for(const o of salvageOffers(s,now,s.salvageSettings||{})){const c=getItem(o.modelId),total=Math.floor(o.base*.75);if(!buyerCan74(s,c,"salvage",total,now))continue;try{api.salvage(s,o.id);buyerDone74(s,c,"salvage",total,now);return true;}catch{}}
 if(b.channels.includes("supplier"))for(const id of b.models){const c=getItem(id);if(!c||purchaseBlock(c,s,now)||["Fragmentos","VIP","CarPass"].includes(c.category))continue;const price=supplierPrice(s,c),total=price+licensing(c,price)+(requiresDelivery(c)?deliveryQuote(c).fee:0);if(!buyerCan74(s,c,"supplier",total,now))continue;try{api.buy(s,id);buyerDone74(s,c,"supplier",total,now);return true;}catch{}}
 return false;
}
export function buyerShared74(s,rows,uid,now=Date.now()){
 const b=s.buyer74;if(!b?.enabled||!employed(s,"buyer74")||now<(b.nextAt||0))return null;
 const eligible=rows.filter(l=>l.status==="open"&&l.end>now&&l.uid!==uid&&l.leader!==uid&&!l.lot73&&!l.house73&&["sell","auction"].includes(l.kind));
 for(const l of eligible){const c=getItem(l.modelId);if(!c||l.kind==="auction"&&restrictedAuction(c))continue;
  const price=l.kind==="auction"&&l.leader?l.price+Math.max(100,Math.round(l.price*.035)):l.price,channel=l.kind==="auction"?"auction":"marketplace",total=channel==="auction"?auctionQuote(c,price).total:price+(requiresDelivery(c)?deliveryQuote(c,price).fee:0);
  if(buyerCan74(s,c,channel,total,now))return {operation:"makeOffer",id:l.id,price,autoMinimum:"true",buyer74:true};
 }
 for(const l of houseSchedule(cars,now).filter(x=>x.at<=now&&now<x.end)){const row=rows.find(x=>x.id===l.id)||l,c=getItem(l.modelId),st=houseStanding(row,now);if(st.leader!==uid&&buyerCan74(s,c,"auction",auctionQuote(c,st.next).total,now))return {operation:"houseBid73",id:l.id,buyer74:true};}
 return null;
}
