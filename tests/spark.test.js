import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {FirebaseStore} from '../src/storage.js';
import {firebaseConfig} from '../src/firebase-config.js';
import {dayKey} from '../src/beta.js';
import {lotteryWindow} from '../src/lottery.js';
import {getItem} from '../src/catalog.js';
import {EARLY_RELEASE,DAY} from '../src/season.js';
import * as E from '../src/engine.js';
// Adaptador de memória, deliberadamente não substitui teste das Security Rules
// no emulador. Verifica o fluxo real do controlador Spark e ordem ler/gravar.
const clone=x=>x===undefined?undefined:JSON.parse(JSON.stringify(x));
function fake(){
 const data=new Map();let serial=Promise.resolve(),seq=0;
 const ref=(path)=>({path,id:path.split('/').at(-1)});
 const snap=(r,v)=>({ref:r,id:r.id,exists:()=>v!==undefined,data:()=>clone(v)});
 const sdk={
  collection:(db,c)=>({path:c}),
  doc:(db,c,i)=>c===undefined?ref(db.path+'/auto-'+(++seq)):ref(c+'/'+i),
  getDoc:async r=>snap(r,data.get(r.path)),
  query:(c,...filters)=>({path:c.path,filters}),
  limit:n=>({op:'limit',n}),
  where:(field,op,value)=>({op:'where',field,value}),
  orderBy:(field,order)=>({op:'order',field,order}),
  getDocs:async q=>{let docs=[...data.entries()].filter(([p])=>p.startsWith(q.path+'/')&&p.split('/').length===2).map(([p,v])=>snap(ref(p),v));for(const f of q.filters||[]){if(f.op==='where')docs=docs.filter(s=>s.data()[f.field]===f.value);if(f.op==='order')docs.sort((a,b)=>(b.data()[f.field]||0)-(a.data()[f.field]||0));if(f.op==='limit')docs=docs.slice(0,f.n);}return {docs};},
  runTransaction:(db,fn)=>{const p=serial.catch(()=>{}).then(async()=>{const writes=[];let writeStarted=false;const tx={get:async r=>{assert(!writeStarted,'Transaction read after write');return snap(r,data.get(r.path));},set:(r,v,o)=>{writeStarted=true;writes.push([r,clone(v),!!o?.merge]);},update:(r,v)=>{writeStarted=true;writes.push([r,clone(v),true]);}};const result=await fn(tx);for(const [r,v,merge] of writes)data.set(r.path,merge?{...data.get(r.path),...v}:v);return result;});serial=p;return p;}
 };
 const client=(uid)=>{const s=new FirebaseStore();s.d=sdk;s.db={};s.user={uid};s.configured=true;return s;};
 return {data,client};
}
// Fixture explícita: negócios multiplayer são testados após desbloquear a carreira.
function unlocked(f,...clients){for(const x of clients){const p=f.data.get('players/'+x.user.uid);p.state.level=8;p.state.club=true;p.state.clubWelcome=true;f.data.set('players/'+x.user.uid,p);x.state=clone(p.state);}}
test('Spark configurado para garagem44k, sem importação de SDK Functions',()=>{
 assert.equal(firebaseConfig.enabled,true);assert.equal(firebaseConfig.projectId,'garagem44k');
 const source=readFileSync(new URL('../src/storage.js',import.meta.url),'utf8');
 assert(!source.includes('httpsCallable'));assert(!source.includes('firebase-functions'));
 const conf=JSON.parse(readFileSync(new URL('../firebase.json',import.meta.url)));assert(!conf.functions);
});
test('inicialização, duas sessões, compra e gravação real do adaptador em transação',async()=>{
 const f=fake(),a=f.client('a'),b=f.client('a');await a.command('init',{name:'Loja A'});
 assert.equal(f.data.get('players/a').state.name,'Loja A');
 await b.command('init');const before=f.data.get('players/a').state;
 await a.command('buy',{id:'v1'});await b.command('sync');
 assert.equal(b.state.inventory.length,before.inventory.length+1);assert(b.state.cash<before.cash);
 assert.equal(f.data.get('leaderboard/a').uid,'a');
});
test('admin ativa UID, entrega VIP/CarPass a terceiro; comum não usa pack/admin',async()=>{
 const f=fake(),a=f.client('a'),b=f.client('b');await a.command('init');await b.command('init');
 await assert.rejects(b.command('pack',{id:'vip'}),/WhatsApp/);await assert.rejects(b.admin({operation:'resources',uid:'a',cash:1e9}),/restrito/);
 f.data.set('roles/a',{role:'admin',banned:false});
 await a.admin({operation:'pack',uid:'b',pack:'vip'});await a.admin({operation:'pack',uid:'b',pack:'pass'});
 await b.command('sync');assert(b.state.vip);assert(b.state.pass);assert(b.state.vipUntil>Date.now()+29*DAY);
 await a.admin({operation:'ban',uid:'b'});await assert.rejects(b.command('sync'),/suspensa/);
});
test('venda entre amigos por anúncio e oferta: custódia, aceite e entrega idempotente',async()=>{
 const f=fake(),a=f.client('a'),b=f.client('b');await a.command('init');await b.command('init');
 unlocked(f,a,b);
 const beforeA=f.data.get('players/a').state.cash,beforeB=f.data.get('players/b').state.cash,u=a.state.inventory[0],price=55000;
 const lot=await a.exchange({operation:'offerCar',model:u.modelId,unit:u.id,price});
 assert(!f.data.get('players/a').state.inventory.some(x=>x.id===u.id));
 await b.exchange({operation:'makeOffer',id:lot.id,price});
 assert.equal(f.data.get('players/b').state.cash,beforeB-price);
 const offer=[...f.data.keys()].find(k=>k.startsWith('offers/')).split('/')[1];
 await a.exchange({operation:'acceptOffer',id:lot.id,offer});
 await b.command('sync');await b.command('sync');
 assert.equal(b.state.inventory.filter(x=>x.id===u.id).length,1);
 assert.equal(f.data.get('players/a').state.cash,beforeA+price);
 assert.equal(b.state.cash,beforeB-price);
});
test('anúncio de procura: veículo do ofertante chega e saldo é creditado uma vez',async()=>{
 const f=fake(),a=f.client('a'),b=f.client('b');await a.command('init');await b.command('init');
 unlocked(f,a,b);
 const u=b.state.inventory[0],price=60000,cash=b.state.cash;
 const lot=await a.exchange({operation:'want',model:u.modelId,price});
 await b.exchange({operation:'makeOffer',id:lot.id,unit:u.id,price});
 const offer=[...f.data.keys()].find(k=>k.startsWith('offers/')).split('/')[1];
 await a.exchange({operation:'acceptOffer',id:lot.id,offer});await b.command('sync');await b.command('sync');
 assert.equal(b.state.cash,cash+price);assert(f.data.get('players/a').state.inventory.some(x=>x.id===u.id));
});
test('leilão compartilhado supera lance, devolve valor e entrega carro ao vencedor',async()=>{
 const f=fake(),a=f.client('a'),b=f.client('b'),c=f.client('c');for(const x of [a,b,c])await x.command('init');
 unlocked(f,a,b,c);
 const u=a.state.inventory[0],p=Math.round(getItem(u.modelId).price*.9),bCash=b.state.cash,cCash=c.state.cash,aCash=a.state.cash;
 const lot=await a.exchange({operation:'auctionCar',model:u.modelId,unit:u.id,price:p});
 await b.exchange({operation:'makeOffer',id:lot.id,price:p});
 await c.exchange({operation:'makeOffer',id:lot.id,price:p+10000});await b.command('sync');
 assert.equal(b.state.cash,bCash);
 const listing=f.data.get('listings/'+lot.id);listing.end=Date.now()-1000;f.data.set('listings/'+lot.id,listing);
 await c.command('sync');await a.command('sync');await c.command('sync');
 assert.equal(c.state.cash,cCash-p-10000);assert.equal(c.state.inventory.filter(x=>x.id===u.id).length,1);
 assert.equal(a.state.cash,aCash+p+10000);
});
test('cancelamento devolve veículo e oferta não vencedora sem duplicar',async()=>{
 const f=fake(),a=f.client('a'),b=f.client('b');await a.command('init');await b.command('init');
 unlocked(f,a,b);
 const u=a.state.inventory[0],cash=b.state.cash;
 const lot=await a.exchange({operation:'offerCar',model:u.modelId,unit:u.id,price:55000});
 await b.exchange({operation:'makeOffer',id:lot.id,price:55000});await a.exchange({operation:'cancel',id:lot.id});
 await a.command('sync');await b.command('sync');await b.command('sync');
 assert(a.state.inventory.some(x=>x.id===u.id));assert.equal(b.state.cash,cash);
});
test('relógio compartilhado sorteia uma vez e permite recuperar o crédito no login',async()=>{
 const f=fake(),a=f.client('a');await a.command('init');const cash=a.state.cash;
 const w=f.data.get('world/current');f.data.set('world/current',{...w,lastDraw:lotteryWindow()-1,lotteryPot:100000});a.lastClock=0;a.lastPrizeCheck=0;
 await a.command('sync');const prize=[...f.data.entries()].find(([k])=>k.startsWith('lotteryDraws/'))[1];assert(prize.claimed);assert(prize.prize>0);assert.equal(a.state.cash,cash+prize.prize);
 a.lastClock=0;a.lastPrizeCheck=0;await a.command('sync');assert.equal(a.state.cash,cash+prize.prize);
});
test('VIP que estava ativo no lançamento e voltou após expirar recebe sem duplicar',()=>{
 const s=E.newGame();s.vipHistory=[{start:EARLY_RELEASE-DAY,end:EARLY_RELEASE+DAY}];s.vip=false;s.vipUntil=EARLY_RELEASE+DAY;
 E.grantPassCars(s,EARLY_RELEASE+2*DAY);assert.equal(s.inventory.filter(x=>x.modelId==='v143').length,1);
 E.grantPassCars(s,EARLY_RELEASE+3*DAY);assert.equal(s.inventory.filter(x=>x.modelId==='v143').length,1);
});
test('leilão de jogador não abre abaixo de 80% da avaliação',async()=>{
 const f=fake(),a=f.client('a');await a.command('init');
 unlocked(f,a);
 const u=a.state.inventory[0],c=getItem(u.modelId);
 await assert.rejects(a.exchange({operation:'auctionCar',model:u.modelId,unit:u.id,price:Math.floor(c.price*.5)}),/80%/);
 assert(a.state.inventory.some(x=>x.id===u.id));
});
test('megafone é publicado, responde ao veículo reconhecido e consome apenas um crédito',async()=>{
 const f=fake(),a=f.client('a');await a.command('init');
 const s=f.data.get('players/a').state,c=getItem('v1');
 s.rivals=[{name:'Auto Silva',league:0,cash:1e7,garage:[{modelId:c.id}]}];
 const before=s.megaphones;f.data.set('players/a',{state:s,updated:Date.now()});
 await a.exchange({operation:'megaphone',text:'Procuro '+c.model});
 assert.equal(f.data.get('players/a').state.megaphones,before-1);
 const msgs=[...f.data.entries()].filter(([k])=>k.startsWith('broadcasts/')).map(([k,v])=>v);
 assert(msgs.some(x=>x.uid==='a'&&x.text.includes(c.model)));
 assert(msgs.some(x=>x.virtual&&x.modelId===c.id&&x.replyTo));
 await assert.rejects(a.exchange({operation:'megaphone',text:'Vendo '+c.model}),/30 segundos/);
});

