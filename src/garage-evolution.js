import {gameNow} from "./server-clock806.js";
import {getItem} from "./catalog.js";
import {countOperation763} from "./event-counters763.js";
import {garageDiscount762} from "./exchange762.js";
import {detranBlocked762} from "./detran762.js";
import {finishWorkshop761,advanceWorkshop761} from "./workshop761.js";
import {modelRoot73} from "./color73.js";
import {careerLevel} from "./progression.js";
/* Evolução de garagem. Dados novos são opcionais para compatibilidade com saves antigos.
   O relógio do jogo usa dias civis de Brasília, sem tarefas de servidor. */
export const DAY_MS=86400000;
export const VIP_TIERS=[{level:1,points:10500},{level:2,points:21000},{level:3,points:31500}];
export const TUNING=[{id:"engine",name:"Kit de performance",cost:850},{id:"wheels",name:"Rodas esportivas",cost:350},{id:"aero",name:"Kit aerodinâmico",cost:550},{id:"suspension",name:"Suspensão ajustável",cost:900,level:10},{id:"brakes",name:"Freios de competição",cost:1200,level:15},{id:"interior",name:"Acabamento artesanal",cost:1400,level:20},{id:"turbo",name:"Turbocompressor calibrado",cost:850,level:5},{id:"transmission",name:"Transmissão esportiva",cost:950,level:5},{id:"paint",name:"Pintura personalizada",cost:550,level:3},{id:"weight",name:"Redução de peso",cost:1100,level:8}];
export const civilDay=(now=gameNow())=>Math.floor((now-3*3600000)/DAY_MS);
export function vipDaily(s,now=gameNow()){
 const day=civilDay(now);s.vipPoints??=0;
 if(s.vipLastPlayedDay==null)s.vipLastPlayedDay=day;
 else if(day>s.vipLastPlayedDay){s.vipPoints+=350;s.vipLastPlayedDay=day;}
 // Existing paid passes retain access at level 3 through their existing deadline.
 s.vipLevel??=s.vipUntil>now?3:0;
}
export const vipTier=(s,now=gameNow())=>s.vipUntil>now?Math.max(1,s.vipLevel||1):0;
export function activateVIP(s,level,now=gameNow()){
 vipDaily(s,now);
 const tier=VIP_TIERS.find(t=>t.level===Number(level));if(!tier)throw Error("Nível VIP inválido.");
 if(vipTier(s,now)>=tier.level)throw Error("Passe VIP deste nível ou superior já ativo.");
 if(s.vipPoints<tier.points)throw Error("Pontos VIP insuficientes.");
 s.vipPoints-=tier.points;s.vipLevel=tier.level;s.vip=true;
 s.vipStartedAt=now;s.vipUntil=Math.max(s.vipUntil||0,now+30*DAY_MS);
 s.vipHistory??=[];s.vipHistory.push({start:now,end:s.vipUntil});s.vipHistory=s.vipHistory.slice(-12);
}
export function advanceGarage(s,now=gameNow()){
 s.modelFragments??={};s.tuningParts??=0;advanceWorkshop761(s,now);
 for(const u of s.inventory||[]){
  if(u.branchTransfer750)continue;
  u.color??="original";u.cleanliness??=100;u.tuning??=[];u.wearAt??=now;
  if(u.service){
   if(now>=u.service.end){const meta={unit:u,service:({paint761:"paint",tuning761:"tuning",mechanic:"mechanic"})[u.service.type]||"clean"};if(u.service.type==="paint761"){meta.car=getItem(u.service.modelId)||getItem(u.modelId);meta.modelId=u.service.modelId||u.modelId;meta.unit={...u,color:u.service.color};countOperation763(s,"workshopPaint764",1,meta);}if(u.service.type==="tuning761")countOperation763(s,"workshopTuning764",1,meta);countOperation763(s,"workshopServices764",1,meta);if(!finishWorkshop761(u,u.service)){if(u.service.type==="mechanic")u.condition=100;else u.cleanliness=100;}u.wearAt=u.service.end;delete u.service;}
   else continue;
  }
  const days=Math.max(0,Math.floor((now-u.wearAt)/DAY_MS));
  if(days){u.condition=Math.max(60,(u.condition??100)-days);u.cleanliness=Math.max(35,u.cleanliness-days*3);u.wearAt+=days*DAY_MS;}
 }
}
export function requireAvailableUnit(u){if(!u)throw Error("Veículo indisponível.");if(detranBlocked762(u))throw Error("Exemplar pendente no Detran.");if(u.branchTransfer750)throw Error("Exemplar reservado à cegonha da filial.");if(u.branch72)throw Error("Traga o exemplar da filial primeiro.");if(u.displayed||u.exhibition)throw Error("Veículo reservado para exposição.");if(u.warrantyLoan)throw Error("Veículo emprestado em garantia.");if(u.service)throw Error("Veículo em atendimento. Aguarde o serviço finalizar.");return u;}
export function grantFragments(s,modelId,n){s.modelFragments??={};s.modelFragments[modelRoot73(modelId)]=(s.modelFragments[modelRoot73(modelId)]||0)+n;}
export function exchangeFragments(s,modelId,n){if(!Number.isSafeInteger(n)||n<=0||n>s.fragments)throw Error("Fragmentos livres insuficientes.");s.fragments-=n;grantFragments(s,modelId,n);}
export function fragmentQuote903(s,c){
 const root=modelRoot73(c.id),needed=Math.ceil((c.fragments||0)*(1-garageDiscount762(s,c))),own=s.modelFragments?.[root]||0,free=s.fragments||0,specific=Math.min(own,needed),missing=needed-specific;
 return {root,needed,own,free,specific,missing,available:free>=missing};
}
export function consumeFragments(s,c){
 const q=fragmentQuote903(s,c);if(!q.available)throw Error("Fragmentos insuficientes: faltam "+(q.missing-q.free)+".");
 s.modelFragments??={};s.modelFragments[q.root]=q.own-q.specific;s.fragments=q.free-q.missing;
}
export const tuningCost=(kit,price=0)=>Math.round(kit.cost*(1+Math.log10(1+price/100000)));
export function installTuning(s,u,kit,pay,price=0){
 requireAvailableUnit(u);const t=TUNING.find(k=>k.id===kit);if(!t)throw Error("Peça inválida.");if(careerLevel(s)<(t.level||1))throw Error("Peça liberada no nível "+t.level+".");u.tuning??=[];
 if(u.tuning.includes(kit))throw Error("Peça já instalada.");
 const cost=tuningCost(t,price);if(pay==="cash"){const cash=Math.round(cost*12);if(s.cash<cash)throw Error("Saldo insuficiente.");s.cash-=cash;}else if(pay){if(s.pistons<cost)throw Error("Pistões insuficientes.");s.pistons-=cost;}
 else {if((s.tuningParts||0)<1)throw Error("Peças de tuning insuficientes.");s.tuningParts--;}
 u.tuning.push(kit);if(kit==="weight"){u.project72??={};u.project72.weight=true;}if(kit==="paint"){u.project72??={};u.project72.paint=true;}if(u.dossier72?.certificate)delete u.dossier72.certificate;
}
