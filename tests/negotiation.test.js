import test from "node:test";
import assert from "node:assert/strict";
import * as E from "../src/engine.js";
import { chance, IPVA_BONUS, IPVA_COST } from "../src/negotiation.js";
import { salesDesk, negotiationDesk } from "../src/deal-ui.js";

const setup=()=>{
  const s=E.newGame("Mesa de testes"), u=s.inventory[0];
  s.pistons=1000;
  s.proposals.unshift({id:"test-deal",name:"Cliente Teste",style:"flexível",type:"sell",
    modelId:u.modelId,unitId:u.id,target:100000,ceiling:138000,floor:72000,condition:u.condition});
  return {s,u,c:E.acceptProposal(s,"test-deal")};
};
test("curva flexível coincide com o exemplo; outros clientes reagem de forma diferente",()=>{
  const c={type:"sell",style:"flexível",target:100000,attempts:0};
  assert.equal(chance(c,100000),90);
  assert.equal(chance(c,116000),52);
  assert.equal(chance(c,116000,true),52+IPVA_BONUS);
  assert.equal(chance({...c,style:"urgente"},116000),69);
  assert.equal(chance({...c,style:"econômico"},116000),35);
  assert.equal(chance({...c,attempts:2},116000),48);
  assert.equal(chance({...c,type:"buy"},84000),52);
  assert.equal(chance(c,100000,true),100);
  assert.equal(chance(c,1500000),0);
});
test("a probabilidade apresentada é a realmente sorteada pelo motor",()=>{
  const original=Math.random;
  try {
    Math.random=()=>0.6;
    const {s,c}=setup();
    const antes=s.cash;
    assert.equal(E.negotiationMetrics(s,c,116000).probability,52);
    assert.equal(E.negotiate(s,c.id,116000,false,false,{acceptCurrent:false}),false);
    assert.equal(s.cash,antes);
    assert.equal(s.pistons,1000);
    const second=setup();
    assert.equal(E.negotiationMetrics(second.s,second.c,116000,true).probability,67);
    assert.equal(E.negotiate(second.s,second.c.id,116000,false,false,{acceptCurrent:false,boost:true}),true);
    assert.equal(second.s.cash,antes+116000);
    assert.equal(second.s.pistons,1000-IPVA_COST);
  } finally {Math.random=original;}
});
test("bônus sem saldo é bloqueado e aceitar a oferta corrente é garantido",()=>{
  const {s,c}=setup(); s.pistons=0;
  assert.throws(()=>E.negotiate(s,c.id,116000,false,false,{acceptCurrent:false,boost:true}),/Pistões insuficientes/);
  assert.equal(c.attempts,0);
  assert.equal(E.negotiate(s,c.id,c.offer,false,false,{acceptCurrent:true}),true);
});
test("estoque compatível selecionável, margem individual e reservas respeitadas",()=>{
  const {s,u,c}=setup();
  const unit={...u,id:"same-model",cost:u.cost-5000};
  s.inventory.push(unit);
  assert(E.compatibleUnits(s,c).some(x=>x.id===unit.id));
  E.selectNegotiationUnit(s,c.id,unit.id);
  assert.equal(c.unitId,unit.id);
  assert.equal(E.negotiationMetrics(s,c,c.offer).margin,c.offer-unit.cost);
  s.chat.push({...c,id:"another",unitId:u.id});
  assert(!E.compatibleUnits(s,c).some(x=>x.id===u.id));
  assert.throws(()=>E.selectNegotiationUnit(s,c.id,u.id),/não está disponível/);
  assert.match(negotiationDesk(s,c),/offer-slider/);
  assert.match(negotiationDesk(s,c),/data-deal-chance/);
  assert.match(salesDesk(s),/Central de vendas/);
});
