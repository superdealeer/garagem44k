import test from 'node:test';
import assert from 'node:assert/strict';
import * as E from '../src/engine.js';
import {cars,getItem} from '../src/catalog.js';
import {execute,adminEdit} from '../src/domain-commands.js';
import {salesDesk,negotiationDesk} from '../src/deal-ui.js';
import {club} from '../src/views.js';

function fixture(){
  const s=E.newGame('Estoque teste'), u=s.inventory[0], other=cars.find(c=>c.id!==u.modelId&&c.price>0);
  const alt={...u,id:'outro-exemplar',modelId:other.id,cost:other.price,condition:100};
  s.inventory=[u,alt];s.proposals=[];
  const p={id:'preferencia',name:'Cliente Preferência',type:'sell',style:'flexível',defaultRisk:0,modelId:u.modelId,desiredModelId:u.modelId,exactBonus:8,unitId:u.id,condition:u.condition,target:100000,floor:80000,ceiling:130000,
    request:{scope:'any',modelId:u.modelId,minYear:1900,minAmount:1,maxAmount:1e12}};
  p.quoteBasis={modelId:p.modelId,unitId:p.unitId,condition:p.condition,target:p.target,floor:p.floor,ceiling:p.ceiling};
  s.proposals=[p];
  return {s,u,alt,p};
}
test('gerador inclui preferências opcionais com bônus de 4 a 15%',()=>{
  const s=E.newGame('Teste');s.proposalCounter=0;s.inventory=[];
  let count=0,brands=0;
  for(let i=0;i<20;i++){
    const p=E.proposal(s);
    if(p.desiredBrand){brands++;assert.equal(p.desiredBrand,getItem(p.modelId).brand);assert(p.brandBonus>=5&&p.brandBonus<=15);}
    if(E.preferredModelId(p)){count++;assert.equal(p.desiredModelId,p.modelId);assert(p.exactBonus>=4&&p.exactBonus<=15);assert(getItem(p.desiredModelId));}
  }
  assert.equal(count,6);assert.equal(brands,6);
});
test('preferência permanece mesmo ao trocar exemplar; bônus real e lucro conferem',()=>{
  const {s,u,alt,p}=fixture(),c=E.acceptProposal(s,p.id);
  assert.equal(E.negotiationMetrics(s,c,100000).bonus,8000);
  E.selectNegotiationUnit(s,c.id,alt.id);
  assert.equal(E.preferredModelId(c),u.modelId);
  assert.equal(E.negotiationMetrics(s,c,c.offer).bonus,0);
  E.selectNegotiationUnit(s,c.id,u.id);
  const m=E.negotiationMetrics(s,c,c.offer),cash=s.cash,profit=s.profit,sales=s.sales;
  assert.equal(m.bonus,8000);assert.equal(m.gross,108000);
  assert(E.negotiate(s,c.id,c.offer,false,false,{acceptCurrent:true}));
  assert.equal(s.cash,cash+m.gross);assert.equal(s.profit,profit+m.margin);assert.equal(s.sales,sales+1);
  assert(!s.inventory.some(x=>x.id===u.id));assert(s.inventory.some(x=>x.id===alt.id));
  assert.equal(c.modelBonusReceived,8000);
  assert.throws(()=>E.negotiate(s,c.id,c.offer),/encerrada/);
});
test('favorito ausente não impede outra unidade compatível nem concede bônus indevido',()=>{
  const {s,u,alt,p}=fixture();s.inventory=[alt];
  assert.equal(E.compatibleUnits(s,p).length,1);
  const c=E.acceptProposal(s,p.id);
  assert.equal(c.unitId,alt.id);assert.equal(E.preferredModelId(c),u.modelId);
  assert.equal(E.negotiationMetrics(s,c,c.offer).bonus,0);
  assert.match(negotiationDesk(s,c),/Modelo favorito: \+8%/);
  assert(E.negotiate(s,c.id,c.offer,false,false,{acceptCurrent:true}));
  assert.equal(c.modelBonusReceived,0);
});
test('sem estoque: atendimento e venda recusados, nenhum recurso consumido',()=>{
  const {s,u,p}=fixture();s.inventory=[];
  assert.match(salesDesk(s),/Sem estoque compatível/);
  assert.throws(()=>E.acceptProposal(s,p.id),/Compre um veículo compatível/);
  assert.equal(s.proposals[0].id,p.id);
  s.inventory=[u];const c=E.acceptProposal(s,p.id);s.inventory=[];s.pistons=1000;s.ipvaTokens=1;s.superTokens=1;
  const snapshot=[s.cash,s.sales,s.pistons,s.ipvaTokens,s.superTokens,c.attempts];
  assert.equal(E.negotiationMetrics(s,c,c.offer).probability,0);
  assert.equal(E.negotiationMetrics(s,c,c.offer).gross,0);
  assert.match(negotiationDesk(s,c),/data-action="negotiate"[^>]*disabled/);
  assert.throws(()=>execute(s,'negotiate',{id:c.id,amount:c.offer,boost:true,superSale:true}),/estoque disponível/);
  assert.deepEqual([s.cash,s.sales,s.pistons,s.ipvaTokens,s.superTokens,c.attempts],snapshot);
});
test('reserva e requisitos são revalidados imediatamente antes da venda',()=>{
  const {s,u,p}=fixture();const c=E.acceptProposal(s,p.id);
  s.chat.push({...c,id:'reserva-externa',status:'open'});
  assert.throws(()=>E.negotiate(s,c.id,c.offer),/estoque disponível/);
  s.chat.pop();s.inventory[0]={...u,modelId:s.inventory[1].modelId};
  assert.throws(()=>E.negotiate(s,c.id,c.offer),/estoque disponível/);
});
test('saves anteriores mantêm o modelo de preferência original',()=>{
  const {s,u,alt,p}=fixture();delete p.desiredModelId;
  const c=E.acceptProposal(s,p.id); E.selectNegotiationUnit(s,c.id,alt.id);
  assert.equal(E.preferredModelId(c),u.modelId);
});
test('card usa render já existente e mesa apresenta bônus, lucro e estoque',()=>{
  const {s,u,p}=fixture(), html=salesDesk(s);
  assert(html.includes('data-preferred-model="'+u.modelId+'"'));
  assert(html.includes('data-model-image="'+u.modelId+'"'));assert.match(html,/\+8% na oferta/);
  const c=E.acceptProposal(s,p.id),modal=negotiationDesk(s,c);
  assert.match(modal,/\+8% favorito/);assert.match(modal,/data-deal-bonus/);assert.match(modal,/data-deal-gross/);assert.match(modal,/offer-slider/);
});
test('entrega de teste exclusiva do admin, mantendo entrega manual por GM no painel',()=>{
  const {s}=fixture();
  for(const role of [null,'player','mod','gm']){
    assert(!club(s,'all',role).includes('Entrega de teste'));
    assert.throws(()=>execute(s,'pack',{id:'pistons1'},role),/WhatsApp/);
  }
  assert(club(s,'all','admin').includes('Entrega de teste · Admin'));
  const before=s.pistons;execute(s,'pack',{id:'pistons1'},'admin');assert(s.pistons>before);
  adminEdit(s,{operation:'pack',pack:'vip'},'gm');assert(s.vip);
});
