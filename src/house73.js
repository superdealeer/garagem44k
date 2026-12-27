import {releaseAt,auctionNPCAllowed} from "./season.js";
import {eventOnly} from "./admin-events.js";
import {variantLocked} from "./variants.js";
const DAY=86400000,OFFSET=10800000,MIN=60000;
export const restrictedAuction=c=>!c||eventOnly(c)||["CarPass","VIP","Fragmentos","Supercoleção"].includes(c.category);
const hash=s=>{let h=2166136261;for(const x of String(s))h=Math.imul(h^x.charCodeAt(0),16777619);return h>>>0;};
export const auctionDay=now=>Math.floor((now-OFFSET)/DAY);
export function houseSchedule(cars,now=Date.now()){
 const day=auctionDay(now),start=day*DAY+OFFSET,byBrand=new Map();
 for(const c of cars.filter(c=>!restrictedAuction(c)&&!variantLocked(c)&&releaseAt(c)<=start&&auctionNPCAllowed(c,start))){const a=byBrand.get(c.brand)||[];a.push(c);byBrand.set(c.brand,a);}
 const brands=[...byBrand.keys()].sort((a,b)=>hash(day+a)-hash(day+b)||a.localeCompare(b)),supers=cars.filter(c=>c.category==="Supercoleção"&&!c.variantOf&&releaseAt(c)<=start&&!variantLocked(c)).sort((a,b)=>releaseAt(a)-releaseAt(b)),out=[];
 const make=(c,at,i,isSuper)=>{const base=Math.max(1,c.editableBasePrice||c.basePrice||c.price),price=Math.round(base*(isSuper?1:.8)),end=at+10*MIN,npcCeiling=Math.round(base*(isSuper?1.8+(hash(c.id+day)%120)/100:0.9+(hash(c.id+day)%65)/100));return {id:"house73-"+day+"-"+i,uid:"house44k",name:"Garagem 44K",kind:"auction",house73:true,modelId:c.id,at,end,price,basePrice:base,npcCeiling,status:"open",bidCount:0,vehicle:{id:"house73-"+day+"-"+i,modelId:c.id,condition:100,cleanliness:100,cost:base,acquired:at},isSuper};};
 const batches=Math.max(1,Math.ceil(brands.length/3)),spacing=Math.max(1,Math.floor(144/batches));
 brands.forEach((brand,i)=>{const models=byBrand.get(brand).sort((a,b)=>a.id.localeCompare(b.id)),slot=Math.floor(i/3);out.push(make(models[hash(day+":"+brand)%models.length],start+(slot*spacing+hash(day+"slot"+slot)%spacing)*10*MIN,i,false));});
 if(supers.length){const idx=((day-auctionDay(Date.parse("2026-12-27T00:00:00-03:00")))%supers.length+supers.length)%supers.length;out.push(make(supers[idx],start+15*60*MIN,"super",true));}
 return out.sort((a,b)=>a.at-b.at||a.id.localeCompare(b.id));
}
export function npcHistory(l,now=Date.now()){return Array.from({length:5},(_,i)=>({name:["Aurora Motors","Pátio Imperial","Vértice Collection","Riviera Automóveis"][hash(l.id+":"+i)%4]+" · NPC",at:l.at+Math.floor((i+1)*(l.end-l.at)/6),amount:Math.round(l.basePrice*(l.isSuper?1:.8)+(l.npcCeiling-l.basePrice*(l.isSuper?1:.8))*(i+1)/5)})).filter(b=>b.at<=now);}
export function houseStanding(l,now=Date.now()){const history=npcHistory(l,now),npc=history.at(-1),human=!!l.leader&&(!npc||l.price>=npc.amount),price=Math.max(l.price,npc?.amount||0);return {price,leader:human?l.leader:npc?"npc":null,name:human?l.leaderName:npc?.name||"Sem lances",next:!human&&!npc&&!l.leader?price:price+Math.max(100,Math.round(price*.035)),history:[...(l.bidHistory||[]),...history].sort((a,b)=>b.at-a.at)};}
export const housePlayerWins=l=>!!l.leader&&l.price>=l.npcCeiling;
export const activePlayerListing=s=>(s.auctions||[]).some(a=>!a.settled&&a.seller==="player")||(s.sharedReservations||[]).some(r=>r.kind==="listing"&&r.channel==="auction");