test('lote com duas unidades reserva e entrega separadamente sem duplicação',async()=>{
 const f=fake(),a=f.client('a'),b=f.client('b');await a.command('init');await b.command('init');unlocked(f,a,b);
 const p=f.data.get('players/a'),u=p.state.inventory[0];p.state.inventory.push({...u,id:'batch-2'});f.data.set('players/a',p);
 const price=25000,lot=await a.exchange({operation:'offerCar',model:u.modelId,unit:u.id,price,quantity:2});
 assert.equal(lot.ids.length,2);const cash=b.state.cash;
 await b.exchange({operation:'bulkOffer',ids:lot.ids.join(','),quantity:2,price});assert.equal(f.data.get('players/b').state.cash,cash-2*price);
 const offers=[...f.data.entries()].filter(([k])=>k.startsWith('offers/'));
 for(const [k,v] of offers)await a.exchange({operation:'acceptOffer',id:v.listingId,offer:k.split('/')[1]});
 await b.command('sync');await b.command('sync');assert.equal(b.state.inventory.filter(x=>[u.id,'batch-2'].includes(x.id)).length,2);
});
test('admin edita ficha e variante de forma independente, cria, inicia e encerra evento e sorteia',async()=>{
 const f=fake(),a=f.client('a'),b=f.client('b');await a.command('init');await b.command('init');f.data.set('roles/a',{role:'admin',banned:false});
 await a.admin({operation:'catalog',model:'v1',power:'99'});
 await a.admin({operation:'catalog',model:'v1',variant:true,field:'price',value:'99999'});
 assert.equal(f.data.get('world/current').catalog.v1.power,99);assert.equal(f.data.get('world/current').catalog.v1.variant.price,99999);
 const t=(await import('../src/beta.js')).eventTemplates[0],now=Date.now();
 await a.admin({operation:'event',template:t.id,title:'Evento teste',start:now+60000,end:now+120000,goal:1,cash:1000,pistons:10,fragments:1});
 const event=f.data.get('world/current').events[0];assert(event.start>now);
 await a.admin({operation:'startEvent',id:event.id});assert(f.data.get('world/current').events[0].start<=Date.now());
 await a.admin({operation:'endEvent',id:event.id});assert.equal(f.data.get('world/current').events.length,0);
 const draw=await a.admin({operation:'draw',cash:5000,pistons:5});assert(draw.winner);
 (await import('../src/catalog.js')).applyCatalog(Date.now(),{});
});
