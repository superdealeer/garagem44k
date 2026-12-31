import {releaseAt,auctionNPCAllowed} from "../../season.js";
import {eventOnly} from "../../admin-events.js";
import {variantLocked} from "../../variants.js";
const DAY=86400000,OFFSET=10800000,MIN=60000;
const PREMIUM_BRANDS762=new Set(["ferrari","lamborghini","porsche","bugatti","pagani","koenigsegg","mclaren","aston martin","bentley","rolls-royce","lotus","maserati"]);
export const restrictedAuction=(c,now=Date.now())=>!c||eventOnly(c)||["CarPass","VIP","Fragmentos","Supercoleção","Em breve"].includes(c.category)||PREMIUM_BRANDS762.has(String(c.brand||"").toLowerCase())||/supercar|superesport|hipercar|hypercar|protótipo de corrida|fórmula 1/i.test([c.segment,c.collection,c.category,...(c.categories||[])].join(" "))||(/garagem\s*44k/i.test(c.collection||"")&&(!releaseAt(c)||now<releaseAt(c)+60*DAY));
export const AUCTION_WINDOWS762=[[480,690],[810,1080]];
export function auctionWindow762(now=Date.now()){
 const minute=(Math.floor((now-OFFSET)/MIN)%1440+1440)%1440,dayStart=auctionDay(now)*DAY+OFFSET;
 const window=AUCTION_WINDOWS762.find(([a,b])=>minute>=a&&minute<b);
 const next=window?dayStart+window[1]*MIN:dayStart+(AUCTION_WINDOWS762.find(([a])=>a>minute)?.[0]??1920)*MIN;
 return {open:!!window,next};
}
export function requireAuctionWindow762(now=Date.now(),duration=0){const w=auctionWindow762(now);if(!w.open||now+duration>w.next)throw Error("Leilão funciona das 08h às 11h30 e das 13h30 às 18h (Brasília).");return w;}

const hash=s=>{let h=2166136261;for(const x of String(s))h=Math.imul(h^x.charCodeAt(0),16777619);return h>>>0;};
export const auctionDay=now=>Math.floor((now-OFFSET)/DAY);
export function houseSchedule(cars,now=Date.now()){
 const day=auctionDay(now),start=day*DAY+OFFSET,byBrand=new Map();
 for(const c of cars.filter(c=>!restrictedAuction(c,start)&&!variantLocked(c)&&releaseAt(c)<=start&&auctionNPCAllowed(c,start))){const a=byBrand.get(c.brand)||[];a.push(c);byBrand.set(c.brand,a);}
 const brands=[...byBrand.keys()].sort((a,b)=>hash(day+a)-hash(day+b)||a.localeCompare(b)),out=[];
 const slots=AUCTION_WINDOWS762.flatMap(([a,b])=>Array.from({length:Math.floor((b-a)/10)},(_,i)=>a+i*10));
 const make=(c,at,i)=>{const base=Math.max(1,c.editableBasePrice||c.basePrice||c.price),price=Math.round(base*.8),end=at+10*MIN,npcCeiling=Math.round(base*(0.9+(hash(c.id+day)%65)/100));return {id:"house73-"+day+"-"+i,uid:"house44k",name:"Garagem 44K",kind:"auction",house73:true,modelId:c.id,at,end,price,basePrice:base,npcCeiling,status:"open",bidCount:0,vehicle:{id:"house73-"+day+"-"+i,modelId:c.id,condition:100,cleanliness:100,cost:base,acquired:at},isSuper:false};};
 const batches=Math.max(1,Math.ceil(brands.length/3));
 brands.forEach((brand,i)=>{const models=byBrand.get(brand).sort((a,b)=>a.id.localeCompare(b.id)),slot=Math.floor(i/3),slotIndex=Math.floor(slot*slots.length/batches);out.push(make(models[hash(day+":"+brand)%models.length],start+slots[slotIndex]*MIN,i));});
 return out.sort((a,b)=>a.at-b.at||a.id.localeCompare(b.id));
}
export function npcHistory(l,now=Date.now()){return Array.from({length:5},(_,i)=>({name:["Aurora Motors","Pátio Imperial","Vértice Collection","Riviera Automóveis"][hash(l.id+":"+i)%4]+" · NPC",at:l.at+Math.floor((i+1)*(l.end-l.at)/6),amount:Math.round(l.basePrice*(l.isSuper?1:.8)+(l.npcCeiling-l.basePrice*(l.isSuper?1:.8))*(i+1)/5)})).filter(b=>b.at<=now);}
export function houseStanding(l,now=Date.now()){const history=npcHistory(l,now),npc=history.at(-1),human=!!l.leader&&(!npc||l.price>=npc.amount),price=Math.max(l.price,npc?.amount||0);return {price,leader:human?l.leader:npc?"npc":null,name:human?l.leaderName:npc?.name||"Sem lances",next:!human&&!npc&&!l.leader?price:price+Math.max(100,Math.round(price*.035)),history:[...(l.bidHistory||[]),...history].sort((a,b)=>b.at-a.at)};}
export const housePlayerWins=l=>!!l.leader&&l.price>=l.npcCeiling;
export const activePlayerListing=s=>(s.auctions||[]).some(a=>!a.settled&&a.seller==="player")||(s.sharedReservations||[]).some(r=>r.kind==="listing"&&r.channel==="auction");
// One shareholder-only car per hour, ten-minute bidding window. Distinct
// deterministic ID/pool; never appears in the ordinary supplier/auction list.
export function shareholderSchedule767(cars,now=Date.now()){
 const day=auctionDay(now),start=day*DAY+OFFSET,hour=Math.floor((now-start)/3600000),eligible=cars.filter(c=>["CarPass","VIP"].includes(c.category)&&!eventOnly(c)&&!variantLocked(c)&&releaseAt(c)<=now&&!c.variantOf).sort((a,b)=>a.id.localeCompare(b.id));
 if(!eligible.length)return [];
 const c=eligible[hash("shareholder:"+day+":"+hour)%eligible.length],base=Math.max(1,c.editableBasePrice||c.basePrice||c.price),at=start+hour*3600000,id="house73-"+day+"-"+(1000+hour);
 return [{id,uid:"house44k",name:"Casa de Leilões · Acionistas",kind:"auction",house73:true,shareholder767:true,modelId:c.id,at,end:at+10*MIN,price:Math.round(base*.8),basePrice:base,npcCeiling:Math.round(base*(.85+hash(c.id+hour)%35/100)),status:"open",bidCount:0,vehicle:{id,modelId:c.id,condition:100,cleanliness:100,cost:base,acquired:at},isSuper:false}];
}
