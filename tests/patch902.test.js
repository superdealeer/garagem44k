import test from "node:test";
import assert from "node:assert/strict";
import {newGame,acceptProposal} from "../src/engine.js";
import {execute} from "../src/domain-commands.js";
import {adminOffer900} from "../src/systems/sales/motor900.js";
import {salesFees900} from "../src/systems/bank/account900.js";
import {round762} from "../src/exchange762.js";
import {previewDeal902,draftArgs902,commitDraft902} from "../src/systems/sales/draft902.js";
import {negotiationMetrics} from "../src/negotiation.js";
import {stockOptions902} from "../src/deal-ui.js";
const fixture=()=>{const s=newGame("Teste");s.tutorialComplete=true;s.level=100;s.cash=1e9;s.pistons=1000;let u=s.inventory[0];let p=adminOffer900(s,{modelId:u.modelId,vip:"false",profile:"economico"});return {s,p,u};};
test("902 Detran is a sale-value bracket, not a player's level; shareholder discount preserved",()=>{
 const {s,u}=fixture();s.market762View={detran:{round:round762(),qty:100}};
 assert.equal(salesFees900(s,u,50000).detran,150);
 assert.equal(salesFees900(s,u,200000).detran,720);
 assert.equal(salesFees900(s,u,1000000).detran,4000);
 assert.equal(salesFees900(s,u,16000000).detran,80000);
 s.level=1;assert.equal(salesFees900(s,u,50000).detran,150);
 delete s.market762View;assert.equal(salesFees900(s,u,50000).detran,750);
});
test("902 opening and selecting a proposal are pure local views; no state mutation",()=>{
 const {s,p}=fixture(),before=structuredClone(s),other=s.inventory[1];
 const a=previewDeal902(s,p.id),b=previewDeal902(s,p.id,other.id);
 assert.equal(a.kind,"proposal");assert.equal(b.deal.unitId,other.id);assert.deepEqual(s,before);
 assert.equal(s.chat.length,before.chat.length);assert.equal(s.proposals[0].id,p.id);
});
test("902 confirm one transaction from unaccepted proposal using locally selected model",()=>{
 const {s,p}=fixture(),other=s.inventory[1];other.cost=1000;
 const d=previewDeal902(s,p.id,other.id),args=draftArgs902(d),q=negotiationMetrics(s,d.deal,d.deal.offer,false,false,false),cash=s.cash;
 assert(execute(s,"negotiate",{...args,id:p.id,amount:d.deal.offer,acceptCurrent:true,trade:false}));
 assert.equal(s.cash-cash,q.cash);assert(!s.inventory.some(u=>u.id===other.id));assert.equal(s.chat.find(c=>c.id===p.id).status,"done");
 assert.equal(s.sales,1);assert.throws(()=>execute(s,"negotiate",{...args,id:p.id,amount:d.deal.offer,acceptCurrent:true,trade:false}));assert.equal(s.sales,1);
});
test("902 invalid draft refuses changed or unavailable exemplar without committing a sale",()=>{
 const {s,p}=fixture(),d=previewDeal902(s,p.id,s.inventory[1].id),args=draftArgs902(d),cash=s.cash;
 assert.throws(()=>commitDraft902(s,p.id,{...args,offer902:d.deal.offer+1}),/mudou/);
 s.inventory=s.inventory.filter(u=>u.id!==d.deal.unitId);
 assert.throws(()=>commitDraft902(s,p.id,args));assert.equal(s.cash,cash);assert.equal(s.sales,0);assert.equal(s.chat.length,0);
});
test("902 persisted conversations can select a new exemplar without modifying actual conversation until submit",()=>{
 const {s,p}=fixture(),c=acceptProposal(s,p.id),old=structuredClone(c),d=previewDeal902(s,c.id,s.inventory.find(u=>u.id!==c.unitId).id);
 assert.equal(d.kind,"chat");assert.deepEqual(c,old);const confirmed=commitDraft902(s,c.id,draftArgs902(d));assert.equal(confirmed.unitId,d.deal.unitId);
});
test("902 stock desk shows at most 12 options, page action needs no database",()=>{
 const {s,p,u}=fixture();s.inventory=Array.from({length:31},(_,i)=>({...u,id:"u"+i,acquired:i}));p.unitId=s.inventory[0].id;
 const c=previewDeal902(s,p.id).deal;let html=stockOptions902(s,c,1);
 assert.equal((html.match(/data-action="deal-unit"/g)||[]).length,12);assert.match(html,/1 \/ 3/);
 html=stockOptions902(s,c,3);assert.equal((html.match(/data-action="deal-unit"/g)||[]).length,7);assert.match(html,/3 \/ 3/);
});
test("902 VIP lot confirmation prepares the local draft and executes the complete lot atomically",()=>{
 const {s,p}=fixture();p.lot900=s.inventory.map(u=>u.modelId);p.minCondition900=0;p.vip900=true;
 const d=previewDeal902(s,p.id),args=draftArgs902(d);assert.equal(s.chat.length,0);
 assert(execute(s,"negotiate",{...args,id:p.id,amount:d.deal.offer}));
 assert.equal(s.sales,2);assert.equal(s.inventory.length,0);assert.equal(s.chat.find(c=>c.id===p.id).status,"done");
});
