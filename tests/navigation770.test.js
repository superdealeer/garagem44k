import test from 'node:test';
import assert from 'node:assert/strict';
import {MENU770,STOCK770,activeMenu770,menuTabs770,eventGroup770} from '../src/presentation/navigation770.js';
import {newGame,repair,repairCost757,repairDuration770} from '../src/engine.js';
import {advanceGarage} from '../src/garage-evolution.js';
import {empireState} from '../src/empire.js';
import {detranPayment770,detranRedeemOnly770} from '../src/detran762.js';
import {detranPage762} from '../src/systems/detran/detran762-ui.js';
import {bankBills767} from '../src/systems/bank/bank-ui.js';
import {workshopPage761} from '../src/workshop761-ui.js';
import {auctionListingPicker770} from '../src/house73-ui.js';
import {round762} from '../src/exchange762.js';
import {supplierOverview910} from '../src/systems/suppliers/ui910.js';
const now=Date.now();
function fixture(){const s=newGame('Teste 770');s.ownerUid='test';s.tutorialComplete=true;s.cash=1e8;s.detranEpoch762=now;s.inventory=[{id:'u',modelId:'v1',condition:60,cleanliness:50,cost:30000,tuning:[],wearAt:now,detran762:{step:3,steps:3,finish:0,lastSlot:Math.floor(now/43200000),tax:1000,import:400,taxCount:1,importCount:1,noticeAt:0,poundAt:0}}];return s;}
test('770 navegação única, grupos e carrinho',()=>{
 assert.deepEqual(MENU770.market.map(x=>x[1]),['Mercado','Fragmentos','Eventos','CarPass','VIP']);
 assert.deepEqual(MENU770.bank.map(x=>x[1]),['Visão Geral','Conta Bancária','Contas a Pagar','Bolsa de Valores','Linhas de Créditos','Loteria','Seguradora']);
 assert.deepEqual(MENU770.events.map(x=>x[1]),['Sistema','Novos Lançamentos','Campanhas & Marcos','Marcas']);
 assert.deepEqual(STOCK770.map(x=>x[1]),['Todos','Em Coleção','Favoritos']);
 assert.equal(activeMenu770('bank','emergency'),'credit');assert.equal(activeMenu770('stock','displayed'),'vehicles');assert.equal(activeMenu770('auctions','detran'),'active');assert.equal(eventGroup770('milestones'),'season');assert.equal(eventGroup770('expo'),'contracts');
 const m=menuTabs770('market','regular'),tools=supplierOverview910(fixture(),'regular');assert.match(tools,/data-action="market-favorites"/);assert.match(tools,/data-action="cart762-open"/);assert(tools.indexOf('Favoritos')<tools.indexOf('Carrinho'));assert.equal((m.match(/aria-current=/g)||[]).length,1);assert.match(menuTabs770('sales','','vip',3),/Encomendas • 3\/5/);
});
test('770 IPVA e importação são liquidados independentemente; sem dupla cobrança',()=>{
 const s=fixture(),u=s.inventory[0],before=s.cash;let bank=bankBills767(s,empireState(s,now)),detran=detranPage762(s,now);
 assert.match(bank,/data-op="detranTax770"/);assert.doesNotMatch(bank,/data-op="detranImport/);assert.match(detran,/data-op="detranImport770"/);assert.doesNotMatch(detran,/data-op="detranTax/);
 assert.equal(detranPayment770(s,{op:'detranTax770',id:'u'},now),1000);assert.equal(u.detran762.tax,0);assert.equal(u.detran762.import,400);assert.equal(s.cash,before-1000);
 assert.throws(()=>detranPayment770(s,{op:'detranTax770',id:'u'},now),/Nenhum encargo/);assert.equal(s.cash,before-1000);
 s.cash=399;assert.throws(()=>detranPayment770(s,{op:'detranImportAll770'},now),/Saldo/);assert.equal(u.detran762.import,400);s.cash=500;assert.equal(detranPayment770(s,{op:'detranImportAll770'},now),400);assert.equal(s.cash,100);assert.equal(u.detran762.import,0);
});
test('770 resgate não quita IPVA automaticamente',()=>{const s=fixture(),u=s.inventory[0];u.detran762.poundAt=now-1000;assert.throws(()=>detranRedeemOnly770(s,{id:'u'},now),/Banco Central/);assert.equal(u.detran762.tax,1000);detranPayment770(s,{op:'detranTaxAll770'},now);assert.equal(u.detran762.poundAt,now-1000);detranRedeemOnly770(s,{id:'u'},now);assert.equal(u.detran762.poundAt,0);assert.equal(u.detran762.import,0);});
test('770 conserto é serviço real, desconto de acionista e restauração ao terminar',()=>{const s=fixture(),u=s.inventory[0];const full=repairCost757(s,u),duration=repairDuration770(s,u);s.market762View={workshop:{qty:100,round:round762(now)}};assert.equal(repairCost757(s,u),Math.round(full*.5));assert(repairDuration770(s,u)<duration);assert.match(workshopPage761(s,'u','repair',now),/workshop-repair770/);const cash=s.cash,cost=repairCost757(s,u);repair(s,'u');assert.equal(s.cash,cash-cost);assert.equal(u.condition,60);assert.equal(u.service.type,'mechanic');assert.doesNotMatch(auctionListingPicker770(s),/value="u"/);advanceGarage(s,u.service.end);assert.equal(u.condition,100);assert(!u.service);assert.match(auctionListingPicker770(s),/value="u"/);});
