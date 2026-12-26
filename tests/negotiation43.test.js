import test from "node:test";
import assert from "node:assert/strict";
import * as E from "../src/engine.js";
import {chance,priceForChance,profiles,saleSettlement,offerTrade,negotiationBounds} from "../src/negotiation.js";
import {negotiationDesk} from "../src/deal-ui.js";
const setup=()=>{
 const s=E.newGame("Troca 4.3"),u=s.inventory[0];
 s.proposals.unshift({id:"trade-test",name:"Cliente",type:"sell",style:"flexível",modelId:u.modelId,unitId:u.id,target:100000,floor:99000,ceiling:108000,condition:u.condition,tradeId:"v1",tradeValue:30000,defaultRisk:0});
 const c=E.acceptProposal(s,"trade-test");return {s,u,c};
};
test("curva contínua sem saltos artificiais nas antigas fronteiras de orçamento",()=>{
 for(const style of Object.keys(profiles))for(const type of ["sell","buy"])for(const boost of [false,true]){
   const c={type,style,target:100000,ceiling:102000,floor:99000};
   let prev=chance(c,30000,boost);
   for(let amount=30100;amount<=180000;amount+=100){
     const p=chance(c,amount,boost);assert(Math.abs(p-prev)<=1,style+" "+type+" "+amount+": "+prev+"→"+p);
     assert(type==="sell"?p<=prev:p>=prev);prev=p;
   }
 }
});
test("troca altera a chance e permite porcentagens inteiras sem saltos",()=>{
 const {c}=setup();const amount=108000;
 assert(chance(c,amount,false,true)>chance(c,amount,false,false));
 for(const trade of [true,false])for(const boost of [true,false]){
   const {min,max}=negotiationBounds(c,trade);
   for(let pct=0;pct<=100;pct++){
     const p=priceForChance(c,pct,boost,min,max,trade);
     assert.equal(chance(c,p,boost,trade),pct);
   }
 }
});
test("recusar entrada não aceita automaticamente a oferta original; ajuste da condição gera contraproposta",()=>{
 const {s,c}=setup();const random=Math.random;
 try{Math.random=()=>.99;assert(offerTrade(c));const accepted=E.negotiate(s,c.id,c.offer,false,false,{acceptCurrent:true});
 assert.equal(accepted,false);assert.equal(c.status,"open");assert.equal(offerTrade(c),false);assert(c.offer<100000);}
 finally{Math.random=random}
});
test("entrada é debitada uma vez; recebimento, lucro, patrimônio e registro seguem a mesma fórmula",()=>{
 const {s,u,c}=setup(),before=s.cash,profit=s.profit,daily=s.dailyProfit;
 const m=E.negotiationMetrics(s,c,c.offer,false,true);
 assert.equal(m.exchange,30000);assert.equal(m.customerDue,70000);
 assert.equal(m.cash,70000);assert.equal(m.margin,70000-u.cost);assert.equal(m.assetMargin,100000-u.cost);
 assert.match(negotiationDesk(s,c),/Valor restante/);
 assert.match(negotiationDesk(s,c),/Valor do veículo de entrada/);
 assert.equal(E.negotiate(s,c.id,c.offer,true,false,{acceptCurrent:true}),true);
 assert.equal(s.cash-before,70000);assert.equal(s.profit-profit,m.margin);assert.equal(s.dailyProfit-daily,m.margin);
 assert.equal(c.cashReceived,70000);assert.equal(c.received,100000);
 assert.equal(c.realizedProfit,m.margin);assert(s.inventory.some(v=>v.modelId==="v1"&&v.cost===30000));
});
test("calote reduz somente o dinheiro devido e Super Venda mantém bônus separado",()=>{
 const {s,u,c}=setup();const base=saleSettlement(s,c,u,100000,true,false,10000);
 assert.equal(base.cash,60000);assert.equal(base.exchange,30000);
 const sup=saleSettlement(s,c,u,100000,true,true);
 assert.equal(sup.customerDue,70000);assert.equal(sup.gameBonus,100000);assert.equal(sup.cash,170000);
});
