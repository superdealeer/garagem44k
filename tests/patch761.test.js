import test from "node:test";
import assert from "node:assert/strict";
import * as E from "../src/engine.js";
import {getItem} from "../src/catalog.js";
import {currentStage761,stageQuote761,workshopCommand761,advanceWorkshop761,soldWorkshop761,tuningOfferChance761} from "../src/workshop761.js";
import {advanceGarage} from "../src/garage-evolution.js";
import {quotaInterval751,consumeQuota743,refreshQuota743,quotaUsed} from "../src/quota743.js";
import {ensureQuota,noteBuy,channelGoal761} from "../src/beta.js";
import {vehicleValue} from "../src/official-2026.js";
import {commercialPrestige761} from "../src/final-2026.js";
import {commercialBonus761,sale72,career72} from "../src/career72.js";
import {workshopPage761} from "../src/workshop761-ui.js";
const now=Date.now();
function fixture(){const s=E.newGame("Oficina");s.tutorialComplete=true;s.level=75;s.cash=1e8;s.inventory=[{id:"u",modelId:"v1",cost:30000,condition:100,cleanliness:90,tuning:[],wearAt:now}];return s;}
test("761 stages retain unit, block trade during service, capitalize price and finish on clock",()=>{const s=fixture(),u=s.inventory[0],cash=s.cash,q=stageQuote761(u,1);assert(q.fee>0);workshopCommand761(s,{op:"stage",id:"u",stage:1},now);assert.equal(s.cash,cash-q.fee);assert.equal(u.cost,30000+q.fee);assert(u.service);assert.throws(()=>workshopCommand761(s,{op:"stage",id:"u",stage:2},now),/atendimento/);advanceGarage(s,now+q.minutes*60000);assert.equal(currentStage761(u),1);assert(!u.service);assert.equal(u.cleanliness,90);assert(vehicleValue(getItem(u.modelId),100,u.tuning)>vehicleValue(getItem(u.modelId),100,[]));const next=stageQuote761(u,3);assert.equal(next.minutes,4);assert.equal(stageQuote761(u,1),null);});
test("761 preferences are directional; customer orders complete only once",()=>{assert(tuningOfferChance761({type:"sell",tuningPreference74:"tuned"},3)>tuningOfferChance761({type:"sell",tuningPreference74:"tuned"},1));assert(tuningOfferChance761({type:"sell",style:"colecionador"},3)<0);const s=fixture(),q=stageQuote761(s.inventory[0],3);soldWorkshop761(s,s.inventory[0],{id:"x",name:"Cliente"},q,now);advanceWorkshop761(s,now+q.minutes*60000);const completed=s.workshopOrders761[0].completedAt;advanceWorkshop761(s,now+999999);assert.equal(s.workshopOrders761[0].completedAt,completed);});
test("761 independent quota, 8 minutes base and VIP/career reductions",()=>{const s=fixture();s.level=1;assert.equal(quotaInterval751(s,"physical:sale",now),480000);consumeQuota743(s,"salvage:purchase",now);assert.equal(quotaUsed(s,"physical:purchase"),0);refreshQuota743(s,now+479999);assert.equal(quotaUsed(s,"salvage:purchase"),1);refreshQuota743(s,now+480000);assert.equal(quotaUsed(s,"salvage:purchase"),0);s.level=100;s.vipLevel=3;s.vipUntil=now+10000000;assert(quotaInterval751(s,"auction:sale",now)<480000);s.adminQuotaLimits={"salvage:purchase":0};assert.throws(()=>ensureQuota(s,"purchase","salvage"),/8 minutos/);});
test("761 goal awarded once; model expertise and career identity are real",()=>{const s=fixture(),c=getItem("v1"),xp=s.xp;noteBuy(s,"salvage",c);noteBuy(s,"salvage",c);assert.equal(channelGoal761(s,"salvage","purchase").progress,2);assert.equal(s.xp,xp+25);noteBuy(s,"salvage",c);assert.equal(s.xp,xp+25);career72(s);const old=commercialBonus761(s,c);for(let i=0;i<3;i++)sale72(s,c,40000,30000);assert.equal(commercialBonus761(s,c),old+2);assert.equal(commercialPrestige761(8000),"Holding automotiva");assert.match(workshopPage761(s,"u","stage"),/Stage 3/);});
test("9.0 accepted tuning offer deducts once and reserves a client order; rejected offers cost nothing",async()=>{
 const {adminOffer900}=await import("../src/systems/sales/motor900.js"),{quoteCommercial901}=await import("../src/systems/sales/settlement901.js");
 const s=fixture(),u=s.inventory[0],p=adminOffer900(s,{modelId:u.modelId,profile:"entusiasta",vip:"false",rounds:5}),c=E.acceptProposal(s,p.id);
 const original=Math.random;try{
  const q=stageQuote761(u,2),cash=s.cash;
  Math.random=()=>.99999;assert.equal(E.negotiate(s,c.id,Math.round(c.ceiling*1.3),false,false,{acceptCurrent:false,tuningStage:2}),false);
  assert.equal(s.cash,cash);assert.equal(s.workshopOrders761,undefined);assert.equal(c.counterTerms760.tuningStage,2);
  const expected=quoteCommercial901(s,c,u,c.offer,{tuningStage:2});
  assert.equal(E.negotiate(s,c.id,c.offer,false,false,{acceptCurrent:true,tuningStage:2}),true);
  assert.equal(s.workshopOrders761.length,1);assert.equal(s.workshopOrders761[0].fee,q.fee);assert.equal(c.cashReceived,expected.cash);assert.equal(s.cash-cash,expected.cash);assert(!s.inventory.some(x=>x.id===u.id));
 }finally{Math.random=original;}
});
