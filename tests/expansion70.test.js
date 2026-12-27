import {empireState} from "../src/empire.js";
import test from "node:test";
import assert from "node:assert/strict";
import {newGame} from "../src/engine.js";
import {cars} from "../src/catalog.js";
import {state70,command70,trackSale70,contractReward70,advance70,serial70,noteUnit70} from "../src/expansion70.js";
const now=Date.now(),car=cars.find(c=>c.price>0);
const game=()=>({...newGame("Teste"),tutorialComplete:true,cash:1e8,level:50,xp:1e8});
test("contratos só contam vendas após aceitar e recompensam uma única vez",()=>{
 const s=game();trackSale70(s,car,{name:"A"},now);command70(s,{op:"contract",id:"volume"},now);
 for(let i=0;i<12;i++)trackSale70(s,car,{name:"A"},now+i);
 assert.equal(state70(s,now).contracts.volume.progress,12);const cash=s.cash;
 command70(s,{op:"claim",id:"volume"},now);assert(s.cash>cash);assert.throws(()=>command70(s,{op:"claim",id:"volume"},now));
});
test("franquia custa saldo e cria vagas",()=>{const s=game(),c=s.cash,b=s.capacity;command70(s,{op:"franchise"},now);assert(s.cash<c);assert.equal(s.capacity,b+4);assert.equal(s.expansion70.franchise,1);});
test("competição reserva unidade e liquida uma única vez",()=>{const s=game();s.inventory=[{id:"abc",modelId:car.id,condition:100,cleanliness:100,tuning:[]}];command70(s,{op:"compete",id:"abc"},now);assert(s.inventory[0].exhibition);advance70(s,now+900000);assert(!s.inventory[0].exhibition);assert.equal(s.expansion70.results.length,1);const cash=s.cash;advance70(s,now+900001);assert.equal(s.cash,cash);});
test("histórico de exemplar preserva identidade e limita registros",()=>{const u={id:"abc"};for(let i=0;i<20;i++)noteUnit70(u,"Etapa "+i,now+i);assert.equal(u.provenance70.length,12);assert.equal(serial70(u),"44K-ABC");});
test("pista semanal de galpão tem tempo de investigação, projeto único e desconto",()=>{
 const s=game();s.inventory=[];s.capacity=100;empireState(s).salvage=[];command70(s,{op:"barnStart"},now);
 assert.throws(()=>command70(s,{op:"barnBuy"},now));const initial=s.cash;
 command70(s,{op:"barnBuy"},now+900000,{uid:()=>"barn-unit",reservedSlots:()=>0});assert(s.cash<initial);
 assert.equal(s.empire.salvage.length,1);assert.equal(s.empire.salvage[0].cost,Math.round(s.expansion70.barn.offer.cost*.8));assert.throws(()=>command70(s,{op:"barnBuy"},now+900001));
});
