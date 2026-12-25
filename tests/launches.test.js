import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {createDefinition,processLaunchEvents,DAY_MS} from "../src/launches.js";
import {chance,priceForChance,profiles} from "../src/negotiation.js";
import {packs} from "../src/catalog.js";
import {marketVehicleCard,variantInfo} from "../src/vehicle-cards.js";
import {getItem} from "../src/catalog.js";
import {newGame} from "../src/engine.js";
const form={brand:"Teste",model:"Carro",year:2027,segment:"Luxo",channel:"CarPass",launchPrice:500000,normalPrice:400000,image:"https://example.com/car.webp",power:300};
test("data e hora explícitas em Brasília; rejeita imagens e dados inválidos",()=>{
 const now=Date.parse("2026-12-25T12:00:00-03:00");
 const c=createDefinition({...form,release:"2027-01-01T18:30"},now);
 assert.equal(c.releaseAt,Date.parse("2027-01-01T18:30:00-03:00"));assert.equal(c.announceAt,now);
 for(const image of ["javascript:alert(1)","data:image/svg+xml;base64,AAA","http://example.com/car.jpg"])assert.throws(()=>createDefinition({...form,image},now),/imagem/);
 assert.throws(()=>createDefinition({...form,normalPrice:-1},now),/Preço/);
});
test("sem peças suficientes não há entrega e ações depois do lançamento não contam",()=>{
 const now=Date.parse("2026-12-25T00:00:00-03:00"),c={...createDefinition(form,now),id:"custom-test"},s={sales:20,purchases:20};let awards=0;
 processLaunchEvents(s,[c],now+15*DAY_MS,()=>awards++);s.sales+=3;processLaunchEvents(s,[c],now+16*DAY_MS,()=>awards++);assert.equal(s.launchEvents[c.id].parts,2);
 s.sales+=50;s.purchases+=50;processLaunchEvents(s,[c],now+30*DAY_MS,()=>awards++);assert.equal(s.launchEvents[c.id].parts,2);assert.equal(awards,0);
});
test("todos os percentuais inteiros de 0 a 100 são selecionáveis, inclusive com perfis de orçamento apertado",()=>{
 for(const style of Object.keys(profiles))for(const type of ["sell","buy"])for(const boost of [false,true]){
  const c={type,style,target:100000,floor:98000,ceiling:108000};
  for(let pct=0;pct<=100;pct++){const amount=priceForChance(c,pct,boost,50000,150000);assert.equal(chance(c,amount,boost),pct,style+" "+type+" "+pct);}
 }
});
test("variantes não duplicam a grade e a loja mantém exclusivamente os tiers novos",()=>{
 const s=newGame(),c=getItem("v1"),html=marketVehicleCard(c,s);
 assert.equal((html.match(/class="car-card /g)||[]).length,1);assert.doesNotMatch(html,/variant-detail/);assert.match(variantInfo(c,s),/Nenhuma outra versão publicada/);
 assert.deepEqual(packs.filter(p=>p.pistons).map(p=>p.pistons).sort((a,b)=>a-b),[1000000,10000000,100000000]);
 assert.deepEqual(packs.filter(p=>p.id.startsWith("fragment")).map(p=>p.fragments),[20,100,500]);
 const source=readFileSync(new URL("../src/app.js",import.meta.url),"utf8");
 assert.match(source,/action\.startsWith\("execute-"\)\?action:"execute-"\+action/);
});
