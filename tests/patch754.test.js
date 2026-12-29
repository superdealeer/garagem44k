import test from "node:test";
import assert from "node:assert/strict";
import {cars,getItem,applyCatalog} from "../src/catalog.js";
import * as E from "../src/engine.js";
import {adminEdit} from "../src/domain-commands.js";
import {trade754,publicEconomy754,aggregateEconomy754,setEconomy754,marketEconomy754,seasonProgress754,claimSeason754} from "../src/economy754.js";
import {SPECIALTIES72,careerTarget754,noteClient72} from "../src/career72.js";
import {collectionModels} from "../src/final-2026.js";
test("754 admin can immediately grant multiple event cars without giving normal purchase access",()=>{
 const s=E.newGame();s.tutorialComplete=true;const c=cars.find(c=>c.id.startsWith("street751-"));assert(c);
 assert.throws(()=>adminEdit(s,{operation:"addCar",model:c.id,quantity:2},"gm"),/exclusivo/i);
 adminEdit(s,{operation:"addCar",model:c.id,quantity:2},"admin");
 assert.equal(s.inventory.filter(u=>u.modelId===c.id).length,2);assert.throws(()=>E.buyCar(s,c.id),/exclusivo/i);
 E.grantCampaignReward(s,{carId:c.id,carQuantity:3,adminOverride754:true});E.grantCampaignReward(s,{carId:c.id,carQuantity:1,adminOverride754:true});assert(s.exclusiveEventAwards743[c.id]);
});
test("754 trading affects bounded shared indexes; weekly season claims are idempotent",()=>{
 let s=E.newGame(),now=Date.now();s.tutorialComplete=true;s.empire={location:{state:"RS"}};const c=getItem("v1");for(let i=0;i<20;i++)trade754(s,c,"buy",now);for(let i=0;i<10;i++)trade754(s,c,"sale",now);
 const index=aggregateEconomy754([{economy754:publicEconomy754(s,now)}],now);setEconomy754(index);assert(index.purchases===20&&index.sales===10);assert(marketEconomy754(c)>0&&marketEconomy754(c)<=.15);
 const p=seasonProgress754(s,now);s.level=1;assert(p.personal.length===4);const before=s.pistons;claimSeason754(s,"buy",now);assert(s.pistons>before);assert.throws(()=>claimSeason754(s,"buy",now));setEconomy754(null);
});
test("754 branded original collection, specialty progression and customer spending data",()=>{
 assert(collectionModels("theme:Garagem 44k",Date.now()).some(c=>c.id.startsWith("street751-")));assert(SPECIALTIES72.import&&SPECIALTIES72.supercars);assert(careerTarget754(10,10)>100);
 const s=E.newGame();s.tutorialComplete=true;const c=getItem("v1");noteClient72(s,c,10000,8000,{name:"Teste"});assert.equal(s.career72.customers.Teste.totalSpent,10000);assert.equal(s.career72.customers.Teste.preferences[c.brand],1);
});
