import test from 'node:test';
import assert from 'node:assert/strict';
import * as E from '../src/engine.js';
import * as V from '../src/views.js';
import {getItem,cars} from '../src/catalog.js';
import {empireState,empireCommand} from '../src/empire.js';
import {activeBulk752,bulkRows752,missingBulk752,refreshBulk752,finishBulk752,customerEstimate752,acquisition752,bulkChance752} from '../src/sales752.js';
import {chance,quoteFor,offerTrade,tuningPreference74} from '../src/negotiation.js';
import {lotRows901,adminOffer900} from '../src/systems/sales/motor900.js';
import {salesPage900} from '../src/systems/sales/sales-ui900.js';
import {contracts900,orderAction900} from '../src/systems/sales/contracts900.js';
const now=Date.now();
function profile(){const s=E.newGame('Teste');Object.assign(s,{tutorialComplete:true,level:100,cash:5e8,capacity:30,inventory:[],sales:7});empireState(s);return s;}
const unit=(id,modelId)=>({id,modelId,condition:100,cost:getItem(modelId).price,tuning:[]});
test('9.0 lote moderno distingue estoque, serviço, trânsito e modelos faltantes',()=>{
 const s=profile(),b={id:'lote',type:'sell',sales900:true,lot900:['v1','v2','v3','v4','v5'],minCondition900:0};
 s.inventory=[unit('a','color73-v1'),{...unit('b','v2'),service:{due:now+60000}}];s.deliveryEntitlements=[{unit:unit('c','v3')}];
 assert.deepEqual(lotRows901(s,b).map(r=>r.status),['ready','held','transit','missing','missing']);
 s.proposals=[b];const market=V.market(s,'all','Todas','',1,false,{requestMode:true,requestId752:b.id},100);
 assert.match(market,/market:v4/);assert.match(market,/market:v5/);assert.doesNotMatch(market,/data-vehicle-key="market:(v1|v2|v3)"/);
 s.deliveryEntitlements=[];s.inventory.push(unit('c','v3'));assert.deepEqual(lotRows901(s,b).filter(r=>r.status==="missing").map(r=>r.id),['v4','v5']);
 s.inventory.push(unit('d','v4'),unit('e','v5'));assert.equal(lotRows901(s,b).filter(r=>r.status==="missing").length,0);
});
test('9.0 contratos renovam diariamente e preservam o pedido ativo até o prazo',()=>{
 const s=profile();s.inventory=[unit('a','v1'),unit('b','v2')];const rows=contracts900(s,now),b=rows[0];assert(b.items.length>=1);assert.equal(contracts900(s,now+60000)[0].id,b.id);
 orderAction900(s,{id:b.id,mode:'accept'},{},now);assert.equal(b.status,'active');assert.equal(contracts900(s,now+60000)[0].id,b.id);
 contracts900(s,now+86400001);assert.equal(b.status,'expired');assert(!contracts900(s,now+86400001).some(x=>x.id===b.id));
});
test('752 chance no catálogo usa a mesma proposta e curva das negociações',()=>{
 const s=profile(),c=getItem('v1'),p={id:'cliente',name:'Cliente teste',type:'sell',style:'flexível',modelId:c.id,condition:100,target:c.price,floor:c.price*.8,ceiling:c.price*1.3,request:{scope:'model',modelId:c.id,minYear:1900,minAmount:0,maxAmount:1e9}};
 s.proposals=[p];const estimate=customerEstimate752(s,p,c);assert(estimate);assert.equal(estimate.cost,acquisition752(s,c));
 const u={id:'estimate:'+c.id,modelId:c.id,condition:100,tuning:[...(c.initialTuning||[])]};
 const simulated={...p,...quoteFor(p,u),modelId:c.id,condition:100,tuningChance74:tuningPreference74(p,u)};
 assert.equal(estimate.prob,chance(simulated,estimate.offer,false,offerTrade(p)));
 assert.equal(customerEstimate752(s,p,getItem('v2')),null);
 const html=V.market(s,'all','Todas','',1,false,{requestMode:true,requestId752:p.id},100);assert.match(html,/guided-chance752/);assert.match(html,/Chance estimada de venda/);assert.doesNotMatch(html,/data-vehicle-key="market:v2"/);
});
test('9.0 modo normal e foco compartilham o card e a fila; controles de equipe fora de vendas',()=>{
 const s=profile();s.club=true;s.autoSales=true;s.inventory=[unit('a','v1')];const p=adminOffer900(s,{modelId:'v1',vip:'false',profile:'pragmatico'});
 const html=V.sales(s,'',{immersive:true,quick:'<nav class="sales-quick752">Atalhos</nav>'}),normal=V.sales(s);
 for(const screen of [html,normal]){assert.match(screen,/aria-label="Central de vendas"/);assert(screen.includes(p.id));assert.equal((screen.match(/id="swipe-card"/g)||[]).length,1);assert.doesNotMatch(screen,/data-action="auto-sales"/);}
 assert.match(V.autoTeam752(s),/data-action="auto-sales"/);
 assert.equal(bulkChance752(100000,100000),100);assert(bulkChance752(130000,100000)<100);
});
