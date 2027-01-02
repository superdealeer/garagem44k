import {getItem} from "../../catalog.js";
import {gameNow} from "../../server-clock806.js";
import {config900,saleValueTier902,PROFILES900} from "./config900.js";
import {bankTransfer900,bankVolume900,salesFees900} from "../bank/account900.js";
const minute=60000,round=Math.round;
const baseProfiles=["economico","pragmatico","agressivo","urgente","premium","entusiasta","colecionador"];
export const channels903=[
 {id:"organic",name:"Vitrine orgânica",cost:0,reach:300,duration:0,profiles:["economico","pragmatico"]},
 {id:"classifieds",name:"Classificados / Jornal local",cost:800,reach:1200,duration:10*minute,profiles:["economico","pragmatico","agressivo"]},
 {id:"portal",name:"Portal automotivo",cost:2500,reach:4500,duration:15*minute,profiles:["pragmatico","urgente","premium"]},
 {id:"social903",name:"Redes sociais & criadores",cost:6000,reach:12000,duration:15*minute,profiles:["entusiasta","urgente","premium"]},
 {id:"tv903",name:"Televisão",cost:18000,reach:35000,duration:20*minute,profiles:baseProfiles},
 {id:"magazine",name:"Revista de colecionadores",cost:30000,reach:8000,duration:30*minute,minTier:3,profiles:["colecionador","premium"]}
];
export const factor903=value=>[1,3,10,40,150][Math.floor((saleValueTier902(value).min-1)/20)];
export function adQuote903(s,u,planId,asking,budget=0,target="all"){
 const car=getItem(u?.modelId);if(!car)throw Error("Veículo indisponível.");
 const tier=Math.floor((saleValueTier902(car.price).min-1)/20)+1,factor=factor903(car.price),custom=planId==="custom";
 const plan=custom?{id:"custom",name:"Campanha personalizada",duration:0,profiles:target==="all"?baseProfiles:[target]}:channels903.find(p=>p.id===planId);
 if(!plan||plan.minTier>tier)throw Error("Canal indisponível para este veículo.");
 if(custom&&target!=="all"&&!baseProfiles.includes(target))throw Error("Público inválido.");
 asking=round(Number(asking));if(!Number.isSafeInteger(asking)||asking<round(car.price*.8)||asking>car.price*15)throw Error("Preço deve ficar entre 80% e 1.500% da referência.");
 const media=custom?round(Number(budget)):plan.cost*factor,minBudget=500*factor;
 if(!Number.isSafeInteger(media)||media<0||custom&&media<minBudget)throw Error("Orçamento mínimo: R$ "+minBudget.toLocaleString("pt-BR"));
 const rate=target==="all"?1.5:3;
 const listFee=round(asking*config900(s).listFee),fees=salesFees900(s,u,asking,{marketplace:true}),beforeMedia=asking-u.cost-listFee-fees.total;
 return {plan,tier,factor,custom,asking,target,media,minBudget,rate,listFee,fees,beforeMedia,net:beforeMedia-media,reach:custom?Math.floor(media/rate)*10:plan.reach,expensive:media>beforeMedia*.5,overpriced:asking>car.price*1.3};
}
export function mediaSpend903(s,a,cost,now=gameNow()){
 if(!cost)return;
 a.spent=(a.spent||0)+cost;
 bankVolume900(s,0,cost,now);
}
export function closeAd903(s,a,now=gameNow()){
 if(a.marketing903&&a.planId==="custom"&&!a.refunded903){
  const refund=Math.max(0,a.budget-(a.spent||0));if(refund)bankTransfer900(s,refund,"Marketplace · saldo de campanha",getItem(a.modelId)?.model,{adId:a.id},now);
  a.refunded903=true;a.refund903=refund;
 }
 a.closed=true;a.closedAt903??=now;
}
export function adControl903(s,id,op,budget,now=gameNow()){
 const a=s.ads.find(x=>x.id===id);if(!a||a.closed)throw Error("Campanha encerrada.");
 if(op==="end"){closeAd903(s,a,now);return;}
 if(!a.marketing903||a.planId!=="custom")throw Error("Controle disponível em campanhas personalizadas.");
 if(op==="pause"){a.paused=true;return;}
 if(op==="resume"){if(a.spent>=a.budget)throw Error("Aumente o teto para retomar.");a.paused=false;a.nextLead=now+2*minute;return;}
 if(op!=="budget")throw Error("Ação inválida.");
 const cap=round(Number(budget)),min=500*factor903(getItem(a.modelId).price);if(!Number.isSafeInteger(cap)||cap<min||cap<a.spent)throw Error("Teto deve cobrir o valor já utilizado e o mínimo do Tier.");
 const delta=cap-a.budget;if(delta)bankTransfer900(s,-delta,"Marketplace · ajuste de orçamento",getItem(a.modelId).model,{adId:a.id},now);
 a.budget=cap;a.cost=cap;a.reach=Math.floor(cap/a.rate)*10;if(a.spent>=cap)a.paused=true;
}
export function advanceAd903(s,a,u,now,lead){
 if(a.closed||!u){closeAd903(s,a,now);return;}
 if(a.paused)return;
 if(now<a.nextLead&&(!a.ends||now<a.ends))return;
 const custom=a.planId==="custom",organic=a.planId==="organic",end=a.ends||Infinity;
 const elapsed=Math.max(1,Math.floor((Math.min(now,end)-a.nextLead)/(2*minute))+1);
 const blocks=Math.min(100000,elapsed*(a.target==="all"?20:10));
 if(custom){const cost=Math.min(a.budget-a.spent,Math.floor(blocks*a.rate));if(cost>0){mediaSpend903(s,a,cost,now);a.views+=Math.floor(cost/a.rate)*10;}if(a.spent>=a.budget)a.paused=true;}
 else if(organic)a.views+=Math.min(300,elapsed*30);
 else a.views=Math.min(a.reach,Math.max(a.views,Math.floor(a.reach*(Math.min(now,end)-a.created)/(end-a.created))));
 a.nextLead=now+2*minute;
 const reference=getItem(u.modelId)?.price||1,ratio=a.asking/reference,pull=ratio>1.3?.025:ratio>1.15?.3:1;
 if(!s.chat.some(c=>c.status==="open"&&c.unitId===u.id)&&Math.random()<Math.min(.95,(organic?.22:custom?.55:a.planId==="magazine"?.85:.65)*pull*Math.min(elapsed,3)))lead(s,a,u);
 if(a.ends&&now>=a.ends)closeAd903(s,a,now);
}
export function adProfile903(a){
 const profiles=a.profiles?.filter(p=>PROFILES900[p])||baseProfiles;
 return profiles[Math.floor(Math.random()*profiles.length)]||"pragmatico";
}
