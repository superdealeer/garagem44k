import {cars,getItem} from "./catalog.js";
import {variantHidden,variantLocked,colorName} from "./variants.js";
import {purchaseBlock,availableAt,releaseAt} from "./season.js";
import {eventOnly} from "./admin-events.js";
import {requireAvailableUnit} from "./garage-evolution.js";
import {log72} from "./identity72.js";
const norm=x=>String(x||"").trim().toLocaleLowerCase("pt-BR");
const same=(a,b)=>norm(a.brand)===norm(b.brand)&&norm(a.model)===norm(b.model)&&a.year===b.year;
export function family74(c,admin=false){
 if(!c)return [];
 const root=getItem(c.variantOf)||c,ids=new Map([[root.id,root],[c.id,c]]);
 for(const v of ids.values())for(const x of cars)if(x.variantOf===v.id||v.variantOf===x.id||(same(v,x)&&(colorName(v)||colorName(x))))ids.set(x.id,x);
 return [...ids.values()].filter(v=>admin||!variantHidden(v)||v.id===c.id);
}
export function variantReason74(c,s,now=Date.now()){
 if(variantHidden(c))return "Oculto pela administração";
 if(variantLocked(c))return "VERSÃO BLOQUEADA · Administração";
 if(eventOnly(c))return "Exclusivo de eventos";
 if(!availableAt(c,s,now))return "Em breve · Lançamento em "+new Date(releaseAt(c)).toLocaleDateString("pt-BR",{timeZone:"America/Sao_Paulo"});
 return purchaseBlock(c,s,now);
}
export function paintOptions74(c,s,now=Date.now()){
 return family74(c).filter(v=>v.id!==c.id&&colorName(v)&&norm(v.color)!==norm(c.color)&&same(c,v)&&v.category===c.category&&eventOnly(v)===eventOnly(c)&&v.power===c.power&&v.fuel===c.fuel&&v.transmission===c.transmission&&JSON.stringify(v.specs||{})===JSON.stringify(c.specs||{})&&!variantLocked(v)&&availableAt(v,s,now));
}
export const paintFee74=u=>Math.max(0,Math.round(Number(u.purchaseCost74??u.cost??0)*.05));
export function repaint74(s,id,model,now=Date.now()){
 const u=requireAvailableUnit(s.inventory.find(x=>x.id===id));if(s.chat?.some(c=>c.status==="open"&&c.unitId===id))throw Error("Encerre a negociação antes de pintar.");
 const c=getItem(u.modelId),v=paintOptions74(c,s,now).find(x=>x.id===model);if(!v)throw Error("Pintura indisponível ou versão mecanicamente diferente.");
 const fee=paintFee74(u);if(s.cash<fee)throw Error("Saldo insuficiente.");
 s.cash-=fee;u.purchaseCost74??=u.cost;u.modelId=v.id;u.color=v.color;u.paintSpent74=(u.paintSpent74||0)+fee;log72(u,"Pintura · "+v.color,now,"R$ "+fee);return fee;
}
