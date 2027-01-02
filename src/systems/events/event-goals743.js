import {gameNow} from "../../server-clock806.js";
import {collectionsFor,matchLegacyCollection806,matchSegment,categoryOptions,BODY_SEGMENTS} from "../../vehicle-taxonomy804.js";
import {recordTradeFacts765,usesFacts765,readFact765,matchFact765,snapshot765,reference765} from "./event-facts765.js";
import {SNAPSHOT_METRICS765} from "./event-schema765.js";
import {normalizeScope as normalizeTarget,goalKey,parseFilterScope764} from "../../event-target743.js";
export {SCOPED_METRICS,goalKey,goalMetric,snapshotGoal} from "../../event-target743.js";
import {cars,getItem} from "../../catalog.js";
import {variantHidden,variantLocked} from "../../variants.js";
import {releaseAt} from "../../season.js";
import {vehicleGroups} from "../../vehicle-groups.js";
import {segmentsFor} from "../../vehicle-traits.js";
import {modelRoot73} from "../../color73.js";
export const goalScope=(c,type)=>type==="brand"?c.brand:type==="color"?c.color:type==="collection"?c.collection||c.category:type==="segment"?c.segment||c.category:type==="category"?c.category:"";
export function scopeValues(type){
 if(type==="model")return cars.map(c=>[c.id,c.brand+" "+c.model+" · "+c.year+(c.color?" · "+c.color:"")]);
 return [...new Set(cars.flatMap(c=>type==="category"?[c.category]:type==="segment"?[c.segment]:type==="collection"?collectionsFor(c):[goalScope(c,type)]).filter(Boolean))].sort((a,b)=>a.localeCompare(b,"pt-BR")).map(v=>[v,v]);
}
export function goalLabel(t,labels){const f=parseFilterScope764(t.scope||"");const parts=Object.entries(f).map(([k,v])=>k==="model"?(getItem(v)?.brand+" "+getItem(v)?.model):k==="minYear"?"Ano ≥ "+v:k==="maxYear"?"Ano ≤ "+v:k==="minPrice"?"Base ≥ R$ "+v:k==="maxPrice"?"Base ≤ R$ "+v:k==="channel"?"Canal "+v:k==="profitable"?"Lucro positivo":k==="uniqueCounterparty"?"Contrapartes únicas":k==="minTicket"?"Ticket ≥ R$ "+v:k==="discountPct"?"Compra ≥ "+v+"% abaixo da base":k==="premiumPct"?"Venda ≥ "+v+"% acima da base":k==="minLevel"?"Nível ≥ "+v:k==="maxLevel"?"Nível ≤ "+v:k==="origin"?"Origem "+v:k==="state"?"Estado "+v:k==="company"?"Empresa "+v:k==="procedure"?"Procedimento "+v:k==="service"?"Serviço "+v:v);return (labels[t.metric]||t.metric)+(parts.length?" · "+parts.join(" · "):"");}
function matches(c,scope){
 if(!c)return false;const f=parseFilterScope764(scope);
 return (!f.model||c.id===f.model)&&(!f.brand||c.brand===f.brand)&&(!f.collection||matchLegacyCollection806(c,f.collection))&&(!f.category||vehicleGroups(c).includes(f.category))&&(!f.segment||matchSegment(c,f.segment))&&(!f.color||c.color===f.color)&&(!(f.minYear!=null)||c.year>=f.minYear)&&(!(f.maxYear!=null)||c.year<=f.maxYear)&&(!(f.minPrice!=null)||reference765(c)>=f.minPrice)&&(!(f.maxPrice!=null)||reference765(c)<=f.maxPrice);
}
function addTrade(r,type,received,cost,loss){if(type==="buy")r.purchases=(r.purchases||0)+1;else if(received>0){r.sales=(r.sales||0)+1;r.revenue=(r.revenue||0)+Math.round(received);r.profit=(r.profit||0)+Math.round(received-cost);if(!loss)r.safeSales=(r.safeSales||0)+1;}}
// Record actual transactions, not administrative resource edits or free rewards.
export function recordEventTrade743(s,c,type,received=0,cost=0,loss=0,channel="physical",meta={}){
 if(!c?.id||!cars.some(x=>x.id===c.id))return;
 recordTradeFacts765(s,c,type,received,cost,loss,channel,meta);
 const counts=s.eventTrades743??={};const r=counts[c.id]??={purchases:0,sales:0,revenue:0,profit:0,safeSales:0};
 addTrade(r,type,received,cost,loss);
 const bucket=(r.channels??={})[channel]??={};addTrade(bucket,type,received,cost,loss);
 if(type==="sell"||type==="sale"){if(received>cost){addTrade(r.positive??={},type,received,cost,loss);addTrade(bucket.positive??={},type,received,cost,loss);}}
}
export function scopeModelCount762(scope,now=gameNow()){return new Set(cars.filter(c=>!variantHidden(c)&&!variantLocked(c)&&releaseAt(c)<=now&&matches(c,scope)).map(c=>root(c.id))).size;}
function root(id){const c=getItem(id),p=c?.variantOf&&getItem(c.variantOf);return p&&c.color&&c.brand===p.brand&&c.model===p.model&&c.year===p.year?p.id:modelRoot73(id);}
function completeCollection(s,scope,now){
 const eligible=cars.filter(c=>root(c.id)===c.id&&!variantHidden(c)&&!variantLocked(c)&&(!releaseAt(c)||releaseAt(c)<=now||c.lemans743)&&matches(c,scope));
 const exposed=new Set((s.inventory||[]).filter(u=>u.displayed).map(u=>root(u.modelId)));
 if(scope)return Number(eligible.length>0&&eligible.every(c=>exposed.has(c.id)));
 const groups=new Map();for(const c of eligible){const a=groups.get(c.brand)||[];a.push(c);groups.set(c.brand,a);}
 return [...groups.values()].filter(a=>a.length>0&&a.every(c=>exposed.has(c.id))).length;
}
export function readEventMetric743(s,k,read,now=gameNow()){
 const [metric,encoded]=String(k).split("|"),scope=encoded?decodeURIComponent(encoded):"";
 if(SNAPSHOT_METRICS765.has(metric))return snapshot765(s,metric,parseFilterScope764(scope),now);
 if(metric==="collectionComplete")return completeCollection(s,scope,now);
 if(!scope)return read(s,metric);
 if(metric==="stock"||metric==="collectionCount"){const units=(s.inventory||[]).filter(u=>(metric!=="collectionCount"||u.displayed)&&matchFact765(parseFilterScope764(scope),{unit:u}));return metric==="stock"?units.length:new Set(units.map(u=>root(u.modelId))).size;}
 if(usesFacts765(metric,scope))return readFact765(s,metric,scope,now);
 const f=parseFilterScope764(scope);return Object.entries(s.eventTrades743||{}).reduce((n,[id,r])=>{if(!matches(getItem(id),scope))return n;const bucket=f.channel?r.channels?.[f.channel]:r;return n+Number((f.profitable?bucket?.positive:bucket)?.[metric]||0);},0);
}

export function normalizeScope(metric,scope){const target=normalizeTarget(metric,scope);if(target){for(const [k,value] of Object.entries(parseFilterScope764(target)))if(["brand","model","collection","segment","category","color"].includes(k)&&!scopeValues(k).some(([v])=>v===value)&&!(k==="segment"&&cars.some(c=>matchSegment(c,value))||k==="category"&&cars.some(c=>vehicleGroups(c).includes(value))||k==="collection"&&cars.some(c=>matchLegacyCollection806(c,value))))throw Error("Filtro inexistente no catálogo.");}return target;}
export function validateStageScopes(stages){for(const t of stages){normalizeScope(t.metric,t.scope);for(const c of t.conditions||[])normalizeScope(c.metric,c.scope);}return stages;}
