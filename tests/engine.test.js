import {auctionQuote,inTransit,advanceTransport,transitCount} from "../src/transport.js";
/** Testes de propriedades e fluxos do domínio, sem navegador nem dependências. */
import test from "node:test";
import assert from "node:assert/strict";
import {advanceGarage} from "../src/garage-evolution.js";
import * as E from "../src/engine.js";
import { cars, getItem, collectibles } from "../src/catalog.js";
const game = () => E.newGame("Teste");
test("estado inicial, estoque e catálogo coerentes", () => {
  const s = game();
  assert.equal(s.cash, 125000);
  assert.equal(s.inventory.length, 2);
  assert.equal(s.proposals.length, 5);
  assert.equal(s.rivals.length, 105);
  assert.equal(s.auctions.length, 8);
  assert.equal(getItem(s.auctions[0].modelId).category, "Leilão");
  assert.equal(cars.filter(c=>!c.color73).length, 358);
  assert.equal(collectibles.length, 17);
  assert(cars.every((c) => c.media.local || c.media.render || c.media.image || c.media.wiki));
  assert(s.rivals.every((r) => r.stock === r.garage.length));
});
test("comprar desconta caixa, adiciona unidade e bloqueia saldo/capacidade", () => {
  const s = game(),
    before = s.cash;
  E.buyCar(s, "v1");
  assert.equal(s.cash, before - getItem("v1").price);
  assert.equal(s.inventory.length, 3);
  assert.equal(s.purchases, 1);
  assert.throws(() => E.buyCar(s, "v24"), /Saldo/);
  s.capacity = s.inventory.length;
  assert.throws(() => E.buyCar(s, "v1"), /lotado/);
});
test("compra exclusiva exige passe ou fragmentos, leilão não é compra direta", () => {
  const s = game();
  s.cash = 5000000;
  assert.throws(() => E.buyCar(s, "v29"), /CarPass/);
  E.simPurchase(s, "pass");
  while(s.transportTrips.length)advanceTransport(s,s.transportTrips.at(-1).returnAt);
  E.buyCar(s, "v29");
  assert(s.pass);
  assert.throws(() => E.simPurchase(s, "pass"), /ativo/);
  assert.throws(() => E.buyCar(s, "v34"), /Fragmentos/);
  E.simPurchase(s, "fragment6");
  E.convertFragments(s,"v34",3);
  E.buyCar(s, "v34");
  assert(!s.inventory.some(u=>u.modelId==="v34"));assert(inTransit(s).some(x=>x.unit.modelId==="v34"));
  assert.throws(() => E.buyCar(s, "v37"), /leilão/);
});
test("aceitação, troca de entrada e venda conciliam caixa, custo e estoque", () => {
  const s = game(),
    u = s.inventory[0];
  s.proposals.unshift({
    id: "swap",
    name: "Cliente",
    style: "flexível",
    type: "sell",
    modelId: u.modelId,
    unitId: u.id,
    target: 90000,
    ceiling: 120000,
    floor: 75000,
    tradeId: "v1",
    tradeValue: 30000,
    condition: u.condition,
  });
  const c = E.acceptProposal(s, "swap");
  const cash = s.cash;
  assert(E.negotiate(s, c.id, 90000, true));
  assert.equal(s.cash, cash + 60000);
  assert.equal(s.inventory.length, 2);
  assert.equal(s.sales, 1);
  assert.equal(s.profit, 60000 - u.cost);
  assert(!s.inventory.some((i) => i.id === u.id));
  assert.throws(() => E.negotiate(s, c.id, 90000), /encerrada/);
});
test("negociação impossível não remove recursos e chance varia com preço", () => {
  const s = game(),
    u = s.inventory[0];
  s.proposals.unshift({
    id: "x",
    name: "Cliente",
    style: "econômico",
    type: "sell",
    modelId: u.modelId,
    unitId: u.id,
    target: 72000,
    ceiling: 90000,
    floor: 60000,
    tradeId: null,
    tradeValue: 0,
    condition: u.condition,
  });
  const c = E.acceptProposal(s, "x");
  assert(E.chance(c, 65000) > E.chance(c, 100000));
  const cash = s.cash;
  assert.throws(() => E.negotiate(s, c.id, NaN), /válida/);
  assert.equal(s.cash, cash);
  E.chatMessage(s, c.id, "aceita troca?");
  assert.match(c.messages.at(-1).text, /vista/);
  E.closeChat(s, c.id);
  assert.equal(c.status, "closed");
});
test("leilão reserva saldo, devolve lance superado, impede lance próprio e duplicado", () => {
  const s = game();
  s.cash = 1e8;
  let a = s.auctions[0];
  a.cap = a.base * 15;
  s.rivals[0].cash = a.cap;
  const amount = E.nextBid(a),
    cash = s.cash;
  E.bidAuction(s, a.id, amount);
  assert.equal(s.cash, cash - auctionQuote(getItem(a.modelId),amount).total);
  assert.equal(E.reservedSlots(s), 1);
  assert.throws(() => E.bidAuction(s, a.id, amount), /lidera/);
  E.npcBid(s, a, Date.now());
  assert.notEqual(a.leader, "player");
  assert.equal(s.cash, cash);
  E.listAuction(s, s.inventory[0].id);
  let own = s.auctions.at(-1);
  assert.throws(() => E.bidAuction(s, own.id, own.bid), /próprio/);
  assert.throws(() => E.bidAuction(s, a.id, a.base * 16), /intervalo/);
});
test("leilão vencido arremata apenas uma vez; sem lance retorna ao estoque", () => {
  const s = game();
  s.cash = 1e8;
  const a = s.auctions[0],
    n = s.inventory.length;
  E.bidAuction(s, a.id, a.bid);
  assert(E.settleAuction(s, a, a.ends + 1));
  assert.equal(s.inventory.length,n);assert.equal(transitCount(s),1);
  assert(!E.settleAuction(s,a,a.ends+2));assert.equal(transitCount(s),1);
  advanceTransport(s,s.transportTrips[0].arrival);assert.equal(s.inventory.length,n+1);
  const id = s.inventory[0].id;
  E.listAuction(s, id);
  const b = s.auctions.at(-1);
  assert(!s.inventory.some((u) => u.id === id));
  E.settleAuction(s, b, b.ends + 1);
  assert(s.inventory.some((u) => u.id === id));
});
test("limites de leilão: 80% inicial e 1500% final", () => {
  const s = game();
  s.cash = 1e9;
  const a = s.auctions[0];
  assert.equal(a.bid, Math.round(a.base * 0.8));
  E.bidAuction(s, a.id, a.base * 15);
  assert.equal(a.bid, a.base * 15);
  E.settleAuction(s, a, a.ends + 1);
  assert(inTransit(s).some(x=>x.unit.cost===auctionQuote(getItem(a.modelId),a.base*15).total));
});
test("funcionário, reparo, expansão e contas têm efeito financeiro real", () => {
  const s = game(),
    cash = s.cash;
  E.hire(s, "seller");
  assert.equal(s.cash, cash - 18000);
  assert(s.staff.includes("seller"));
  E.repair(s, s.inventory[0].id);
  assert(s.inventory[0].service.end>Date.now());
  assert(s.inventory[0].condition<100);
  advanceGarage(s,s.inventory[0].service.end);
  assert.equal(s.inventory[0].condition, 100);
  const bills = s.bills;
  const pre = s.cash;
  E.payBills(s);
  assert.equal(s.cash, pre - bills);
  assert.equal(s.bills, 0);
  E.upgrade(s);
  assert.equal(s.capacity, 12);
  assert.equal(s.level, 2);
  E.fire(s, "seller");
  assert(!s.staff.includes("seller"));
});
test("trilha de 500 páginas, premium bloqueado e recompensa não duplicável", () => {
  const s = game();
  assert.equal(E.REWARD_PAGES, 500);
  assert.equal(E.MAX_REWARD_LEVEL, 2500);
  s.xp = E.rewardFor(385, true, s).required;
  assert.throws(() => E.claimReward(s, 385, true), /bloqueada/);
  E.simPurchase(s, "pass");
  const cash = s.cash;
  E.claimReward(s, 385, true);
  assert(s.cash > cash);
  assert.throws(() => E.claimReward(s, 385, true), /bloqueada/);
  assert.throws(() => E.claimReward(s, 2501, false), /inválida/);
});
test("evento, compra simulada e coleção independentes do estoque", () => {
  const s = game();
  s.cash = 20000000;
  s.sales = 3; s.popularSales=3;
  const e = E.eventList(s).find(e=>e.id==="novice-popular");
  let cash = s.cash;
  E.claimEvent(s, e.id);
  assert.equal(s.cash, cash + e.cash);
  assert.throws(() => E.claimEvent(s, e.id));
  const n = s.inventory.length;
  E.buyCollectible(s, "c1");
  assert.equal(s.inventory.length, n);
  assert.equal(s.collection.length, 1);
  E.sellCollectible(s, s.collection[0].id);
  assert.equal(s.collection.length, 0);
  E.simPurchase(s, "pistons1");
  assert(s.pistons >= 30000);
  assert.equal(s.purchasesSim[0].status, "SIMULADO");
  E.cosmetic(s, "skin", "Azul Oceano", 2000);
  assert.equal(s.activeSkin, "Azul Oceano");
});
test("NPCs avançam com compras, vendas, estoque real e contas diárias", () => {
  const s = game(),
    now = Date.now();
  const base = s.rivals.reduce((n, r) => n + r.sales + r.purchases, 0);
  for (let i = 1; i <= 20; i++) E.tick(s, now + i * 13000, true);
  assert(s.rivals.reduce((n, r) => n + r.sales + r.purchases, 0) > base);
  assert(s.rivals.every((r) => r.stock === r.garage.length));
  assert(s.news.length > 0);
  s.day = "2000-01-01";
  const bill = s.bills;
  E.tick(s, now + 86400000, true);
  assert(s.bills > bill);
});

