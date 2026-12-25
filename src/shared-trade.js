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
    ensureQuota(s,"sale");
    const i=s.inventory.findIndex(u=>u.id===r.unitId&&u.modelId===r.modelId&&!u.service);
    if(i<0)throw Error("Veículo indisponível no estoque.");
    r.vehicle=clone(s.inventory.splice(i,1)[0]);
    for(const a of s.ads||[])if(a.unitId===r.unitId)a.closed=true;
  }else{
    ensureQuota(s,"purchase");
    if(s.inventory.length+E.reservedSlots(s)>=s.capacity)throw Error("Estoque lotado.");
    if(!Number.isSafeInteger(r.price)||r.price<1||s.cash<r.price)throw Error("Saldo insuficiente.");
    s.cash-=r.price;
  }
  reservations(s).push(r);E.fillProposals(s);return r;
}
function addVehicle(s,u,price){
  if(!u||!getItem(u.modelId))throw Error("Veículo de custódia inválido.");
  if(s.inventory.some(x=>x.id===u.id))throw Error("Esta unidade já está no estoque.");
  s.capacity=Math.max(s.capacity,s.inventory.length+1);
  s.inventory.push({...clone(u),cost:price,acquired:Date.now()});
}
function sale(s,u,price){
  s.cash+=price;s.sales++;s.dailySales++;s.weekSales++;s.revenue+=price;s.profit+=price-(u.cost||0);s.score+=75;s.xp+=75;
  if(getItem(u.modelId)?.category==="Populares")s.popularSales++;
  noteSale(s,price,u.cost||0);
}
function purchase(s,vehicle,price){addVehicle(s,vehicle,price);s.purchases++;noteBuy(s);s.score+=20;s.xp+=20;}
export function acceptWant(s,vehicle,price){
  ensureQuota(s,"purchase");if(s.cash<price)throw Error("Saldo insuficiente.");
  if(s.inventory.length+E.reservedSlots(s)>=s.capacity)throw Error("Estoque lotado.");
  s.cash-=price;purchase(s,vehicle,price);E.fillProposals(s);
}
export function finalListing(l,now=Date.now()){
  if(!l||l.status!=="open"||l.end>now)return l;
  return {...l,status:l.kind==="auction"&&l.leader?"sold":"closed"};
}
// Recebe a versão persistida do lote. True significa que a custódia foi
// liberada/creditada e removida do estado nesta mesma transação.
export function settleReservation(s,r,l,now=Date.now()){
  if(!reservations(s).includes(r)||!l)return false;
  refreshLimits(s,now);l=finalListing(l,now);
  let done=false;
  if(r.kind==="listing"){
    if(l.status==="sold"){sale(s,r.vehicle,l.price);done=true;}
    else if(l.status==="closed"){addVehicle(s,r.vehicle,r.vehicle.cost);done=true;}
  }else if(r.kind==="offerVehicle"){
    if(l.status==="sold"&&l.acceptedOffer===r.id){sale(s,r.vehicle,r.price);done=true;}
    else if(l.status!=="open"){addVehicle(s,r.vehicle,r.vehicle.cost);done=true;}
  }else if(r.kind==="offerCash"){
    if(l.status==="sold"&&l.acceptedOffer===r.id){purchase(s,l.vehicle,r.price);done=true;}
    else if(l.status!=="open"){s.cash+=r.price;done=true;}
  }else if(r.kind==="bid"){
    if(l.bidId!==r.id||l.status==="closed"){s.cash+=r.price;done=true;}
    else if(l.status==="sold"){purchase(s,l.vehicle,r.price);done=true;}
  }
  if(done){s.sharedReservations=s.sharedReservations.filter(x=>x!==r);E.fillProposals(s);}
  return done;
}
