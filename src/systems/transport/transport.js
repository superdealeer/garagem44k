import {truckSeats762,truckQueue762} from "../../progression762.js";
/* A frota normal tem dois lugares; a exclusiva da fabricante tem cinco.
   Datas absolutas e veículos em custódia persistem no mesmo save do jogador.
   Depois da entrega o caminhão volta vazio antes de iniciar a próxima viagem. */
import {manufacturerDelivery760} from "../../contracts71.js";
import {licensing} from "../../vehicle-groups.js";
import {requiredLevel} from "../../season.js";
export const SPECIAL_DELIVERY=["VIP","CarPass","Fragmentos","Leilão","Supercoleção","Em breve","Exclusivo de eventos"];
export const requiresDelivery=c=>!!c&&SPECIAL_DELIVERY.includes(c.category);
export const AUCTION_RATE=.05;
export const auctionFee=price=>Math.round(price*AUCTION_RATE);
export function deliveryQuote(c,price=c.price){
 const value=Math.max(0,Number(price)||0);
 const minutes=Math.min(300,Math.max(10,Math.ceil(10+290*Math.pow(Math.max(0,Math.min(1,(value-85000)/(125000000-85000))),.53))));
 return {fee:Math.max(450,Math.round(value*(value>=1500000?.022:value>=450000?.014:.009))),duration:minutes*60000};
}
export function supplierDelivery760(s,c){
 if(manufacturerDelivery760(s,c))return {...deliveryQuote(c),fee:0,duration:Math.round(deliveryQuote(c).duration*.75),manufacturer:c.brand,capacity:5};
 return requiresDelivery(c)?{...deliveryQuote(c),capacity:truckSeats762(s.purchases||0)}:s.tutorialComplete&&s.ownerUid?{fee:0,duration:90000,market:true,capacity:5}:null;
}
export function auctionQuote(c,price){const freight=deliveryQuote(c,price);return {...freight,auction:auctionFee(price),license:licensing(c,price),total:price+auctionFee(price)+freight.fee+licensing(c,price)};}
export const activeCargo=s=>(s.transportTrips||[]).flatMap(t=>t.delivered?[]:t.cargo);
export const inTransit=s=>[...activeCargo(s),...(s.deliveryEntitlements||[])];
export const queueCount=s=>activeCargo(s).length;
export const queueLimit762=s=>truckQueue762(s.purchases||0);
export const transitCount=s=>inTransit(s).length;
export const transportDue=(s,now)=> (s.transportTrips||[]).some(t=>!t.delivered&&t.arrival<=now||t.delivered&&t.returnAt<=now);
export function advanceTransport(s,now=Date.now()){
 s.transportTrips??=[];s.transportHistory??=[];let count=0;
 for(const t of s.transportTrips){
  if(!t.delivered&&t.arrival<=now){
   for(const x of t.cargo){
    if(!s.inventory.some(u=>u.id===x.unit.id)){s.inventory.push({...x.unit,acquired:t.arrival,wearAt:t.arrival});(s.deliveryUnread??=[]).push(x.unit.id);count++;}
    s.transportHistory.unshift({id:x.unit.id,modelId:x.unit.modelId,at:t.arrival,source:x.source,fee:x.fee});
   }
   t.delivered=true;
  }
 }
 s.transportTrips=s.transportTrips.filter(t=>t.returnAt>now);
 s.transportHistory=s.transportHistory.slice(0,40);
 // Benefícios de muitos carros não perdem unidades; apenas 15 ficam na fila de transporte.
 if(s.deliveryEntitlements?.length){while(queueCount(s)<queueLimit762(s)&&s.deliveryEntitlements.length){const x=s.deliveryEntitlements.shift();schedule(s,x,getCarDuration(x),now);}}

 return count;
}
const getCarDuration=x=>x.duration;
export function enqueueDelivery(s,unit,c,{source="Compra especial",price=c.price,fee=0,now=Date.now(),grant=false,manufacturer="",market=false}={}){
 advanceTransport(s,now);const duration=market?90000:Math.round(deliveryQuote(c,price).duration*(manufacturer?0.75:1)*(s.freightFactor751||1));
 if(s.inventory.some(u=>u.id===unit.id)||inTransit(s).some(x=>x.unit.id===unit.id))throw Error("Unidade já registrada.");
 const cargo={unit,source,fee,duration,...(manufacturer?{manufacturer}: {}),...(market?{market:true}:{})};
 if((manufacturer||market?activeCargo(s).filter(x=>(x.manufacturer||"")===manufacturer&&!!x.market===market).length:activeCargo(s).filter(x=>!x.manufacturer&&!x.market).length)>=(manufacturer||market?15:queueLimit762(s))){if(!grant)throw Error("Fila da cegonha cheia. Aguarde a próxima entrega.");(s.deliveryEntitlements??=[]).push(cargo);return {deferred:true};}
 return schedule(s,cargo,duration,now);
}
function schedule(s,cargo,duration,now){
 const unit=cargo.unit;
 const manufacturer=cargo.manufacturer||"",market=!!cargo.market,capacity=manufacturer||market?5:truckSeats762(s.purchases||0);
 const last=s.transportTrips.filter(t=>(t.manufacturer||"")===manufacturer&&!!t.market===market).at(-1);
 // Janela de carregamento de 15 segundos. Após a partida não altera a rota.
 if(last&&!last.delivered&&now<last.start&&last.cargo.length<(last.capacity||2)&&(manufacturer||market||!(s.branchTruckBusyUntil750>last.returnAt))){
  last.cargo.push(cargo);
  const d=Math.max(...last.cargo.map(x=>x.duration));last.arrival=last.start+d;last.returnAt=last.arrival+d;
  return last;
 }
 const start=Math.max(now+15000,last?.returnAt||0,...(manufacturer||market?[]:[s.branchTruckBusyUntil750||0,...(s.empire?.exhibitions||[]).map(x=>x.returnAt)]));
 const trip={id:unit.id,start,arrival:start+duration,returnAt:start+duration*2,cargo:[cargo],delivered:false,capacity,...(manufacturer?{manufacturer}:{}),...(market?{market:true}:{})};
 s.transportTrips.push(trip);return trip;
}
