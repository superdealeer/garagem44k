import test from 'node:test';
import assert from 'node:assert/strict';
import {passRotation753,applyPassRotation753,LEGACY_PASS_RELEASE753,PASS_INTERVAL753,passBenefit753} from '../src/carpass753.js';
import {cars,getItem,regularCars,applyCatalog} from '../src/catalog.js';
import {purchaseBlock} from '../src/season.js';
import {adminDeliveryRows753,adminCompleteDeliveries753} from '../src/admin-deliveries753.js';
import {advanceBranchTrips,ensureBranches,queueBranchTransfer} from '../src/branches750.js';
import {advanceTransport,enqueueDelivery} from '../src/transport.js';
import {adminDeliveries753} from '../src/admin-account-ui.js';
import * as E from '../src/engine.js';
const day=86400000,now=LEGACY_PASS_RELEASE753;
test('753 rotation: equal launch dates one model at a time; color follows root; future release has minimum 45 days',()=>{
 const model=(id,releaseAt=now,extra={})=>({id,brand:'Test',model:id,year:2026,category:'CarPass',segment:'CarPass',collection:'CarPass',basePrice:500000,releaseAt,...extra});
 const a=model('a'),b=model('b'),color=model('color',now,{model:'a',variantOf:'a',color:'Azul'}),late=model('late',now+300*day),event=model('event',now,{category:'Exclusivo de eventos'});
 const rows=[late,color,b,event,a];const schedule=passRotation753(rows);
 assert.deepEqual(schedule.map(x=>x.id),['a','b','late']);
 assert.deepEqual(schedule.map(x=>x.exitAt),[now+45*day,now+90*day,now+345*day]);
 assert.deepEqual(new Set(schedule[0].members),new Set(['a','color']));
 applyPassRotation753(rows,now+45*day);assert.equal(a.category,'Mercado');assert.equal(color.category,'Mercado');assert.equal(a.marketClass,'Luxo');assert.equal(b.category,'CarPass');assert.equal(event.category,'Exclusivo de eventos');
 assert(a.collections.includes('De Luxo'));assert.equal(passBenefit753({passStartedAt753:now},a),true);assert.equal(passBenefit753({passStartedAt753:now+46*day},a),false);
});
test('753 real catalog: first exit changes actual purchase eligibility and normal market, next remains exclusive',()=>{
 try{applyCatalog(now,{});const base=cars.filter(c=>c.passExitAt753&&!c.variantOf).sort((a,b)=>a.passExitAt753-b.passExitAt753);
 assert(base.length>30);const a=base[0].id,b=base[1].id,exit=base[0].passExitAt753;assert.equal(base[1].passExitAt753-exit,PASS_INTERVAL753);
 applyCatalog(exit-1,{});assert.match(purchaseBlock(getItem(a),{pass:false,level:100},exit-1),/CarPass/);
 applyCatalog(exit,{});assert.equal(purchaseBlock(getItem(a),{pass:false,level:100},exit),'');assert(regularCars.some(c=>c.id===a));assert.equal(getItem(b).category,'CarPass');
 applyCatalog(exit+PASS_INTERVAL753,{});assert(regularCars.some(c=>c.id===b));
 }finally{applyCatalog(Date.now(),{});}
});
test('753 selective mass delivery: regular cargo, deferred awards and partial branch transfer are preserved',()=>{
 const root=E.newGame('Matriz');root.cash=1e9;root.capacity=100;root.career72={branches:[{id:'branch',name:'Filial',slots:40,truck750:true}]};ensureBranches(root,E.newGame,now);
 const branch=root.branchProfiles750.branch;const incoming=root.inventory.map(u=>u.id);
 queueBranchTransfer(root,{branch:'branch',direction:'out',ids:incoming},E.reservedSlots,now);
 const car=getItem('v29'),unit=id=>({id,modelId:car.id,cost:car.price,condition:100,tuning:[]});
 enqueueDelivery(branch,unit('one'),car,{now,grant:true});enqueueDelivery(branch,unit('two'),car,{now,grant:true});
 branch.deliveryEntitlements=[{unit:unit('deferred'),source:'CarPass',duration:100000,fee:0}];
 assert.equal(adminDeliveryRows753(root,'branch').length,5);
 const r=adminCompleteDeliveries753(root,'branch',{ids:['one','deferred',incoming[0]]},now+1000);
 assert.equal(r.count,3);assert.deepEqual(new Set(branch.inventory.map(u=>u.id)),new Set(['one','deferred',incoming[0]]));
 assert.deepEqual(adminDeliveryRows753(root,'branch').map(x=>x.id),['two',incoming[1]]);
 assert.equal(root.branchTrips750[0].unitIds.length,1);assert.equal(branch.branchIncoming750,1);
 assert.equal(root.inventory.some(u=>u.id===incoming[0]),false);
 assert.equal(root.inventory.find(u=>u.id===incoming[1]).branchTransfer750,root.branchTrips750[0].id);
 assert.equal(adminCompleteDeliveries753(root,'branch',{ids:['one',incoming[0]]},now+1000).count,0);
 assert.equal(adminCompleteDeliveries753(root,'branch',{all:true},now+2000).count,2);
 assert.equal(adminDeliveryRows753(root,'branch').length,0);assert.equal(branch.branchIncoming750,0);
 advanceBranchTrips(root,now+10*day);advanceTransport(branch,now+10*day);assert.equal(branch.inventory.length,5);
 assert.equal(new Set(branch.inventory.map(u=>u.id)).size,5);
 assert(branch.inventory.every(u=>!u.branchTransfer750));
});
test('753 UI shows selectable deliveries with scope, filters and network action',()=>{
 const s=E.newGame();const html=adminDeliveries753({state:s,target:'owner',branch:'',deliveries:[{id:'unit',modelId:'v29',source:'CarPass',at:now+day}],networkPending:4},'admin');
 assert.match(html,/name="units" value="unit"/);assert.match(html,/data-delivery-category753/);assert.match(html,/value="network"/);assert.match(html,/name="branchId" value=""/);assert.equal(adminDeliveries753({state:s},'gm'),'');
});
