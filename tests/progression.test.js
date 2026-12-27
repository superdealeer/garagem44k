import {inTransit,transitCount,advanceTransport} from "../src/transport.js";
import test from "node:test";
import assert from "node:assert/strict";
import * as E from "../src/engine.js";
import {cars,getItem,packs,applyCatalog} from "../src/catalog.js";
import {careerLevel,xpForLevel,featureUnlocked,startResearch,finishResearch,techBonus} from "../src/progression.js";
import {purchaseBlock,availableAt} from "../src/season.js";
import {MARCH_RELEASE,MARCH_PASS,MARCH_VIP} from "../src/march.js";
import {execute} from "../src/domain-commands.js";
import {marketVehicleCard} from "../src/vehicle-cards.js";
test("carreira progressiva, gates e pesquisas com custo e conclusão única",()=>{
 const s=E.newGame();s.tutorialComplete=true;s.cash=100000;s.pistons=5000;
 assert.equal(careerLevel(s),1);assert(!featureUnlocked(s,"auctions"));
 for(let x=2;x<50;x++)assert(xpForLevel(x+1)-xpForLevel(x)>xpForLevel(x)-xpForLevel(x-1));
 s.xp=xpForLevel(5);assert.equal(careerLevel(s),5);assert(featureUnlocked(s,"connect"));assert(!featureUnlocked(s,"fragments"));
 let now=Date.now();const p=startResearch(s,"crm",now);assert.equal(techBonus(s,"chance"),0);assert(!finishResearch(s,p.end-1));assert(finishResearch(s,p.end));assert.equal(techBonus(s,"chance"),3);assert(!finishResearch(s,p.end+1));
});
test("pacotes premium via WhatsApp e itens virtuais por pistões",()=>{
 const s=E.newGame();s.pistons=100000;
 for(const id of ["vip","pass","club"]){const p=packs.find(p=>p.id===id);assert(p.price&&!p.pistonCost);assert.throws(()=>E.buyPack(s,id),/WhatsApp/);}
 assert.throws(()=>E.buyPack(s,"pistons4"),/WhatsApp/);
 assert.throws(()=>execute(s,"pack",{id:"pistons1"}),/WhatsApp/);
 const p=packs.find(p=>p.pistonCost&&!p.vip&&!p.pass);E.buyPack(s,p.id);assert.equal(s.pistons,100000-p.pistonCost);
});
test("temporada março: 8 renders, acesso antecipado, bônus único mesmo para membro duplo",()=>{
 const list=cars.filter(c=>c.season===3);assert.equal(list.length,8);assert.equal(getItem("v154").season,3);
 const eligible=list.filter(c=>c.category!=="Exclusivo de eventos").sort((a,b)=>a.releaseAt-b.releaseAt),first=eligible[0],at=first.releaseAt,last=Math.max(...eligible.map(c=>c.releaseAt));
 const s=E.newGame();s.tutorialComplete=true;assert(!availableAt(first,s,at-1));assert(availableAt(first,s,at));
 s.pass=true;s.vipUntil=last+86400000;s.vipHistory=[{start:at-16*86400000,end:last+86400000}];
 assert(!availableAt(first,s,at-15*86400000-1));assert(!purchaseBlock(first,s,at-15*86400000));
 E.grantPassCars(s,at-1);assert.equal(s.marchGrants.length,0);
 E.grantPassCars(s,last);assert.equal(s.marchGrants.length,eligible.length);
 for(const c of eligible)assert.equal(inTransit(s).filter(x=>x.unit.modelId===c.id).length,1);
 E.grantPassCars(s,last+86400000);assert.equal(s.marchGrants.length,eligible.length);

});
test("Super Colecionador e Super Concessionária migram uma vez preservando o estoque",()=>{
 const s=E.newGame();s.club=true;s.superCollector=true;
 E.grantClubCollector(s);const n=s.inventory.length+transitCount(s),p=s.pistons;assert(s.clubWelcome&&s.collectorModels.length===cars.filter(c=>!c.color73&&c.category!=="Exclusivo de eventos"&&(!c.releaseAt||Date.now()>=c.releaseAt)).length);assert(n>=s.collectorModels.length*5);assert.equal(p,30500);E.grantClubCollector(s);assert.equal(s.inventory.length+transitCount(s),n);assert.equal(s.pistons,p);
});
test("recompensas base baixas, VIP mais 30%, e campos restritos a administrador",()=>{
 const s=E.newGame();const r=E.rewardFor(10,false,s);s.vipUntil=Date.now()+86400000;
 const vip=E.rewardFor(10,false,s);assert.equal(vip.cash,Math.round(r.cash*1.3));assert.equal(vip.pistons,Math.round(r.pistons*1.3));assert(E.rewardFor(25,false,s).carId);assert(E.rewardFor(15,false,s).superTokens);
 applyCatalog(Date.now());const c=getItem("v1");assert(!marketVehicleCard(c,s).includes("data-inline-key"));s.uiRole="admin";assert(marketVehicleCard(c,s).includes('data-inline-key="power"'));assert(!marketVehicleCard(c,s).includes("variant-card"));assert(marketVehicleCard(c,s).includes("admin-vehicle-config"));
});
