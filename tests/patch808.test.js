import test from "node:test";
import assert from "node:assert/strict";
import {newGame} from "../src/engine.js";
import {gameNow} from "../src/server-clock806.js";
import {getItem} from "../src/catalog.js";
import {bulkPlan808} from "../src/bulk-plan808.js";
import {executeBulk808} from "../src/bulk-executor808.js";
import {detranPage762} from "../src/detran762-ui.js";
import {empirePage} from "../src/empire-ui.js";
import {exchangePanel762,totalCost} from "../src/systems/bank/exchange-ui.js";
import {newCompany762,exchangeQuote762,round762,tradeCompany762} from "../src/exchange762.js";
import {lotteryPage767} from "../src/systems/bank/lottery-ui.js";
import {CommandBatch806} from "../src/mutation-batch806.js";
const now=gameNow(),car=getItem("v1");
const state=()=>{const s=newGame("808");Object.assign(s,{ownerUid:"fixture",tutorialComplete:true,detranEpoch762:now,cash:1e9,level:100,xp:1000000});s.inventory=[];return s;};
const dto=phase=>({step:phase,steps:4,finish:0,lastSlot:Math.floor(now/43200000),tax:0,import:0,taxCount:0,importCount:0,noticeAt:0,poundAt:0});
const unit=(id,phase=0)=>({id,modelId:car.id,cost:car.price,condition:70,cleanliness:70,detran762:dto(phase),dossier72:{origin:"Fornecedor"},acquired:now,wearAt:now});
const selection=(rows,kind,phase)=>({kind,phase,items:rows.map(({id,quantity,cost})=>({id,quantity,cost}))});
test("808: DETRAN groups only selected procedure; no new vehicles included; single consolidated debit",()=>{
 const s=state();s.inventory=[...Array.from({length:4},(_,i)=>unit("d"+i)),unit("docs",1),{...unit("busy"),detran762:{...dto(0),finish:now+60000}}];
 const rows=bulkPlan808(s,"detranStep",0,now),cash=s.cash,total=rows.reduce((n,r)=>n+r.cost,0);assert.equal(rows.length,4);
 s.inventory.push(unit("new"));
 const r=executeBulk808(s,selection(rows,"detranStep",0),{},null,now);
 assert.equal(r.count,4);assert.equal(r.spent,total);assert.equal(s.cash,cash-total);
 assert(s.inventory.slice(0,4).every(u=>u.detran762.finish>now));
 assert.equal(s.inventory.find(u=>u.id==="new").detran762.finish,0);assert.equal(s.inventory.find(u=>u.id==="docs").detran762.finish,0);
 assert.match(detranPage762(s,now),/Documentação em todos/);
});
test("808: Ferro-velho buys all pieces in a single command, never crosses into montagem",()=>{
 const s=state();s.empire={};s.empire.salvage=Array.from({length:4},(_,i)=>({id:"p"+i,modelId:car.id,base:100000,cost:5000,paidCost767:5000,phase:0,missing:10,phaseAt:now-1,duration:86400000,restorationVersion:2}));
 const rows=bulkPlan808(s,"salvageStep",0,now);assert.equal(rows.length,4);assert(rows.every(x=>x.quantity===10));
 assert.match(empirePage(s,"salvage",[],{uid:"fixture"}),/Comprar todas as peças/);
 const r=executeBulk808(s,selection(rows,"salvageStep",0),{},null,now);
 assert.equal(r.count,40);assert.equal(r.spent,120000);assert(s.empire.salvage.every(p=>p.phase===1&&p.missing===0&&p.phaseAt>now));assert.equal(bulkPlan808(s,"salvageStep",1,now).length,0);
});
test("808: phase and quote changes are rejected; cash never goes negative",()=>{
 const s=state();s.inventory=[unit("x"),unit("y")];const rows=bulkPlan808(s,"detranStep",0,now);
 s.inventory[0].detran762.step=1;s.cash=rows[1].cost;const r=executeBulk808(s,selection(rows,"detranStep",0),{},null,now);
 assert.equal(r.count,1);assert.equal(s.cash,0);assert.equal(s.inventory[0].detran762.finish,0);
 const s2=state();s2.inventory=[unit("z")];const q=bulkPlan808(s2,"detranStep",0,now);q[0].cost=0;assert.equal(executeBulk808(s2,selection(q,"detranStep",0),{},null,now).count,0);
});
test("808: Bolsa maximum quote includes scarcity and governance, lottery offers maximum tickets",()=>{
 const s=state(),round=round762(now),c=newCompany762("log",round,2),q=exchangeQuote762(c,s.ownerUid,s,now);
 s.market762Round=round;s.market762View={log:q};s.cash=totalCost(q,100);
 const html=exchangePanel762(s,100,now);assert.match(html,/Comprar máximo · 100%/);
 const prior=s.cash,r=tradeCompany762(c,s.ownerUid,s,{op:"buy",quantity:100},now);assert.equal(prior-s.cash,totalCost(q,100));assert.equal(r.qty,100);
 s.cash=1e9;assert.match(lotteryPage767(s,{},now),/Comprar 5 bilhetes/);
});
test("808: explicit complete groups bypass the debounce",async()=>{
 let sends=0;const q=new CommandBatch806({delay:1000,maxDelay:1000,send:async items=>{sends++;return items.map(()=>({ok:true,value:1}));}});
 const start=performance.now(),r=await q.add({cmd:"bulk808",args:{},scope:"u"},true);
 assert.equal(r,1);assert.equal(sends,1);assert(performance.now()-start<500);
});
