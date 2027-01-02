import {normalizeTaxonomy,MOTO_SEGMENTS,canonicalSegment} from "./vehicle-taxonomy804.js";
// A single global queue. Dates are absolute, shared by all devices; no online player
// is needed to move the queue forward. Legacy entries have no stored launch date.
import {segmentOf} from "./vehicle-traits.js";
import {eventOnly} from "./admin-events.js";
export const PASS_INTERVAL753=45*86400000;
export const LEGACY_PASS_RELEASE753=Date.parse("2026-12-28T00:00:00-03:00");
const day=c=>Number(c.releaseAt)>0?Number(c.releaseAt):LEGACY_PASS_RELEASE753;
const key=c=>[c.brand,c.model,c.year].join("|").toLowerCase();
const pass=c=>!eventOnly(c)&&(c.category==="CarPass"||c.category==="Em breve"&&c.futureCategory==="CarPass");
const idOrder=(a,b)=>a.id.localeCompare(b.id,"en",{numeric:true});
export function passRotation753(cars){
 const byId=new Map(cars.map(c=>[c.id,c])),families=new Map();
 for(const c of cars.filter(pass)){
  const p=c.variantOf&&byId.get(c.variantOf);
  const root=p&&pass(p)&&key(p)===key(c)?p:c;
  const f=families.get(root.id)||{id:root.id,car:root,releaseAt:day(root),members:[]};f.members.push(c.id);families.set(root.id,f);
 }
 let last=0;
 return [...families.values()].sort((a,b)=>a.releaseAt-b.releaseAt||idOrder(a,b)).map(f=>{
  const exitAt=Math.max(f.releaseAt+PASS_INTERVAL753,last+PASS_INTERVAL753,LEGACY_PASS_RELEASE753+PASS_INTERVAL753);
  last=exitAt;return {...f,exitAt};
 });
}
function normalCategory(c){
 const body=canonicalSegment(c.segment)||canonicalSegment(c.specs?.body)||"";
 if(["SUV","Picape","Fastback","Jipe / Off-road"].includes(body))return "SUVs e picapes";
 if(MOTO_SEGMENTS.includes(body))return "Motos";
 if(["Cupê","Conversível","Roadster"].includes(body)||c.power>=500)return "Esportivos";
 return (c.basePrice??c.price)>=450000?"Luxo":"Sedãs e hatches";
}
export function applyPassRotation753(cars,now){
 for(const c of cars){delete c.passExitAt753;delete c.formerPass753;}
 const byId=new Map(cars.map(c=>[c.id,c]));
 const schedule=passRotation753(cars);
 for(const f of schedule)for(const id of f.members){
  const c=byId.get(id);c.passExitAt753=f.exitAt;if(now<f.exitAt)continue;
  c.formerPass753=true;c.marketClass=normalCategory(c);c.category="Mercado";
  Object.assign(c,normalizeTaxonomy(c));delete c.categories;
 }
 return schedule;
}
export const passBenefit753=(s,c)=>!c.formerPass753||(s.passStartedAt753||LEGACY_PASS_RELEASE753)<c.passExitAt753;
