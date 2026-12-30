import test from "node:test";
import assert from "node:assert/strict";
import {vehicleValue,financeBonus,missionEligible,careerAchievements,garageCount} from "../src/official-2026.js";
import {marketNews} from "../src/vehicle-groups.js";
import {marketPrice} from "../src/season.js";
import {ensureQuota,noteBuy,noteSale,refreshLimits,leagueDayKey} from "../src/beta.js";
import {mailAction,mailAll,processMailVehicles} from "../src/mail.js";
import {compact} from "../src/ui.js";
import {newGame,MAX_REWARD_LEVEL} from "../src/engine.js";
import {staffCanHandle} from "../src/empire.js";
import {updatesPage} from "../src/views.js";
import {getItem} from "../src/catalog.js";
test("6.3: condition, compact currency, and financing respect economic boundaries",()=>{
 const c={price:130000,basePrice:100000};assert.equal(vehicleValue(c,0),0);assert.equal(vehicleValue(c,80),80000);assert.equal(vehicleValue(c,95),123500);
 assert.match(compact(1e12),/tri/);assert.match(compact(-2e9),/bi/);
 assert.equal(financeBonus(0,1,14),0);assert.equal(financeBonus(60,99,1),0);assert(financeBonus(60,20,6)>financeBonus(60,80,2));
});
test("6.3: news schedule has exactly five natural incidents per BRT day and one-minute delay",()=>{
 const start=Date.parse("2026-12-27T00:00:00-03:00");let disasters=0;
 for(let i=0;i<480;i++){const at=start+i*180000,n=marketNews(at);assert.equal(n.active,false);assert.equal(marketNews(at+60000).active,true);if(/Enchente|Tempestade|Deslizamento|Vendaval|Seca/.test(n.title))disasters++;}
 assert.equal(disasters,5);const c={id:"rare",category:"CarPass",basePrice:100000,price:100000};for(let i=0;i<100;i++){const n=marketPrice(c,start+i*180000);assert(n>=100000&&n<=130000);}
});
test("6.3: channel quotas are independent and repeat after eight hours",()=>{
 const s=newGame();refreshLimits(s);for(let i=0;i<10;i++)noteBuy(s,"auction");assert.throws(()=>ensureQuota(s,"purchase","auction"),/Limite/);ensureQuota(s,"purchase","marketplace");ensureQuota(s,"purchase","physical");
 for(let i=0;i<15;i++)noteSale(s,10,5,0,"marketplace");assert.throws(()=>ensureQuota(s,"sale","marketplace"),/Limite/);ensureQuota(s,"sale","physical");assert.equal(leagueDayKey(Date.now()),leagueDayKey(Date.now()+1000));
});
test("6.3: legacy missions preserved, advanced missions require objectives, protected vehicle stays with player",()=>{
 const s=newGame();s.xp=MAX_REWARD_LEVEL*100;assert(missionEligible(385,s));s.sales=0;assert(!missionEligible(386,s));s.sales=2;assert(missionEligible(386,s));assert.equal(careerAchievements(s).length,50);
 const u=s.inventory[0];u.staffProtected=true;assert(!staffCanHandle(s,u));u.displayed=true;assert.equal(garageCount(s),s.inventory.length-1);assert.match(updatesPage(),/universo Garagem 44K/i);
});
test("6.3: bulk mail grants once, marks messages read and does not lose a car waiting for capacity",()=>{
 const s=newGame();s.capacity=s.inventory.length;const now=Date.now(),world={mail:[{id:"m",start:now-1,end:now+10000,reward:{cash:100,carId:getItem("v1").id}}]};let cash=0,cars=0;
 const grant=(state,r)=>{cash+=r.cash||0;if(r.carId){cars++;state.inventory.push({modelId:r.carId});}};
 assert.deepEqual(mailAll(s,world,grant,now),{read:2,claimed:0});assert.equal(cash,100);s.capacity++;assert.deepEqual(mailAll(s,world,grant,now),{read:0,claimed:1});assert.equal(cash,100);assert.equal(cars,1);
});
