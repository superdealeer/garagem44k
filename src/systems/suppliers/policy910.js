import {gameNow} from "../../server-clock806.js";
import {getItem,cars} from "../../catalog.js";
import {rarity72} from "../../identity72.js";
import {requiredLevel,releaseAt} from "../../season.js";
import {stockRoot804,stockChannel804} from "../../supplier-stock804.js";
import {supplierPrice,brandDiscount} from "../../contracts71.js";
import {licensing} from "../../vehicle-groups.js";
import {deliveryQuote,pickupQuote766} from "../../transport.js";
import {discount762} from "../../exchange762.js";
import {careerLevel} from "../../progression.js";
import {saleValueTier902,tier900,config900} from "../sales/config900.js";
import {fragmentQuote903} from "../../garage-evolution.js";
import {eventOnly} from "../../admin-events.js";
const H=3600000,round=Math.round,clamp=(x,lo,hi)=>Math.max(lo,Math.min(hi,x));
export const CATALOG_VERSION910=1;
export const DEFAULT910={enabled:true,revision:0,catalogVersion:1,capacity:{Comum:39,Especial:21,Raro:11,Lendário:6},personal:{Comum:9,Especial:7,Raro:5,Lendário:4},pistonLimits:[3,5,7,9,15],vipLot:[10,15,20,25,35],marketRange:.10,passRange:.03,vipRange:.05,scarcity:.20,priceMin:-.15,priceMax:.25,priceMinutes:30,restockFee:.05,marketSingleMin:.05,marketSingleMax:.08,marketLot:.015,ownMin:.025,ownMax:.04,passFreight:.08,vipFreight:.15,passTime:.5,vipTime:.1,pistonRate:.05,pistonTime:.25,pistonFreight:.5,vipPistonMin:.20,vipPistonMax:.30,insurance:.01,damageChance:.05,damageMin:5,damageMax:12,bankFee:.002,reserveRate:.05,legalization:.01,cautelar:.005,cautelarDays:30,cautelarPp:5.5,affinityUnlock:25,affinityBuy:2,affinityArrival:1,affinityDiscount:.05,expressRate:.02,earlyRate911:.07,contractPenalty:.10,ghostChance:.03,features:{reservations:true,insurance:true,affinity:true,supplyContracts:true,ghost:true,assisted:true,express:true,rotation:true,earlyRestock911:true},models:{}};
export const config910=s=>{const c=s?.supplierConfig910||{};return {...DEFAULT910,...c,capacity:{...DEFAULT910.capacity,...c.capacity},personal:{...DEFAULT910.personal,...c.personal},features:{...DEFAULT910.features,...c.features},models:c.models||{}};};
export const slot910=now=>Math.floor((now-3*H)/(3*H));
export const day910=now=>Math.floor((now-3*H)/(24*H));
export const nextRestock910=now=>(slot910(now)+1)*3*H+3*H;
export const supplierChannel910=c=>eventOnly(c)?"Eventos":stockChannel804(c)==="Exclusivo de eventos"?"Eventos":stockChannel804(c);
export const reference910=c=>Math.max(1,round(c?.editableBasePrice??c?.basePrice??c?.price??1));
export function plan910(c,s={}){
 const root=stockRoot804(c)||c,cfg=config910(s),rarity=rarity72({...root,category:supplierChannel910(root)==="Eventos"?"Exclusivo de eventos":supplierChannel910(root)}),channel=supplierChannel910(root),o=cfg.models[root.id]||{};
 return {id:root.id,channel,rarity,capacity:clamp(round(o.capacity??(cfg.capacity[rarity]||11)),1,100),personal:clamp(round(o.personal??(cfg.personal[rarity]||5)),1,100),priceRef:reference910(root),revision:cfg.revision};
}
export function stock910(c,stored,s,now=gameNow(),legacy=null){
 const p=plan910(c,s),slot=slot910(now),cfg=config910(s);
 if(stored?.slot===slot){return {...p,...stored,personal:p.personal,revision:p.revision,priceRef:stored.revision===p.revision?stored.priceRef:p.priceRef,delta:0};}
 const deficit=stored?Math.max(0,Math.min(p.capacity,stored.capacity-stored.remaining)):0;
 const reservations=Object.fromEntries(Object.entries(stored?.reservations||{}).filter(([,r])=>r.slot>=slot));
 const remaining=stored?p.capacity:legacy?Math.min(p.capacity,Math.max(0,legacy.remaining)):p.capacity;
 const rev=["Mercado","CarPass","VIP"].includes(p.channel)?round(deficit*p.priceRef*cfg.restockFee):0;
 return {...p,priceRef:stored?.revision===p.revision?stored.priceRef:p.priceRef,slot,remaining,reservations,restockUnits:deficit,restockRevenue:rev,delta:rev};
}
export const available910=(q,uid="")=>Math.max(0,q.remaining-Object.entries(q.reservations||{}).filter(([id,r])=>id!==uid&&r.slot===q.slot).length);
export const stockDoc910=(q,uid,now)=>({id:q.id,slot:q.slot,capacity:q.capacity,remaining:q.remaining,actor:uid,updatedAt:now,priceRef:q.priceRef,restockUnits:q.restockUnits||0,restockRevenue:q.restockRevenue||0,reservations:q.reservations||{},revision:q.revision,channel:q.channel,rarity:q.rarity,...(q.early911?{early911:q.early911}:{})});
export function hash910(x){let h=2166136261;for(const c of String(x))h=Math.imul(h^c.charCodeAt(0),16777619);return (h>>>0)/4294967295;}
let rotationMemo910=null;
export function rotation910(now=gameNow()){
 if(rotationMemo910?.slot===slot910(now))return rotationMemo910;
 const brands=[...new Set(cars.filter(c=>supplierChannel910(c)==="Mercado").map(c=>c.brand))].sort(),n=brands.length,slot=slot910(now);
 if(!n)return {promo:"",demand:"",discount:0,markup:0};
 const i=Math.floor(hash910("promo"+slot)*n)%n,j=(i+1+Math.floor(hash910("demand"+slot)*Math.max(1,n-1)))%n;
 return rotationMemo910={slot,promo:brands[i],demand:brands[j],discount:.05+.03*hash910("desc"+slot),markup:.06+.04*hash910("high"+slot)};
}
export function price910(s,c,q,now=gameNow()){
 const cfg=config910(s),p=plan910(c,s),range=p.channel==="CarPass"?cfg.passRange:p.channel==="VIP"?cfg.vipRange:cfg.marketRange;
 const interval=Math.floor(now/(cfg.priceMinutes*60000)),natural=range*(hash910(p.id+":"+interval)*2-1),scarcity=p.channel==="Mercado"&&q?.capacity?cfg.scarcity*(1-q.remaining/q.capacity):0;
 const rotation=cfg.features.rotation&&p.channel==="Mercado"?rotation910(now):null,promo=rotation?.promo===c.brand?-rotation.discount:rotation?.demand===c.brand?rotation.markup:0;
 const variation=clamp(natural+scarcity+promo,p.channel==="Mercado"?cfg.priceMin:-range,p.channel==="Mercado"?cfg.priceMax:range);
 const ref=reference910(c),value=Math.max(1,round(ref*(1+variation))),price=supplierPrice(s,{...c,price:value});
 return {price,reference:ref,value,variation,scarcity,promo};
}
export const playerTier910=s=>Math.floor((tier900(careerLevel(s)).min-1)/20);
const valueTier=c=>Math.floor((saleValueTier902(reference910(c)).min-1)/20);
export const pistonLimit910=s=>config910(s).pistonLimits[playerTier910(s)];
export const lotLimit910=(s,channel)=>channel==="VIP"?config910(s).vipLot[playerTier910(s)]:15;
export function affinity910(s,brand){return Math.min(100,Math.max(0,s.manufacturerAffinity910?.[brand]??(s.brandContracts71?.[brand]?25+25*Math.min(3,s.brandContracts71[brand].level||0):0)));}
export function addAffinity910(s,brand,points){if(!brand||!config910(s).features.affinity)return;s.manufacturerAffinity910??={};s.manufacturerAffinity910[brand]=clamp(affinity910(s,brand)+points,0,100);}
export function quote910(s,c,q,opts={},now=gameNow()){
 const cfg=config910(s),ch=supplierChannel910(c),p=price910(s,c,q,now),pistons=opts.payment==="pistons",batch=opts.lot===true,mode=opts.transport||"log",base=p.price||p.value;
 if(pistons&&!["Mercado","CarPass","VIP"].includes(ch))throw Error("Pistões indisponíveis nesta categoria.");
 if(mode!=="log"&&(ch!=="Mercado"||mode==="local"&&batch||mode==="own"&&!batch))throw Error("Transporte incompatível.");
 const t=valueTier(c)/4,old=deliveryQuote(c,base),discount=discount762(s,"log"),tier=playerTier910(s);
 let fee,channel=ch,duration=old.duration,roundTrip=false;
 if(ch==="Mercado"){
  if(mode==="local"){fee=0;roundTrip=true;channel="local910";}
  else if(mode==="own"){fee=round(base*(cfg.ownMin+(cfg.ownMax-cfg.ownMin)*t));roundTrip=true;channel="own";}
  else fee=round(base*(batch?cfg.marketLot:cfg.marketSingleMin+(cfg.marketSingleMax-cfg.marketSingleMin)*t));
 }else if(ch==="CarPass"){fee=round(old.fee*1.05*(1+cfg.passFreight));duration*=1.15*cfg.passTime;channel="CarPass910:"+c.brand;}
 else if(ch==="VIP"){fee=round(old.fee*1.15*(1+cfg.vipFreight));duration*=1.3*cfg.vipTime;channel="VIP910";}
 else {fee=round(old.fee*(ch==="Fragmentos"?1.1:ch==="Eventos"?1.2:1));duration*=ch==="Fragmentos"?1.2:ch==="Eventos"?1.5:1;}
 const agreement=mode==="log"&&cfg.features.supplyContracts&&(s.supplierContracts910||[]).find(x=>x.status==="active"&&x.channel===ch&&x.segment===c.segment&&x.endSlot>slot910(now)&&x.done<x.quantity);if(agreement)fee=agreement.fee;
 if(pistons){fee*=cfg.pistonFreight;duration*=cfg.pistonTime;}
 if(mode==="log"&&!agreement)fee*=1-discount;
 if(opts.express&&mode==="log"&&cfg.features.express){fee+=round(base*cfg.expressRate);duration*=.5;}
 if(!agreement&&batch&&cfg.features.affinity&&mode==="log"&&ch==="Mercado")fee*=1-cfg.affinityDiscount*affinity910(s,c.brand)/100;
 fee=Math.max(0,round(fee));duration=Math.max(1000,round(duration));
 const pistonBase=Math.ceil(p.price*cfg.pistonRate),vipDiscount=ch==="VIP"?cfg.vipPistonMin+(cfg.vipPistonMax-cfg.vipPistonMin)*hash910(plan910(c,s).id+slot910(now)):0,pistonCost=pistons?Math.ceil(pistonBase*(1-vipDiscount)):0;
 const cashPrice=pistons?0:p.price,license=licensing(c,cashPrice),bank=Math.round((cashPrice+fee)*cfg.bankFee*(1-discount762(s,"bank"))),insurance=opts.insurance&&batch&&mode==="own"&&cfg.features.insurance?round(base*cfg.insurance):0;
 const sample={modelId:c.id,cost:p.price||p.reference,detranYard766:{price:p.price||p.reference}};
 const procedures=[.001,.0015,.002,.001,...(["Fragmentos","Eventos"].includes(ch)?[cfg.legalization]:[])].reduce((n,r)=>n+Math.max(1,round(Math.max(100,p.reference*r)*(1-discount762(s,"detran")))),0),pickup=pickupQuote766(s,sample).fee,importFee=["Fragmentos","Eventos","CarPass","VIP"].includes(ch)?round(p.reference*.001):0;
 return {...p,ch,contract910:agreement?.id||"",fee,duration,channel,mode,roundTrip,pistonBase,pistonCost,vipDiscount,cashPrice,bank,insurance,license,detran:procedures+importFee,pickup,total:cashPrice+fee+license+bank+insurance,costAtYard:cashPrice+fee+license+bank+insurance+procedures+importFee+pickup,reference:p.reference,bookCost:cashPrice+fee+license+bank+insurance+pistonCost*5};
}
export function validate910(a,old={}){
 const d=config910({supplierConfig910:old}),out={...d,revision:(d.revision||0)+1};
 const numeric=Object.keys(DEFAULT910).filter(k=>typeof DEFAULT910[k]==="number"&&!["revision","catalogVersion"].includes(k));
 for(const k of numeric)if(a[k]!=null&&a[k]!==""){const n=Number(a[k]);if(!Number.isFinite(n)||n<0&&k!=="priceMin"||n>1000000)throw Error("Parâmetro inválido: "+k);out[k]=n;}
 for(const key of ["capacity","personal"])for(const r of Object.keys(d[key]))if(a[key+"-"+r]!=null){const n=Number(a[key+"-"+r]);if(!Number.isInteger(n)||n<1||n>100)throw Error("Limite inválido.");out[key][r]=n;}
 for(const key of ["pistonLimits","vipLot"])for(let i=0;i<5;i++)if(a[key+"-"+i]!=null){const n=Number(a[key+"-"+i]);if(!Number.isInteger(n)||n<1||n>50)throw Error("Limite inválido.");out[key][i]=n;}
 for(const k of Object.keys(d.features))if(a["feature-"+k]!=null)out.features[k]=a["feature-"+k]==="true"||a["feature-"+k]===true;
 if(a.enabled!=null)out.enabled=a.enabled==="true"||a.enabled===true;
 if(a.catalogVersion!=null){const n=Number(a.catalogVersion);if(!Number.isSafeInteger(n)||n<d.catalogVersion)throw Error("Versão não pode retroceder.");out.catalogVersion=n;}
 if(out.priceMinutes<1||out.priceMinutes>180||out.pistonRate>1||out.restockFee>1||out.earlyRate911<=0||out.earlyRate911>1||out.priceMin<=-1||out.vipPistonMax<out.vipPistonMin||out.vipPistonMax>1||out.damageChance>1||out.damageMax>100||out.damageMax<out.damageMin||out.passTime<=0||out.vipTime<=0||out.pistonTime<=0||out.marketSingleMax<out.marketSingleMin||out.ownMax<out.ownMin||out.priceMax<out.priceMin)throw Error("Configuração incoerente.");
 return out;
}
