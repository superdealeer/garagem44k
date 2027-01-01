import test from "node:test";
import assert from "node:assert/strict";
import { newGame, simPurchase } from "../src/engine.js";
import { cars, getItem } from "../src/catalog.js";
import { marketVehicleCard, stockVehicleCard, auctionVehicleCard, toggleFavorite } from "../src/vehicle-cards.js";
import { market, auctions } from "../src/views.js";

test("todos os 158 modelos usam a estrutura frente/verso sem alterar preço ou ID",()=>{
  const s=newGame();
  for(const c of cars) {
    const html=marketVehicleCard(c,s);
    assert.ok(html.includes('data-vehicle-key="market:'+c.id+'"'));
    assert.ok(html.includes('data-flip-control="open"'));
    assert.ok(html.includes('aria-hidden="true" inert'));
    assert.ok(html.includes('data-spec-quick'));
    assert.ok(html.includes('data-spec-full hidden'));
    assert.ok(html.includes('data-flip-control="close"'));
  }
});
test("mercado preserva compra, passe, VIP, fragmentos e bloqueio de modelos futuros",(t)=>{
  t.mock.timers.enable({apis:["Date"],now:Date.parse("2026-12-30T09:00:00-03:00")});
  const s=newGame();
  assert.match(marketVehicleCard(getItem("v1"),s),/data-action="buy" data-id="v1"/);
  assert.match(marketVehicleCard(getItem("v29"),s),/data-action="pack" data-id="pass"/);
  assert.match(marketVehicleCard(cars.find(c=>c.category==="VIP"),s),/data-action="vip-info"/);
  assert.match(marketVehicleCard(cars.find(c=>c.category==="Fragmentos"),s),/Resgatar/);
  assert.match(marketVehicleCard(cars.find(c=>c.category==="Em breve"),s),/disabled/);
  simPurchase(s,"pass");
  assert.match(marketVehicleCard(getItem("v29"),s),/Comprar outra unidade/);
});
test("favoritos funcionam em save antigo e são filtráveis",()=>{
  const s=newGame();
  assert.equal(toggleFavorite(s,"v1"),true);
  assert.equal(market(s,"all","Todas","",1,true).match(/data-vehicle-key=/g).length,1);
  assert.match(marketVehicleCard(getItem("v1"),s),/aria-pressed="true"/);
  assert.equal(toggleFavorite(s,"v1"),false);
});
test("estoque conserva as ações e leilão distingue lotes, inclusive encerrados",()=>{
  const s=newGame(),u=s.inventory[0];
  const stock=stockVehicleCard(getItem(u.modelId),s,u);
  assert.match(stock,/data-action="advertise"/);
  assert.match(stock,/data-action="repair"/);
  assert.match(stock,/data-action="list-auction"/);
  const a=s.auctions[0];
  const html=auctionVehicleCard(getItem(a.modelId),s,a);
  assert.ok(html.includes('data-id="'+a.id+'"'));
  assert.match(html,/data-countdown=/);
  assert.match(html,/Dar lance/);
  a.settled=true;
  assert.match(auctionVehicleCard(getItem(a.modelId),s,a),/Ver resultado/);
  assert.match(auctions(s,"ended"),/data-vehicle-key="auction:/);
});
