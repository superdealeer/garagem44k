import {config900} from "../src/systems/sales/config900.js";
import {salesFees900} from "../src/systems/bank/account900.js";
import {companyKey762,round762} from "../src/exchange762.js";
import {auctionQuote,auctionFee,inTransit,advanceTransport,transitCount} from "../src/transport.js";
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
  doc:(db,c,i,...tail)=>c===undefined?ref(db.path+'/auto-'+(++seq)):ref([c,i,...tail].join('/')),
  deleteField:()=>({__testDeleteField:true}),
  getDoc:async r=>snap(r,data.get(r.path)),
  getDocFromServer:async r=>snap(r,data.get(r.path)),
  query:(c,...filters)=>({path:c.path,filters}),
  limit:n=>({op:'limit',n}),
  where:(field,op,value)=>({op:'where',field,value}),
  orderBy:(field,order)=>({op:'order',field,order}),
  getDocs:async q=>{let docs=[...data.entries()].filter(([p])=>p.startsWith(q.path+'/')&&p.split('/').length===2).map(([p,v])=>snap(ref(p),v));for(const f of q.filters||[]){if(f.op==='where')docs=docs.filter(s=>s.data()[f.field]===f.value);if(f.op==='order')docs.sort((a,b)=>(b.data()[f.field]||0)-(a.data()[f.field]||0));if(f.op==='limit')docs=docs.slice(0,f.n);}return {docs};},
  runTransaction:(db,fn)=>{const p=serial.catch(()=>{}).then(async()=>{const writes=[];let writeStarted=false;const tx={get:async r=>{assert(!writeStarted,'Transaction read after write');return snap(r,data.get(r.path));},set:(r,v,o)=>{writeStarted=true;writes.push([r,clone(v),!!o?.merge]);},update:(r,v)=>{writeStarted=true;writes.push([r,clone(v),true]);}};const result=await fn(tx);for(const [r,v,merge] of writes){if(!merge){data.set(r.path,v);continue;}const next=clone(data.get(r.path)||{});for(const [path,value] of Object.entries(v)){const parts=path.split(".");let target=next;for(const key of parts.slice(0,-1))target=target[key]??={};if(value?.__testDeleteField)delete target[parts.at(-1)];else target[parts.at(-1)]=value;}data.set(r.path,next);}return result;});serial=p;return p;}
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
 assert.equal(inTransit(b.state).length,1);assert.equal(b.state.inventory.length,before.inventory.length);const delivered=f.data.get("players/a");for(const trip of delivered.state.transportTrips)trip.arrival=Date.now()-1;f.data.set("players/a",delivered);await b.command("sync");assert.equal(b.state.inventory.length,before.inventory.length+1);assert(b.state.cash<before.cash);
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
 const net=price-salesFees900(a.state,u,price,{marketplace:true}).total;
 const lot=await a.exchange({operation:'offerCar',model:u.modelId,unit:u.id,price});
 const listFee=Math.round(price*config900(a.state).listFee);assert.equal(f.data.get('players/a').state.cash,beforeA-listFee);
 assert(!f.data.get('players/a').state.inventory.some(x=>x.id===u.id));
 await b.exchange({operation:'makeOffer',id:lot.id,price});
 assert.equal(f.data.get('players/b').state.cash,beforeB-price);
 const offer=[...f.data.keys()].find(k=>k.startsWith('offers/')).split('/')[1];
 await a.exchange({operation:'acceptOffer',id:lot.id,offer});
 await b.command('sync');await b.command('sync');
 assert.equal(b.state.inventory.filter(x=>x.id===u.id).length,1);
 assert.equal(f.data.get('players/a').state.cash,beforeA+net-listFee);
 assert.equal(b.state.cash,beforeB-price);
});
test('anúncio de procura: veículo do ofertante chega e saldo é creditado uma vez',async()=>{
 const f=fake(),a=f.client('a'),b=f.client('b');await a.command('init');await b.command('init');
 unlocked(f,a,b);
 const u=b.state.inventory[0],price=60000,cash=b.state.cash;
 const net=price-salesFees900(b.state,u,price,{marketplace:true}).total;
 const lot=await a.exchange({operation:'want',model:u.modelId,price});
 await b.exchange({operation:'makeOffer',id:lot.id,unit:u.id,price});
 const offer=[...f.data.keys()].find(k=>k.startsWith('offers/')).split('/')[1];
 await a.exchange({operation:'acceptOffer',id:lot.id,offer});await b.command('sync');await b.command('sync');
 assert.equal(b.state.cash,cash+net);assert(f.data.get('players/a').state.inventory.some(x=>x.id===u.id));
});
test('leilão compartilhado supera lance, devolve valor e entrega carro ao vencedor',async(t)=>{
 t.mock.timers.enable({apis:['Date'],now:Date.parse('2026-12-30T09:00:00-03:00')});
 const f=fake(),a=f.client('a'),b=f.client('b'),c=f.client('c');for(const x of [a,b,c])await x.command('init');
 unlocked(f,a,b,c);
 const u=a.state.inventory[0],p=Math.round(getItem(u.modelId).price*.9),bCash=b.state.cash,cCash=c.state.cash,aCash=a.state.cash;
 const lot=await a.exchange({operation:'auctionCar',model:u.modelId,unit:u.id,price:p});
 await b.exchange({operation:'makeOffer',id:lot.id,price:p});
 await c.exchange({operation:'makeOffer',id:lot.id,price:p+10000});await b.command('sync');
 assert.equal(b.state.cash,bCash);
 const listing=f.data.get('listings/'+lot.id);listing.end=Date.now()-1000;f.data.set('listings/'+lot.id,listing);
 await c.command('sync');await a.command('sync');await c.command('sync');
 assert.equal(c.state.cash,cCash-auctionQuote(getItem(u.modelId),p+10000).total);assert.equal(c.state.inventory.filter(x=>x.id===u.id).length,0);assert.equal(inTransit(c.state).filter(x=>x.unit.id===u.id).length,1);
 assert.equal(a.state.cash,aCash+p+10000-auctionFee(p+10000));
 const saved=f.data.get("players/c");saved.state.transportTrips[0].arrival=Date.now()-1;saved.state.transportTrips[0].returnAt=Date.now()+60000;f.data.set("players/c",saved);await c.command("sync");await c.command("sync");assert.equal(c.state.inventory.filter(x=>x.id===u.id).length,1);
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
 await a.command('sync');const row=[...f.data.entries()].find(([k])=>k.startsWith('lotteryDraws/'));if(lotteryWindow()%3===0){assert.equal(f.data.get('world/current').lotteryPot,0);assert(!row);assert.equal(a.state.cash,cash);}else{const prize=row[1];assert(prize.claimed);assert(prize.prize>0);assert.equal(a.state.cash,cash+prize.prize);}
 a.lastClock=0;a.lastPrizeCheck=0;await a.command('sync');assert.equal(a.state.cash,cash+(row?.[1]?.prize||0));
});
test('VIP que estava ativo no lançamento e voltou após expirar recebe sem duplicar',()=>{
 const c=getItem("v144"),at=c.releaseAt,s=E.newGame();s.vipHistory=[{start:at-DAY,end:at+DAY}];s.vip=false;s.vipUntil=at+DAY;
 E.grantPassCars(s,at+2*DAY);assert.equal([...s.inventory,...inTransit(s).map(x=>x.unit)].filter(x=>x.modelId===c.id).length,1);
 E.grantPassCars(s,at+3*DAY);assert.equal([...s.inventory,...inTransit(s).map(x=>x.unit)].filter(x=>x.modelId===c.id).length,1);

});
test('leilão de jogador não abre abaixo de 80% da avaliação',async(t)=>{
 t.mock.timers.enable({apis:['Date'],now:Date.parse('2026-12-30T09:00:00-03:00')});
 const f=fake(),a=f.client('a');await a.command('init');
 unlocked(f,a);
 const u=a.state.inventory[0],c=getItem(u.modelId);
 await assert.rejects(a.exchange({operation:'auctionCar',model:u.modelId,unit:u.id,price:Math.floor(c.price*.5)}),/80%/);
 assert(a.state.inventory.some(x=>x.id===u.id));
});
test('megafone desativado sem consumo de crédito ou publicações',async()=>{
 const f=fake(),a=f.client('a');await a.command('init');const before=a.state.megaphones;
 await assert.rejects(a.exchange({operation:'megaphone',text:'Procuro veículo'}),/descontinuado/);
 assert.equal(f.data.get('players/a').state.megaphones,before);assert(![...f.data.keys()].some(k=>k.startsWith('broadcasts/')));
});

