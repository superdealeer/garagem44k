import {gameNow} from "./server-clock806.js";
import {cars,getItem,catalogRevision751} from "./catalog.js";
import {variantHidden,variantLocked,colorName} from "./variants.js";
import {purchaseBlock,availableAt,releaseAt} from "./season.js";
import {eventOnly} from "./admin-events.js";
import {requireAvailableUnit} from "./garage-evolution.js";
import {log72} from "./identity72.js";
const norm=x=>String(x||"").trim().toLocaleLowerCase("pt-BR");
const same=(a,b)=>norm(a.brand)===norm(b.brand)&&norm(a.model)===norm(b.model)&&a.year===b.year;
let indexRevision751=-1,byName751=new Map(),byParent751=new Map(),familyCache751=new Map();
function buildIndex751(){if(indexRevision751===catalogRevision751)return;indexRevision751=catalogRevision751;byName751=new Map();byParent751=new Map();familyCache751=new Map();for(const x of cars){const k=[norm(x.brand),norm(x.model),x.year].join("|"),r=x.variantOf||x.id;for(const [map,key] of [[byName751,k],[byParent751,r]]){if(!map.has(key))map.set(key,[]);map.get(key).push(x);}}}
export function family74(c,admin=false){
 if(!c)return [];buildIndex751();const cacheKey=c.id+":"+admin;if(familyCache751.has(cacheKey))return familyCache751.get(cacheKey);
 const root=getItem(c.variantOf)||c,ids=new Map([[root.id,root],[c.id,c]]);
 for(const v of ids.values())for(const x of [...(byParent751.get(v.variantOf||v.id)||[]),...(byName751.get([norm(v.brand),norm(v.model),v.year].join("|"))||[]).filter(x=>colorName(v)||colorName(x))])ids.set(x.id,x);
 const result=[...ids.values()].filter(v=>admin||!variantHidden(v)||v.id===c.id);familyCache751.set(cacheKey,result);return result;
}
export function variantReason74(c,s,now=gameNow()){
 if(variantHidden(c))return "Oculto pela administração";
 if(variantLocked(c))return "VERSÃO BLOQUEADA · Administração";
 if(eventOnly(c))return "Exclusivo de eventos";
 if(!availableAt(c,s,now))return "Em breve · Lançamento em "+new Date(releaseAt(c)).toLocaleDateString("pt-BR",{timeZone:"America/Sao_Paulo"});
 return purchaseBlock(c,s,now);
}
export function paintOptions74(c,s,now=gameNow()){
 return family74(c).filter(v=>v.id!==c.id&&colorName(v)&&norm(v.color)!==norm(c.color)&&same(c,v)&&v.category===c.category&&eventOnly(v)===eventOnly(c)&&v.power===c.power&&v.fuel===c.fuel&&v.transmission===c.transmission&&JSON.stringify(v.specs||{})===JSON.stringify(c.specs||{})&&!variantLocked(v)&&availableAt(v,s,now));
}
export const paintFee74=u=>Math.max(0,Math.round(Number(u.purchaseCost74??u.cost??0)*.05));
export function repaint74(s,id,model,now=gameNow()){
 const u=requireAvailableUnit(s.inventory.find(x=>x.id===id));if(s.chat?.some(c=>c.status==="open"&&c.unitId===id))throw Error("Encerre a negociação antes de pintar.");
 const c=getItem(u.modelId),v=paintOptions74(c,s,now).find(x=>x.id===model);if(!v)throw Error("Pintura indisponível ou versão mecanicamente diferente.");
 const fee=paintFee74(u);if(s.cash<fee)throw Error("Saldo insuficiente.");
 s.cash-=fee;u.purchaseCost74??=u.cost;u.modelId=v.id;u.color=v.color;u.paintSpent74=(u.paintSpent74||0)+fee;log72(u,"Pintura · "+v.color,now,"R$ "+fee);return fee;
}
