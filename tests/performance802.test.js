import test from "node:test";
import assert from "node:assert/strict";
import {LocalBatch802} from "../src/action-batch802.js";
import {rankRows802,DIVISIONS802} from "../src/ranking802.js";
import {statePatch802,stripWorld802,hydrateWorld802} from "../src/player-persistence802.js";
test("8.0.2: cliques em diferentes projetos usam uma fila e um envio",async()=>{
 const sends=[];let done;const complete=new Promise(r=>done=r);
 const q=new LocalBatch802({delay:10,maxDelay:30,send:async items=>{sends.push(items);return {count:items.length}},complete:done});
 for(let i=0;i<4;i++)q.add({key:String(i),limit:1});q.add({key:"1",limit:1});
 await complete;assert.equal(sends.length,1);assert.equal(sends[0].length,4);
});
test("8.0.2: ranking usa apenas quatro indicadores, Google e nível, sem contar NPCs ou filiais na população",()=>{
 const rows=Array.from({length:9},(_,i)=>({uid:"p"+i,sales:i+1,profit:i*100,wealth:i*200,rank802:{sales:i+1,bestProfit:i*10,profit:i*100,wealth:i*200,level:50,google:i!==7}}));
 rows[8].branches750=[{uid:"p8~f",name:"Filial",sales:100,profit:2000,wealth:10000,rank802:{sales:100,bestProfit:1000,profit:2000,wealth:10000}}];
 rows.push({uid:"npc",virtual:true,sales:100000});
 const r=rankRows802(rows);assert.equal(r.length,10);assert.equal(r.find(p=>p.uid==="p8").division802,"Global");assert.equal(r.find(p=>p.uid==="p7").division802,"Diamante");assert.equal(r.find(p=>p.uid==="p8~f").division802,"Global");assert(r.every(p=>DIVISIONS802.includes(p.division802)));
 assert.equal(rankRows802([{uid:"a",sales:0},{uid:"b",sales:0}])[0].division802,"Sem Classificação");
 assert.equal(rankRows802([{uid:"a",sales:1,rank802:{sales:1,google:true,level:99}},{uid:"b",sales:1}]).find(p=>p.uid==="a").division802,"Bronze");
});
test("8.0.2: máscaras de campos mantêm estado não alterado; migração retira apenas cópias globais",()=>{
 const before={cash:10,empire:{salvage:[1],debt:50},branchProfiles750:{f:{cash:1}},inventory:[{id:"x"}]};
 const after={...before,cash:5,empire:{...before.empire,salvage:[2]}};
 assert.deepEqual(statePatch802(before,after),{"state.cash":5,"state.empire.salvage":[2]});
 const clean=stripWorld802({...before,adminEvents:[{id:"a"}],branchProfiles750:{f:{cash:1,salvageSettings:{}}}});
 assert.equal(clean.adminEvents,undefined);assert.equal(clean.branchProfiles750.f.salvageSettings,undefined);assert.deepEqual(clean.inventory,before.inventory);
 assert.deepEqual(hydrateWorld802(clean,{events:[{id:"b"}]}).adminEvents,[{id:"b"}]);
});
