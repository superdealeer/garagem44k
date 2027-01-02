import {bankTransfer900,bankVolume900,salesFees900,postFees900} from "./systems/bank/account900.js";
import {gameNow} from "./server-clock806.js";
import {noteService762,ownership762} from "./exchange762.js";
import {detranBlocked762} from "./detran762.js";
import {xpMultiplier} from "./progression.js";
import {housePlayerWins} from "./house73.js";
import {transfer72} from "./identity72.js";
import {noteUnit70} from "./expansion70.js";
import {garageCount} from "./official-2026.js";
import {auctionQuote,auctionFee,deliveryQuote,requiresDelivery,enqueueDelivery,advanceTransport,inTransit} from "./transport.js";
/* Negociações entre contas no Spark.
   Cada conta escreve APENAS o próprio patrimônio. O veículo ou o dinheiro
   fica em custódia antes de publicar; a outra conta resgata no próximo sync.
   A Firestore transaction serializa mudanças de estado dos anúncios.
   Modelo de confiança para amigos: um cliente alterado pode falsificar seu save. */
import * as E from "./engine.js";
import { getItem } from "./catalog.js";
import { ensureQuota,noteBuy,noteSale,refreshLimits } from "./beta.js";
export const reservations=s=>s.sharedReservations??=[];
const clone=x=>JSON.parse(JSON.stringify(x));
export function reserve(s,r){
  if(reservations(s).length>=20)throw Error("Limite de 20 negociações compartilhadas pendentes.");
  if(r.kind==="listing"||r.kind==="offerVehicle"){
    ensureQuota(s,"sale",r.channel||"marketplace");
    const i=s.inventory.findIndex(u=>u.id===r.unitId&&u.modelId===r.modelId&&!detranBlocked762(u)&&!u.service&&!u.displayed&&!u.exhibition&&!u.warrantyLoan&&!u.branch72);
    if(i<0)throw Error("Veículo indisponível no estoque.");
    if(r.channel==="auction"&&s.inventory[i].history?.quarantine)throw Error("Documentação irregular: revenda somente no Marketplace.");r.vehicle=clone(s.inventory.splice(i,1)[0]);
    for(const a of s.ads||[])if(a.unitId===r.unitId)a.closed=true;
  }else{
    ensureQuota(s,"purchase",r.kind==="bid"?"auction":"marketplace");
    if(garageCount(s)+E.reservedSlots(s)+(r.vehicles?.length||1)>s.capacity)throw Error("Estoque lotado.");
    if(r.kind==="bid"){const quote=auctionQuote(getItem(r.modelId),r.price);r.total=quote.total+(r.detranDebt762||0);r.freight=quote.fee;if(r.lot73){r.count=r.vehicles.length;const shadow=clone(s);shadow.channelQuota??={};for(let i=0;i<r.count;i++){ensureQuota(shadow,"purchase","auction");shadow.channelQuota["auction:purchase"]=(shadow.channelQuota["auction:purchase"]||0)+1;}r.allocations=lotAllocations(r.vehicles,r.price);r.total=r.allocations.reduce((n,x)=>n+x.total,0);r.freight=r.allocations.reduce((n,x)=>n+x.fee,0);delete r.vehicles;}}
    if(r.kind==="offerCash"&&requiresDelivery(getItem(r.modelId))){r.freight=deliveryQuote(getItem(r.modelId),r.price).fee;r.total=r.price+r.freight;}
    if(!Number.isSafeInteger(r.price)||r.price<1||s.cash<(r.total||r.price))throw Error("Saldo insuficiente.");
    if(s.tutorialComplete&&r.kind==="offerCash"){bankTransfer900(s,-(r.total||r.price),"Marketplace · reserva",getItem(r.modelId)?.model||"Veículo");bankVolume900(s,r.price);}else s.cash-=(r.total||r.price);
  }
  reservations(s).push(r);E.fillProposals(s);return r;
}
export function lotAllocations(vehicles,price){const weights=vehicles.map(v=>Math.max(1,v.lotBase73||getItem(v.modelId)?.basePrice||1)),total=weights.reduce((a,b)=>a+b,0);let left=price;return vehicles.map((v,i)=>{const share=i===vehicles.length-1?left:Math.floor(price*weights[i]/total);left-=share;return {vehicle:v,price:share,...auctionQuote(getItem(v.modelId),share)};});}
function addVehicle(s,u,price,delivery=null,transfer=false){
  if(!u||!getItem(u.modelId))throw Error("Veículo de custódia inválido.");
  if(s.inventory.some(x=>x.id===u.id)||inTransit(s).some(x=>x.unit.id===u.id))throw Error("Esta unidade já está no estoque.");
  const unit={...clone(u),cost:price,purchaseCost74:price,acquired:gameNow()};if(transfer){delete unit.detranSpent765;unit.origin765=delivery?.source?.includes("Leilão")?"auction":"marketplace";delete unit.detran762;delete unit.detranYard766;transfer72(unit,"Proprietário anterior",s.name);noteUnit70(unit,"Transferência entre jogadores");}
  if(delivery)enqueueDelivery(s,unit,getItem(u.modelId),{...delivery,grant:true});else s.inventory.push(unit);
  s.capacity=Math.max(s.capacity,garageCount(s));
}
function sale(s,u,price,channel="marketplace",meta={}){
  if(s.tutorialComplete&&channel==="marketplace"){const fees=salesFees900(s,u,price,{marketplace:true});bankTransfer900(s,price-fees.total,"Marketplace · transferência",getItem(u.modelId)?.model||"Veículo");postFees900(s,fees);bankVolume900(s,price);price-=fees.total;}else s.cash+=price;s.sales++;s.dailySales++;s.weekSales++;s.revenue+=price;s.profit+=price-(u.cost||0);s.score+=75;s.xp+=Math.round(75*xpMultiplier(s));
  if((getItem(u.modelId)?.marketClass||getItem(u.modelId)?.category)==="Populares")s.popularSales++;
  noteSale(s,price,u.cost||0,0,channel,getItem(u.modelId),{unit:u,price,...meta,sales900:s.tutorialComplete&&channel==="marketplace"});
}
function purchase(s,vehicle,price,delivery=null,meta={}){addVehicle(s,vehicle,price,delivery|| (requiresDelivery(getItem(vehicle.modelId))?{source:"Marketplace",price}:null),true);s.purchases++;const channel=delivery?.source?.includes("Leilão")?"auction":"marketplace";noteBuy(s,channel,getItem(vehicle.modelId),channel,{unit:vehicle,price:delivery?.price??price,origin:channel,...meta});s.score+=20;s.xp+=Math.round(20*xpMultiplier(s));}
export function acceptWant(s,vehicle,price){
  const c=getItem(vehicle.modelId),fee=requiresDelivery(c)?deliveryQuote(c,price).fee:0;ensureQuota(s,"purchase","marketplace");if(s.cash<price+fee)throw Error("Saldo insuficiente.");
  if(garageCount(s)+E.reservedSlots(s)>=s.capacity)throw Error("Estoque lotado.");
  if(s.tutorialComplete){bankTransfer900(s,-price-fee,"Marketplace · transferência",c.model);bankVolume900(s,price);}else s.cash-=price+fee;purchase(s,vehicle,price+fee,fee?{source:"Marketplace",price,fee}:null,{price});E.fillProposals(s);
}
export function finalListing(l,now=gameNow()){
  if(!l||l.status!=="open"||l.end>now)return l;
  return {...l,status:l.kind==="auction"&&(l.house73?housePlayerWins(l):l.leader)?"sold":"closed"};
}
// Recebe a versão persistida do lote. True significa que a custódia foi
// liberada/creditada e removida do estado nesta mesma transação.
export function settleReservation(s,r,l,now=gameNow()){
  if(!reservations(s).includes(r)||!l)return false;
  refreshLimits(s,now);l=finalListing(l,now);
  let done=false;
  if(r.kind==="listing"){
    if(l.status==="sold"){const price=r.lot73?lotAllocations(l.vehicles,l.price).find(x=>x.vehicle.id===r.vehicle.id)?.price||0:l.price;const commission=l.kind==="auction"?Math.round(auctionFee(price)*(ownership762(s,"auction",now)>=50?.5:1)):0;if(l.kind==="auction"&&!r.detran762)noteService762(s,"auction",commission,now);if(!r.detran762)sale(s,r.vehicle,l.kind==="auction"?price-commission:price,l.kind==="auction"?"auction":"marketplace",{price,counterparty:l.kind==="auction"?l.leader:undefined});done=true;}
    else if(l.status==="closed"){addVehicle(s,r.vehicle,r.vehicle.cost);done=true;}
  }else if(r.kind==="offerVehicle"){
    if(l.status==="sold"&&l.acceptedOffer===r.id){sale(s,r.vehicle,r.price,"marketplace",{counterparty:l.uid});done=true;}
    else if(l.status!=="open"){addVehicle(s,r.vehicle,r.vehicle.cost);done=true;}
  }else if(r.kind==="offerCash"){
    if(l.status==="sold"&&l.acceptedOffer===r.id){noteService762(s,"log",r.freight||0);purchase(s,l.vehicle,r.total||r.price,r.freight?{source:"Marketplace",price:r.price,fee:r.freight}:null,{price:r.price,counterparty:l.uid});done=true;}
    else if(l.status!=="open"){s.cash+=(r.total||r.price);done=true;}
  }else if(r.kind==="bid"){
    if(l.bidId!==r.id||l.status==="closed"){s.cash+=(r.total||r.price);done=true;}
    else if(l.status==="sold"){if(!l.shareholder767)noteService762(s,"auction",Math.round(auctionFee(r.price)*(l.house73&&s.lottery767Active?.3:1)));noteService762(s,"log",r.freight||0);noteService762(s,"detran",r.detranDebt762||0);if(r.lot73){for(const x of r.allocations)purchase(s,x.vehicle,x.total,{source:"Leilão · lote",price:x.price,fee:x.fee,now:l.end},{counterparty:l.uid});}else purchase(s,l.vehicle,r.total||r.price,{source:l.house73?"Leilão oficial":"Leilão de jogadores",price:r.price,fee:r.freight||0,now:l.end},{counterparty:l.uid});advanceTransport(s,now);done=true;}
  }
  if(done){if(l.kind==="auction"&&(r.kind==="bid"||r.kind==="listing")){s.auctionHistory73??=[];if(!s.auctionHistory73.some(h=>h.id===r.listingId&&h.kind===r.kind&&h.price===r.price))s.auctionHistory73.unshift({id:r.listingId,kind:r.kind,modelId:r.modelId,price:r.price,count:r.count||l.vehicles?.length||1,at:now,status:r.kind==="bid"?(l.status==="sold"&&l.bidId===r.id?"Arrematado":l.status==="open"?"Superado":"Encerrado"):(l.status==="sold"?"Vendido":"Devolvido")});s.auctionHistory73=s.auctionHistory73.slice(0,100);}s.sharedReservations=s.sharedReservations.filter(x=>x!==r);E.fillProposals(s);}
  return done;
}
