import {normalizeScope as normalizeTarget,goalKey} from "./event-target743.js";
export {SCOPED_METRICS,goalKey,goalMetric,snapshotGoal} from "./event-target743.js";
import {cars,getItem} from "./catalog.js";
import {variantHidden,variantLocked} from "./variants.js";
import {releaseAt} from "./season.js";
import {vehicleGroups} from "./vehicle-groups.js";
import {segmentsFor} from "./vehicle-traits.js";
import {modelRoot73} from "./color73.js";
export const goalScope=(c,type)=>type==="brand"?c.brand:type==="collection"?c.collection||c.category:type==="segment"?c.segment||c.category:type==="category"?c.category:"";
export function scopeValues(type){
 if(type==="model")return cars.map(c=>[c.id,c.brand+" "+c.model+" · "+c.year+(c.color?" · "+c.color:"")]);
 return [...new Set(cars.flatMap(c=>type==="category"?vehicleGroups(c):type==="segment"?segmentsFor(c):[goalScope(c,type)]).filter(Boolean))].sort((a,b)=>a.localeCompare(b,"pt-BR")).map(v=>[v,v]);
}
export function goalLabel(t,labels){const v=t.scope||"",i=v.indexOf(":"),type=v.slice(0,i),value=v.slice(i+1);return (labels[t.metric]||t.metric)+(v?" · "+(type==="model"?(getItem(value)?.brand+" "+getItem(value)?.model):value):"");}
function matches(c,scope){
 if(!c)return false;if(!scope)return true;
 const i=scope.indexOf(":"),type=scope.slice(0,i),value=scope.slice(i+1);
 return type==="model"?c.id===value:type==="category"?vehicleGroups(c).includes(value):type==="segment"?segmentsFor(c).includes(value):goalScope(c,type)===value;
}
// Record actual transactions, not administrative resource edits or free rewards.
export function recordEventTrade743(s,c,type,received=0,cost=0,loss=0){
 if(!c?.id||!cars.some(x=>x.id===c.id))return;
 const counts=s.eventTrades743??={};const r=counts[c.id]??={purchases:0,sales:0,revenue:0,profit:0,safeSales:0};
 if(type==="buy")r.purchases++;else if(received>0){r.sales++;r.revenue+=Math.round(received);r.profit+=Math.round(received-cost);if(!loss)r.safeSales++;}
}
export function scopeModelCount762(scope,now=Date.now()){return new Set(cars.filter(c=>!variantHidden(c)&&!variantLocked(c)&&releaseAt(c)<=now&&matches(c,scope)).map(c=>root(c.id))).size;}
function root(id){const c=getItem(id),p=c?.variantOf&&getItem(c.variantOf);return p&&c.color&&c.brand===p.brand&&c.model===p.model&&c.year===p.year?p.id:modelRoot73(id);}
function completeCollection(s,scope,now){
 const eligible=cars.filter(c=>root(c.id)===c.id&&!variantHidden(c)&&!variantLocked(c)&&(!releaseAt(c)||releaseAt(c)<=now||c.lemans743)&&matches(c,scope));
 const exposed=new Set((s.inventory||[]).filter(u=>u.displayed).map(u=>root(u.modelId)));
 if(scope)return Number(eligible.length>0&&eligible.every(c=>exposed.has(c.id)));
 const groups=new Map();for(const c of eligible){const a=groups.get(c.brand)||[];a.push(c);groups.set(c.brand,a);}
 return [...groups.values()].filter(a=>a.length>0&&a.every(c=>exposed.has(c.id))).length;
}
export function readEventMetric743(s,k,read,now=Date.now()){
 const [metric,encoded]=String(k).split("|"),scope=encoded?decodeURIComponent(encoded):"";
 if(metric==="collectionComplete")return completeCollection(s,scope,now);
 if(!scope)return read(s,metric);
 if(metric==="stock"||metric==="collectionCount")return (s.inventory||[]).filter(u=>(metric!=="collectionCount"||u.displayed)&&matches(getItem(u.modelId),scope)).length;
 return Object.entries(s.eventTrades743||{}).reduce((n,[id,r])=>n+(matches(getItem(id),scope)?Number(r[metric]||0):0),0);
}

export function normalizeScope(metric,scope){const target=normalizeTarget(metric,scope);if(target){const i=target.indexOf(":");if(!scopeValues(target.slice(0,i)).some(([v])=>v===target.slice(i+1)))throw Error("Filtro inexistente no catálogo.");}return target;}
export function validateStageScopes(stages){for(const t of stages){normalizeScope(t.metric,t.scope);for(const c of t.conditions||[])normalizeScope(c.metric,c.scope);}return stages;}
