import {marketListed} from "./market-schedule.js";
/* Cada variante é um veículo real do catálogo, com ID, arte e preço próprios.
   A relação é apenas de apresentação; não altera unidades já adquiridas. */
export const variantState=c=>c.variantVisibility||"visible";
export const variantHidden=c=>variantState(c)==="hidden";
export const variantLocked=c=>variantState(c)!=="visible";
export const variantListed=c=>!c.variantOf||c.variantListed===true;
export const variantDiscoverable=c=>!variantHidden(c);
export const variantMarketVisible=c=>variantDiscoverable(c)&&variantListed(c)&&marketListed(c);
export const variantsOf=(c,cars)=>cars.filter(v=>v.variantOf===c.id);
export function variantConfig(a,cars,id,prefix=""){
 const val=k=>a[prefix+k];
 const parent=String(val("variantOf")||"");
 if(parent){
  const p=cars.find(c=>c.id===parent);
  if(!p||parent===id||p.variantOf||cars.some(c=>c.variantOf===id))throw Error("Escolha um modelo principal válido. Não é possível criar relações circulares ou aninhar famílias.");
 }
 const visibility=String(val("variantVisibility")||"visible");
 if(!["visible","locked","hidden"].includes(visibility))throw Error("Visibilidade inválida.");
 return {variantOf:parent||null,variantVisibility:visibility,variantListed:val("variantListed")==="true"||val("variantListed")==="on"||val("variantListed")===true};
}
