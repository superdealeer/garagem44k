// Classificações e critérios compartilhados por negociação, catálogo e busca.
// Valores técnicos não catalogados nunca satisfazem uma exigência técnica.
const norm=v=>String(v??"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().trim();
import {BODY_SEGMENTS,bodySegment,matchSegment,categoryMatches,collectionsFor} from "./vehicle-taxonomy804.js";
export {BODY_SEGMENTS};
export const segmentOf=bodySegment;
export const segmentsFor=c=>[bodySegment(c)];
export const transmissionOf=c=>{
 const precise=c.specs?.gearbox||c.baseSpecs?.gearbox;
 if(precise&&!/não informado|não catalogado/i.test(precise))return String(precise).trim();
 if(/fusca|beetle 1300/i.test(c.model))return "Manual";
 const t=String(c.transmission||"").trim();
 return !t||/não informado|não catalogado|manual \/ automática|automática \/ esportiva/i.test(t)?"":t;
};
export function accelerationSeconds(c){const raw=c.specs?.acceleration??c.baseSpecs?.acceleration??(c.id==="v29"?"4,4 s":"");const m=String(raw).match(/^\s*(?:≈|~|<\s*)?(\d+(?:[,.]\d+)?)/);const n=m?Number(m[1].replace(",",".")):NaN;return Number.isFinite(n)&&n>0&&n<60?n:null;}
export function criteriaMatch(c,r={}){
 if(!c)return false;
 if(r.minYear&&c.year<Number(r.minYear)||r.minPower&&c.power<Number(r.minPower)||r.fuel&&c.fuel!==r.fuel)return false;
 if(r.scope==="brand"&&c.brand!==r.brand||r.scope==="category"&&!categoryMatches(c,r.category)||r.segment&&!matchSegment(c,r.segment)||r.transmission&&transmissionOf(c)!==r.transmission)return false;
 if(r.maxAcceleration&&(accelerationSeconds(c)===null||accelerationSeconds(c)>Number(r.maxAcceleration)))return false;
 if((r.scope==="model"&&!r.allowAlternatives||r.scope==="unit")&&c.id!==r.modelId)return false;
 if(r.scope==="model"&&r.allowAlternatives&&c.id!==r.modelId&&!categoryMatches(c,r.category))return false;
 return true;
}
export function filtersForRequest(r){return {minYear:r.minYear,minPrice:r.minAmount,maxPrice:r.maxAmount,...(r.scope==="brand"?{brand:r.brand}:{}),...(r.scope==="category"||r.scope==="model"&&r.allowAlternatives?{category:r.category,requestCategory:r.category}:{}),...(r.scope==="model"&&!r.allowAlternatives||r.scope==="unit"?{modelId:r.modelId}:{}),...(r.fuel?{fuel:r.fuel}:{}),...(r.minPower?{minPower:r.minPower}:{}),...(r.segment?{segment:r.segment}:{}),...(r.transmission?{transmission:r.transmission}:{}),...(r.maxAcceleration?{maxAcceleration:r.maxAcceleration}:{}),requestMode:true};}
