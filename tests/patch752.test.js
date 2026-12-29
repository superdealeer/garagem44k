import test from 'node:test';
import assert from 'node:assert/strict';
import * as E from '../src/engine.js';
import * as V from '../src/views.js';
import {getItem,cars} from '../src/catalog.js';
import {empireState,empireCommand} from '../src/empire.js';
import {activeBulk752,bulkRows752,missingBulk752,refreshBulk752,finishBulk752,customerEstimate752,acquisition752,bulkChance752} from '../src/sales752.js';
import {chance,quoteFor,offerTrade,tuningPreference74} from '../src/negotiation.js';
const now=Date.now();
function profile(){const s=E.newGame('Teste');Object.assign(s,{tutorialComplete:true,level:100,cash:5e8,capacity:30,inventory:[],sales:7});empireState(s);return s;}
const unit=(id,modelId)=>({id,modelId,condition:100,cost:getItem(modelId).price,tuning:[]});
test('752 lote antigo não expira; cores, estoque e entregas são classificados sem recompra',()=>{
 const s=profile();const b={id:'lote',models:['v1','v2','v3','v4','v5'],expiry:now-86400000};
 s.empire.bulk=b;s.inventory=[unit('a','color73-v1'),{...unit('b','v2'),service:{due:now+60000}}];s.deliveryEntitlements=[{unit:unit('c','v3')}];
 assert.equal(refreshBulk752(s,now).id,'lote');assert.equal(b.expiry,undefined);
 assert.deepEqual(bulkRows752(s).map(r=>r.status),['ready','held','transit','missing','missing']);
 assert.deepEqual(missingBulk752(s),['v4','v5']);
 const market=V.market(s,'all','Todas','',1,false,{requestMode:true,bulkId752:'lote'},100);
 assert.match(market,/market:v4/);assert.match(market,/market:v5/);assert.doesNotMatch(market,/data-vehicle-key="market:(v1|v2|v3)"/);
 const html=V.sales(s,'',{immersive:true,quick:'<nav>Atalhos</nav>'});
 assert.equal((html.match(/id="swipe-card"/g)||[]).length,1);assert.equal((html.match(/bulk-model752 owned752/g)||[]).length,2);assert.equal((html.match(/bulk-model752 pending752/g)||[]).length,3);
 assert.match(html,/Encontrar modelos \(2\)/);assert.match(html,/Sem prazo/);assert.match(html,/sales-sheet752/);
 s.deliveryEntitlements=[];s.inventory.push(unit('c','v3'));assert.deepEqual(missingBulk752(s),['v4','v5']);
 s.inventory.push(unit('d','v4'),unit('e','v5'));assert.deepEqual(missingBulk752(s),[]);
});
test('752 novos lotes só aparecem após progressão e intervalo; não substituem o pedido atual',()=>{
 const s=profile();s.level=1;assert.equal(refreshBulk752(s,now),null);
 s.level=100;s.sales=2;assert.equal(refreshBulk752(s,now),null);s.sales=3;
 const b=refreshBulk752(s,now,()=> 'new');assert.equal(b.models.length,5);assert.equal(new Set(b.models).size,5);
 assert.equal(refreshBulk752(s,now+7*86400000,()=> 'different').id,'new');
 finishBulk752(s,now);assert.equal(activeBulk752(s),null);s.sales=6;
 assert.equal(refreshBulk752(s,now+60000),null);assert.equal(refreshBulk752(s,now+15*60000,()=> 'other').id,'other');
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
test('752 modo normal e imersivo compartilham a fila; controles de equipe fora de vendas',()=>{
 const s=profile();s.club=true;s.autoSales=true;
 const html=V.sales(s,'',{immersive:true,quick:'<nav class="sales-quick752">Atalhos</nav>'});
 assert.match(html,/aria-label="Central de vendas imersiva"/);assert.match(html,/sales-scrim752/);assert.match(html,/sales-quick752/);
 assert.doesNotMatch(html,/data-action="auto-sales"/);assert.match(V.autoTeam752(s),/data-action="auto-sales"/);
 assert(!V.sales(s).includes('sales-sheet752'));assert(V.sales(s).includes('sales-open752'));
 assert.equal(bulkChance752(100000,100000),100);assert(bulkChance752(130000,100000)<100);
});
