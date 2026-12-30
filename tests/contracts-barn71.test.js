import test from "node:test";
import assert from "node:assert/strict";
import * as E from "../src/engine.js";
import {cars,getItem} from "../src/catalog.js";
import {empireState} from "../src/empire.js";
import {noteSale} from "../src/beta.js";
import {licensing} from "../src/vehicle-groups.js";
import {collectionModels} from "../src/final-2026.js";
import {contractOffers,contractCommand,contractProgress,contractReady,activeContracts,brandDiscount,supplierPrice,contractEnds,eligibleBrands,contractSegment760} from "../src/contracts71.js";
import {barnEligible,barnPool,barnCommand,searchSite,lotPreview,settleBarn,LOCATIONS} from "../src/barn71.js";
import {salvageNextCost,salvageStep} from "../src/salvage.js";
import {purchaseSummary} from "../src/purchase-ui.js";
import {contractsPage} from "../src/contracts71-ui.js";
import {barnExplorePage,barnLotsPage} from "../src/barn71-ui.js";
const now=Date.now();
const game=()=>{const s=E.newGame("Teste 71");Object.assign(s,{tutorialComplete:true,level:50,xp:1e8,cash:1e10,capacity:1000,inventory:[],adminQuotaLimits:{"physical:purchase":10000,"physical:sale":10000}});empireState(s);return s;};
test("contratos rotativos, metas específicas e desconto real de 5%, 10%, 15%",()=>{
 const s=game(),offers=contractOffers(s,now);
 assert(offers.length>0&&offers.length<=5);assert.deepEqual(contractOffers(s,now),offers);
 assert.notDeepEqual(contractOffers(s,contractEnds(now)+1).map(o=>o.brand),offers.map(o=>o.brand));
 const o=offers[0],brand=o.brand,car=eligibleBrands(s,now).get(brand)[0],base=car.price;
 const accept=t=>contractCommand(s,{op:"brandAccept",id:brand},t),claim=t=>contractCommand(s,{op:"brandClaim",id:brand},t);
 assert.equal(brandDiscount(s,car),0);contractProgress(s,car,"buy");accept(now);
 assert.throws(()=>claim(now));assert.equal(activeContracts(s,now)[0].buys,0);
 for(let i=0;i<o.goal.buys;i++)E.buyCar(s,car.id);
 assert(contractReady(activeContracts(s,now)[0]));claim(now);
 assert.equal(brandDiscount(s,car),5);assert(!contractOffers(s,now).some(x=>x.brand===brand));assert.equal(car.price,base);
 const cash=s.cash,expected=supplierPrice(s,car);E.buyCar(s,car.id);assert.equal(cash-s.cash,expected+licensing(car,expected));
 assert.match(purchaseSummary(car,s),/Contrato da marca/);
 let t=contractEnds(now)+1;
 for(let stage=2;stage<=3;stage++){
  for(let i=0;i<100&&!contractOffers(s,t).some(x=>x.brand===brand);i++)t=contractEnds(t)+1;
  const offer=contractOffers(s,t).find(x=>x.brand===brand);assert(offer);assert.equal(offer.stage,stage);accept(t);
  for(let i=0;i<offer.goal.buys;i++)contractProgress(s,car,"buy");
  assert.throws(()=>claim(t));for(let i=0;i<offer.goal.sales;i++)noteSale(s,10000,8000,0,"physical",car);
  if(stage===3){if(activeContracts(s,t)[0].collection.total)assert.throws(()=>claim(t));for(const c of collectionModels(brand,t))s.inventory.push({id:"exposed-"+c.id,modelId:c.id,displayed:true});}
  claim(t);assert.equal(brandDiscount(s,car),stage*5);assert.throws(()=>claim(t));t=contractEnds(t)+1;
 }
 assert(!contractOffers(s,t).some(x=>x.brand===brand&&x.segment===o.segment));assert.match(contractsPage(s,t),/Descontos conquistados/);
});
test("aceite continua fora da rodada, compras de outras marcas não avançam",()=>{
 const s=game(),o=contractOffers(s,now)[0];contractCommand(s,{op:"brandAccept",id:o.brand},now);
 const c=cars.find(c=>c.brand!==o.brand);contractProgress(s,c,"buy");assert.equal(activeContracts(s,now)[0].buys,0);
 const t=contractEnds(now)+1;assert.equal(activeContracts(s,t)[0].brand,o.brand);
});
test("quatro áreas, níveis, corte 2025 e descoberta com espera e restauração única",()=>{
 const s=game(),api={uid:E.uid,reservedSlots:E.reservedSlots};assert.equal(LOCATIONS.length,4);
 assert(barnPool(s,now).some(c=>c.year===2025));assert(!barnPool(s,now).some(c=>c.year>2025));assert(!barnEligible({...cars[0],year:2026},s,now));
 const cash=s.cash;barnCommand(s,{op:"search",id:"industrial"},now,api);
 const a=searchSite(s,"industrial",now),item=a.search.items[0];assert.equal(cash-s.cash,a.fee);
 assert.throws(()=>barnCommand(s,{op:"search",id:a.id},now,api));assert.throws(()=>barnCommand(s,{op:"recover",id:item.id},now,api));
 const t=a.search.ready;barnCommand(s,{op:"recover",id:item.id},t,api);assert.throws(()=>barnCommand(s,{op:"recover",id:item.id},t,api));
 const project=s.empire.salvage[0];assert.equal(project.modelId,item.modelId);assert(project.duration>=86400000&&project.duration<=7*86400000);
 while(project.phase<5)salvageStep(project,project.phaseAt,()=>{});assert(project.cost<=Math.floor(project.base*.75));
 assert.match(barnExplorePage(s,t),/Galpões rurais/);
 const novice=E.newGame("Novato");novice.tutorialComplete=true;assert.throws(()=>barnCommand(novice,{op:"search",id:"industrial"},now,api));
});
test("lote fechado divulga veículos, reserva dinheiro, reembolsa perdedor e não duplica vencedor",()=>{
 const api={uid:E.uid,reservedSlots:E.reservedSlots},s=game(),lotNow=lotPreview(s,now).start+1000,p=lotPreview(s,lotNow);assert(p.count>=2);
 const cash=s.cash;barnCommand(s,{op:"lotBid",amount:p.min},lotNow,api);assert.equal(s.cash,cash-p.min);
 assert.match(barnLotsPage(s,lotNow),/Seu lance reservado/);
 assert(settleBarn(s,p.end,api));assert.equal(s.cash,cash);assert.equal(s.barn71.lot.status,"lost");assert(!settleBarn(s,p.end+1,api));assert.equal(s.empire.salvage.length,0);
 const w=game(),q=lotPreview(w,lotNow),wc=w.cash;barnCommand(w,{op:"lotBid",amount:q.min},lotNow,api);barnCommand(w,{op:"lotBid",amount:q.max},lotNow,api);
 assert.equal(w.cash,wc-q.max);assert(settleBarn(w,q.end,api));assert.equal(w.barn71.lot.status,"won");assert.equal(w.empire.salvage.length,q.count);assert(!settleBarn(w,q.end+1,api));assert.equal(w.empire.salvage.length,q.count);assert.equal(w.empire.salvage.reduce((n,x)=>n+x.cost,0),q.max);
});
