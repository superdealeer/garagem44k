import {gameNow} from "./server-clock806.js";
import {detranBlocked762} from "./detran762.js";
import {applyCommercial761} from "./negotiation.js";
// Pure sales helpers shared by the market, the VIP order card and settlement.
import {cars,getItem} from "./catalog.js";
import {eventOnly} from "./admin-events.js";
import {purchaseBlock,availableAt} from "./season.js";
import {variantHidden,variantLocked} from "./variants.js";
import {modelRoot73} from "./color73.js";
import {discount762} from "./exchange762.js";
import {inTransit,supplierDelivery760} from "./transport.js";
import {licensing} from "./vehicle-groups.js";
import {supplierPrice} from "./contracts71.js";
import {careerLevel} from "./progression.js";
import {chance,candidateFit760,quoteFor,offerTrade,tradeCredit,tuningPreference74,matchesRequest} from "./negotiation.js";

export function bulkModel752(id){
 const c=getItem(id),p=c?.variantOf&&getItem(c.variantOf);
 return p&&p.brand===c.brand&&p.model===c.model&&p.year===c.year?modelRoot73(p.id):modelRoot73(id);
}
export const sameBulkModel752=(a,b)=>bulkModel752(a)===bulkModel752(b);
const available=u=>u&&!detranBlocked762(u)&&!u.service&&!u.displayed&&!u.exhibition&&!u.warrantyLoan&&!u.branch72&&!u.history?.quarantine;
export function bulkRows752(s,b=s.empire?.bulk){
 if(!b||b.dismissed||!Array.isArray(b.models))return [];
 const reserved=new Set((s.chat||[]).filter(c=>c.status==="open"&&c.unitId).map(c=>c.unitId)),assigned=new Set(),assignedIncoming=new Set(),assignedBranch=new Set(),incoming=inTransit(s).map(x=>x.unit);
 const branchIncoming=(s.branchTripsView750||s.branchTrips750||[]).filter(t=>s.branchId750?t.direction==="out"&&t.branch===s.branchId750:t.direction==="in").flatMap(t=>t.modelIds||[]);
 return b.models.map(id=>{
  const car=getItem(id),owned=(s.inventory||[]).filter(u=>sameBulkModel752(u.modelId,id)&&!assigned.has(u.id)&&!eventOnly(getItem(u.modelId)));
  const unit=owned.find(u=>available(u)&&!reserved.has(u.id)),held=unit||owned[0];
  if(held)assigned.add(held.id);
  const transit=!held&&incoming.find(u=>u&&!assignedIncoming.has(u.id)&&sameBulkModel752(u.modelId,id));
  if(transit)assignedIncoming.add(transit.id);
  const branchIndex=!held&&!transit?branchIncoming.findIndex((m,i)=>!assignedBranch.has(i)&&sameBulkModel752(m,id)):-1;
  if(branchIndex>=0)assignedBranch.add(branchIndex);
  const enRoute=!!transit||branchIndex>=0;
  return {id,car,unit,owned:!!held,held,transit,enRoute,status:unit?"ready":held?"held":enRoute?"transit":"missing"};
 });
}
export const missingBulk752=s=>bulkRows752(s).filter(r=>r.status==="missing").map(r=>r.id);
export const activeBulk752=s=>s.tutorialComplete?null:s.empire?.bulk&&!s.empire.bulk.dismissed?s.empire.bulk:null;
export function bulkChance752(total,reference){return reference>0?Math.round(Math.max(0,Math.min(1,1.05-(total/reference-1)*2.8))*100):0;}
const eligible=(s,c,now)=>c&&!c.variantOf&&!eventOnly(c)&&!variantHidden(c)&&!variantLocked(c)&&availableAt(c,s,now)&&!purchaseBlock(c,s,now)&&c.category!=="Fragmentos";
export function refreshBulk752(s,now=gameNow(),uid=()=>globalThis.crypto?.randomUUID?.()||String(now)){
 if(s.tutorialComplete)return null;
 const e=s.empire;if(!e)return null;
 if(e.bulk&&!e.bulk.dismissed&&e.bulk.models?.length===5){delete e.bulk.expiry;return e.bulk;}
 if(e.bulk?.dismissed){e.bulk=null;e.bulkNextSale752=Math.max(e.bulkNextSale752||0,(s.sales||0)+3);e.bulkNextAt752=now+15*60000;}
 if(!s.tutorialComplete||careerLevel(s)<10||(s.capacity||0)<5||(s.sales||0)<(e.bulkNextSale752??3)||now<(e.bulkNextAt752||0))return null;
 const pool=cars.filter(c=>eligible(s,c,now)),owned=[...new Set((s.inventory||[]).filter(available).map(u=>bulkModel752(u.modelId)))].filter(id=>pool.some(c=>c.id===id));
 const limit=Math.max(200000,Math.max(0,s.cash||0)*.32,...owned.map(id=>getItem(id)?.price||0));
 const seed=Math.floor((s.sales||0)/3)+Math.floor(now/86400000);
 const loyal=Object.entries(s.career72?.customers||{}).filter(([,r])=>r.loyalty>=75&&r.deals>=3).sort((a,b)=>(b[1].totalSpent||0)-(a[1].totalSpent||0))[0];
 const candidates=pool.filter(c=>c.price<=limit&&!owned.includes(c.id)).sort((a,b)=>a.price-b.price||a.id.localeCompare(b.id));
 const rotate=candidates.length?[...candidates.slice(seed%candidates.length),...candidates.slice(0,seed%candidates.length)]:[];
 // Up to three models already in stock; the rest must be found or transported.
 const preferred=loyal?rotate.filter(c=>c.brand===loyal[1].brand).map(c=>c.id):[];const choices=[...new Set([...owned.slice(0,3),...preferred,...rotate.map(c=>c.id),...owned.slice(3)])].slice(0,5);
 if(choices.length!==5)return null;
 e.bulk={id:uid(),models:choices,createdAt:now,...(loyal?{customer754:loyal[0],preferredBrand754:loyal[1].brand}:{})};return e.bulk;
}
export function finishBulk752(s,now=gameNow()){
 s.empire.bulk=null;s.empire.bulkNextSale752=(s.sales||0)+3;s.empire.bulkNextAt752=now+15*60000;
}
export const acquisition752=(s,c)=>{const price=supplierPrice(s,c);return price+licensing(c,price)+Math.round((supplierDelivery760(s,c,price)?.fee||0)*(1-discount762(s,"log")));};
// Example negotiation: 10% cash margin on acquisition, adjusted for accepted trade.
export function customerEstimate752(s,p,c){
 if(!p||p.type!=="sell"||!c)return null;
 const unit={id:"estimate:"+c.id,modelId:c.id,condition:100,tuning:[...(c.initialTuning||[])]};
 if(!matchesRequest(p,unit))return null;
 const q=quoteFor(p,unit),cost=acquisition752(s,c),trade=offerTrade(p),offer=Math.max(1,Math.round(cost*1.1)+(trade?tradeCredit(p):0));
 const prob=chance({...applyCommercial761(s,p,c),...q,modelId:c.id,condition:100,tuningChance74:tuningPreference74(p,unit)},offer,false,trade);
 return {offer,cost,prob,fit:candidateFit760({...p,modelId:c.id,condition:100}).reasons};
}
export function bulkEstimate752(s,c){
 const rows=bulkRows752(s),reference=rows.reduce((n,r)=>n+(r.car?.price||0),0);
 if(!rows.some(r=>sameBulkModel752(r.id,c.id)))return null;
 const total=rows.reduce((n,r)=>n+Math.round((sameBulkModel752(r.id,c.id)?acquisition752(s,c):r.held?.cost??r.transit?.cost??(r.car?acquisition752(s,r.car):0))*1.1/1.08),0);
 return {offer:total,prob:bulkChance752(total,reference),bulk:true};
}
