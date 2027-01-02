import {gameNow} from "./server-clock806.js";
// O histórico pertence ao exemplar no jogo, nunca representa documentação real.
import {getItem} from "./catalog.js";
const hash=v=>{let h=2166136261;for(const c of String(v))h=Math.imul(h^c.charCodeAt(0),16777619);return h>>>0;};
export const serial72=u=>"44K-"+String(u.id||u.modelId).toUpperCase();
export function rarity72(c){return c?.eventOnly||c?.category==="Exclusivo de eventos"||c?.category==="Supercoleção"?"Lendário":/VIP|CarPass|Fragmentos|Leilão/.test(c?.category||"")||(c?.basePrice||c?.price||0)>1500000?"Raro":c?.year<1995||(c?.basePrice||c?.price||0)>450000?"Especial":"Comum";}
export function dossier72(u,c=getItem(u?.modelId),now=gameNow()){
 if(!u||!c)return null;const h=hash(u.id||c.id),age=Math.max(0,new Date(u.acquired||now).getFullYear()-Number(c.year||2026)),used=(u.condition??100)<100||age>1;
 const d=u.dossier72||{};return {serial:d.serial||serial72(u),km:d.km??(used?Math.round(age*(2600+h%12000)+(100-(u.condition??100))*350):0),owners:d.owners??(used?1+h%Math.min(4,Math.max(1,age)):0),origin:d.origin|| (u.salvage?"Restauração":u.history?.label||"Estoque legado (procedência anterior não registrada)"),first:d.first||u.acquired||null,originality:Math.max(0,100-(u.tuning||[]).length*7-(u.project72?.paint?4:0)),certificate:d.certificate||null,rarityCertificate754:d.rarityCertificate754||null,restorations:d.restorations||0,exhibitions:d.exhibitions||0,awards:d.awards||0,transfers:d.transfers||[],log:d.log||[],rarity:rarity72(c)};
}
export function stamp72(u,origin=null,now=gameNow()){
 const d=dossier72(u,getItem(u?.modelId),now);if(!d)return u;
 if(!u.dossier72){u.dossier72={serial:d.serial,km:d.km,owners:d.owners,origin:origin||d.origin,first:d.first||now,restorations:u.salvage?1:0,exhibitions:0,awards:0,transfers:[],log:[]};}
 return u;
}
export function log72(u,action,now=gameNow(),details=""){if(!u||!getItem(u.modelId))return;stamp72(u,null,now);const d=u.dossier72;d.log.push({action,at:now,...(details?{details:String(details).slice(0,100)}:{})});d.log=d.log.slice(-16);}
export function transfer72(u,from,to,now=gameNow()){stamp72(u,"Marketplace",now);if(!u.dossier72)return;const d=u.dossier72;d.owners++;d.transfers.push({from:String(from||"Proprietário anterior").slice(0,50),to:String(to||"Nova concessionária").slice(0,50),at:now});d.transfers=d.transfers.slice(-8);log72(u,"Transferência",now);}
export function historyValue72(u,c=getItem(u?.modelId)){if(!u?.dossier72||!c)return 1;const d=dossier72(u,c),collect=d.rarity!=="Comum";return Math.max(.93,Math.min(1.08,1+(d.certificate?.originality===d.originality&&collect ? .025 : 0)+(collect?Math.min(.04,d.awards*.01):0)-(d.km>200000?.04:0)+(d.km<5000&&collect ? .02 : 0)));}
