import test from "node:test";
import assert from "node:assert/strict";
import * as E from "../src/engine.js";
import {getItem,cars} from "../src/catalog.js";
import {candidateFit760,chance,dealProbability760,priceForChance,sameFinanceTerms760,saleSettlement} from "../src/negotiation.js";
import {contractSegment760,brandDiscount,contractCommand,contractProgress,exclusiveStatus760} from "../src/contracts71.js";
import {deliveryQuote,supplierDelivery760,enqueueDelivery,advanceTransport} from "../src/transport.js";
import {empireState,financeQuote} from "../src/empire.js";
import {telemetryEnabled760} from "../src/telemetry756.js";
import {maintenanceConfig,CURRENT_RELEASE,maintenanceBlocked} from "../src/maintenance.js";

test("7.6: preferência, ano, potência e preço afetam a chance de propostas reais",()=>{
 const c=getItem("v1"),p={type:"sell",modelId:c.id,desiredModelId:c.id,exactBonus:7,style:"flexível",condition:100,target:100000,ceiling:140000,request:{catalogBudget:true,minYear:2010,minPower:100,maxAmount:160000}};
 const base={...c,year:2011,power:100,price:100000,editableBasePrice:100000};
 const better={...base,year:2025,power:200,price:90000};
 assert(candidateFit760(p,better).points>candidateFit760(p,base).points);
 assert(candidateFit760(p,{...base,price:90000}).points>candidateFit760(p,{...base,price:110000}).points);
 assert(candidateFit760(p,base).points>candidateFit760(p,{...base,id:"v2"}).points);
 assert(candidateFit760({...p,desiredBrand:c.brand},base).points>candidateFit760({...p,desiredBrand:c.brand},{...base,brand:"Outra"}).points);
 assert(chance(p,110000)>chance(p,125000));
 assert(dealProbability760(p,125000,false,false,{warranty:true,finance:true,down:30,installments:6})>chance(p,125000));
 const amount=priceForChance(p,1,false,100000,200000,false);assert.equal(chance(p,amount),1);
});
test("7.6: 1% pode realmente fechar e a contraproposta aceita mantém as condições",()=>{
 const setup=()=>{const s=E.newGame("760"),u=s.inventory[0];s.proposals.unshift({id:"deal760",name:"Cliente",style:"flexível",type:"sell",modelId:u.modelId,unitId:u.id,target:100000,ceiling:140000,floor:70000,condition:u.condition});const c=E.acceptProposal(s,"deal760");return{s,c};};
 const original=Math.random;try{
  const {s,c}=setup();const amount=priceForChance(c,1,false,100000,200000,false);assert.equal(chance(c,amount),1);
  Math.random=()=>.005;assert.equal(E.negotiate(s,c.id,amount,false,false,{acceptCurrent:false}),true);
  const next=setup();Math.random=()=>.999;assert.equal(E.negotiate(next.s,next.c.id,130000,false,false,{acceptCurrent:false,warranty:true}),false);
  assert(sameFinanceTerms760(next.c,{warranty:true}));assert(!sameFinanceTerms760(next.c,{}));
  assert(E.negotiate(next.s,next.c.id,next.c.offer,false,false,{acceptCurrent:true,warranty:true}));
 }finally{Math.random=original;}
});
test("7.6: parceria por nicho, legado e exclusividade com frota separada e advertências",()=>{
 const s=E.newGame("760");s.tutorialComplete=true;s.inventory=[];
 const a=cars.find(c=>c.brand==="BMW"&&contractSegment760(c)==="Esportivos"&&c.marketClass==="Esportivos");
 const b=cars.find(c=>c.brand==="BMW"&&contractSegment760(c)!==contractSegment760(a)&&c.category!=="Fragmentos");
 const other=getItem("v1"),segment=contractSegment760(a);assert(a&&b&&other.brand!==a.brand);
 s.brandContracts71={[a.brand]:{level:3,segmentLevels760:{[segment]:3},legacyLevel760:0,active:null},[other.brand]:{level:2,active:{stage:3,goal:{buy:1}}}};
 assert.equal(brandDiscount(s,a),15);assert.equal(brandDiscount(s,b),0);assert.equal(brandDiscount(s,other),10);
 const now=Date.now();contractCommand(s,{op:"brandExclusive760",id:a.brand},now);
 assert.equal(brandDiscount(s,b),18);assert.equal(brandDiscount(s,other),0);assert.deepEqual(Object.keys(s.brandContracts71),[a.brand]);
 const q=supplierDelivery760(s,a);assert.equal(q.fee,0);assert.equal(q.duration,Math.round(deliveryQuote(a).duration*.75));assert.equal(q.capacity,5);
 for(let i=0;i<6;i++)enqueueDelivery(s,{id:"m"+i,modelId:a.id},a,{now,manufacturer:a.brand});
 enqueueDelivery(s,{id:"normal",modelId:other.id},other,{now});
 assert.deepEqual(s.transportTrips.map(t=>t.cargo.length),[5,1,1]);assert.equal(s.transportTrips[0].start,s.transportTrips[2].start);
 advanceTransport(s,s.transportTrips[0].arrival);assert.equal(s.inventory.filter(u=>u.modelId===a.id).length,5);
 for(let i=0;i<10;i++)contractProgress(s,other,"buy");assert(exclusiveStatus760(s).under);assert.equal(exclusiveStatus760(s).warning,1);
 assert(s.empire.mail.some(m=>m.title.includes("Advertência")));
 contractCommand(s,{op:"brandExit760",id:a.brand});assert.equal(brandDiscount(s,a),15);assert.equal(brandDiscount(s,b),0);assert.equal(brandDiscount(s,other),0);
});
test("7.6: manutenção única e rollback visual, inclusive para contas comuns",()=>{
 const cfg=maintenanceConfig({enabled:false},100,"admin");assert.equal(cfg.release,CURRENT_RELEASE);assert(!maintenanceBlocked({maintenance:cfg},null));
 assert(telemetryEnabled760({edition757:"preview"},true));assert(telemetryEnabled760({},true));assert(!telemetryEnabled760({edition757:"traditional"},true));assert(!telemetryEnabled760({},false));
});

test("7.6: financiamento e garantia da contraproposta preservam entrada e lucro projetado",()=>{
 const s=E.newGame("760");Object.assign(s,{tutorialComplete:true,level:50,pistons:1000});empireState(s).finance={enabled:true,maxPercent:70,installments:6};
 const u=s.inventory[0];s.proposals.unshift({id:"fin",name:"Fin",style:"flexível",type:"sell",modelId:u.modelId,unitId:u.id,condition:u.condition,target:100000,floor:70000,ceiling:140000,defaultRisk:0});
 const c=E.acceptProposal(s,"fin"),original=Math.random;Math.random=()=>.999;
 try{
  const opts={finance:true,warranty:true,down:30,installments:6};assert.equal(E.negotiate(s,c.id,140000,false,false,{...opts,acceptCurrent:false}),false);
  const a=c.offer,settlement=saleSettlement(s,c,u,a,false,false),q=financeQuote(c,settlement.customerDue,30,6);
  assert(E.negotiate(s,c.id,a,false,false,{...opts,acceptCurrent:true}));
  assert.equal(c.projectedProfit760,q.final+settlement.gameBonus+Math.round(a*.025)-u.cost);
  assert.equal(s.empire.receivables.at(-1).remaining,q.total);
  assert.equal(c.cashReceived,q.entry+settlement.gameBonus+Math.round(a*.025));
 }finally{Math.random=original;}
});
