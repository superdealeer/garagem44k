import {gameNow} from "../../server-clock806.js";
import {cars,getItem} from "../../catalog.js";
// Shared virtual-credit lottery. Draw resolution is performed by an authorized
// administrator; Firestore Spark cannot supply a trusted unattended random source.
import {ownership762,noteService762} from "./exchange762.js";
const H=3600000,D=24*H,OFFSET=3*H;
export const LOTTERIES767=Object.freeze({
 cash:{name:"Sorteio de Caixa / Pistões",base:5000000,price:50000,cap:5,hours:[0,8,16],numbers:true},
 auction:{name:"Sorteio da Casa de Leilões",base:0,price:20000,cap:10,hours:[12]},
 vehicle:{name:"Sorteio de Veículo Exclusivo",base:0,price:50000,cap:5,hours:[20]}
});
export const day767=now=>Math.floor((now-OFFSET)/D);
export function drawWindow767(type,now=gameNow()){
 const config=LOTTERIES767[type];if(!config)throw Error("Sorteio inexistente.");
 const day=day767(now),midnight=day*D+OFFSET,ends=[...config.hours.map(h=>midnight+h*H),midnight+D+config.hours[0]*H],end=ends.find(t=>t>now);
 const previous=[...config.hours.map(h=>midnight-D+h*H),...ends].filter(t=>t<end).at(-1);
 return {type,id:type+"-"+end,start:previous,end,previous:type+"-"+previous};
}
export const drawById767=(id)=>{const [type,end]=String(id).split("-");const n=Number(end);const w=drawWindow767(type,n-1);if(w.id!==id)throw Error("Rodada inválida.");return w;};
export const DRAW_SPACE767=27405; // C(30,4)
export function numbers767(index){let n=index,out=[];for(let a=1;a<28;a++)for(let b=a+1;b<29;b++)for(let c=b+1;c<30;c++)for(let d=c+1;d<=30;d++){if(!n--)return [a,b,c,d];}return [];}
export function random767(max){if(!Number.isSafeInteger(max)||max<=0||max>4294967296)throw Error("Faixa inválida.");const a=new Uint32Array(1),bound=Math.floor(4294967296/max)*max;do{globalThis.crypto.getRandomValues(a);}while(a[0]>=bound);return a[0]%max;}
export function lotteryVehicle767(end){const pool=cars.filter(c=>c.category==="CarPass"&&!c.variantOf&&(!c.releaseAt||c.releaseAt<=end)).sort((a,b)=>a.id.localeCompare(b.id));return pool[Math.floor(end/86400000)%Math.max(1,pool.length)]?.id||"";}
export function newDraw767(w,carry=0){return {...w,prizeCarId:w.type==="vehicle"?lotteryVehicle767(w.end):"",status:"open",entries:{},sold:0,paid:0,carry,claimed:false,winner:"",winnerName:"",result:-1,prize:0,carId:"",npc:false,closedAt:0};}
export const lotteryPool767=(draw)=>LOTTERIES767[draw.type].base+draw.carry+Math.floor(draw.paid*.7);
export function lotteryBuy767(draw,s,uid,free=false,now=gameNow(),random=random767){
 const c=LOTTERIES767[draw.type],entry=draw.entries[uid]||{tickets:[],free:0,name:String(s.name||"Jogador").slice(0,50)};
 if(draw.status!=="open"||now<draw.start||now>=draw.end)throw Error("Inscrições encerradas.");
 if(entry.tickets.length>=c.cap)throw Error("Limite de bilhetes desta conta.");
 if(!draw.entries[uid]&&Object.keys(draw.entries).length>=500)throw Error("Rodada lotada.");
 if(draw.type==="vehicle"&&(s.lastSaleDay767!==day767(now)||!s.salesOnDay767))throw Error("Realize uma venda no dia para participar.");
 if(free&&(ownership762(s,"bank",now)!==100||entry.free))throw Error("Bilhete gratuito indisponível.");
 const price=free?0:c.price;if(s.cash<price)throw Error("Saldo insuficiente.");
 const code=random(DRAW_SPACE767);if(!Number.isInteger(code)||code<0||code>=DRAW_SPACE767)throw Error("Bilhete inválido.");
 s.cash-=price;draw.paid+=price;draw.sold++;entry.tickets.push(code);if(free)entry.free=1;draw.entries[uid]=entry;
 noteService762(s,"bank",Math.floor(price*.1),now);s.lottery767Tickets??={};s.lottery767Tickets[draw.id]=true;return {ticket:code,price};
}
// A single transaction issues up to the permitted ticket count. Free tickets
// stay isolated; quantities are bounded before any cash or entries are changed.
export function lotteryBuyBatch801(draw,s,uid,quantity=1,free=false,now=gameNow(),random=random767){
 const config=LOTTERIES767[draw.type],requested=Number(quantity);
 if(!Number.isSafeInteger(requested)||requested<1||requested>config.cap||free&&requested!==1)throw Error("Quantidade de bilhetes inválida.");
 const remaining=config.cap-(draw.entries[uid]?.tickets.length||0);
 const count=Math.min(requested,remaining,free?1:Math.floor(s.cash/config.price));
 if(count<=0){lotteryBuy767(draw,s,uid,free,now,random);throw Error("Bilhetes indisponíveis.");}
 const results=[];
 for(let i=0;i<count;i++)results.push(lotteryBuy767(draw,s,uid,free,now,random));
 return {count,requested,tickets:results.map(r=>r.ticket),ticket:results[0].ticket,price:results.reduce((total,r)=>total+r.price,0)};
}
export function resolveDraw767(draw,now=gameNow(),{random=random767,carId="",auctionFund=0}={}){
 if(draw.status!=="open"||now<draw.end)throw Error("Rodada ainda aberta ou resolvida.");
 const c=LOTTERIES767[draw.type],entries=Object.entries(draw.entries).flatMap(([uid,e])=>e.tickets.map(code=>({uid,name:e.name,code}))),pool=lotteryPool767(draw)+(draw.type==="auction"?Math.max(0,auctionFund):0);
 // NPCs compete but do not create revenue. Their prize is retired from the economy.
 const npcs=entries.length?Array.from({length:30},(_,i)=>({uid:"",name:"NPC "+(i+1),code:random(DRAW_SPACE767)})):[];
 const all=[...entries,...npcs],result=random(DRAW_SPACE767),candidates=c.numbers?all.filter(t=>t.code===result):all,win=candidates.length?candidates[random(candidates.length)]:null;
 Object.assign(draw,{status:"closed",closedAt:now,result,winner:win?.uid||"",winnerName:win?.name||"",npc:!!win&&!win.uid,prize:win&&draw.type!=="vehicle"?pool:0,carId:win&&draw.type==="vehicle"?(draw.prizeCarId||carId):"",rollover:win||draw.type==="vehicle"?0:pool,claimed:!win||!win.uid});
 return draw;
}
export function lotteryClaim767(draw,s,uid,grant,now=gameNow()){
 if(draw.status!=="closed"||draw.claimed||draw.winner!==uid)throw Error("Prêmio indisponível ou já resgatado.");
 if(draw.carId){grant(s,draw.carId,now);}else{s.cash+=draw.prize;}
 draw.claimed=true;delete s.lottery767Tickets?.[draw.id];return {cash:draw.prize,carId:draw.carId};
}
