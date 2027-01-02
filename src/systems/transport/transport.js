import {addAffinity910,config910} from "../suppliers/policy910.js";
import {gameNow} from "../../server-clock806.js";
import {truckSeats762,truckQueue762} from "../../progression762.js";
/* A frota normal tem dois lugares; a exclusiva da fabricante tem cinco.
   Datas absolutas e veículos em custódia persistem no mesmo save do jogador.
   Depois da entrega o caminhão volta vazio antes de iniciar a próxima viagem. */
import {manufacturerDelivery760} from "../../contracts71.js";
import {licensing} from "../../vehicle-groups.js";
import {requiredLevel} from "../../season.js";
import {getItem} from "../../catalog.js";
import {discount762,noteService762,logSeats767,logDuration767} from "../../exchange762.js";
// A frota própria é independente das cinco rotas de fornecedores.
export const LOG_CHANNELS804=Object.freeze({Mercado:{seats:5,time:1,fee:1},Fragmentos:{seats:3,time:1.2,fee:1.1},CarPass:{seats:4,time:1.15,fee:1.05},VIP:{seats:3,time:1.3,fee:1.15},Eventos:{seats:2,time:1.5,fee:1.2}});
export const logChannel804=(c,source="")=>source==="CarPass"||source==="VIP"?source:source==="Temporada Março"||c.category==="Exclusivo de eventos"||source==="Lançamento"?"Eventos":LOG_CHANNELS804[c.category]?c.category:"Mercado";
const route804=x=>x.channel804||(x.manufacturer?"manufacturer:"+x.manufacturer:x.market?"Mercado":"own");
export const routeSeats804=(s,channel,now=gameNow())=>channel==="local910"?1:channel==="VIP910"?50:channel.startsWith("CarPass910:")?5+logSeats767(s,now):LOG_CHANNELS804[channel]?LOG_CHANNELS804[channel].seats+logSeats767(s,now):channel.startsWith("manufacturer:")?5:currentTruckSeats767(s,now);
export const routeCount804=(s,channel)=>activeCargo(s).filter(x=>route804(x)===channel).length;
export const routeLimit804=(s,channel,now=gameNow())=>channel==="local910"?1:routeSeats804(s,channel,now)*3;
export const SPECIAL_DELIVERY=["VIP","CarPass","Fragmentos","Leilão","Supercoleção","Em breve","Exclusivo de eventos"];
export const requiresDelivery=c=>!!c&&SPECIAL_DELIVERY.includes(c.category);
export const AUCTION_RATE=.05;
export const auctionFee=price=>Math.round(price*AUCTION_RATE);
export function deliveryQuote(c,price=c.price){
 const value=Math.max(0,Number(price)||0);
 const minutes=Math.min(300,Math.max(10,Math.ceil(10+290*Math.pow(Math.max(0,Math.min(1,(value-85000)/(125000000-85000))),.53))));
 return {fee:Math.max(450,Math.round(value*(value>=1500000?.022:value>=450000?.014:.009))),duration:minutes*60000};
}
export function supplierDelivery760(s,c,price=c.price){
 if(s.tutorialComplete&&s.ownerUid){const q=deliveryQuote(c,price||c.price),channel804=logChannel804(c),config=LOG_CHANNELS804[channel804];return {...q,fee:manufacturerDelivery760(s,c)?0:Math.round(q.fee*config.fee),duration:Math.round(q.duration*config.time),market:true,toDetran:true,capacity:routeSeats804(s,channel804),channel804};}
 if(manufacturerDelivery760(s,c))return {...deliveryQuote(c),fee:0,duration:Math.round(deliveryQuote(c).duration*.75),manufacturer:c.brand,capacity:5};
 return requiresDelivery(c)?{...deliveryQuote(c),capacity:currentTruckSeats767(s)}:s.tutorialComplete&&s.ownerUid?{fee:0,duration:90000,market:true,capacity:5}:null;
}
export function auctionQuote(c,price){const freight=deliveryQuote(c,price);return {...freight,auction:auctionFee(price),license:licensing(c,price),total:price+auctionFee(price)+freight.fee+licensing(c,price)};}
export const activeCargo=s=>(s.transportTrips||[]).flatMap(t=>t.delivered?[]:t.cargo);
export const inTransit=s=>[...activeCargo(s),...(s.deliveryEntitlements||[])];
export const queueCount=s=>activeCargo(s).length;
export const currentTruckSeats767=(s,now=gameNow())=>truckSeats762(s.purchases||0)+logSeats767(s,now);
export const queueLimit762=s=>currentTruckSeats767(s)*3;
export const transitCount=s=>inTransit(s).length;
export const transportDue=(s,now)=> (s.transportTrips||[]).some(t=>!t.delivered&&t.arrival<=now||t.delivered&&t.returnAt<=now)||(s.deliveryEntitlements||[]).some(x=>(x.earliestStart||x.queuedAt806||0)<=now&&routeCount804(s,route804(x))<routeLimit804(s,route804(x),now));
export function advanceTransport(s,now=gameNow()){
 s.transportTrips??=[];s.transportHistory??=[];let count=0;
 if(!s.transportTrips.length&&!s.deliveryEntitlements?.length)return 0;
 // Replay historical arrivals, returns and releases in chronological order.
 // An entitlement becomes schedulable when a previous cargo frees its slot,
 // not when a player finally signs in.
 let cursor=Math.min(now,s.transportAdvanced806??s.lastTick??now);
 for(let iterations=0;iterations<10000;iterations++){
  for(const t of s.transportTrips){
   if(!t.delivered&&t.arrival<=cursor){
    for(const x of t.cargo){
     if(!s.inventory.some(u=>u.id===x.unit.id)){const arrival={...x.unit,acquired:t.arrival,wearAt:t.arrival};if(x.toDetran)arrival.detranYard766={arrivedAt:t.arrival,price:x.price,firstFreight:x.fee};if(x.pickup)delete arrival.detranYard766;s.inventory.push(arrival);if(x.toDetran&&arrival.supplierOrigin910)addAffinity910(s,getItem(arrival.modelId)?.brand,config910(s).affinityArrival);if(!x.toDetran)(s.deliveryUnread??=[]).push(x.unit.id);count++;}
     s.transportHistory.unshift({id:x.unit.id,modelId:x.unit.modelId,at:t.arrival,source:x.source,fee:x.fee,destination:x.toDetran?"Detran":"Garagem"});
    }
    t.delivered=true;
   }
  }
  s.transportTrips=s.transportTrips.filter(t=>t.returnAt>cursor);
  if(s.deliveryEntitlements?.length){const pending=[];for(const x of s.deliveryEntitlements){const route=route804(x);if(Math.max(x.earliestStart||0,x.queuedAt806||0)<=cursor&&routeCount804(s,route)<routeLimit804(s,route,cursor))schedule(s,x,getCarDuration(x),cursor);else pending.push(x);}s.deliveryEntitlements=pending;}
  if(cursor>=now)break;
  const deadlines=[...s.transportTrips.map(t=>t.delivered?t.returnAt:t.arrival),...(s.deliveryEntitlements||[]).map(x=>Math.max(x.earliestStart||0,x.queuedAt806||0))].filter(t=>t>cursor);
  cursor=Math.min(now,...deadlines);
 }
 s.transportAdvanced806=Math.max(s.transportAdvanced806||0,cursor);
 s.transportHistory=s.transportHistory.slice(0,40);return count;
}
const getCarDuration=x=>x.duration;
export function enqueueDelivery(s,unit,c,{source="Compra especial",price=c.price,fee=0,now=gameNow(),grant=false,manufacturer="",market=false,toDetran=false,pickup=false,channel804="",earliestStart=0,duration910=0}={}){
 advanceTransport(s,now);const duration=duration910?Math.max(1000,Math.round(duration910*logDuration767(s,now))):market&&!toDetran?90000:Math.round(deliveryQuote(c,price).duration*(pickup?.5:manufacturer?.75:1)*(LOG_CHANNELS804[channel804]?.time||1)*(s.freightFactor751||1)*logDuration767(s,now));
 if(s.inventory.some(u=>u.id===unit.id)||inTransit(s).some(x=>x.unit.id===unit.id))throw Error("Unidade já registrada.");
 const cargo={unit,source,fee,duration,toDetran,pickup,price,queuedAt806:now,...(channel804?{channel804}:{}),...(earliestStart?{earliestStart}:{}),...(manufacturer?{manufacturer}: {}),...(market?{market:true}:{})};
 const route=route804(cargo);
 if(!s.transportTrips.length&&!s.deliveryEntitlements?.length)s.transportAdvanced806=now;
 if(earliestStart>now){(s.deliveryEntitlements??=[]).push(cargo);return {deferred:true,preorder:true};}
 if(routeCount804(s,route)>=routeLimit804(s,route,now)){if(!grant)throw Error("Fila da cegonha cheia. Aguarde a próxima entrega.");(s.deliveryEntitlements??=[]).push(cargo);return {deferred:true};}
 return schedule(s,cargo,duration,now);
}
function schedule(s,cargo,duration,now){
 const unit=cargo.unit;
 const manufacturer=cargo.manufacturer||"",market=!!cargo.market,route=route804(cargo),capacity=routeSeats804(s,route,now);
 const last=s.transportTrips.filter(t=>route804(t)===route).at(-1);
 // Janela de carregamento de 15 segundos. Após a partida não altera a rota.
 if(last&&!last.delivered&&now<last.start&&last.start>=(cargo.earliestStart||0)&&!!last.cargo[0]?.toDetran===!!cargo.toDetran&&!!last.cargo[0]?.pickup===!!cargo.pickup&&last.cargo.length<(last.capacity||2)&&(manufacturer||market||!(s.branchTruckBusyUntil750>last.returnAt))){
  last.cargo.push(cargo);
  const d=Math.max(...last.cargo.map(x=>x.duration));last.arrival=last.start+d;last.returnAt=last.arrival+d;
  return last;
 }
 const start=Math.max(now+15000,cargo.earliestStart||0,last?.returnAt||0,...(manufacturer||market?[]:[s.branchTruckBusyUntil750||0,...(s.empire?.exhibitions||[]).map(x=>x.returnAt)]));
 const trip={id:unit.id,start,arrival:start+duration,returnAt:start+duration*2,cargo:[cargo],delivered:false,capacity,...(cargo.channel804?{channel804:cargo.channel804}:{}),...(manufacturer?{manufacturer}:{}),...(market?{market:true}:{})};
 s.transportTrips.push(trip);return trip;
}

