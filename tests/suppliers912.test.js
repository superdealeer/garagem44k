import test from 'node:test';
import assert from 'node:assert/strict';
import {getItem} from '../src/catalog.js';
import * as E from '../src/engine.js';
import {CatalogCache911} from '../src/systems/suppliers/catalog-cache911.js';
import {plan910,stock910,stockDoc910,slot910,nextRestock910} from '../src/systems/suppliers/policy910.js';
import {trackRestock911,dueRestocks911,reconcileStock911,earlyQuote911,earlyRestock911} from '../src/systems/suppliers/stock910.js';
import {splitPlayer803} from '../src/player-storage803.js';
import {supplierInsights911} from '../src/systems/suppliers/insights911.js';
const now=Date.parse('2027-01-02T12:10:00-03:00'),c=getItem('v1');
function player(){const s=E.newGame('Teste');s.ownerUid='test';s.tutorialComplete=true;s.level=100;s.cash=1000000000;return s;}
test('cache separado recebe o documento apenas quando a revisão muda',async()=>{
 const cache=new CatalogCache911(),ref={id:'current'},snap=v=>({data:()=>v,exists:()=>true,ref});
 let reads=0,version=1;const read=async()=>{reads++;return snap({version,catalog:{v1:{price:100*version}}});};
 const a=await cache.hydrate(snap({catalogRef911:1,maintenance:{enabled:false}}),read,ref);
 const b=await cache.hydrate(snap({catalogRef911:1,maintenance:{enabled:true}}),read,ref);
 assert.equal(reads,1);assert.equal(a.data().catalog,b.data().catalog);assert.equal(b.data().maintenance.enabled,true);
 version=2;const d=await cache.hydrate(snap({catalogRef911:2}),read,ref);assert.equal(reads,2);assert.equal(d.data().catalog.v1.price,200);
 await assert.rejects(cache.hydrate(snap({catalogRef911:3}),read,ref),/atualização/);
});
test('reposição offline somente do déficit, uma vez, sem repor várias janelas perdidas',()=>{
 const s=player(),p=plan910(c,s),slot=slot910(now),old=stockDoc910({...stock910(c,null,s,now),remaining:p.capacity-3},'test',now);
 trackRestock911(s,p.id,slot);
 assert.deepEqual(dueRestocks911(s,now),[]);
 const future=nextRestock910(now)+9*3600000;
 assert.deepEqual(dueRestocks911(s,future),[p.id]);
 const q=reconcileStock911(s,s,p.id,old,future);
 assert.equal(q.remaining,p.capacity);assert.equal(q.restockUnits,3);assert.equal(s.serviceTotals762.log,q.restockRevenue);
 assert.deepEqual(dueRestocks911(s,future),[]);
 trackRestock911(s,p.id,slot910(future)-1);
 assert.equal(reconcileStock911(s,s,p.id,stockDoc910(q,'test',future),future),null);
 assert.equal(s.serviceTotals762.log,q.restockRevenue);
});
test('antecipação cobra o preço confirmado, preserva reservas e só permite uma vez por ciclo',()=>{
 const s=player(),q={...stock910(c,null,s,now),remaining:0,known911:true,reservations:{other:{slot:slot910(now),deposit:10}}};
 const e=earlyQuote911(s,c,q,now);assert(e.allowed);
 const before=s.cash;
 assert.throws(()=>earlyRestock911(s,s,c,q,{requestId:"bad",maxFee:e.fee-1},now),/Cotação/);
 const r=earlyRestock911(s,s,c,q,{requestId:"receipt",maxFee:e.fee},now);assert.equal(s.cash,before-e.fee);
 assert.equal(r.count,e.units);assert.equal(q.remaining,q.capacity);assert.equal(q.reservations.other.deposit,10);assert.equal(s.serviceTotals762.log,e.fee);
 assert.equal(splitPlayer803(s).root.supplierEarlyReceipt911.nonce,'receipt');
 assert(!earlyQuote911(s,c,{...q,remaining:0},now).allowed);
 assert.equal(stock910(c,stockDoc910(q,'test',now),s,nextRestock910(now)+1).early911,undefined);
});
test('cards usam progresso de álbum e distinguem demanda confirmada da estimativa',()=>{
 const s=player();s.inventory=[{modelId:c.id,displayed:true}];s.proposals=[{type:'sell',modelId:c.id}];
 const q={...stock910(c,null,s,now),remaining:0,known:true};
 const i=supplierInsights911(s,c,q,now);assert(i.hot);assert(i.requested);assert(i.albums.length>0);assert(i.albums.some(x=>x.exposed>0&&!x.missing));
 assert(!supplierInsights911(s,c,{...q,known:false},now).hot);
});