test("CarPass concede todo o catálogo exatamente uma vez e preserva vagas", () => {
 const s=game(); E.simPurchase(s,"pass"); const pass=cars.filter(c=>s.passGrants.includes(c.id));
 assert(pass.length>=30); assert.equal(s.passGrants.length,pass.length);
 assert(pass.every(c=>inTransit(s).some(x=>x.unit.modelId===c.id&&x.unit.cost===0)));
 while(s.transportTrips.length)advanceTransport(s,s.transportTrips.at(-1).returnAt);assert(pass.every(c=>s.inventory.some(u=>u.modelId===c.id&&u.cost===0)));
 const n=s.inventory.length; E.migrate(s); E.grantPassCars(s); assert.equal(n,s.inventory.length);
 assert(s.capacity>=n+E.reservedSlots(s));
 const removed=s.inventory.findIndex(u=>u.modelId===pass[0].id);s.inventory.splice(removed,1);
 E.migrate(s);assert(!s.inventory.some(u=>u.modelId===pass[0].id));
 s.passGrants=s.passGrants.filter(id=>id!==pass.at(-1).id); // simulates a newly released model
 s.inventory=s.inventory.filter(u=>u.modelId!==pass.at(-1).id); assert.equal(E.grantPassCars(s),1);
});
test("VIP exige assinatura no mercado e não aparece em novos lotes do sistema",()=>{
 const s=game();s.cash=1e9;const c=cars.find(c=>c.category==="VIP");
 assert.throws(()=>E.buyCar(s,c.id),/VIP/);
 assert(!s.auctions.some(a=>getItem(a.modelId).category==="VIP"));
 E.simPurchase(s,"vip");assert(s.vip);E.buyCar(s,c.id);
 const until=s.vipUntil; assert.throws(()=>E.simPurchase(s,"vip"),/ativo/); assert.equal(s.vipUntil,until); assert(s.vipUntil>Date.now()+29*86400000);
});
test("supercoleção reaparece em leilão de sistema e só pode ser revendida em negociação",()=>{
 const s=game();s.cash=1e9; const supers=cars.filter(c=>c.category==="Supercoleção"&&!c.variantOf);assert.equal(supers.length,3);
 const a=s.auctions.find(a=>getItem(a.modelId).category==="Supercoleção");
 E.bidAuction(s,a.id,E.nextBid(a));E.settleAuction(s,a,a.ends+1); E.ensureSpecialAuctions(s,a.ends+1);
 assert(s.auctions.some(x=>!x.settled&&x.modelId===a.modelId&&x.id!==a.id));
 advanceTransport(s,s.transportTrips.at(-1).arrival);const u=s.inventory.find(u=>u.modelId===a.modelId);
 assert.throws(()=>E.buyCar(s,a.modelId),/leilão/);
 assert.throws(()=>E.listAuction(s,u.id),/exclusivos|chat/i);assert(s.inventory.some(x=>x.id===u.id));
 const c=E.publishAd(s,u.id,"social",getItem(a.modelId).price);assert(c.status==="open");
 E.negotiate(s,c.id,c.offer,false,true); assert(!s.inventory.some(x=>x.id===u.id));
});
test("publicidade desconta o custo, cria anúncio e gera lead; negociação NPC altera estoque real",()=>{
 const s=game();const u=s.inventory[0],cash=s.cash;
 const c=E.publishAd(s,u.id,"social",getItem(u.modelId).price); assert.equal(s.cash,cash-5000);
 assert.equal(s.ads[0].leads,1);assert.equal(c.unitId,u.id);
 assert.throws(()=>E.publishAd(s,u.id,"social",getItem(u.modelId).price),/anunciado/);
 const r=s.rivals[0],id=r.garage[0].modelId,n=r.garage.length;
 s.cash=1e9;s.capacity=100;const listing=E.contactListing(s,r.id,id);
 assert.equal(E.contactListing(s,r.id,id).id,listing.id);
 E.negotiate(s,listing.id,listing.offer,false,true);assert.equal(r.garage.length,n-1);assert(s.inventory.some(u=>u.modelId===id));
});
test("customizações, clássicos e anos de lançamento estão presentes",()=>{
 assert(cars.filter(c=>c.category==="Fragmentos"&&c.custom).length>=10);
 for(const brand of ["Fusca","Gol GTI","Palio","Uno Mille"])assert(cars.some(c=>c.model.includes(brand)));
 for(let year=2020;year<=2026;year++)assert(cars.some(c=>c.year===year));
});
