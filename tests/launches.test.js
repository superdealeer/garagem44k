import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {createDefinition,processLaunchEvents,recordLaunchTrade,launchPlan,DAY_MS} from "../src/launches.js";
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
 processLaunchEvents(s,[c],now+15*DAY_MS,()=>awards++);const plan=launchPlan(c,[c],{},now+16*DAY_MS);for(let i=0;i<plan.tasks[0].goal;i++)recordLaunchTrade(s,[c],getItem("v1"),"buy",0,now+16*DAY_MS);processLaunchEvents(s,[c],now+16*DAY_MS,()=>awards++);assert.equal(s.launchEvents[c.id].parts,2);
 s.sales+=50;s.purchases+=50;recordLaunchTrade(s,[c],getItem("v1"),"sale",1e9,now+30*DAY_MS);processLaunchEvents(s,[c],now+30*DAY_MS,()=>awards++);assert.equal(s.launchEvents[c.id].parts,2);assert.equal(awards,0);
});
test("todos os percentuais inteiros de 0 a 100 são selecionáveis, inclusive com perfis de orçamento apertado",()=>{
 for(const style of Object.keys(profiles))for(const type of ["sell","buy"])for(const boost of [false,true]){
  const c={type,style,target:100000,floor:98000,ceiling:108000};
  for(let pct=0;pct<=100;pct++){const amount=priceForChance(c,pct,boost,50000,150000);assert.equal(chance(c,amount,boost),pct,style+" "+type+" "+pct);}
 }
});
test("variantes não duplicam a grade e a loja mantém exclusivamente os tiers novos",()=>{
 const s=newGame(),c=getItem("v1"),html=marketVehicleCard(c,s);
 assert.equal((html.match(/class="car-card /g)||[]).length,1);assert.match(html,/variant-detail/);assert.match(variantInfo(c,s),/Variante cadastrada/);
 assert.deepEqual(packs.filter(p=>p.pistons).map(p=>p.pistons).sort((a,b)=>a-b),[1000000,10000000,100000000]);
 assert.deepEqual(packs.filter(p=>p.id.startsWith("fragment")).map(p=>p.fragments),[20,100,500]);
 const source=readFileSync(new URL("../src/app.js",import.meta.url),"utf8");
 assert.match(source,/action\.startsWith\("execute-"\)\?action:"execute-"\+action/);
});

test("campanhas de cor e marca têm dificuldade e lucro distintos; só operações elegíveis contam",()=>{
 const now=Date.parse("2026-12-28T00:00:00-03:00"),release=now+7*DAY_MS,make=(id,brand,model,price,extra={})=>({id,brand,model,price,year:2025,category:"Populares",...extra});
 const gol=make("gol","Volkswagen","Gol GTI",69000),ford=make("ford","Ford","GT",5000000),audi=make("audi","Audi","A3",150000),audi2=make("audi2","Audi","A4",200000);
 const variant=make("gol-black","Volkswagen","Gol GTI",69000,{color:"Preto",variantOf:"gol",dynamic:true,announceAt:now,releaseAt:release}),supercar=make("ford-blue","Ford","GT",5000000,{color:"Azul",variantOf:"ford",dynamic:true,announceAt:now,releaseAt:release});
 const newAudi=make("new-audi","Audi","RS",500000,{dynamic:true,announceAt:now,releaseAt:release});
 const cars=[gol,ford,audi,audi2,variant,supercar,newAudi],s={};
 const g=launchPlan(variant,cars,{},now),f=launchPlan(supercar,cars,{},now),a=launchPlan(newAudi,cars,{},now);
 assert.equal(g.scope,"model");assert.equal(a.scope,"brand");assert(f.tasks[0].goal>g.tasks[0].goal);assert(f.tasks[2].goal>g.tasks[2].goal);
 recordLaunchTrade(s,cars,audi,"buy",0,now);assert.equal(s.launchEvents[variant.id].scoped.purchases,0);assert.equal(s.launchEvents[newAudi.id].scoped.purchases,1);
 recordLaunchTrade(s,cars,audi2,"sale",a.tasks[2].goal-1,now);recordLaunchTrade(s,cars,audi,"sale",a.tasks[2].goal-1,now);
 assert(!s.launchEvents[newAudi.id].claimed742.includes("one-profit"));
 recordLaunchTrade(s,cars,audi,"sale",-100,now);assert.equal(s.launchEvents[newAudi.id].scoped.totalProfit,(a.tasks[2].goal-1)*2-100);
 const r=s.launchEvents[variant.id];r.parts=7;delete r.scoped;recordLaunchTrade(s,cars,gol,"buy",0,now);assert.equal(r.parts,7);
 for(let i=1;i<g.tasks[0].goal;i++)recordLaunchTrade(s,cars,gol,"buy",0,now);
 for(let i=0;i<g.tasks[1].goal;i++)recordLaunchTrade(s,cars,gol,"sale",g.tasks[3].goal,now);
 assert.equal(r.parts,10);let delivered=0;processLaunchEvents(s,cars,release,c=>{if(c.id===variant.id)delivered++});processLaunchEvents(s,cars,release,c=>{if(c.id===variant.id)delivered++});assert.equal(delivered,1);
});
test("editor de eventos oferece criação livre, metas, prêmios, edição e campanha",async()=>{
 const {eventManager742,eventEditor742}=await import("../src/beta-ui.js"),s=newGame(),now=Date.now();
 s.uiRole="admin";const e={id:"admin-test",title:"Evento de teste",description:"Personalizada",metric:"purchases",goal:12,start:now-60000,end:now+DAY_MS,autoRewards:true,stages:[{id:"stage-1",title:"Etapa",metric:"sales",goal:2,reward:{pistons:25}}]};
 const world={events:[e]},html=eventManager742(s,world),edit=eventEditor742("custom",e.id,s,world);
 assert.match(html,/data-kind="custom" data-id="admin-test"/);assert.match(html,/Modelos das próximas rodadas/);assert.match(edit,/data-admin-operation="editEvent"/);assert.match(edit,/name="stage_0_id" value="stage-1"/);assert.match(edit,/name="metric"/);assert.match(edit,/name="image"/);assert.match(edit,/readonly/);
 assert.match(eventEditor742("template","template-sales",s,world),/data-admin-operation="editBuiltInEvent"/);
 const studio=readFileSync(new URL("../src/theme-studio.js",import.meta.url),"utf8"),app=readFileSync(new URL("../src/app.js",import.meta.url),"utf8");
 assert.match(studio,/\["events","Eventos"\]/);assert.match(studio,/B\.serializeEvent742/);assert.match(app,/B\.eventEditor742/);
});
