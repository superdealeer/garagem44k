import test from "node:test";
import assert from "node:assert/strict";
import {getItem} from "../src/catalog.js";
import {encodeFilterScope764} from "../src/event-target743.js";
import {normalizeScope,recordEventTrade743,readEventMetric743,goalKey} from "../src/event-goals743.js";
import {elapsedBatchHours,globalMaintenanceDue,preciseDeadlineDue,MAINTENANCE_MS} from "../src/systems/scheduler.js";
import {setModuleMaintenance,assertSystem,systemForCommand,systemForExchange,loadSystem} from "../src/systems/registry.js";
import {milestoneStatus,certifyMilestone763,claimMilestone} from "../src/milestones763.js";
test("eventos combinam catálogo, faixa, canal e margem sem contar outros negócios",()=>{
 const c=getItem("v1"),s={},scope=normalizeScope("sales",encodeFilterScope764({brand:c.brand,model:c.id,minYear:c.year,maxPrice:c.price,channel:"marketplace",profitable:true})),k=goalKey({metric:"sales",scope});
 recordEventTrade743(s,c,"sale",110,100,0,"marketplace");
 recordEventTrade743(s,c,"sale",90,100,0,"marketplace");
 recordEventTrade743(s,c,"sale",110,100,0,"physical");
 assert.equal(readEventMetric743(s,k,()=>0),1);
 assert.equal(readEventMetric743(s,"sales|"+encodeURIComponent("brand:"+c.brand),()=>0),3);
 assert.throws(()=>normalizeScope("sales",encodeFilterScope764({minYear:2025,maxYear:2020})),/Faixa/);
 assert.throws(()=>normalizeScope("purchases",encodeFilterScope764({profitable:true})),/vendas/);
});
test("lotes de oito horas não alteram prazo de entrega e não perdem vencimento de salários",()=>{
 assert.equal(elapsedBatchHours(0,MAINTENANCE_MS-1),0);
 assert.equal(elapsedBatchHours(0,MAINTENANCE_MS),8);
 assert.equal(elapsedBatchHours(0,4*MAINTENANCE_MS),24);
 const t=Date.UTC(2027,0,1,3);assert.equal(globalMaintenanceDue(t,t+MAINTENANCE_MS-1),false);assert.equal(globalMaintenanceDue(t,t+MAINTENANCE_MS),true);
 const s={inventory:[{detran762:{finish:t+60000}}]};assert(preciseDeadlineDue(s,t,t+60000));assert(!preciseDeadlineDue(s,t+60000,t+61000));
});
test("módulos bloqueiam novas operações e preservam liquidações e administrador",async()=>{
 const world={system70:setModuleMaintenance({}, {system:"workshop",paused:"true"},100,"admin")};
 assert.throws(()=>assertSystem(world,systemForCommand("workshop761"),null),/manutenção/);
 assert.doesNotThrow(()=>assertSystem(world,systemForCommand("workshop761"),"admin"));
 assert.equal(systemForCommand("empire",{op:"detranRedeem762"}),undefined);assert.equal(systemForExchange("cancel"),undefined);
 let count=0;const loader=()=>{count++;return {loaded:true};};await Promise.all([loadSystem("test764",loader),loadSystem("test764",loader)]);assert.equal(count,1);
});
test("marco de lucro total para todos: certificação, contas antigas e resgate único",()=>{
 const t={id:"2027-1",from:100,until:1000,metric:"lifetimeProfit",mode:"unique",goal:2,perPlayer:5000000,minContribution:1,audience:"all",reward:{cash:100}};
 const rows=[{uid:"a",profit:5000000,registeredAt763:1},{uid:"b",profit:3000000,branches750:[{profit:2000000}],registeredAt763:2},{uid:"c",profit:0,registeredAt763:3},{uid:"npc",profit:1e9,virtual:true}];
 assert.equal(milestoneStatus(t,rows,"c",200).total,2);assert(!milestoneStatus(t,rows,"c",200).ready);
 const done=certifyMilestone763(t,rows,200);assert(milestoneStatus(done,rows,"c",250).ready);
 assert(!milestoneStatus(done,[...rows,{uid:"late",registeredAt763:201}],"late",250).ready);
 const s={};claimMilestone(s,done,rows,"c",250,(s,r)=>s.cash=r.cash);assert.equal(s.cash,100);assert.throws(()=>claimMilestone(s,done,rows,"c",250,()=>{}),/resgatada/);
});
