import {gameNow} from "./server-clock806.js";
import {matchCollection,matchSegment,categoryMatches} from "./vehicle-taxonomy804.js";
import {marketEconomy754} from "./economy754.js";
import {modelRoot73} from "./color73.js";
import {categoryEffect} from "./market-control.js";
import {segmentsFor,transmissionOf,accelerationSeconds} from "./vehicle-traits.js";
import {eventOnly} from "./admin-events.js";
import {vehicleGroups,marketNews,macroEvent72} from "./vehicle-groups.js";
import {marketListed} from "./market-schedule.js";
import {variantLocked} from "./variants.js";
import {vipTier} from "./garage-evolution.js";
import { MARCH_RELEASE,MARCH_PASS,MARCH_VIP } from "./march.js";
import { careerLevel } from "./progression.js";
/* Calendário da temporada 2 (horário de Brasília). Datas e preços são do jogo.
 * Divo 2027 é edição conceitual fictícia, não anúncio de fabricação. */
export const EARLY_RELEASE = Date.parse("2026-12-31T23:59:00-03:00");
export const SEASON_RELEASE = Date.parse("2027-01-01T00:00:00-03:00");
export const DAY = 86400000, SLOT = 600000;
export const seasonRows = [
  ["Bugatti","Divo • Edição 2027",2027,125000000,"Leilão",1500,"Gasolina"],
  ["BMW","i7 60 xDrive",2027,1150000,"CarPass",544,"Elétrico"],
  ["BMW","740 xDrive",2027,890000,"Luxo",375,"Gasolina"],
  ["BMW","750e xDrive",2027,1050000,"VIP",490,"Híbrido"],
  ["Mercedes-Benz","C 400 4MATIC Electric",2027,540000,"Sedãs e hatches",480,"Elétrico"],
  ["Mercedes-Benz","EQS 580 4MATIC",2027,1250000,"CarPass",536,"Elétrico"],
  ["Mercedes-Benz","GLB 350 4MATIC Electric",2027,510000,"SUVs e picapes",349,"Elétrico"],
  ["Mercedes-Benz","GLC 400 4MATIC Electric",2027,660000,"SUVs e picapes",489,"Elétrico"],
  ["Mercedes-Benz","GLE 500e 4MATIC",2027,780000,"VIP",450,"Híbrido"],
  ["Audi","Nuvolari",2027,12000000,"Leilão",0,"Híbrido"],
  ["Ferrari","Luce",2027,7100000,"CarPass",0,"Elétrico"],
  ["Lamborghini","Revuelto SV",2027,16500000,"Fragmentos",0,"Híbrido"],
  ["Porsche","718 Boxster Electric",2027,890000,"Esportivos",0,"Elétrico"],
  ["BMW","i3 Touring",2027,470000,"Sedãs e hatches",0,"Elétrico"],
  ["Audi","RS6",2027,1450000,"VIP",0,"Híbrido"],
  ["Alpine","A110 Nova Geração",2027,930000,"Fragmentos",0,"Elétrico"],
];
export const releaseAt = c => (c.customRelease||c.season73) ? (c.releaseAt||0) : c.season===2 ? SEASON_RELEASE : c.releaseAt || 0;
export const activeVIP = (s,now=gameNow()) => Number(s.vipUntil||0)>now;
export const playerReleaseAt=(c,s,now=gameNow())=>c.customRelease?releaseAt(c):c.season73?releaseAt(c)-(c.season===3?(s.pass?15:activeVIP(s,now)?10:0)*DAY:0):c.season===3?(s.pass?MARCH_PASS:activeVIP(s,now)?MARCH_VIP:MARCH_RELEASE):(c.season===2&&activeVIP(s,now)?EARLY_RELEASE:releaseAt(c));
export const availableAt = (c,s,now=gameNow()) => now>=playerReleaseAt(c,s,now);
export const auctionNPCAllowed = (c,now=gameNow()) => !eventOnly(c)&&!variantLocked(c)&&((c.customRelease||c.season73)?now>=releaseAt(c):c.season===3 ? now>=MARCH_RELEASE : c.season===2 ? now>=SEASON_RELEASE+15*DAY : !c.releaseAt||now>=c.releaseAt);
export const requiredLevel = c => c.levelRequired || ((c.basePrice??c.price)<85000 ? 1 : Math.min(100,Math.max(2,Math.ceil(Math.log2((c.basePrice??c.price)/85000)*2.3+Math.max(0,Math.log2((c.basePrice??c.price)/1000000))*8))));
// Seis VIP clássicos: dois por nível, ordenados pelo valor-base. Novas
// estreias usam a faixa de preço, sem alterar o nível dos modelos existentes.
export function vipRequired(c){
 if(c.category!=="VIP")return 0;
 if(c.vipRequired)return Math.max(1,Math.min(3,c.vipRequired));
 const original=["v113","v112","v110","v108","v109","v111"];
 const i=original.indexOf(modelRoot73(c.id));return i>=0?Math.floor(i/2)+1:(c.basePrice??c.price)<=1500000?1:(c.basePrice??c.price)<=2500000?2:3;
}
export function fragmentLevel(c){
 if(c.category!=="Fragmentos")return requiredLevel(c);
 const ids=["v114","v115","v116","v117","v118","v119","v120","v121","v122","v123","v34","v36","v35","v158","v154"];
 const i=ids.indexOf(modelRoot73(c.id));return c.dynamic?requiredLevel(c):i>=0?7+i:requiredLevel(c);
}
export function purchaseBlock(c,s,now=gameNow()){
  if(eventOnly(c)) return "Exclusivo de eventos";
  if(variantLocked(c)) return "Modelo bloqueado";
  if(!marketListed(c,now)) return "Fora do mercado neste período";
  if(!availableAt(c,s,now)) return "Em breve";
  if(c.season===3&&now<releaseAt(c)&&(s.pass||activeVIP(s,now))&&(!s.ownerUid||careerLevel(s)>=fragmentLevel(c)))return "";
  if(c.category==="CarPass"&&!s.pass) return "CarPass necessário";
  if(c.category==="VIP"&&vipTier(s,now)<vipRequired(c)) return "VIP nível "+vipRequired(c)+" necessário";
  if(["Leilão","Supercoleção","Coleção","Em breve"].includes(c.category)) return "Disponível por outra categoria";
  if(careerLevel(s)<fragmentLevel(c)) return "Nível "+fragmentLevel(c)+" necessário";
  return "";
}
export const marketBucket = now => Math.floor(now/SLOT);
function hash(s){let x=2166136261; for(const c of String(s)){x=Math.imul(x^c.charCodeAt(0),16777619);}return x>>>0;}
export function marketPrice(c,now=gameNow(),base=c.basePrice??c.price){
  if(releaseAt(c)>now)return c.launchPrice||base;
  // Variação determinística compartilhada, nunca acumulativa (evita inflação exponencial).
  const variation=((hash((c.variantOf&&c.color?c.variantOf:c.id)+":"+marketBucket(now))%1601)-800)/10000;
  const news=marketNews(now),groups=vehicleGroups(c),rare=eventOnly(c)||groups.some(g=>/supercoleção|superesportiv|edição limitada|competição|le mans|carpass|vip/i.test(g));
  const macro=macroEvent72(now);const effect=(groups.includes(macro.group)?macro.delta:0)+(news.active&&groups.includes(news.group)?news.delta:0)+categoryEffect(groups);
  const delta=rare?Math.max(0,Math.min(.30,variation+.12+effect)):Math.max(-.35,Math.min(.35,variation+effect+marketEconomy754(c)));
  return Math.max(1,Math.round(base*(1+delta)));
}
export function sortVehicles(rows,sort="year-price",get=x=>x){
 // O estoque pode ter centenas de unidades; resolva cada modelo uma vez.
 const cmp=(a,b)=>sort==="level"?requiredLevel(a)-requiredLevel(b)||a.price-b.price||a.model.localeCompare(b.model):sort==="price-asc"?a.price-b.price||a.year-b.year:sort==="price-desc"?b.price-a.price||b.year-a.year:sort==="year-desc"?b.year-a.year||b.price-a.price:a.year-b.year||a.price-b.price||a.model.localeCompare(b.model);
 return rows.map(row=>({row,car:get(row)})).sort((a,b)=>cmp(a.car,b.car)).map(x=>x.row);
}
export function filtersMatch(c,f={},unit=null) {
 if(!c)return false;
 const q=String(f.query||"").toLowerCase();
 return (!q||(c.brand+" "+c.model+" "+c.year).toLowerCase().includes(q))&&(!f.model||c.model.toLowerCase().includes(String(f.model).toLowerCase()))&&(!f.modelId||c.id===f.modelId)&&(!f.segment||matchSegment(c,f.segment))&&(!f.transmission||transmissionOf(c)===f.transmission)&&(!f.maxAcceleration||accelerationSeconds(c)!==null&&accelerationSeconds(c)<=Number(f.maxAcceleration))&&(!f.minPower||c.power>=Number(f.minPower))&&(!f.maxPower||c.power<=Number(f.maxPower))&&(!f.brand||c.brand===f.brand)&&(!f.category||categoryMatches(c,f.category)||vehicleGroups(c).includes(f.category)&&!["Mercado","Fragmentos","CarPass","VIP","Exclusivo de eventos","Leilão","Supercoleção","Coleção","Em breve"].includes(f.category))&&(!f.requestCategory||categoryMatches(c,f.requestCategory))&&(!f.category2||vehicleGroups(c).includes(f.category2))&&(!f.collection||matchCollection(c,f.collection,unit))&&(!f.fuel||c.fuel===f.fuel)&&(!f.minYear||c.year>=Number(f.minYear))&&(!f.maxYear||c.year<=Number(f.maxYear))&&(!f.minPrice||c.price>=Number(f.minPrice))&&(!f.maxPrice||c.price<=Number(f.maxPrice));
}
