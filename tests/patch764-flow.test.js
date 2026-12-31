import test from "node:test";
import assert from "node:assert/strict";
import * as E from "../src/engine.js";
import {getItem} from "../src/catalog.js";
import {advanceTransport,pickupDetran766,pickupQuote766,queueCount,inTransit} from "../src/transport.js";
import {advanceDetran762,detranBlocked762,detranCommand762,docCost762} from "../src/detran762.js";
import {detranPage762} from "../src/detran762-ui.js";
import {transportPage} from "../src/transport-ui.js";
import {round762,discount762,bankPayment762} from "../src/exchange762.js";
import {exchangePanel762} from "../src/systems/bank/exchange-ui.js";
import {execute} from "../src/domain-commands.js";
import {sharedAuctions} from "../src/beta-ui.js";
import {bulkRows752} from "../src/sales752.js";
const now=Date.parse("2026-12-30T13:00:00Z");
const game=()=>{const s=E.newGame("Teste rota");Object.assign(s,{tutorialComplete:true,ownerUid:"a",level:100,cash:1e9,capacity:80});advanceDetran762(s,now);return s;};
test("Fornecedor → 44K Log → Detran → retirada paga → garagem, sem duplicação",t=>{
 t.mock.timers.enable({apis:["Date"],now});
 const s=game(),money=s.cash;
 E.buyCar(s,"v1");const trip=s.transportTrips[0],cargo=trip.cargo[0],id=cargo.unit.id;
 assert(trip.market&&cargo.toDetran&&cargo.fee>0);assert.equal(s.cash,money-cargo.unit.cost);
 assert.match(transportPage(s,now),/Mercado → Detran/);
 advanceTransport(s,trip.arrival);advanceDetran762(s,trip.arrival);
 const u=s.inventory.find(x=>x.id===id);assert(u.detranYard766);assert(detranBlocked762(u));
 assert.match(detranPage762(s,trip.arrival),/Pátio de chegada/);
 assert.throws(()=>pickupDetran766(s,id,trip.arrival),/Regularize/);
 let time=trip.arrival;
 for(let i=0;i<u.detran762.steps;i++){const amount=docCost762(s,u),before=s.cash;detranCommand762(s,{op:"detranStep762",id},time);assert.equal(before-s.cash,amount);time=u.detran762.finish;advanceDetran762(s,time);}
 assert(detranBlocked762(u));assert.match(detranPage762(s,time),/Enviar minha cegonha/);
 const before=s.cash,q=pickupQuote766(s,u,time);pickupDetran766(s,id,time);assert.equal(before-s.cash,q.fee);
 assert(!s.inventory.some(x=>x.id===id));assert.throws(()=>pickupDetran766(s,id,time));
 const own=s.transportTrips.find(x=>x.cargo.some(c=>c.pickup));assert(own&&!own.market);
 advanceTransport(s,own.arrival);advanceTransport(s,own.arrival+1);assert.equal(s.inventory.filter(x=>x.id===id).length,1);assert(!detranBlocked762(s.inventory.find(x=>x.id===id)));assert.equal(queueCount(s),0);
});
test("Bolsa concede desconto no débito real, em todas as faixas e termina na rodada",t=>{
 t.mock.timers.enable({apis:["Date"],now});const s=game();
 for(const [qty,rate] of [[1,0],[33,0],[34,.1],[67,.2],[100,.3]]){
  s.market762Round=round762(now);s.market762View={bank:{round:round762(now),qty,available:100-qty,price:400000,revenue:0,dividend:0}};
  assert.equal(discount762(s,"bank",now),rate);
  const before=s.cash;s.bills=1000;E.payBills(s);assert.equal(before-s.cash,1000*(1-rate));assert.equal(s.bills,0);
  assert.match(exchangePanel762(s,100,now),/Benefício ativo/);
 }
 assert.equal(bankPayment762(s,1000,now+48*3600000),1000);
});
test("Apreensão aparece como lote do Detran, não como anúncio normal",()=>{
 const s=game(),l={id:"apreendido",kind:"auction",status:"open",uid:"outro",modelId:"v1",price:50000,end:Date.now()+600000,detran762:true,detranDebt762:5000};
 const output=sharedAuctions(s,{listings:[l]},{uid:"a"},{},1,12,true);
 assert.match(output,/Lotes de apreensão do Detran/);assert.match(output,/Regularização adicional/);assert.match(output,/shared-bid72/);
 assert.doesNotMatch(sharedAuctions(s,{listings:[l]},{uid:"a"}),/apreendido/);
});
test("VIP não considera um exemplar no pátio como estoque pronto",()=>{
 const s=game(),u=s.inventory[0];u.detranYard766={arrivedAt:now};s.empire={bulk:{models:[u.modelId]}};assert.equal(bulkRows752(s)[0].unit,undefined);
});
