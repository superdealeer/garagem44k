import test from "node:test";
import assert from "node:assert/strict";
import {ServerClock806,brtClock806,gameNow} from "../src/server-clock806.js";
import {canonicalTheme,collectionsFor,matchCollection,normalizeTaxonomy} from "../src/vehicle-taxonomy804.js";
import {CommandBatch806} from "../src/mutation-batch806.js";
import {executeLocalBatch806} from "../src/local-commands806.js";
import {newGame} from "../src/engine.js";
import {getItem} from "../src/catalog.js";
import {advanceDetran762,docCost762} from "../src/detran762.js";
import {advanceTransport,enqueueDelivery} from "../src/transport.js";
import {nextDeadline806} from "../src/systems/scheduler.js";

test("806 clock ignores changes to device clock and uses BRT display",()=>{
 let mono=120,wall=10;const c=new ServerClock806({monotonic:()=>mono,wall:()=>wall});
 const noon=Date.parse("2027-01-02T12:00:00-03:00");assert.equal(c.now(),10);c.update(noon,100,120);
 wall+=999999999;mono+=2000;assert.equal(c.now(),noon+2010);assert.equal(brtClock806(noon),"12:00:00");assert(c.synchronized);
});
test("806 no category or pure body leaks into collections",()=>{
 const c=normalizeTaxonomy({id:"test",model:"Compass",brand:"Jeep",category:"Mercado",segment:"SUV",collection:"Coleção",collections:["SUV","Mercado","Coleção"]});
 assert.deepEqual(collectionsFor(c),[]);assert(!matchCollection(c,"SUV"));assert.equal(c.collection,"");
 assert.equal(canonicalTheme("Sedãs e SUVs esportivos"),"Esportivos");assert.equal(canonicalTheme("SUVs e picapes"),"");
 assert(matchCollection(c,"Restaurados",{salvage:true}));assert(!matchCollection(c,"Restaurados"));
});
test("806 four Detran procedures are charged in one group, failed item isolated and receipts replay safely",()=>{
 const now=gameNow(),s=newGame("Lote");s.ownerUid="u";s.tutorialComplete=true;s.detranEpoch762=now;s.cash=1e8;const car=getItem("v1");
 s.inventory=Array.from({length:4},(_,i)=>({id:"u"+i,modelId:car.id,cost:car.price,dossier72:{origin:"Fornecedor"},condition:100,cleanliness:100}));
 advanceDetran762(s,now);const expected=s.inventory.reduce((n,u)=>n+docCost762(s,u),0);
 const items=[...s.inventory.map((u,i)=>({id:"r"+i,cmd:"empire",args:{op:"detranStep762",id:u.id}})),{id:"bad",cmd:"empire",args:{op:"detranStep762",id:"missing"}}];
 const before=s.cash,r=executeLocalBatch806(s,{items},{},null,now);
 assert.equal(r.count,4);assert.equal(r.spent,expected);assert.equal(s.cash,before-expected);assert(s.inventory.every(u=>u.detran762.finish>=now));assert.equal(r.rows.at(-1).ok,false);
 const repeat=executeLocalBatch806(s,{items},{},null,now);assert.equal(repeat.spent,0);assert.equal(s.cash,before-expected);assert(repeat.rows.slice(0,4).every(x=>x.replayed));
 assert.throws(()=>executeLocalBatch806(s,{items:[{id:"evil",cmd:"pack",args:{}}]},{},null,now),/incompatível/);
});
test("806 queue consolidates independent actions, preserves special protocol order",async()=>{
 const sends=[],q=new CommandBatch806({delay:10,maxDelay:30,send:async(items,local)=>{sends.push([items.map(x=>x.cmd),local]);return items.map(x=>({ok:true,value:x.id}));}});
 const items=["repair","empire","favorite","empire","buy","empire"].map((cmd,i)=>q.add({id:i,cmd,args:{op:"detranStep762"},scope:"u"}));
 assert.deepEqual(await Promise.all(items),[0,1,2,3,4,5]);assert.deepEqual(sends,[[["repair","empire","favorite","empire"],true],[["buy"],false],[["empire"],true]]);
});
test("806 offline delivery entitlement starts at release time, not login",()=>{
 const s=newGame();s.ownerUid="u";s.tutorialComplete=true;const c=getItem("v1"),now=gameNow();
 enqueueDelivery(s,{id:"future806",modelId:c.id},c,{market:true,toDetran:true,channel804:"Mercado",earliestStart:now+3600000,now});
 advanceTransport(s,now+24*3600000);
 const u=s.inventory.find(x=>x.id==="future806");assert(u);assert(u.acquired<now+24*3600000);assert.equal(s.deliveryEntitlements.length,0);
});
test("806 next precise deadline excludes old observations and includes offline preorder",()=>{
 const now=Date.parse("2027-01-02T12:00:00-03:00");
 const s={inventory:[{detran762:{finish:now+60000}}],deliveryEntitlements:[{earliestStart:now+20000}],proposals:[{expiresAt:now-1}]};
 assert.equal(nextDeadline806(s,{},[],now,now,now),now+20000);
});