test('lote com duas unidades reserva e entrega separadamente sem duplicação',async(t)=>{
 t.mock.timers.enable({apis:['Date'],now:Date.parse('2026-12-30T09:00:00-03:00')});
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

test('loja: compra em pistões, entrega de teste admin, prêmio de evolução e evento persistem e não duplicam',async()=>{
 const f=fake(),a=f.client('a'),b=f.client('b');await a.command('init');await b.command('init');f.data.set('roles/a',{role:'admin',banned:false});
 await a.command('pack',{id:'pistons4'});assert(a.state.pistons>=1000000);
 await assert.rejects(b.command('pack',{id:'pistons4'}),/WhatsApp/);
 await a.admin({operation:'resources',uid:'b',pistons:100000,xp:1000});
 await b.command('sync');const before=b.state.pistons;
 await assert.rejects(b.command('purchasePack',{id:'vip'}),/WhatsApp/);await b.command('purchasePack',{id:'ipva'});assert.equal(b.state.pistons,before-1800);assert(b.state.ipvaTokens>=10);assert.equal(f.data.get('players/b').state.pistons,before-1800);
 await assert.rejects(b.command('purchasePack',{id:'fragment6'}),/WhatsApp/);
 const cash=b.state.cash;await b.command('reward',{level:1,premium:false});assert(b.state.cash>cash);assert(b.state.claimed.includes('f1'));
 await assert.rejects(b.command('reward',{level:1,premium:false}),/já resgatada/);
 const t=(await import('../src/beta.js')).eventTemplates[0],now=Date.now();
 await a.admin({operation:'event',template:t.id,title:'Resgate teste',start:now-1000,end:now+DAY,goal:1,cash:1000,pistons:10,fragments:1});
 await b.command('sync');const event=f.data.get('world/current').events[0];
 const save=f.data.get('players/b');save.state[t.metric]=(save.state[t.metric]||0)+10000000;f.data.set('players/b',save);
 // Choose a metric that can be advanced in the fixture (stock-based metrics
 // are handled by the existing tests; first template is cumulative).
 await b.command('event',{id:event.id});assert(b.state.eventClaims.includes(event.id));
 await assert.rejects(b.command('event',{id:event.id}),/já resgatado/);
});
test('novo veículo: admin cria, clientes enxergam só na campanha, completam peças e recebem na estreia',async(t)=>{
 const now=Date.parse('2026-12-25T12:00:00-03:00');
 t.mock.timers.enable({apis:['Date'],now});
 const {applyCatalog,cars,regularCars}=await import('../src/catalog.js');
 const {market}=await import('../src/views.js'),{launchEvents}=await import('../src/launch-ui.js');
 const f=fake(),a=f.client('a'),b=f.client('b');await a.command('init');await b.command('init');f.data.set('roles/a',{role:'admin',banned:false});
 const definition={operation:'createVehicle',brand:'Estudo',model:'Projeto Boreal',year:2027,power:300,fuel:'Híbrido',segment:'Esportivos',channel:'Mercado',collection:'Edição especial',launchPrice:160000,normalPrice:125000,image:'https://example.com/boreal.webp',engine:'V6',levelRequired:1};
 await assert.rejects(b.admin(definition),/restrito/);
 const r=await a.admin(definition),id=r.id;assert(id.startsWith('custom-'));
 await b.command('sync');let c=getItem(id);assert.equal(c.releaseAt,now+30*DAY);assert.equal(c.announceAt,now+15*DAY);assert.equal(c.specs.engine,'V6');assert.equal(c.price,160000);assert(!regularCars.includes(c));
 assert(!market(b.state,'upcoming','Todas','',1,false,{query:'Boreal'}).includes('Projeto Boreal'));
 await assert.rejects(b.command('buy',{id}),/Em breve|indisponível/);
 t.mock.timers.setTime(now+15*DAY);await b.command('sync');
 assert(launchEvents(b.state).includes('Projeto Boreal'));assert(!market(b.state,'upcoming','Todas','',1,false,{query:'Boreal'}).includes('Projeto Boreal'));assert(market({...b.state,market762View:{garage:{qty:100,round:round762()}}},'upcoming','Todas','',1,false,{query:'Boreal'}).includes('Projeto Boreal'));
 assert.equal(b.state.launchEvents[id].parts,0);
 const player=f.data.get('players/b');const {launchPlan,recordLaunchTrade}=await import('../src/launches.js');const plan=launchPlan(c,cars,{},Date.now());for(let i=0;i<plan.tasks[0].goal;i++)recordLaunchTrade(player.state,cars,getItem('v1'),'buy');for(let i=0;i<plan.tasks[1].goal;i++)recordLaunchTrade(player.state,cars,getItem('v1'),'sale',plan.tasks[3].goal);f.data.set('players/b',player);
 await b.command('sync');assert.equal(b.state.launchEvents[id].parts,10);assert.equal(b.state.inventory.filter(u=>u.modelId===id).length,0);
 await b.command('sync');assert.equal(b.state.launchEvents[id].parts,10);
 t.mock.timers.setTime(now+30*DAY);await b.command('sync');
 assert.equal(b.state.eventEntitlements910[id].status,'available');assert(b.state.launchEvents[id].delivered);assert.equal(getItem(id).price,160000);
 await b.command('eventClaim910',{id});assert.equal(b.state.eventEntitlements910[id].status,'claimed');
 const granted=state=>[...state.inventory,...(state.transportTrips||[]).flatMap(t=>t.cargo.map(x=>x.unit)),...(state.transportQueue||[]).map(x=>x.unit||x),...(state.deliveryEntitlements||[]).map(x=>x.unit||x)].filter(u=>u?.modelId===id).length;
 assert.equal(granted(b.state),1);await b.command('sync');assert.equal(granted(b.state),1);await assert.rejects(b.command('eventClaim910',{id}),/indisponível/);
 assert(regularCars.some(c=>c.id===id));t.mock.timers.setTime(now+45*DAY);await b.command('sync');assert(getItem(id).price>=115000&&getItem(id).price<=135000);
 applyCatalog(now,{});assert(!cars.some(c=>c.id===id));
});

test('imagem de veículo existente e criado: troca independente, preserva identidade, sincroniza e restaura',async()=>{
 const f=fake(),a=f.client('a'),b=f.client('b');await a.command('init');await b.command('init');f.data.set('roles/a',{role:'admin',banned:false});
 const {applyCatalog}=await import('../src/catalog.js'),original=getItem('v1').media.render;
 await assert.rejects(b.admin({operation:'vehicleMedia',model:'v1',image:'https://example.com/x.webp'}),/restrito/);
 await a.admin({operation:'vehicleMedia',model:'v1',image:'https://example.com/full.webp',compactImage:'https://example.com/cut.webp',zoom:145,x:50,y:55,fit:'cover'});
 await b.command('sync');assert.equal(getItem('v1').media.image,'https://example.com/full.webp');assert.equal(getItem('v1').media.compactImage,'https://example.com/cut.webp');assert.equal(getItem('v1').media.frame.zoom,145);assert.equal(getItem('v1').media.render,undefined);
 await a.admin({operation:'vehicleMedia',model:'v1',resetImage:'on',clearCompact:'on'});await b.command('sync');assert.deepEqual(getItem('v1').media.render,original);assert(!getItem('v1').media.compactImage);
 const r=await a.admin({operation:'createVehicle',brand:'Teste',model:'Dolphin GT',year:2027,segment:'Populares',channel:'Mercado',launchPrice:150000,normalPrice:140000,image:'https://example.com/dolphin.webp'});
 await b.command('sync');const release=getItem(r.id).releaseAt;
 await a.admin({operation:'vehicleMedia',model:r.id,image:'https://example.com/new.webp',zoom:130});
 await b.command('sync');assert.equal(getItem(r.id).media.image,'https://example.com/new.webp');assert.equal(getItem(r.id).releaseAt,release);assert.equal(getItem(r.id).launchPrice,150000);
 await a.admin({operation:'vehicleMedia',model:r.id,resetImage:'on'});await b.command('sync');assert.equal(getItem(r.id).media.image,'https://example.com/dolphin.webp');applyCatalog(Date.now(),{});
});
test('comunicado oficial: somente admin cria, todos recebem via world e encerramento é imediato',async()=>{
 const f=fake(),a=f.client('a'),b=f.client('b');await a.command('init');await b.command('init');f.data.set('roles/a',{role:'admin',banned:false});
 const notice={operation:'announcement',title:'Novidade no showroom',message:'Prepare sua garagem!',type:'Novidade',modelId:'v1'};
 await assert.rejects(b.admin(notice),/restrito/);
 const r=await a.admin(notice);assert.equal(r.announcements.length,1);const id=r.announcements[0].id;
 await b.command('sync');assert.equal(b.world.announcements[0].title,notice.title);
 const {announcementBanner}=await import('../src/announcement-ui.js');assert.match(announcementBanner(b.world),/Prepare sua garagem/);assert.match(announcementBanner(b.world),/data-id="v1"/);
 await a.admin({operation:'endAnnouncement',id});await b.command('sync');assert.equal(b.world.announcements.length,0);
});

test('estúdio 3.7: categoria, dupla de versões, recorte de colecionável e cenário sincronizados',async(t)=>{
 const now=Date.parse('2026-12-25T12:00:00-03:00');t.mock.timers.enable({apis:['Date'],now});
 const {applyCatalog,cars}=await import('../src/catalog.js'),{segmentNames}=await import('../src/studio.js'),{img}=await import('../src/ui.js'),{market}=await import('../src/views.js'),{variantInfo}=await import('../src/vehicle-cards.js');
 const f=fake(),a=f.client('a'),b=f.client('b');await a.command('init');await b.command('init');f.data.set('roles/a',{role:'admin',banned:false});
 await assert.rejects(b.admin({operation:'createSegment',name:'JDM',background:'track'}),/restrito/);
 await a.admin({operation:'createSegment',name:'JDM',background:'track'});await b.command('sync');assert(segmentNames().includes('JDM'));
 await assert.rejects(a.admin({operation:'createSegment',name:'VIP',background:'track'}),/reservada/);
 await assert.rejects(a.admin({operation:'createSegment',name:'jdm',background:'track'}),/existente/);
 const original=getItem('c1').media.render;
 await a.admin({operation:'vehicleMedia',model:'c1',compactImage:'https://example.com/watch.webp',background:'museum',layered:true});await b.command('sync');
 assert.equal(getItem('c1').media.render.file,original.file);assert.match(img(getItem('c1')),/studio-museum.webp/);
 const base={operation:'createVehicle',brand:'Garagem',model:'Original',year:2027,segment:'JDM',channel:'Mercado',launchPrice:100000,normalPrice:130000,compactImage:'https://example.com/original.webp',background:'track',layered:'on',addVariant:'on',variant_model:'Versão alternativa Sprint',variant_compactImage:'https://example.com/sprint.webp',variant_power:380,variant_normalPrice:155000,variant_engine:'V6'};
 await assert.rejects(a.admin({...base,variant_compactImage:''}),/imagem próprios/);
 const r=await a.admin(base);await b.command('sync');const primary=getItem(r.id),v=getItem(primary.variantId);
 assert(v&&v.variantOf===primary.id);assert.equal(v.releaseAt,primary.releaseAt);assert.equal(v.price,primary.price);assert.equal(v.specs.engine,'V6');assert.equal(v.power,380);
 assert.equal(v.category,'Mercado');assert(v.collections.includes('JDM'));assert.equal(v.media.background,'track');assert.notEqual(v.media.compactImage,primary.media.compactImage);
 assert.match(variantInfo(primary,b.state),/Versão alternativa Sprint/);assert.match(variantInfo(primary,b.state),/Lançamento em/);
 t.mock.timers.setTime(now+30*DAY);await b.command('sync');
 const html=market(b.state,'all','Todas','',1,false,{query:'Sprint'});assert.match(html,new RegExp('data-model-id="'+primary.id+'"'));assert(!html.includes('data-model-id="'+v.id+'"'));
 assert.match(variantInfo(primary,b.state),/Comprar variante/);
 await a.admin({operation:'announcement',title:'Estúdio',message:'Aviso',type:'Novidade',modelId:'c1',background:'museum'});
 await b.command('sync');assert.equal(b.world.announcements[0].background,'museum');
 applyCatalog(now,{});assert(!segmentNames().includes('JDM'));assert(!cars.some(c=>c.id===primary.id));assert.deepEqual(getItem('c1').media.render,original);
});

test('3.8: prêmios oficiais, evento e missão editáveis, claim único por conta e autoridade administrativa',async()=>{
 const f=fake(),admin=f.client('admin'),p=f.client('p'),second=f.client('p');
 await admin.command('init');await p.command('init');f.data.set('roles/admin',{role:'admin'});
 await assert.rejects(p.admin({operation:'announcement',title:'x'}),/restrito/i);
 const now=Date.now(),event=(await import('../src/beta.js')).eventTemplates[0];
 await admin.admin({operation:'event',template:event.id,title:'Clube de Natal',start:now-1000,end:now+DAY,goal:1,cash:1,pistons:2});
 const eventId=f.data.get('world/current').events[0].id;
 await admin.admin({operation:'editEventReward',id:eventId,cash:400,pistons:5,carId:'v1',carQuantity:2,tuningParts:1});
 await admin.admin({operation:'announcement',title:'Presente de Natal',message:'Evento!',type:'Novidade',modelId:'v1',eventId,cash:100,pistons:8,tuningParts:2,fragments:3,fragmentModelId:'v34',collectibleId:'c1',collectibleQuantity:1});
 const id=f.data.get('world/current').announcements[0].id;
 await p.command('sync');const before=p.state;await p.command('claimNotice',{id});
 assert.equal(p.state.pistons,before.pistons+8);assert.equal(p.state.tuningParts,2);assert.equal(p.state.modelFragments.v34,3);assert(p.state.collection.some(x=>x.modelId==='c1'));
 await assert.rejects(second.command('claimNotice',{id}),/já resgatada/);
 const save=f.data.get('players/p');save.state[event.metric]=(save.state[event.metric]||0)+100000;save.state.xp=1000;f.data.set('players/p',save);
 await p.command('event',{id:eventId});assert.equal(p.state.inventory.filter(u=>u.modelId==='v1').length,2);assert.equal(p.state.tuningParts,3);
 await admin.admin({operation:'editMissionReward',id:'f1',cash:100,pistons:9,tuningParts:2});await p.command('sync');
 const balance=p.state.pistons;await p.command('reward',{level:1,premium:false});assert.equal(p.state.pistons,balance+9);assert.equal(p.state.tuningParts,5);
 await assert.rejects(p.command('reward',{level:1,premium:false}),/já resgatada/);
 await admin.admin({operation:'endAnnouncement',id});await assert.rejects(p.command('claimNotice',{id}),/recompensa disponível/);
});
test('3.8: VIP diário sem duplicação, níveis, expiração e leilão VIP até 3.000%',async(t)=>{
 const now=Date.parse('2026-12-25T23:59:00-03:00');t.mock.timers.enable({apis:['Date'],now});
 const f=fake(),a=f.client('a');await a.command('init');const p=f.data.get('players/a');p.state.level=50;p.state.cash=1e10;p.state.vipPoints=10150;f.data.set('players/a',p);
 t.mock.timers.setTime(now+120000);await a.command('sync');assert.equal(a.state.vipPoints,10500);
 await a.command('sync');assert.equal(a.state.vipPoints,10500);
 await a.command('activateVIP',{level:1});assert.equal(a.state.vipPoints,0);assert.equal(a.state.vipLevel,1);
 await a.command('buy',{id:'v113',color:'blue'});assert.equal(inTransit(a.state).at(-1).unit.color,getItem('v113').color||'original');
 await assert.rejects(a.command('buy',{id:'v111'}),/VIP nível 3/);
 const unit=inTransit(a.state).at(-1).unit,s=structuredClone(a.state);assert.throws(()=>E.listAuction(s,unit.id),/estoque|Leilão funciona/);advanceTransport(s,s.transportTrips.at(-1).arrival);assert.throws(()=>E.listAuction(s,unit.id),/exclusivos|Leilão funciona/i);
 t.mock.timers.setTime(now+31*DAY);await a.command('sync');assert.equal(a.state.vip,false);assert(a.state.inventory.some(u=>u.id===unit.id));
});
test('3.8: envelhecimento, oficina com prazo, limpeza, tuning e fragmentos independentes',async t=>{
 t.mock.timers.enable({apis:['Date'],now:new Date('2026-12-30T14:00:00Z')});
 const f=fake(),a=f.client('a');await a.command('init');const save=f.data.get('players/a');
 save.state.level=50;save.state.fragments=8;save.state.tuningParts=1;save.state.cash=1e8;save.state.inventory[0].wearAt=Date.now()-3*DAY;f.data.set('players/a',save);
 await a.command('sync');const u=a.state.inventory[0];assert(u.condition<87&&u.cleanliness<100);
 await a.command('repair',{id:u.id});assert(a.state.inventory[0].service.end>Date.now());await assert.rejects(a.command('auction',{id:u.id}),/atendimento/);
 const a1=f.data.get('players/a');a1.state.inventory[0].service.end=Date.now()-1;f.data.set('players/a',a1);await a.command('sync');assert.equal(a.state.inventory[0].condition,100);
 await a.command('workshop761',{id:u.id,op:'stage',stage:1,parts:true});assert.equal(a.state.tuningParts,0);assert.equal(a.state.inventory[0].service.type,'tuning761');const serviced=f.data.get('players/a');serviced.state.inventory[0].service.end=Date.now()-1;f.data.set('players/a',serviced);await a.command('sync');assert(a.state.inventory[0].tuning.includes('engine'));
 await a.command('clean',{id:u.id});assert.equal(a.state.inventory[0].service.type,'detail');
 await a.command('convertFragments',{id:'v34',amount:3});assert.equal(a.state.fragments,5);assert.equal(a.state.modelFragments.v34,3);
 await a.command('buy',{id:'v34',color:'copper'});assert.equal(a.state.modelFragments.v34,0);assert.equal(inTransit(a.state).at(-1).unit.color,getItem('v34').color||'original');
});

test('3.9: variantes de imagem própria, publicação independente, bloqueio, ocultação e lançamento editável',async(t)=>{
 const now=Date.parse('2026-12-25T12:00:00-03:00');t.mock.timers.enable({apis:['Date'],now});
 const {applyCatalog}=await import('../src/catalog.js'),{market,rewards}=await import('../src/views.js'),{variantInfo,marketVehicleCard}=await import('../src/vehicle-cards.js'),{purchaseBlock,auctionNPCAllowed}=await import('../src/season.js');
 const f=fake(),a=f.client('admin'),p=f.client('player');await a.command('init');await p.command('init');f.data.set('roles/admin',{role:'admin'});
 const base={operation:'createVehicle',brand:'Garagem',year:2027,segment:'Populares',channel:'Mercado',launchPrice:35000,normalPrice:40000,variantOf:'v1',variantVisibility:'visible'};
 const red=await a.admin({...base,model:'Uno Rubi 4 portas',image:'https://example.com/rubi.webp',power:85,variantListed:'true'});
 const blue=await a.admin({...base,model:'Uno Azul 2 portas',image:'https://example.com/azul.webp',power:90,variantListed:'false'});
 const secret=await a.admin({...base,model:'Uno Segredo',image:'https://example.com/secret.webp',variantVisibility:'hidden',variantListed:'true'});
 const locked=await a.admin({...base,model:'Uno Oculto Turbo',image:'https://example.com/locked.webp',variantVisibility:'locked',variantListed:'false'});
 await p.command('sync');const original=getItem('v1');
 assert.equal(original.variantIds.length,5);assert.notEqual(getItem(red.id).media.image,getItem(blue.id).media.image);
 assert.match(variantInfo(original,p.state),/Uno Azul 2 portas/);assert.doesNotMatch(variantInfo(original,p.state),/Uno Segredo/);assert.match(variantInfo(original,p.state),/VERSÃO BLOQUEADA/);
 assert.equal(purchaseBlock(getItem(locked.id),p.state,now),'Modelo bloqueado');assert(!auctionNPCAllowed(getItem(secret.id),now+31*DAY));
 await assert.rejects(p.command('buy',{id:locked.id}),/bloqueado/i);
 await assert.rejects(p.admin({operation:'vehicleConfig',modelId:red.id}),/restrito/);
 const cfg={operation:'vehicleConfig',modelId:red.id,brand:'Garagem',model:'Uno Rubi 4 portas',price:40000,launchPrice:35000,variantOf:'v1',variantListed:'true',variantVisibility:'visible',releaseMode:'now'};
 await a.admin(cfg);await p.command('sync');
 let html=market(p.state,'all','Todas','',1,false,{query:'Rubi'});assert(html.includes('data-model-id="'+red.id+'"'));assert(!html.includes('data-model-id="v1"'));
 assert(!marketVehicleCard(getItem(red.id),p.state).includes('data-paint'));
 await a.admin({...cfg,variantListed:'false'});await p.command('sync');html=market(p.state,'all','Todas','',1,false,{query:'Rubi'});assert(html.includes('data-model-id="v1"'));assert(!html.includes('data-model-id="'+red.id+'"'));
 await a.admin({...cfg,variantListed:'true',variantVisibility:'hidden'});await p.command('sync');assert(!variantInfo(getItem('v1'),p.state).includes('Uno Rubi'));assert(!market(p.state,'all','Todas','',1,false,{query:'Rubi'}).includes(red.id));
 await a.admin({...cfg,releaseMode:'date',release:'2027-02-15T12:00'});await p.command('sync');assert.equal(getItem(red.id).releaseAt,Date.parse('2027-02-15T12:00:00-03:00'));assert.equal(purchaseBlock(getItem(red.id),p.state,now),'Em breve');
 await assert.rejects(a.admin({...cfg,variantOf:red.id}),/modelo principal válido/);
 assert.throws(()=>E.buyCar(p.state,secret.id),/bloqueado/i);
 const missions=rewards({...p.state,uiRole:'admin',xp:2450},5);assert.match(missions,/mission-free[\s\S]*mission-milestone[\s\S]*mission-premium/);assert.match(missions,/admin-mission-reward/);assert.match(missions,/mission-vehicle/);assert.match(missions,/Faltam 50 XP/);assert.match(missions,/5 \/ 500/);
 applyCatalog(now,{});
});
test('Studio: atualização de tema, edição integral sem renumerar e correio resgatado uma vez em duas sessões',async()=>{
 const f=fake(),a=f.client('studio-admin'),b=f.client('studio-player'),c=f.client('studio-player');
 await a.command('init');await b.command('init');await c.command('init');
 f.data.set('roles/studio-admin',{role:'admin',banned:false});
 await a.admin({operation:'theme',theme:{brand:'Garagem de teste',screens:{chat:{title:'Connect novo',image:'assets/hero-sales.webp'}},colors:{accent:'#ffcc88'}}});
 assert.equal(f.data.get('world/current').theme.screens.chat.title,'Connect novo');
 await assert.rejects(b.admin({operation:'theme',theme:{}}),/restrito/);
 const id=b.state.inventory[0].modelId,before=b.state.inventory.map(u=>u.id);const model=getItem(id);
 await a.admin({operation:'vehicleFull',modelId:id,brand:'Marca teste',model:'Versão teste',price:123456,launchPrice:123456,channel:'keep',year:2025,power:123,seats:4,fuel:'Gasolina',transmission:'Manual',engine:'Motor de teste',variantVisibility:'visible',marketMode:'hidden'});
 await b.command('sync');
 assert.equal(getItem(id).brand,'Marca teste');assert.equal(getItem(id).year,2025);assert.equal(getItem(id).specs.engine,'Motor de teste');assert.deepEqual(b.state.inventory.map(u=>u.id),before);
 await assert.rejects(b.command('buy',{id}),/Fora do mercado/);
 await a.admin({operation:'sendMail',title:'Presente de teste',body:'Olá',type:'Presente',pistons:42});
 const mail=f.data.get('world/current').mail[0],pistons=b.state.pistons;
 await b.command('readMail',{id:mail.id});await b.command('claimMail',{id:mail.id});await assert.rejects(c.command('claimMail',{id:mail.id}),/já resgatado/);
 await c.command('sync');assert.equal(c.state.pistons,pistons+42);assert(c.state.mailRead.includes(mail.id));
 await a.admin({operation:'archiveMail',id:mail.id});assert.equal(f.data.get('world/current').mail.length,0);
});
test('4.1: categorias podem ser corrigidas ou excluídas sem duplicar; conteúdo mantém ID durante a edição',async()=>{
 const f=fake(),a=f.client('editor41');await a.command('init');f.data.set('roles/editor41',{role:'admin'});
 await a.admin({operation:'createSegment',name:'Elétricos',background:'track'});
 await a.admin({operation:'editSegment',originalName:'Elétricos',name:'Elétricos',background:'electric',description:'Novo fundo',image:'assets/hero-market.webp'});
 assert.equal(f.data.get('world/current').catalog.__segments.entries[0].background,'electric');
 await a.admin({operation:'deleteSegment',originalName:'Elétricos',replacement:'Luxo'});
 assert.deepEqual(f.data.get('world/current').catalog.__segments.entries,[]);
 await a.admin({operation:'sendMail',type:'Presente',title:'Original',body:'Olá',cash:500});
 const mail=f.data.get('world/current').mail[0];
 await a.admin({operation:'editMail',id:mail.id,type:'Anúncio',title:'Corrigido',body:'Nova mensagem',cash:600});
 assert.equal(f.data.get('world/current').mail[0].id,mail.id);assert.equal(f.data.get('world/current').mail[0].title,'Corrigido');
 await a.admin({operation:'announcement',title:'Comunicado',message:'Antes',type:'Novidade',modelId:'v1'});
 const notice=f.data.get('world/current').announcements[0];
 await a.admin({operation:'editAnnouncement',id:notice.id,title:'Novo título',message:'Depois',type:'Evento',modelId:'v1',image:'assets/hero-market.webp'});
 assert.equal(f.data.get('world/current').announcements[0].id,notice.id);
 assert.equal(f.data.get('world/current').announcements[0].image,'assets/hero-market.webp');
});

test('5.1: edição completa de futura estreia, persistência e releitura em outra sessão',async()=>{
 const f=fake(),a=f.client('admin'),b=f.client('player');await a.command('init');await b.command('init');f.data.set('roles/admin',{role:'admin'});
 const id='v145',c=getItem(id),release=new Date(Date.now()+20*DAY-3*3600000).toISOString().slice(0,16);
 await a.admin({operation:'vehicleFull',modelId:id,brand:'BMW',model:'Teste estreia 5.1',price:987654,launchPrice:777777,year:2027,power:456,seats:5,fuel:'Híbrido',transmission:'DCT',engine:'Motor teste',torque:'680 Nm',releaseMode:'date',release,channel:'Mercado',segment:'Luxo',variantVisibility:'visible',variantListed:'true'});
 await b.command('sync');const after=getItem(id);assert.equal(after.model,'Teste estreia 5.1');assert.equal(after.editableBasePrice,987654);assert.equal(after.price,777777);assert.equal(after.launchPrice,777777);assert.equal(after.power,456);assert.equal(after.specs.engine,'Motor teste');assert.equal(after.specs.torque,'680 Nm');
 assert.equal(f.data.get('world/current').catalog[id].config.normalPrice,987654);
});

test('5.1: etapas premiadas uma vez, prêmio exclusivo reservado mesmo após encerrar',async()=>{
 const f=fake(),a=f.client('admin'),b=f.client('player'),second=f.client('player');await a.command('init');await b.command('init');f.data.set('roles/admin',{role:'admin'});
 const id='v145',now=Date.now(),t=(await import('../src/beta.js')).eventTemplates.find(t=>t.metric==='sales');
 await a.admin({operation:'vehicleConfig',modelId:id,brand:'BMW',model:'Exclusivo Natal',price:900000,launchPrice:800000,channel:'Exclusivo de eventos',segment:'Luxo',variantVisibility:'visible',variantListed:'true'});
 const input={operation:'event',template:t.id,title:'Trilha exclusiva',start:now-1000,end:now+DAY,goal:5,carId:id,carQuantity:1,stages:[{title:'Primeira',metric:'sales',goal:2,reward:{pistons:7}},{title:'Segunda',metric:'purchases',goal:1,reward:{cash:2500}}]};
 await a.admin(input);const ev=f.data.get('world/current').events[0];await b.command('sync');let p=f.data.get('players/player');const old=p.state.pistons, cash=p.state.cash;
 p.state.sales+=2;f.data.set('players/player',p);await b.command('sync');assert.equal(b.state.pistons,old+7);assert.equal(b.state.adminEventProgress[ev.id].stages.length,1);
 await second.command('sync');assert.equal(second.state.pistons,old+7);
 p=f.data.get('players/player');p.state.purchases+=1;p.state.sales+=3;f.data.set('players/player',p);await b.command('sync');assert.equal(b.state.cash,cash+2500);assert(b.state.eventClaims.includes(ev.id));
 const total=s=>s.inventory.filter(u=>u.modelId===id).length+inTransit(s).filter(v=>v.unit.modelId===id).length;assert.equal(total(b.state),1);
 assert(b.state.adminEventProgress[ev.id].finished);await second.command('sync');assert.equal(second.state.pistons,old+7);assert.equal(total(second.state),1);
 await assert.rejects(b.command('buy',{id}),/Exclusivo/i);
 await assert.rejects(a.admin({...input,title:'Outro'}),/reservado/);
 await a.admin({operation:'endEvent',id:ev.id});assert.equal(f.data.get('world/current').eventExclusiveAwards[id],ev.id);
 const late=f.client("late");await late.command("init");const q=f.data.get("players/late");q.state.sales=100;q.state.purchases=100;f.data.set("players/late",q);await late.command("sync");assert.equal(total(late.state),0);assert(!late.state.eventClaims.includes(ev.id));
 await assert.rejects(a.admin({...input,title:'Outro depois'}),/reservado/);
});
test('5.1: coletar tudo é atômico, funciona em duas sessões e não duplica',async()=>{
 const f=fake(),a=f.client('player'),b=f.client('player');await a.command('init');const p=f.data.get('players/player');p.state.xp=500;p.state.pass=false;f.data.set('players/player',p);
 assert.equal((await a.command('empire',{op:'collectAll'})).result,5);
 await b.command('sync');assert.deepEqual(b.state.claimed.filter(k=>/^f[1-5]$/.test(k)),['f1','f2','f3','f4','f5']);assert.equal((await b.command('empire',{op:'collectAll'})).result,0);
});

test('5.2: sincronização lenta não bloqueia cliques, e operações distintas permanecem em ordem',async()=>{
 const f=fake(),a=f.client('p');await a.command('init');const rev=a.state.syncRevision;
 let release;const slow=new Promise(resolve=>{release=resolve;});a.worldPulse=()=>slow;
 const sync=a.command('sync');
 const second=a.command('sync');assert.equal(sync,second);
 const clicks=Promise.all([a.command('favorite',{id:'v1',requestId:'fav-1'}),a.command('favorite',{id:'v2',requestId:'fav-2'})]);
 let timer;try{await Promise.race([clicks,new Promise((_,reject)=>{timer=setTimeout(()=>reject(Error('Ações bloqueadas pela sincronização')),500);})]);}finally{clearTimeout(timer);release();}
 assert(a.state.favoriteCars.includes('v1'));assert(a.state.favoriteCars.includes('v2'));assert(a.state.syncRevision>=rev+2);
 await sync;assert(a.state.favoriteCars.includes('v1'));assert(a.state.favoriteCars.includes('v2'));
});
test('5.2: compra e anúncio com o mesmo recibo não repetem cobrança nem entrega entre sessões',async()=>{
 const f=fake(),a=f.client('p'),b=f.client('p');await a.command('init');
 const before=a.state.purchases;
 const first=await a.command('buy',{id:'v1',requestId:'purchase-retry-52'});
 const repeated=await b.command('buy',{id:'v1',requestId:'purchase-retry-52'});
 assert.equal(repeated.state.purchases,before+1);assert.deepEqual(repeated.result,first.result);
 assert.equal(repeated.state.syncRevision,first.state.syncRevision);
 unlocked(f,a,b);
 const offer={operation:'want',model:'v1',price:50000,requestId:'offer-retry-52'};
 const one=await a.exchange(offer),two=await b.exchange(offer);
 assert.equal(one.id,two.id);assert.equal([...f.data.entries()].filter(([k])=>k.startsWith('listings/')).length,1);
});
test('5.2: transação atrasada expira, não envia escrita tardia e a fila volta a funcionar',async()=>{
 const f=fake(),a=f.client('p');await a.command('init');a.transactionTimeout=25;
 const original=a.d.runTransaction;let late;
 a.d={...a.d,runTransaction:(db,fn)=>new Promise((resolve,reject)=>{late=()=>original(db,fn).then(resolve,reject);})};
 const before=a.state.purchases;await assert.rejects(a.command('buy',{id:'v1',requestId:'late-52'}),e=>e.uncertain===true);
 a.d={...a.d,runTransaction:original};a.transactionTimeout=18000;
 await a.command('favorite',{id:'v2',requestId:'next-52'});late();await new Promise(r=>setTimeout(r,15));
 assert.equal(f.data.get('players/p').state.purchases,before);assert(a.state.favoriteCars.includes('v2'));
});

test("inspeção e edição de pistões de terceiro não alteram identidade, sessão, revisão nem papel do administrador",async()=>{
 const f=fake(),a=f.client("a"),b=f.client("b");await a.command("init",{name:"Soares"});await b.command("init",{name:"Miami"});f.data.set("roles/a",{role:"admin",banned:false});
 const target=f.data.get("players/b");target.state.syncRevision=a.state.syncRevision+100;f.data.set("players/b",target);
 const own=clone(a.state),inspected=await a.admin({operation:"inspect",uid:"b"});assert.equal(inspected.inspectedState.name,"Miami");assert.equal(inspected.targetUid,"b");assert.equal(inspected.state,undefined);assert.deepEqual(a.state,own);
 await a.admin({operation:"resources",uid:"b",pistons:5000});const result=await a.admin({operation:"inspect",uid:"b"});assert.equal(result.inspectedState.pistons,5000);assert.deepEqual(a.state,own);assert.equal(a.user.uid,"a");assert.equal(f.data.get("roles/b"),undefined);
 assert.equal(a.adoptState({...result.inspectedState,syncRevision:999999},"a"),false);await a.command("sync");assert.equal(a.state.name,"Soares");assert.equal(a.state.ownerUid,"a");await b.command("sync");assert.equal(b.state.name,"Miami");assert.equal(b.state.pistons,5000);assert.equal(b.role,null);await assert.rejects(b.admin({operation:"inspect",uid:"a"}),/restrito/);
});
test("admin edita evento ativo, conserva etapas entregues, edita template e campanha sem alterar papel",async()=>{
 const f=fake(),a=f.client("a"),b=f.client("b");await a.command("init");await b.command("init");f.data.set("roles/a",{role:"admin",banned:false});
 const now=Date.now(),base={operation:"event",title:"Etapas",metric:"sales",goal:20,start:now-60000,end:now+86400000,pistons:30,stages:[{title:"Primeira",metric:"sales",goal:1,reward:{pistons:7}}]};
 const event=(await a.admin(base)).events.at(-1);await b.command("sync");let p=f.data.get("players/b");p.state.sales+=1;f.data.set("players/b",p);await b.command("sync");const coins=b.state.pistons;assert(b.state.adminEventProgress[event.id].stages.includes(event.stages[0].id));
 await a.admin({...base,operation:"editEvent",id:event.id,title:"Editado",start:now+10000,stages:[{...event.stages[0],reward:{pistons:999}},{title:"Nova",metric:"purchases",goal:1,reward:{pistons:9}}]});
 await b.command("sync");assert.equal(b.state.pistons,coins);const saved=b.state.adminEvents.find(e=>e.id===event.id);assert.equal(saved.title,"Editado");assert.equal(saved.start,event.start);assert.equal(saved.stages[0].id,event.stages[0].id);assert.notEqual(saved.stages[1].id,event.stages[0].id);
 await b.command("buy",{id:"v1"});assert.equal(b.state.pistons,coins+9);
 const override=await a.admin({operation:"editBuiltInEvent",id:"template-sales",title:"Novo mestre",metric:"purchases",goal:12,pistons:50,disabled:"false"});assert.equal(override.eventRewardOverrides["template-sales"].metric,"purchases");
 await assert.rejects(b.admin({operation:"editBuiltInEvent",id:"template-sales",title:"Não autorizado",metric:"sales",goal:1}),/restrito/);
 const {cars}=await import("../src/catalog.js"),c=cars.find(c=>c.season73&&c.releaseAt>now&&c.announceAt);if(c){const result=await a.admin({operation:"editLaunchCampaign",id:c.id,title:"Campanha personalizada",scope:"all","goal-buy":7,disabled:"false"});assert.equal(result.launchCampaigns[c.id].goals.buy,7);}
});

test("7.4.3: edição global de Le Mans persiste sete etapas e filtros; jogador recebe prêmio único",async()=>{
 const f=fake(),a=f.client("a"),b=f.client("b");await a.command("init");await b.command("init");f.data.set("roles/a",{role:"admin",banned:false});
 const {LEMANS_DEFAULT,LEMANS_IDS}=await import("../src/lemans743.js");
 const now=Date.now(),stages=LEMANS_DEFAULT.stages.map(t=>({...t,hours:24}));stages[0]={...stages[0],metric:"purchases",scope:"model:v1",goal:1,conditions:[]};
 const result=await a.admin({operation:"editBuiltInEvent",id:"template-lemans",title:"Semana Le Mans",description:"Sete protótipos",metric:"sales",goal:0,durationHours:168,stages,disabled:"false"});
 assert.equal(result.eventRewardOverrides["template-lemans"].stages.length,7);
 assert.equal(result.eventRewardOverrides["template-lemans"].stages[0].scope,"model:v1");
 const doc=f.data.get("players/b");Object.assign(doc.state,{club:true,clubWelcome:true,lemans743Migrated:true,lemansUntil:now+7*86400000,cash:1e8,capacity:100});f.data.set("players/b",doc);
 await b.command("sync");await b.command("buy",{id:"v1"});
 const id="lemans-"+doc.state.lemansUntil,p=b.state.adminEventProgress[id];assert(p.stages.includes(stages[0].id));assert(b.state.exclusiveEventAwards743[LEMANS_IDS[0]]);
 const count=s=>[...s.inventory,...(s.transportTrips||[]).flatMap(t=>t.cargo.map(x=>x.unit)),...(s.transportQueue||[]).map(x=>x.unit||x)].filter(u=>u.modelId===LEMANS_IDS[0]).length;
 const first=count(b.state);assert(first>=1);await b.command("sync");assert.equal(count(b.state),first);
 await assert.rejects(a.admin({operation:"editBuiltInEvent",id:"template-lemans",title:"Inválido",metric:"sales",goal:0,durationHours:24,stages,disabled:"false"}),/duração/);
 await assert.rejects(b.admin({operation:"editBuiltInEvent",id:"template-lemans",title:"Sem permissão",metric:"sales",goal:1,stages:[],durationHours:24}),/restrito/);
});
test("7.4.3: campanha de lançamento pode usar o editor completo sem modificar data de estreia",async()=>{
 const f=fake(),a=f.client("a");await a.command("init");f.data.set("roles/a",{role:"admin",banned:false});
 const {cars}=await import("../src/catalog.js"),c=cars.find(c=>c.season73&&!c.lemans743&&c.releaseAt>Date.now()+86400000&&c.announceAt);
 if(!c)return;
 const result=await a.admin({operation:"editLaunchCampaign",advanced:"true",id:c.id,title:"Desafio completo",start:c.announceAt,end:c.releaseAt,metric:"sales",goal:0,scope:"",stages:[{metric:"purchases",scope:"model:v1",goal:1,hours:24,reward:{pistons:10}}],carId:c.id,carQuantity:1,disabled:"false"});
 assert(result.launchCampaigns[c.id].advanced);assert.equal(result.launchCampaigns[c.id].stages[0].scope,"model:v1");assert.equal(c.releaseAt,result.launchCampaigns[c.id].end);
});

test("7.4.4: configuração CarPass e entregas por etapa persistem atomicamente em duas sessões",async()=>{
 const f=fake(),a=f.client("a"),b=f.client("b"),second=f.client("b");await a.command("init");await b.command("init");f.data.set("roles/a",{role:"admin",banned:false});
 const {cars}=await import("../src/catalog.js"),{eligibleSalesRewards744}=await import("../src/sales-goal744.js"),c=eligibleSalesRewards744(cars)[0];assert(c);
 await a.admin({operation:"salesGoal744",base:50,rewardModelId:c.id});await assert.rejects(b.admin({operation:"salesGoal744",base:1}),/restrito/);
 const doc=f.data.get("players/b");Object.assign(doc.state,{tutorialComplete:true,sales:150,pass:false});f.data.set("players/b",doc);
 await b.command("sync");assert.equal(b.state.salesGoal744.completed,2);assert.equal(b.state.salesGoal744.lastTarget,"100");
 const count=s=>s.inventory.filter(u=>u.modelId===c.id).length+inTransit(s).filter(v=>v.unit.modelId===c.id).length;
 assert.equal(count(b.state),2);await second.command("sync");assert.equal(count(second.state),2);assert.equal(second.state.salesGoal744.completed,2);
});
test("7.4.4: Le Mans salvo como agendado, tem fim calculado e não concede recompensas antes do início",async()=>{
 const f=fake(),a=f.client("a"),b=f.client("b");await a.command("init");await b.command("init");f.data.set("roles/a",{role:"admin",banned:false});
 const {LEMANS_DEFAULT}=await import("../src/lemans743.js"),now=Date.now(),start=now+86400000;
 const input={...LEMANS_DEFAULT,operation:"editBuiltInEvent",id:"template-lemans",scheduleMode744:"scheduled",scheduledStart744:start,durationHours:168,disabled:"false"};
 const r=await a.admin(input);const e=r.eventRewardOverrides["template-lemans"];assert.equal(e.scheduledStart744,start);assert.equal(e.scheduledEnd744,start+7*86400000);
 const doc=f.data.get("players/b");Object.assign(doc.state,{club:true,clubWelcome:true,lemans743Migrated:true,lemansUntil:now+7*86400000});f.data.set("players/b",doc);
 await b.command("sync");const events=E.eventList(b.state);assert.equal(events.filter(e=>e.sourceId744==="template-lemans"||e.templateId==="lemans").length,1);assert(!b.state.adminEventProgress?.["scheduled744-template-lemans"]);
 await a.admin({...input,scheduleMode744:"draft"});await b.command("sync");assert(!E.eventList(b.state).some(e=>e.sourceId744==="template-lemans"||e.templateId==="lemans"));
});

test('7.4.5: compras de carcaça e instalação de tuning não aguardam consultas globais',async()=>{
 const {salvageOffers}=await import('../src/salvage.js');
 const f=fake(),a=f.client('fast');await a.command('init');
 const player=f.data.get('players/fast');Object.assign(player.state,{level:30,cash:1e7,capacity:100,tuningParts:2});
 f.data.set('players/fast',player);a.adoptState(player.state);
 const unit=a.state.inventory[0],offer=salvageOffers(a.state)[0];assert(offer);
 // Simulate a stale global clock and slow/unavailable ancillary services.
 a.world={...a.world,lastDraw:lotteryWindow()-2};
 const called=[];a.worldPulse=()=>{called.push('world');return new Promise(()=>{});};
 a.pendingPrizes=()=>{called.push('prizes');return new Promise(()=>{});};
 a.rank=()=>{called.push('rank');return new Promise(()=>{});};
 let timer;try{await Promise.race([(async()=>{
  await a.command('empire',{op:'salvage',id:offer.id,requestId:'fast-salvage'});
  await a.command('workshop761',{id:unit.id,op:'stage',stage:1,parts:true,requestId:'fast-tune'});
 })(),new Promise((_,reject)=>{timer=setTimeout(()=>reject(Error('Operações aguardaram consulta global')),750);})]);}finally{clearTimeout(timer);}
 assert.deepEqual(called,[]);assert.equal(a.state.empire.salvage.filter(x=>x.offer===offer.id).length,1);
 assert.equal(a.state.inventory.find(u=>u.id===unit.id).service.type,'tuning761');assert.equal(a.state.tuningParts,1);
 await a.command('workshop761',{id:unit.id,op:'stage',stage:1,parts:true,requestId:'fast-tune'});assert.equal(a.state.tuningParts,1);
 await assert.rejects(a.command('workshop761',{id:unit.id,op:'stage',stage:1,parts:true}),/atendimento/);
 assert.equal(a.state.tuningParts,1);
});

test('7.4.5: sync interrompida por clique não disputa escrita e concilia na próxima tentativa',async()=>{
 const f=fake(),a=f.client('priority');await a.command('init');const before=a.state.syncRevision;
 let entered,release;const waiting=new Promise(r=>entered=r);
 a.worldPulse=async()=>{entered();await new Promise(r=>release=r);};
 const sync=a.command('sync');await waiting;
 await a.command('favorite',{id:'v1',requestId:'priority-click'});release();
 const deferred=await sync;assert.equal(deferred.deferred,true);assert.equal(a.state.syncRevision,before+1);
 assert(a.state.favoriteCars.includes('v1'));
 a.worldPulse=async()=>{};const later=await a.command('sync');
 assert(!later.deferred);assert.equal(a.state.syncRevision,before+2);assert(a.lastPassiveSync>0);
});

test('7.4.5: custódias conhecidas são lidas em paralelo, mas IDs novos vêm do documento confirmado',async()=>{
 const f=fake(),a=f.client('prefetch');await a.command('init');
 const player=f.data.get('players/prefetch');
 // Cached hint is stale, actual reservation must still be read.
 a.state={...a.state,sharedReservations:[{listingId:'hint',kind:'bid',id:'old'}]};
 player.state.sharedReservations=[{listingId:'fresh',kind:'bid',id:'new',price:1}];f.data.set('players/prefetch',player);
 const original=a.d.runTransaction,reads=[];let release,entered;
 const started=new Promise(r=>entered=r);
 a.d={...a.d,runTransaction:(db,fn,opts)=>original(db,tx=>fn({...tx,get:async ref=>{reads.push(ref.path);if(ref.path==='players/prefetch'){entered();await new Promise(r=>release=r);}return tx.get(ref);}}),opts)};
 const task=a.command('favorite',{id:'v1'});await started;await Promise.resolve();
 try{assert(reads.includes('listings/hint'));assert(reads.includes('roles/prefetch'));assert(reads.includes('world/current'));assert(!reads.includes('listings/fresh'));}finally{release();}
 await task;assert(reads.includes('listings/fresh'));assert(a.state.favoriteCars.includes('v1'));
});

test('7.4.5: exposição vencida não é decidida sem consultar pares; sync calcula e premia uma vez',async()=>{
 const f=fake(),a=f.client('expo-fast');await a.command('init');
 const p=f.data.get('players/expo-fast'),u=p.state.inventory[0],start=Date.now()-1900000;
 p.state.empire.exhibitions=[{id:'expo745',unitId:u.id,start,returnAt:Date.now()-1000,score:10000,done:false}];u.exhibition='expo745';
 f.data.set('players/expo-fast',p);a.adoptState(p.state);
 let queries=0;a.rank=async()=>{queries++;return [{uid:'rival',exhibitions:[{start,score:11000}]}];};
 await a.command('favorite',{id:'v1'});assert.equal(queries,0);assert.equal(a.state.empire.exhibitions[0].done,false);
 a.worldPulse=async()=>{};await a.command('sync');assert.equal(queries,1);assert.equal(a.state.empire.exhibitions[0].rank,2);
 await a.command('sync');assert.equal(queries,1);assert.equal(a.state.empire.mail.filter(x=>x.id==='expo-expo745').length,1);
});

test("7.5: filiais no mesmo UID, entrega em custódia e perfis isolados entre sessões",async()=>{
 const f=fake(),a=f.client("owner"),other=f.client("owner");await a.command("init",{name:"Matriz"});const d=f.data.get("players/owner");d.state.level=15;d.state.cash=1e8;d.state.capacity=30;f.data.set("players/owner",d);
 await a.command("career72",{op:"branch",name:"Filial teste",group:"popular",location:"RS"});const id=a.state.branchNetwork750[0].id;const base=a.state.cash,unit=a.state.inventory[0].id;await a.command("branchCapital751",{branch:id,amount:100000});
 await a.command("branchTruck750",{branch:id});await a.command("branchTransfer750",{branch:id,direction:"out",ids:[unit]});assert(a.state.inventory.find(u=>u.id===unit).branchTransfer750);
 await assert.rejects(a.command("repair",{id:unit}),/cegonha/);
 await a.selectBranch750(id);assert.equal(a.user.uid,"owner");assert.equal(a.state.name,"Filial teste");assert.equal(a.state.level,1);assert.equal(a.state.inventory.length,0);const funds=a.state.cash;
 await a.command("buy",{id:"v138"});assert(a.state.cash<funds);const delivery=f.data.get("players/owner");for(const t of delivery.state.branchProfiles750[id].transportTrips)t.arrival=Date.now()-1;f.data.set("players/owner",delivery);await a.command("sync");assert.equal(a.state.inventory.length,1);
 await other.command("init");assert.equal(other.state.name,"Matriz");assert.equal(other.state.inventory.filter(u=>u.id===unit).length,1);assert.equal(other.state.branchNetwork750[0].inventory.length,1);
 const r=f.data.get("players/owner");r.state.branchTrips750[0].arrival=Date.now()-1;f.data.set("players/owner",r);
 await a.command("sync");assert(a.state.inventory.some(u=>u.id===unit));await a.selectBranch750("");assert.equal(a.state.name,"Matriz");assert(!a.state.inventory.some(u=>u.id===unit));
 const pub=f.data.get("leaderboard/owner");assert.equal(pub.branches750[0].ownerUid,"owner");assert.equal((await a.profile(pub.branches750[0].uid)).name,"Filial teste");
});

test('7.5.3: administrador edita filial de outro UID sem trocar sessão e conclui entregas selecionadas',async()=>{
 const f=fake(),admin=f.client('admin753'),owner=f.client('owner753');await admin.command('init',{name:'Admin'});await owner.command('init',{name:'Matriz'});
 const d=f.data.get('players/owner753');d.state.level=15;d.state.cash=1e8;d.state.capacity=30;f.data.set('players/owner753',d);
 await owner.command('career72',{op:'branch',name:'Filial 753',group:'popular',location:'RS'});const branch=owner.state.branchNetwork750[0].id;const cash=owner.state.cash;
 await owner.command('branchTruck750',{branch});const units=owner.state.inventory.map(u=>u.id);await owner.command('branchTransfer750',{branch,direction:'out',ids:units});
 f.data.set('roles/admin753',{role:'admin'});const own=clone(admin.state);
 const inspected=await admin.admin({operation:'inspect',uid:'owner753',branchId:branch});assert.equal(inspected.branchId,branch);assert.equal(inspected.inspectedState.name,'Filial 753');assert.equal(inspected.deliveries.length,units.length);
 await admin.admin({operation:'resources',uid:'owner753',branchId:branch,pistons:3210,cash:12345});
 const after=await admin.admin({operation:'inspect',uid:'owner753',branchId:branch});assert.equal(after.inspectedState.pistons,3210);assert.equal(after.inspectedState.cash,12345);
 assert.notEqual(f.data.get('players/owner753').state.cash,12345);
 const result=await admin.admin({operation:'adminCompleteDeliveries753',uid:'owner753',branchId:branch,mode:'selected',units:[units[0]]});assert.equal(result.deliveredCount,1);
 const again=await admin.admin({operation:'adminCompleteDeliveries753',uid:'owner753',branchId:branch,mode:'selected',units:[units[0]]});assert.equal(again.deliveredCount,0);
 await admin.admin({operation:'adminCompleteDeliveries753',uid:'owner753',branchId:branch,mode:'all'});assert.equal((await admin.admin({operation:'inspect',uid:'owner753',branchId:branch})).deliveries.length,0);
 assert.deepEqual(admin.state,own);assert.equal(admin.user.uid,'admin753');await owner.selectBranch750(branch);assert.equal(owner.state.pistons,3210);assert.equal(owner.state.inventory.filter(u=>units.includes(u.id)).length,units.length);
 await assert.rejects(admin.admin({operation:'setRole',uid:'owner753',branchId:branch,role:'admin'}),/filial/);
 await assert.rejects(owner.admin({operation:'adminCompleteDeliveries753',uid:'owner753',branchId:branch,mode:'all'}),/restrito/);
 assert([...f.data.values()].some(x=>x.op==='adminCompleteDeliveries753'&&x.branchId===branch&&x.deliveredCount===1));
});
test("7.6.2: duas contas disputam a última ação; nem compra nem dividendo se duplicam",async()=>{
 const f=fake(),a=f.client("a"),b=f.client("b");await a.command("init");await b.command("init");
 f.data.set("roles/a",{role:"admin"});for(const uid of ["a","b"]){const p=f.data.get("players/"+uid);p.state.level=100;p.state.cash=1e10;f.data.set("players/"+uid,p);}
 await a.command("empire",{op:"marketInit762"});
 await a.command("empire",{op:"marketBuy762",id:"log",quantity:99,requestId:"shares99"});
 const settled=await Promise.allSettled([a.command("empire",{op:"marketBuy762",id:"log",quantity:1,requestId:"last-a"}),b.command("empire",{op:"marketBuy762",id:"log",quantity:1,requestId:"last-b"})]);
 assert.equal(settled.filter(r=>r.status==="fulfilled").length,1);
 const c=f.data.get("companies762/"+companyKey762("log"));assert.equal(c.available,0);assert.equal(Object.values(c.owners).reduce((n,p)=>n+p.qty,0),100);
});
test("manutenção individual exige admin, bloqueia compras mas não sincronização ou saldo",async()=>{
 const f=fake(),a=f.client("a"),b=f.client("b");await a.command("init");await b.command("init");f.data.set("roles/a",{role:"admin",banned:false});
 await assert.rejects(b.admin({operation:"systemMaintenance764",system:"suppliers",paused:"true"}),/restrito/);
 const before=b.state.cash;await a.admin({operation:"systemMaintenance764",system:"suppliers",paused:"true"});await assert.rejects(b.command("buy",{id:"v1"}),/manutenção/);await b.command("sync");assert.equal(b.state.cash,before);
 await a.admin({operation:"systemMaintenance764",system:"suppliers",paused:"false"});await b.command("buy",{id:"v1"});assert(b.state.cash<before);
});

test('771: comunicado de teste retirado; limpeza admin específica, auditada e idempotente',async()=>{
 const f=fake(),a=f.client('a'),b=f.client('b'),gm=f.client('gm');
 await a.command('init');await b.command('init');await gm.command('init');
 f.data.set('roles/a',{role:'admin',banned:false});f.data.set('roles/gm',{role:'gm',banned:false});
 const now=Date.now(),base={title:'Fim de Ano Milionário',type:'Evento',message:'Teste',modelId:'v1',start:now-1000,end:now+3600000,createdAt:Date.parse('2026-12-28T00:00:00-03:00'),reward:{cash:100}};
 const testNotice={...base,id:'test-771'},other={...base,id:'other',title:'Campanha legítima'},expired={...base,id:'expired',title:'Comunicado antigo',type:'Comunicado',end:now-1};
 f.data.set('world/current',{...f.data.get('world/current'),announcements:[testNotice,other,expired]});
 const {announcementBanner,announcementAdmin}=await import('../src/announcement-ui.js');
 const {announcementsForView771}=await import('../src/announcements.js');
 const world=f.data.get('world/current');
 assert.doesNotMatch(announcementBanner(world,true),/Fim de Ano Milionário/);
 assert.deepEqual(announcementsForView771(world,'events','campaigns').map(a=>a.id),['other']);
 for(const tab of ['events','launches','season','milestones','contracts','expo','collection'])assert(!announcementsForView771(world,'events',tab).some(a=>a.id==='other'));
 assert(!announcementsForView771(world,'bank','overview').some(a=>a.id==='other'));
 assert.match(announcementAdmin(world,'events'),/Fim de Ano Milionário/);
 assert.match(announcementAdmin(world,'general'),/Comunicado antigo/);
 await assert.rejects(b.command('claimNotice',{id:testNotice.id}),/Nenhuma recompensa disponível/);
 await assert.rejects(b.admin({operation:'purgeTestAnnouncement771'}),/restrito/);
 await assert.rejects(gm.admin({operation:'purgeTestAnnouncement771'}),/Somente administrador/);
 assert.equal((await a.admin({operation:'purgeTestAnnouncement771'})).removedCount,1);
 assert.deepEqual(f.data.get('world/current').announcements,[other,expired]);
 assert.equal((await a.admin({operation:'purgeTestAnnouncement771'})).removedCount,0);
 const audits=[...f.data.entries()].filter(([k,v])=>k.startsWith('audit/')&&v.op==='purgeTestAnnouncement771');
 assert.equal(audits.length,1);assert.deepEqual(audits[0][1].removed,[{id:testNotice.id,title:testNotice.title}]);
 await a.admin({operation:'editAnnouncement',id:expired.id,title:'Reagendado',message:'Aviso novo',type:'Comunicado',modelId:'v1'});
 assert.equal(f.data.get('world/current').announcements.find(a=>a.id===expired.id).title,'Reagendado');
 await a.admin({operation:'endAnnouncement',id:expired.id});
 assert.deepEqual(f.data.get('world/current').announcements,[other]);
});

test("8.0.1: grouped lottery purchase uses one transaction and receipt survives retry",async()=>{
 const f=fake(),a=f.client("a");await a.command("init");const {drawWindow767}=await import("../src/systems/bank/lottery767.js");
 const root=f.data.get("players/a");root.state.cash=1e7;f.data.set("players/a",root);
 await a.command("empire",{op:"lotteryRefresh767"});const id=drawWindow767("cash").id,before=a.state.cash,metrics=a.performance801.report();
 const args={op:"lotteryBuy767",id,quantity:5,requestId:"batch-801"};
 const r=await a.command("empire",args);assert.equal(r.result.count,5);assert.equal(a.state.cash,before-250000);assert.equal(a.performance801.report().transactions-metrics.transactions,1);
 const again=await a.command("empire",args);assert.deepEqual(again.result,r.result);assert.equal(a.state.cash,before-250000);assert.equal(f.data.get("lotteries767/"+id).entries.a.tickets.length,5);
});

test("8.0.2: quatro montagens independentes são pagas em uma única transação e repetição não cobra",async()=>{
 const f=fake(),a=f.client("montagem");await a.command("init");
 const data=f.data.get("players/montagem"),s=data.state,now=Date.now();
 s.cash=20e6;s.level=100;s.xp=1e8;s.empire.salvage=Array.from({length:4},(_,i)=>({id:"restauro-"+i,modelId:s.inventory[0].modelId,base:100000,cost:35000,phase:1,missing:0,phaseAt:now-1000,duration:86400000,restorationVersion:2}));
 f.data.set("players/montagem",data);
 const items=s.empire.salvage.map(v=>({command:"empire",args:{op:"salvageStep",id:v.id,expectedPhase802:1,quantity:1}}));
 const before=a.performance801.report(),result=await a.command("localBatch802",{items,requestId:"quatro-montagens"}),after=a.performance801.report();
 assert.equal(result.result.count,4);assert.equal(after.transactions-before.transactions,1);
 const saved=f.data.get("players/montagem").state;assert.equal(saved.cash,s.cash-60000);assert(saved.empire.salvage.every(v=>v.phase===2));
 assert.equal((await a.command("localBatch802",{items,requestId:"quatro-montagens"})).result.count,4);
 assert.equal(f.data.get("players/montagem").state.cash,saved.cash);
 const stale=await a.command("localBatch802",{items,requestId:"etapas-antigas"});assert.equal(stale.result.count,0);assert.equal(f.data.get("players/montagem").state.cash,saved.cash);
});

test("8.0.2: configurações globais não duplicadas e edição direta de saldo preservada",async()=>{
 const f=fake(),a=f.client("console");await a.command("init");
 const d=f.data.get("players/console");d.state.cash=4321000;d.state.adminEvents=[{id:"copia-antiga"}];d.state.salesGoalSettings744={bogus:true};f.data.set("players/console",d);
 await a.command("init");const updated=f.data.get("players/console").state;
 assert.equal(updated.cash,4321000);assert.equal(updated.adminEvents,undefined);assert.equal(updated.salesGoalSettings744,undefined);assert.equal(updated.persistenceVersion802,1);
 assert(Array.isArray(a.state.adminEvents));assert.equal(a.state.cash,4321000);
});

test("8.0.3: migração física por módulo, transações cacheadas e duas sessões preservam contas",async()=>{
 const f=fake(),a=f.client("modular"),b=f.client("modular"),now=Date.now();await a.command("init");
 const old=f.data.get("players/modular").state;old.cash=123456789;old.level=100;old.empire.salvage=[];
 old.ledger=Array.from({length:150},(_,i)=>({id:"movement-"+i,at:now-i,type:"Teste",amount:i,description:"Histórico"}));
 const world=f.data.get("world/current")||{};f.data.set("world/current",{...world,system70:{...world.system70,storage803Enabled:true}});
 await a.command("init");
 const root=f.data.get("players/modular");assert.equal(root.schema803,1);assert.equal(root.state.inventory,undefined);assert.equal(root.state.empire,undefined);assert.equal(root.state.cash,123456789);
 const vehicle=f.data.get("players/modular/modules803/veiculos");assert.deepEqual(vehicle.state.inventory,old.inventory);
 assert.equal(f.data.get("players/modular/modules803/historico").state.ledger.length,100);
 assert.equal([...f.data.keys()].filter(k=>k.startsWith("players/modular/history803/")).length,1);
 assert.equal(a.state.ledger.length,100);await b.command("init");assert.equal(b.state.cash,a.state.cash);
 const v=f.data.get("players/modular/modules803/veiculos").rev;
 const prior=a.performance801.report();
 await a.command("rename",{name:"Modular 44K"});
 const current=a.performance801.report();
 assert(current.moduleHits803>prior.moduleHits803);assert.equal(f.data.get("players/modular/modules803/veiculos").rev,v);
 await b.command("init");assert.equal(b.state.name,"Modular 44K");assert.equal(b.state.inventory.length,old.inventory.length);
});

test('9.1.2 migração do catálogo preserva definições e alterações posteriores',async()=>{
 const f=fake(),a=f.client('admin'),b=f.client('user');
 f.data.set('world/current',{catalog:{v1:{price:123456}},maintenance:{enabled:false}});
 f.data.set('roles/admin',{role:'admin'});await a.command('init');await b.command('init');
 await a.admin({operation:'catalogSplit911'});
 assert.equal(f.data.get('world/current').catalogRef911,1);assert(!Object.hasOwn(f.data.get('world/current'),'catalog'));
 assert.equal(f.data.get('worldCatalog911/current').catalog.v1.price,123456);
 await b.command('init');assert.equal(b.world.catalog.v1.price,123456);
 await a.tx(async tx=>{const ref=a.doc('world','current'),w=(await tx.get(ref)).data();tx.update(ref,{catalog:{...w.catalog,v1:{price:135000}}});});
 await b.command('init');assert.equal(b.world.catalog.v1.price,135000);assert.equal(f.data.get('world/current').catalogRef911,2);
});
test('9.1.2 antecipação e reconciliação passam pela transação do jogador',async()=>{
 const f=fake(),a=f.client('test');await a.command('init');unlocked(f,a);
 const {plan910,stock910,stockDoc910}=await import('../src/systems/suppliers/policy910.js');
 const {earlyQuote911}=await import('../src/systems/suppliers/stock910.js');
 const now=Date.now(),car=getItem('v1'),p=plan910(car,a.state);
 const stored=stockDoc910({...stock910(car,null,a.state,now),remaining:0},'test',now);
 f.data.set('supplierStock910/'+p.id,stored);
 const player=f.data.get('players/test');player.state.cash=1e9;f.data.set('players/test',player);
 const quote=earlyQuote911(a.state,car,{...stored,personal:p.personal},now);
 const r=await a.command('earlyRestock911',{id:car.id,maxFee:quote.fee,requestId:'early-test'});
 assert.equal(r.result.count,p.capacity);assert.equal(f.data.get('supplierStock910/'+p.id).remaining,p.capacity);
 assert.equal(f.data.get('players/test').state.supplierEarlyReceipt911.nonce,'early-test');
 await assert.rejects(a.command('earlyRestock911',{id:car.id,maxFee:quote.fee,requestId:'early-test-2'}),/indisponível/);
});
