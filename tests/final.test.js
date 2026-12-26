import test from 'node:test';
import assert from 'node:assert/strict';
import * as E from '../src/engine.js';
import {betaEvents,updateEventBaselines,publicSummary} from '../src/beta.js';
import {cars,getItem,applyCatalog} from '../src/catalog.js';
import {EARLY_RELEASE,SEASON_RELEASE,DAY,auctionNPCAllowed} from '../src/season.js';
import {virtualReply} from '../src/broadcast.js';
import {adminEdit} from '../src/domain-commands.js';
import {img,clock} from '../src/ui.js';
import {socialReal,sharedAuctions} from '../src/beta-ui.js';

test('carreira evolui em conjuntos de 3 sem reutilizar vendas anteriores',()=>{
 const s=E.newGame(),now=Date.now();
 const first=betaEvents(s,now).filter(e=>e.group==='Carreira');
 assert.equal(first.length,3);
 for(const e of first)s[e.metric]=e.goal;
 for(const e of first)E.claimEvent(s,e.id);
 const second=betaEvents(s,now).filter(e=>e.group==='Carreira');
 assert.equal(second.length,3);
 assert(second.every(e=>e.progress===0));
 assert(second.every(e=>!first.some(a=>a.id===e.id)));
 assert.throws(()=>E.claimEvent(s,second[0].id),/não concluído/);
});
test('meta de carreira considera patrimônio e não muda depois que a etapa começou',()=>{
 const low=E.newGame(),high=E.newGame();high.cash=100e6;high.eventPlans={};
 const a=betaEvents(low).find(e=>e.group==='Carreira'&&e.metric==='revenue');
 const b=betaEvents(high).find(e=>e.group==='Carreira'&&e.metric==='revenue');
 assert(b.goal>a.goal*5);
 high.cash=125000;assert.equal(betaEvents(high).find(e=>e.id===b.id).goal,b.goal);
});
test('período seguinte começa sem repetir métrica acumulada e mostra tempo legível',()=>{
 const s=E.newGame(),now=Date.now();s.sales=99;s.revenue=3e6;
 const t=now+14400000;updateEventBaselines(s,t);
 const p=betaEvents(s,t).find(e=>e.group==='Periódico');
 assert.equal(p.start+14400000,p.end);
 if(['sales','revenue','profit','purchases','popularSales','safeSales'].includes(p.metric))assert.equal(p.progress,0);
 assert.equal(clock(86400000+61000),'1d 00h 01m 01s');
});
test('VIP não reinicia quando já ativo; após expirar novo pacote dura 30 dias',()=>{
 const s=E.newGame();E.simPurchase(s,'vip');const expires=s.vipUntil;
 assert.throws(()=>E.simPurchase(s,'vip'),/ativo/);assert.equal(s.vipUntil,expires);
 assert.throws(()=>adminEdit(s,{operation:'vip'},'admin'),/ativo/);
 s.vipUntil=Date.now()-1;s.vip=false;E.simPurchase(s,'vip');
 assert(s.vipUntil>=Date.now()+30*DAY-1000);
});
test('modelos antigos Em breve recebem data e categoria no lançamento',()=>{
 const legacy=cars.filter(c=>c.futureCategory);
 assert.equal(legacy.length,2);
 try {
  applyCatalog(SEASON_RELEASE-1);assert(legacy.every(c=>c.category==='Em breve'&&!auctionNPCAllowed(c,SEASON_RELEASE-1)));
  applyCatalog(SEASON_RELEASE);assert(legacy.every(c=>c.category===c.futureCategory));
 } finally {applyCatalog(Date.now());}
});
test('megafone de compra e venda encontra concorrente qualificado e não responde texto genérico',()=>{
 const s=E.newGame(),c=getItem('v1');
 s.rivals=[{name:'Auto Silva',league:0,cash:1e7,garage:[{modelId:c.id}]}];
 const buy=virtualReply('Procuro '+c.model,s),sell=virtualReply('Vendo '+c.model,s);
 assert.equal(buy.modelId,c.id);assert.equal(sell.modelId,c.id);assert.match(buy.text,/estoque/);assert.match(sell.text,/avaliar/);
 assert.equal(virtualReply('Boa tarde!',s),null);assert(buy.virtual);
});
test('miniaturas possuem identificador; anúncios reais expõem perfil público',()=>{
 const s=E.newGame(),c=getItem('v1'),l={id:'l1',uid:'other',modelId:c.id,name:'Loja',kind:'sell',status:'open',price:50000,end:Date.now()+60000};
 assert.match(img(c),/data-model-image="v1"/);
 assert.match(socialReal(s,{listings:[l]}, {uid:'me'}),/data-action="real-profile" data-uid="other"/);
 assert.match(sharedAuctions(s,{listings:[{...l,kind:'auction'}]}, {uid:'me'}),/data-action="real-profile"/);
});
test('migração de progresso antigo completa NPCs sem apagar saldo ou estoque',()=>{
 const s=E.newGame(),cash=s.cash,inventory=structuredClone(s.inventory);s.rivals=s.rivals.slice(0,20);E.migrate(s);
 assert.equal(s.rivals.length,105);assert.equal(s.cash,cash);assert.deepEqual(s.inventory,inventory);
 assert.equal(new Set(s.rivals.map(x=>x.id)).size,105);for(let l=0;l<7;l++)assert.equal(s.rivals.filter(r=>r.league===l).length,15);
 assert(JSON.stringify(s).length<800000);
});
test('Super Venda com troca dobra o recebimento sem duplicar o veículo de entrada',()=>{
 const s=E.newGame(),u=s.inventory[0];s.superTokens=1;
 s.proposals.unshift({id:'super-swap',name:'Cliente',style:'flexível',type:'sell',modelId:u.modelId,unitId:u.id,target:90000,ceiling:120000,floor:75000,tradeId:'v1',tradeValue:30000,condition:u.condition,defaultRisk:0});
 const deal=E.acceptProposal(s,'super-swap'),cash=s.cash;
 assert(E.negotiate(s,deal.id,90000,true,false,{superSale:true,acceptCurrent:true}));
 assert.equal(s.cash,cash+150000);assert.equal(s.revenue,180000);assert.equal(s.inventory.length,2);assert.equal(s.superTokens,0);
});
