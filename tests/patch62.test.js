import test from "node:test";
import assert from "node:assert/strict";
import * as E from "../src/engine.js";
import {cars,getItem} from "../src/catalog.js";
import {salvageOffers,salvageBudget,salvageDuration,newSalvage,salvageStep,completeSalvage,salvageEligible} from "../src/salvage.js";
import {staffLimit,staffHappiness,staffEfficiency,setStaffWage,staffSalePrice} from "../src/staff-management.js";
import {empireState} from "../src/empire.js";
import {normalizeTheme} from "../src/theme.js";
import {brandArt,BRANDS,trophyTier} from "../src/brand-art.js";
import {market,shell} from "../src/views.js";
test("6.2: ferro-velho respeita nível, custo total, seis fases e entrega idempotente",()=>{
 const s=E.newGame("Novato"),now=Date.now();empireState(s);s.cash=1e9;s.level=1;s.xp=0;
 const offers=salvageOffers(s,now,{models:[cars.find(c=>c.year<=2015&&c.price>2e6)?.id]});
 assert(offers.length);assert(offers.every(x=>salvageEligible(getItem(x.modelId),s,now)));
 const v=newSalvage(offers[0],"test",now);s.empire.salvage.push(v);assert.equal(v.phase,0);assert.throws(()=>salvageStep(v,now,()=>{}),/Aguarde/);
 let debit=v.cost;for(let i=0;i<10;i++)salvageStep(v,v.phaseAt,n=>debit+=n);assert.equal(v.phase,1);
 while(v.phase<5)salvageStep(v,v.phaseAt,n=>debit+=n);
 assert.equal(debit,Math.floor(v.base*.75));assert.equal(salvageBudget(v.base).reduce((a,b)=>a+b),debit);
 assert(v.phaseAt-now>=24*3600000-10&&v.phaseAt-now<=168*3600000+10);
 assert.equal(completeSalvage(s,v.phaseAt-1),0);assert.equal(completeSalvage(s,v.phaseAt),1);assert.equal(completeSalvage(s,v.phaseAt),0);assert(s.deliveryUnread.includes("restore-test"));
});
test("6.2: funcionários por setor, salário altera felicidade, produção e preço",()=>{
 const s=E.newGame();empireState(s);s.cash=1e8;s.level=1;s.xp=0;
 assert.equal(staffLimit(1,"management"),0);assert.throws(()=>E.hire(s,"manager"),/nível/);E.hire(s,"seller");E.hire(s,"analyst");assert.throws(()=>E.hire(s,"advisor"),/nível|Limite/);
 setStaffWage(s,"seller",425);const low=staffEfficiency(s,"seller"),price=staffSalePrice(s,"seller",100000,100);assert.equal(staffHappiness(s,"seller"),0);
 setStaffWage(s,"seller",1700);assert.equal(staffHappiness(s,"seller"),100);assert(staffEfficiency(s,"seller")>low);assert(staffSalePrice(s,"seller",100000,100)>price);assert.throws(()=>setStaffWage(s,"seller",0));setStaffWage(s,"seller",850);const before=staffEfficiency(s,"seller");s.level=10;E.hire(s,"manager");setStaffWage(s,"manager",3600);assert(staffEfficiency(s,"seller")>before);
});
test("6.2: Studio preserva seleção, títulos e banners sem escrever no mercado",()=>{
 const t=normalizeTheme({content:{salvage:{models:["v1","v1","v2"],titles:{v1:"Meu restauro"}},events:{"launch:v1":{image:"assets/hero-market.webp",title:"Estreia"}},pages:{salvage:{title:"História"},market:{title:"Não permitido"}}}});
 assert.deepEqual(t.content.salvage.models,["v1","v2"]);assert.equal(t.content.events["launch:v1"].title,"Estreia");assert.equal(t.content.pages.salvage.title,"História");assert(!t.content.pages.market);
 assert.throws(()=>normalizeTheme({content:{events:{one:{image:"javascript:alert(1)"}}}}));
});
test("6.2: mercado ordenado por preço, próxima leva e menu com alertas",()=>{
 const s=E.newGame();s.tutorialComplete=true;s.level=50;s.deliveryUnread=["x","y"];const html=market(s,"all","Todas","",2,false,{},8);
 const prices=[...html.matchAll(/data-vehicle-key="market:([^"]+)"/g)].map(x=>getItem(x[1]).price);
 assert.equal(prices.length,8);assert(prices.every((x,i)=>!i||x>=prices[i-1]));assert.match(html,/data-action="market-page"/);
 const nav=shell(s,"sales","","firebase",{uid:"test"});assert.match(nav,/\+2<\/span>/);assert.match(nav,/🏎️/);assert.doesNotMatch(nav,/data-page="staff"|data-page="rewards"|data-page="rank"/);
 assert(BRANDS.length===52);assert.match(brandArt("Bugatti"),/brand-emblem/);assert.equal(trophyTier("Magnata Gold"),"silver");assert.equal(trophyTier("Magnata Black"),"gold");
});
