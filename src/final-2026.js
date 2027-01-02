import {gameNow} from "./server-clock806.js";
import {collectionsFor,matchCollection} from "./vehicle-taxonomy804.js";
import {careerLevel} from "./progression.js";
import {customerFinanceLimit762} from "./progression762.js";
import {modelRoot73} from "./color73.js";
/* Regras da temporada final 2026. Valores apenas da economia fictícia. */
import {cars,getItem} from "./catalog.js";
import {variantHidden,variantLocked} from "./variants.js";
import {eventOnly} from "./admin-events.js";
import {auctionNPCAllowed,releaseAt,activeVIP} from "./season.js";
export const DAY=86400000,HOUR=3600000,HALF_DAY=12*HOUR;
export const FINAL_RELEASE=Date.parse("2026-12-26T00:00:00-03:00");
export { RELEASE_NEWS } from "./release-news.js";
export const hash32=v=>{let h=2166136261;for(const c of String(v))h=Math.imul(h^c.charCodeAt(0),16777619);return h>>>0;};
export const money=Math.round;
export const themedCollections754=()=>[...new Set(cars.flatMap(c=>collectionsFor(c).filter(x=>["Garagem 44k","Le Mans","Colaborações","Fórmula 1"].includes(x))))].map(c=>"theme:"+c);
export const collectionName754=id=>id.startsWith("theme:")?id.slice(6):id;
export function collectionModels(brand,now=gameNow()){return cars.filter(c=>(brand.startsWith("theme:")?matchCollection(c,collectionName754(brand)):c.brand===brand)&&!c.color73&&!variantHidden(c)&&!variantLocked(c)&&(!releaseAt(c)||releaseAt(c)<=now));}
export function collectionReward(models){
 const total=models.reduce((sum,c)=>sum+(c.basePrice||c.price),0),n=models.length;
 const cash=Math.round(Math.max(50000,Math.min(100000000,total*.075+n*25000))/1000)*1000;
 const fragments=Math.max(1,Math.min(20,Math.floor(n/2+Math.log10(1+total)/2)));
 // Reward an individual car, or the entire collection for the highest tier.
 const chosen=total>=500000000?models:models.length?[...models].sort((a,b)=>(a.basePrice||a.price)-(b.basePrice||b.price)).slice(0,1):[];
 return {cash,fragments,carIds:chosen.filter(c=>!eventOnly(c)).map(c=>c.id)};
}
export const collectionStamp=models=>models.map(c=>c.id).sort().join("|");
export function nextExhibition(now=gameNow()){
 const period=90*60000,start=Math.ceil((now+15*60000)/period)*period;
 const brands=[...new Set(cars.filter(c=>auctionNPCAllowed(c,now)).map(c=>c.brand))].sort();
 const brand=brands[Math.floor(start/period)%Math.max(1,brands.length)]||"Porsche";
 const venues=[["Autódromo de Interlagos","São Paulo, BR"],["Circuit de la Sarthe","Le Mans, FR"],["Goodwood Motor Circuit","Chichester, UK"],["Nürburgring","Nürburg, DE"],["Autódromo de Tarumã","Viamão, BR"],["Circuit de Spa-Francorchamps","Stavelot, BE"]];
 const [venue,location]=venues[Math.floor(start/period)%venues.length];
 return {id:"expo-"+start,start,end:start+30*60000,cut:start-15*60000,brand,venue,location,title:brand+" • Grand Tour 44K",modelId:cars.find(c=>c.brand===brand&&auctionNPCAllowed(c,now))?.id};
}
export const taxValue=s=>Math.round((s.inventory||[]).reduce((n,u)=>n+Math.max(u.cost||0,getItem(u.modelId)?.editableBasePrice||getItem(u.modelId)?.basePrice||0)*.003,0));
export const insurancePricing={insured:250000,transportInsured:90000,deteriorationInsured:125000};
export const insurancePremium=k=>Math.round(insurancePricing[k]*.075); // 15% a day split in two bills.
export function financeConfig(s){const f=s.empire?.finance||{enabled:false,maxPercent:70,installments:6},cap=customerFinanceLimit762(careerLevel(s));return {enabled:!!f.enabled&&cap.maxPercent>0,maxPercent:Math.min(cap.maxPercent,Math.max(1,Number(f.maxPercent)||70)),installments:Math.min(cap.installments,Math.max(1,Number(f.installments)||6))};}
export const PILOTS=["Rafael","Henrique","Kenji","Aline","Camila","Mika"];
export function commercialPrestige761(score){const p=Number(score)||0;return p>=7500?"Holding automotiva":p>=3500?"Grupo nacional":p>=1500?"Rede regional":p>=500?"Concessionária consolidada":"Revenda local";}
export function leagueLabel(score){const points=Math.max(0,Number(score)||0),tiers=["Bronze","Prata","Ouro","Platina"];const cuts=[0,500,1500,3500,7500];if(points>=7500)return "Diamante";let i=0;while(i<3&&points>=cuts[i+1])i++;const step=Math.min(4,Math.floor((points-cuts[i])/(cuts[i+1]-cuts[i])*5));return tiers[i]+" "+["V","IV","III","II","I"][step];}
export const regionFields=["city","state","country"];
export function publicLocation(value){return String(value||"").trim().replace(/[<>]/g,"").slice(0,60);}
export function launchMail(s,now,post){
 const own=s.empire.mail||[],seen=s.releaseMailSeen??={};
 for(const c of cars){
  const at=releaseAt(c);if(!at||at<FINAL_RELEASE||eventOnly(c)&&!c.season73||c.color73||c.variantOf&&c.color)continue;
  const name=c.brand+" "+c.model;
  for(const days of [15,10]){const id="launch-news-"+c.id+"-"+days;if(now>=at-days*DAY&&now<at&&!seen[id]){seen[id]=true;post(s,"Estreia em "+days+" dias • "+name,"Data de lançamento: "+new Date(at).toLocaleString("pt-BR",{timeZone:"America/Sao_Paulo"})+". Prepare a garagem e acompanhe os eventos.",{},now,id);}}
  if(!c.id.startsWith("launch755-")&&!c.season73&&now>=at&&!s.passGrants?.includes(c.id)&&!s.vipGrants?.includes(c.id)&&!s.marchGrants?.includes(c.id)&&!s.launchEvents?.[c.id]?.delivered&&!seen["launch-gift-"+c.id]&&(c.category!=="CarPass"||s.pass)&&(c.category!=="VIP"||activeVIP(s,now))){
    const id="launch-gift-"+c.id;seen[id]=true;post(s,"Presente de estreia • "+name,"Você tem 1 hora para reivindicar seu exemplar. O veículo vai para a logística, quando aplicável.",{carId:c.id},now,id);
    const m=own.find(x=>x.id===id)||s.empire.mail.find(x=>x.id===id);if(m)m.end=now+HOUR;
  }
 }
}
