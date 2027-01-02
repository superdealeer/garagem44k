import {gameNow} from "../../server-clock806.js";
import {collectionsFor} from "../../vehicle-taxonomy804.js";
import {releaseAt,auctionNPCAllowed} from "../../season.js";
import {eventOnly} from "../../admin-events.js";
import {variantLocked} from "../../variants.js";
const DAY=86400000,OFFSET=10800000,MIN=60000;
const PREMIUM_BRANDS762=new Set(["ferrari","lamborghini","porsche","bugatti","pagani","koenigsegg","mclaren","aston martin","bentley","rolls-royce","lotus","maserati"]);
export const restrictedAuction=(c,now=gameNow())=>!c||eventOnly(c)||["CarPass","VIP","Fragmentos","Supercoleção","Em breve"].includes(c.category)||PREMIUM_BRANDS762.has(String(c.brand||"").toLowerCase())||/supercar|superesport|hipercar|hypercar|protótipo de corrida|fórmula 1/i.test([c.segment,c.bodyDetail,c.category,...collectionsFor(c)].join(" "))||(collectionsFor(c).some(v=>/garagem\s*44k/i.test(v))&&(!releaseAt(c)||now<releaseAt(c)+60*DAY));
export const AUCTION_WINDOWS762=[[480,690],[810,1080]];
export const auctionTime769=n=>String(Math.floor(n/60)).padStart(2,"0")+":"+String(n%60).padStart(2,"0");
export function auctionScheduleConfig769(config,now=gameNow()){
 const cfg=config&&now<config.effectiveAt?config.previous:config;
 const windows=Array.isArray(cfg?.windows)?cfg.windows.map(x=>[x.start,x.end]):AUCTION_WINDOWS762;
 if(windows.length!==2||windows.some(([a,b])=>!Number.isInteger(a)||!Number.isInteger(b)||a<0||b>1440||b-a<10)||windows[0][1]>windows[1][0])return {windows:AUCTION_WINDOWS762,revision:0,effectiveAt:0};
 return {windows,revision:cfg?.revision||0,effectiveAt:cfg?.effectiveAt||0};
}
export function editAuctionSchedule769(old,args,now=gameNow()){
 const minutes=v=>{if(!/^([01]\d|2[0-3]):[0-5]\d$/.test(String(v)))throw Error("Horario inválido (HH:MM).");const [h,m]=v.split(":").map(Number);return h*60+m;};
 const windows=args.mode==="default"?AUCTION_WINDOWS762:[[minutes(args.start0),minutes(args.end0)],[minutes(args.start1),minutes(args.end1)]];
 if(windows.some(([a,b])=>b-a<10||a%10||b%10)||windows[0][1]>windows[1][0])throw Error("As janelas devem ter no mínimo 10 minutos, sem sobreposição e em intervalos de 10 minutos.");
 const active=auctionScheduleConfig769(old,now),encode=x=>x.map(([start,end])=>({start,end}));
 return {windows:encode(windows),revision:Math.max(old?.revision||0,active.revision)+1,effectiveAt:Math.ceil((now+1)/(10*MIN))*10*MIN,previous:{windows:encode(active.windows),revision:active.revision,effectiveAt:active.effectiveAt}};
}
export function auctionWindow762(now=gameNow(),config){
 const {windows}=auctionScheduleConfig769(config,now),minute=(Math.floor((now-OFFSET)/MIN)%1440+1440)%1440,dayStart=auctionDay(now)*DAY+OFFSET;
 const window=windows.find(([a,b])=>minute>=a&&minute<b);
 const next=window?dayStart+window[1]*MIN:dayStart+(windows.find(([a])=>a>minute)?.[0]??1440+windows[0][0])*MIN;
 return {open:!!window,next};
}
export function requireAuctionWindow762(now=gameNow(),duration=0,config){const w=auctionWindow762(now,config);if(!w.open||now+duration>w.next)throw Error("Leilão funciona "+auctionScheduleConfig769(config,now).windows.map(([a,b])=>auctionTime769(a)+"–"+auctionTime769(b)).join(" e ")+" (Brasília).");return w;}

