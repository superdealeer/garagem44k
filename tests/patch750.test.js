import test from "node:test";
import assert from "node:assert/strict";
import * as E from "../src/engine.js";
import {getItem,cars} from "../src/catalog.js";
import {ensureBranches,activeProfile,visibleProfile,purchaseBranchTruck,queueBranchTransfer,advanceBranchTrips,BRANCH_TRUCK_PRICE,publicBranches} from "../src/branches750.js";
import {careerLevel,xpForLevel,missionXp750,preserveCareer750} from "../src/progression.js";
import {deliveryQuote} from "../src/transport.js";
import {salesGoalView744,settleSalesGoal744} from "../src/sales-goal744.js";
import {branchPanel72} from "../src/career72-ui.js";
import {marketTicker} from "../src/empire-ui.js";
import {store} from "../src/views.js";
import {compact} from "../src/ui.js";
const now=Date.now();
function root(){const r=E.newGame("Matriz");r.cash=1e8;r.capacity=50;r.level=12;r.tutorialComplete=true;r.ownerUid="owner";r.career72={branches:[{id:"b",name:"Filial RS",slots:30,group:"popular"}]};ensureBranches(r,E.newGame,now);return r;}
test("rede: migração única, identidade isolada, dados e equipe independentes",()=>{
 const r=root(),b=activeProfile(r,"b"),u=r.inventory[0];assert.equal(b.cash,40000);assert.equal(b.inventory.length,0);assert.equal(b.level,1);b.staff.push("seller");assert.equal(r.staff.length,0);b.cash+=500;ensureBranches(r,E.newGame,now);assert.equal(b.cash,40500);assert.equal(visibleProfile(r,"b").ownerUid,"owner");assert.equal(visibleProfile(r,"b").name,"Filial RS");assert.equal(visibleProfile(r,"").name,"Matriz");assert.match(branchPanel72(visibleProfile(r)),/Acessar filial/);
 const old=E.newGame();old.career72={branches:[{id:"old",name:"Antiga",slots:6}]};old.inventory[0].branch72="old";const id=old.inventory[0].id;ensureBranches(old,E.newGame,now);assert(!old.inventory.some(x=>x.id===id));assert.equal(old.branchProfiles750.old.inventory[0].id,id);ensureBranches(old,E.newGame,now);assert.equal(old.branchProfiles750.old.inventory.length,1);
});
test("cegonha própria: 5 vagas, ida e volta, fila, reserva e frete",()=>{
 const r=root(),b=activeProfile(r,"b"),c=getItem("v1");r.inventory=Array.from({length:7},(_,i)=>({...{modelId:c.id,cost:c.price,condition:100,cleanliness:100,tuning:[],acquired:now},id:"u"+i}));
 const ids=r.inventory.map(x=>x.id),before=r.cash;assert.throws(()=>queueBranchTransfer(r,{branch:"b",direction:"out",ids},E.reservedSlots,now),/Adquira/);
 purchaseBranchTruck(r,"b",now);assert.equal(r.cash,before-BRANCH_TRUCK_PRICE);const q=queueBranchTransfer(r,{branch:"b",direction:"out",ids},E.reservedSlots,now);assert.equal(q.fee,7*Math.round(deliveryQuote(c,c.price).fee*.5));assert.deepEqual(r.branchTrips750.map(t=>t.unitIds.length),[5,2]);assert(r.branchTrips750[1].start>=r.branchTrips750[0].arrival);assert.equal(E.reservedSlots(b),7);assert.throws(()=>E.repair(r,ids[0]),/cegonha/);assert.throws(()=>queueBranchTransfer(r,{branch:"b",direction:"out",ids},E.reservedSlots,now),/indisponível/);
 advanceBranchTrips(r,r.branchTrips750[0].arrival-1);assert.equal(b.inventory.length,0);advanceBranchTrips(r,r.branchTrips750[0].arrival);assert.equal(b.inventory.length,5);assert.equal(r.inventory.length,2);advanceBranchTrips(r,r.branchTrips750[0].arrival);assert.equal(b.inventory.length,7);assert.equal(E.reservedSlots(b),0);
 const ret=queueBranchTransfer(r,{branch:"b",direction:"in",ids:ids.slice(0,5)},E.reservedSlots,now+1e8);assert.equal(ret.fee,5*Math.round(deliveryQuote(c,c.price).fee*.75));assert.deepEqual(r.branchTrips750.map(t=>t.unitIds.length),[2,2,1]);assert.equal(r.branchTruckBusyUntil750,r.branchTrips750.at(-1).arrival);advanceBranchTrips(r,r.branchTruckBusyUntil750);assert.equal(r.inventory.length,5);assert.equal(b.inventory.length,2);assert.equal(new Set([...r.inventory,...b.inventory].map(x=>x.id)).size,7);
});
test("carreira 100, XP crescente e trilha inteira, valores compactos",()=>{
 assert.equal(careerLevel({xp:xpForLevel(100)}),100);assert.equal(careerLevel({xp:1e12}),100);assert.equal(xpForLevel(10),250*9+85*81);for(let n=2;n<100;n++)assert(xpForLevel(n+1)-xpForLevel(n)>xpForLevel(n)-xpForLevel(n-1));
 assert.equal(missionXp750(100),10000);assert.equal(missionXp750(2500),xpForLevel(100));const legacy={xp:250*49+85*49*49,level:1};preserveCareer750(legacy);assert.equal(careerLevel(legacy),50);
 assert.match(compact(1e15),/qua/);assert.match(compact(1e18),/qui/);assert.match(store(root(),"summary"),/store-hero750/);assert.equal((marketTicker().match(/44K NEWS/g)||[]).length,1);
});
test("meta zera e dobra; checkpoint antigo não repete recompensa",()=>{
 const s=root();let count=0;s.sales=50;settleSalesGoal744(s,cars,()=>count++,now);assert.equal(count,1);assert.equal(salesGoalView744(s,cars,now).done,0n);assert.equal(salesGoalView744(s,cars,now).next,100n);s.sales=149;assert.equal(settleSalesGoal744(s,cars,()=>count++,now),0);s.sales=150;settleSalesGoal744(s,cars,()=>count++,now);assert.equal(count,2);assert.equal(salesGoalView744(s,cars,now).done,0n);
 s.salesGoal744={lastTarget:"100",completed:2};s.sales=110;assert.equal(salesGoalView744(s,cars,now).done,10n);
});
