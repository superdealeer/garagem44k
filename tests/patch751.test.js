import test from 'node:test';
import assert from 'node:assert/strict';
import * as E from '../src/engine.js';
import {branchPrice751,BRANCH_PISTONS751,ensureBranches,transferBranchCash751} from '../src/branches750.js';
import {quotaInterval751,consumeQuota743,refreshQuota743} from '../src/quota743.js';
import {collab751Cars} from '../src/collab751.js';
import {requestCards751} from '../src/variants.js';
import {rankingRivals751} from '../src/rank64.js';
import {updateCards751,updates751} from '../src/updates751.js';
const now=Date.now();
test('751 franchise prices, inherited benefits, new zero balance and quota recovery',()=>{
 assert.deepEqual([0,1,2].map(branchPrice751),[5e7,15e7,45e7]);assert.equal(BRANCH_PISTONS751,1e6);
 const s=E.newGame('Matriz');s.cash=1e9;s.pass=true;s.vip=true;s.vipUntil=now+86400000;s.vipLevel=3;
 consumeQuota743(s,'physical:sale',now);
 s.career72={branches:[{id:'cash',name:'Caixa',slots:8},{id:'premium',name:'Premium',slots:8,openMode751:'pistons'}]};
 const p=ensureBranches(s,E.newGame,now);assert.equal(p.cash.cash,0);assert.equal(p.premium.cash,0);assert.equal(p.cash.pass,false);assert.equal(p.premium.pass,true);assert.equal(p.premium.vipLevel,3);assert.equal(p.premium.freightFactor751,.5);
 assert.equal(quotaInterval751(s,'physical:sale',now),261120);assert.equal(quotaInterval751(p.cash,'physical:purchase',now),307200);assert.equal(quotaInterval751(s,'auction:sale',now),408000);refreshQuota743(s,now+261120);assert.equal(s.quotaSales,0);
 transferBranchCash751(s,'cash',750000,now);assert.equal(p.cash.cash,750000);assert.equal(s.cash,1e9-750000);assert.throws(()=>transferBranchCash751(s,'cash',250001,now),/Limite/);transferBranchCash751(s,'cash',250000,now);ensureBranches(s,E.newGame,now);assert.equal(p.cash.cash,1e6);
});
test('751 dedup filtered model families without dropping distinct technical editions',()=>{
 const base={id:'a',brand:'Test',model:'Model',year:2025},variant={...base,id:'b',variantOf:'a',color:'Azul'},edition={...base,id:'c',model:'Model Turbo'};
 assert.deepEqual(requestCards751([variant,base,edition,base]).map(x=>x.id),['a','c']);assert.deepEqual(requestCards751([variant]).map(x=>x.id),['b']);
});
test('751 seventeen exclusive original vehicle models and populated NPC leagues',()=>{
 assert.equal(collab751Cars.length,17);assert.equal(new Set(collab751Cars.map(c=>c.id)).size,17);assert(collab751Cars.every(c=>c.category==='Exclusivo de eventos'&&c.initialTuning.length&&c.media.render.file));
 const rivals=rankingRivals751('sales');assert.equal(rivals.length,420);assert(rivals.every(r=>r.virtual));assert.equal(rivals.filter(r=>r.rank64.divisions.sales===7).length,20);
});
test('751 update-log CRUD including empty published log',()=>{
 const a=updateCards751({updates751:[]},{operation:'saveUpdate751',title:'Teste',description:'Novo'},()=> 'x');
 assert.equal(a.length,1);const b=updateCards751({updates751:a},{operation:'saveUpdate751',id:'x',title:'Teste 2',description:'Editado'},()=> 'y');assert.equal(b[0].description,'Editado');
 const c=updateCards751({updates751:b},{operation:'deleteUpdate751',id:'x'},()=> 'z');assert.deepEqual(updates751({updates751:c}),[]);
});