export const pickupQuote766=(s,u,now=gameNow())=>{
 const c=getItem(u.modelId),price=u.detranYard766?.price??u.purchaseCost74??u.cost??c.price;
 return {fee:Math.max(1,Math.round(deliveryQuote(c,price||c.price).fee*.5*(1-discount762(s,"log",now)))),duration:Math.round(deliveryQuote(c,price||c.price).duration*.5*(s.freightFactor751||1)*logDuration767(s,now))};
};
export function pickupDetran766(s,id,now=gameNow()){
 advanceTransport(s,now);
 const u=s.inventory.find(x=>x.id===id),d=u?.detran762;
 if(!u?.detranYard766||!d||d.poundAt||d.finish||d.step<d.steps||d.tax||d.import)throw Error("Regularize o veículo no Detran antes da retirada.");
 const q=pickupQuote766(s,u,now);
 if(s.cash<q.fee)throw Error("Saldo insuficiente para o frete de retirada.");
 if(activeCargo(s).filter(x=>!x.manufacturer&&!x.market).length>=queueLimit762(s))throw Error("Fila da cegonha própria cheia.");
 const i=s.inventory.indexOf(u),cargo={...u,cost:(u.cost||0)+q.fee};
 s.inventory.splice(i,1);
 try{enqueueDelivery(s,cargo,getItem(u.modelId),{source:"Detran · cegonha própria",price:u.detranYard766.price||getItem(u.modelId).price,fee:q.fee,now,pickup:true});}catch(e){s.inventory.splice(i,0,u);throw e;}
 s.cash-=q.fee;noteService762(s,"log",q.fee,now);return q;
}