const hash=s=>{let h=2166136261;for(const x of String(s))h=Math.imul(h^x.charCodeAt(0),16777619);return h>>>0;};
export const auctionDay=now=>Math.floor((now-OFFSET)/DAY);
export function houseSchedule(cars,now=gameNow(),config){
 const day=auctionDay(now),start=day*DAY+OFFSET,byBrand=new Map();
 for(const c of cars.filter(c=>!restrictedAuction(c,start)&&!variantLocked(c)&&releaseAt(c)<=start&&auctionNPCAllowed(c,start))){const a=byBrand.get(c.brand)||[];a.push(c);byBrand.set(c.brand,a);}
 const brands=[...byBrand.keys()].sort((a,b)=>hash(day+a)-hash(day+b)||a.localeCompare(b)),out=[];
 const schedule=auctionScheduleConfig769(config,now),slots=schedule.windows.flatMap(([a,b])=>Array.from({length:Math.floor((b-a)/10)},(_,i)=>a+i*10));
 const make=(c,at,i)=>{if(schedule.revision)i+=schedule.revision*10000;const base=Math.max(1,c.editableBasePrice||c.basePrice||c.price),price=Math.round(base*.8),end=at+10*MIN,npcCeiling=Math.round(base*(0.9+(hash(c.id+day)%65)/100));return {id:"house73-"+day+"-"+i,uid:"house44k",name:"Garagem 44K",kind:"auction",house73:true,modelId:c.id,at,end,price,basePrice:base,npcCeiling,status:"open",bidCount:0,vehicle:{id:"house73-"+day+"-"+i,modelId:c.id,condition:100,cleanliness:100,cost:base,acquired:at},isSuper:false};};
 const batches=Math.max(1,Math.ceil(brands.length/3));
 brands.forEach((brand,i)=>{const models=byBrand.get(brand).sort((a,b)=>a.id.localeCompare(b.id)),slot=Math.floor(i/3),slotIndex=Math.floor(slot*slots.length/batches);out.push(make(models[hash(day+":"+brand)%models.length],start+slots[slotIndex]*MIN,i));});
 return out.filter(l=>l.at>=schedule.effectiveAt).sort((a,b)=>a.at-b.at||a.id.localeCompare(b.id));
}
export function npcHistory(l,now=gameNow()){return Array.from({length:5},(_,i)=>({name:["Aurora Motors","Pátio Imperial","Vértice Collection","Riviera Automóveis"][hash(l.id+":"+i)%4]+" · NPC",at:l.at+Math.floor((i+1)*(l.end-l.at)/6),amount:Math.round(l.basePrice*(l.isSuper?1:.8)+(l.npcCeiling-l.basePrice*(l.isSuper?1:.8))*(i+1)/5)})).filter(b=>b.at<=now);}
export function houseStanding(l,now=gameNow()){const history=npcHistory(l,now),npc=history.at(-1),human=!!l.leader&&(!npc||l.price>=npc.amount),price=Math.max(l.price,npc?.amount||0);return {price,leader:human?l.leader:npc?"npc":null,name:human?l.leaderName:npc?.name||"Sem lances",next:!human&&!npc&&!l.leader?price:price+Math.max(100,Math.round(price*.035)),history:[...(l.bidHistory||[]),...history].sort((a,b)=>b.at-a.at)};}
export const housePlayerWins=l=>!!l.leader&&l.price>=l.npcCeiling;
export const activePlayerListing=s=>(s.auctions||[]).some(a=>!a.settled&&a.seller==="player")||(s.sharedReservations||[]).some(r=>r.kind==="listing"&&r.channel==="auction");
// One shareholder-only car per hour, ten-minute bidding window. Distinct
// deterministic ID/pool; never appears in the ordinary supplier/auction list.
export function shareholderSchedule767(cars,now=gameNow()){
 const day=auctionDay(now),start=day*DAY+OFFSET,hour=Math.floor((now-start)/3600000),eligible=cars.filter(c=>["CarPass","VIP"].includes(c.category)&&!eventOnly(c)&&!variantLocked(c)&&releaseAt(c)<=now&&!c.variantOf).sort((a,b)=>a.id.localeCompare(b.id));
 if(!eligible.length)return [];
 const c=eligible[hash("shareholder:"+day+":"+hour)%eligible.length],base=Math.max(1,c.editableBasePrice||c.basePrice||c.price),at=start+hour*3600000,id="house73-"+day+"-"+(1000+hour);
 return [{id,uid:"house44k",name:"Casa de Leilões · Acionistas",kind:"auction",house73:true,shareholder767:true,modelId:c.id,at,end:at+10*MIN,price:Math.round(base*.8),basePrice:base,npcCeiling:Math.round(base*(.85+hash(c.id+hour)%35/100)),status:"open",bidCount:0,vehicle:{id,modelId:c.id,condition:100,cleanliness:100,cost:base,acquired:at},isSuper:false}];
}
