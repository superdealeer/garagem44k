import test from "node:test";
import assert from "node:assert/strict";
import {cars,getItem} from "../src/catalog.js";
import * as E from "../src/engine.js";
import {stageLevel762,salvageLimit762,truckSeats762,truckQueue762,customerFinanceLimit762} from "../src/progression762.js";
import {auctionWindow762,requireAuctionWindow762,houseSchedule,restrictedAuction} from "../src/house73.js";
import {tradeCompatible762,customerCompatible762} from "../src/customer762.js";
import {priceDelta762} from "../src/price762-ui.js";
import {workshopCommand761,offerServices762,paintChance762,soldWorkshop761,advanceWorkshop761} from "../src/workshop761.js";
import {financeConfig} from "../src/final-2026.js";
import {advanceTransport,queueCount} from "../src/transport.js";

const now=Date.parse("2026-12-30T09:00:00-03:00");
const fixture=level=>{const s=E.newGame();s.tutorialComplete=true;s.level=level;s.cash=1e8;s.capacity=30;return s;};

test("762: progression actually blocks stage 3 and offers until level 75",()=>{
 const s=fixture(15),u=s.inventory[0];assert.equal(stageLevel762(1),15);assert.throws(()=>workshopCommand761(s,{op:"stage",id:u.id,stage:3},now),/nível 75/);
 assert.throws(()=>offerServices762(s,u,{tuningStage:3},now),/indisponível/);
 s.level=75;const q=workshopCommand761(s,{op:"stage",id:u.id,stage:3},now);assert.equal(q.stage,3);
 assert.equal(salvageLimit762(1),1);assert.equal(salvageLimit762(73),10);
 assert.deepEqual([0,100,400,1000].map(truckSeats762),[2,3,4,5]);assert.equal(truckQueue762(1000),15);
});
test("762: customer finance cap respects each career tier",()=>{
 assert.deepEqual([1,15,70,100].map(n=>customerFinanceLimit762(n).maxPercent),[0,50,80,90]);
 const s=fixture(15);s.empire={finance:{enabled:true,maxPercent:90,installments:14}};assert.deepEqual(financeConfig(s),{enabled:true,maxPercent:50,installments:3});
});
test("762: Brasilia auction windows, prohibited stock, deterministic regular batches",()=>{
 for(const [clock,open] of [["07:59",false],["08:00",true],["11:29",true],["11:30",false],["13:30",true],["18:00",false]])assert.equal(auctionWindow762(Date.parse("2026-12-30T"+clock+":00-03:00")).open,open);
 assert.throws(()=>requireAuctionWindow762(Date.parse("2026-12-30T11:29:00-03:00"),120000),/Leilão funciona/);
 for(const c of [{brand:"Ferrari"},{brand:"Ford",category:"VIP"},{brand:"Ford",category:"CarPass"},{brand:"Ford",segment:"Superesportivo"},{brand:"Ford",category:"Exclusivo de eventos"}])assert(restrictedAuction(c,now));
 const ls=houseSchedule(cars,now);assert(ls.length>0);assert.deepEqual(ls,houseSchedule(cars,now+60000));
 for(const l of ls){assert(!restrictedAuction(getItem(l.modelId),now));assert(auctionWindow762(l.at).open);assert(auctionWindow762(l.end-1).open);assert(!l.isSuper);}
});
test("762: reference prices and coherent trade-in",()=>{
 const a={id:"a",price:1000000},b={id:"b",price:400000},c={id:"c",price:20000};
 assert(tradeCompatible762(a,b));assert(!tradeCompatible762(a,c));assert(!tradeCompatible762(a,a));
 const previous=getItem("v1");assert(customerCompatible762({model:"v1"},{...previous,price:previous.price}));
 assert(!customerCompatible762({model:"v1"},{...previous,editableBasePrice:1e9}));
 assert.match(priceDelta762(a,900000),/positive.*abaixo da base/);assert.match(priceDelta762(a,1100000),/negative.*acima da base/);
});
test("762: offered delivery reserves the dealership truck and completes once",()=>{
 const s=fixture(100),u=s.inventory[0],q=offerServices762(s,u,{tuningStage:1,delivery:true},now);
 assert(q.delivery.fee>0);assert(q.fee>q.delivery.fee);assert.throws(()=>offerServices762(s,u,{delivery:true},now),/requer/);
 soldWorkshop761(s,u,{id:"customer",name:"Cliente"},q,now);const j=s.workshopOrders761[0];assert(j.end>j.prepEnd);assert(s.branchTruckBusyUntil750>j.end);
 advanceWorkshop761(s,j.end-1);assert(!j.completedAt);advanceWorkshop761(s,j.end);assert.equal(j.completedAt,j.end);
 assert.equal(paintChance762({type:"sell",desiredColor762:getItem("v1").color,modelId:"v1"},{}),10);
});
test("762: bulk purchases are atomic; regular market uses its own carrier",()=>{
 const s=fixture(100);s.ownerUid="player";const before=JSON.stringify(s);
 assert.throws(()=>E.buyBatch762(s,[{id:"v1",quantity:1},{id:"not-a-car",quantity:1}]),/indisponível/);assert.equal(JSON.stringify(s),before);
 const purchases=s.purchases;E.buyBatch762(s,[{id:"v1",quantity:2}]);assert.equal(s.purchases,purchases+2);assert.equal(queueCount(s),2);assert(s.transportTrips.every(t=>t.market));
 advanceTransport(s,Math.max(...s.transportTrips.map(t=>t.arrival)));assert.equal(queueCount(s),0);assert.equal(s.inventory.filter(u=>u.detranYard766).length,2);
});
