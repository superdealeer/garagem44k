import {inTransit,advanceTransport} from "../src/transport.js";
import test from 'node:test';
import assert from 'node:assert/strict';
import * as E from '../src/engine.js';
import {cars,getItem,divisions} from '../src/catalog.js';
import {DAY,EARLY_RELEASE,SEASON_RELEASE,activeVIP,marketPrice,auctionNPCAllowed,sortVehicles,filtersMatch,purchaseBlock} from '../src/season.js';
import {ensureQuota,refreshLimits,dailyLimit,leagueRivals,leagueCuts,eventTemplates,rankingScore} from '../src/beta.js';
import {execute,adminEdit,transferVehicle} from '../src/domain-commands.js';
import {chooseLottery} from '../src/lottery.js';
import {readFileSync} from 'node:fs';
test('Divo é o mais caro, calendário e presentes independentes sem duplicar',()=>{
 const future=cars.filter(c=>c.season===2),divo=future.find(c=>c.brand==='Bugatti');
 assert.equal(future.length,15);assert.equal(divo.price,Math.max(...cars.map(c=>c.price)));
 const s=E.newGame('beta');s.pass=true;s.vip=true;s.vipUntil=EARLY_RELEASE+30*DAY;
 assert(!auctionNPCAllowed(divo,SEASON_RELEASE+14*DAY));assert(auctionNPCAllowed(divo,SEASON_RELEASE+15*DAY));
 assert(purchaseBlock(divo,s,EARLY_RELEASE-1));
 E.grantPassCars(s,EARLY_RELEASE-1);assert(!s.inventory.some(u=>u.modelId===divo.id));
 E.grantPassCars(s,EARLY_RELEASE);for(const c of future)assert.equal(inTransit(s).filter(x=>x.unit.modelId===c.id).length,2);
 const newlyReleased=cars.filter(c=>c.id.startsWith("p61-")&&c.category==="CarPass"&&c.releaseAt===SEASON_RELEASE);assert.equal(E.grantPassCars(s,SEASON_RELEASE),newlyReleased.length);const cap=s.capacity;assert.equal(E.grantPassCars(s,SEASON_RELEASE),0);assert.equal(s.capacity,cap);
});
test('VIP expira e limite muda; limite diário também considera leilões',()=>{
 const s=E.newGame('beta');E.simPurchase(s,'vip');assert(activeVIP(s));assert.equal(dailyLimit(s),25);
 s.quotaSales=25;assert.throws(()=>ensureQuota(s,'sale'),/Limite de 8 horas/);
 s.vipUntil=Date.now()-1;refreshLimits(s);assert.equal(dailyLimit(s),20);
 s.quotaPurchases=20;assert.throws(()=>ensureQuota(s,'purchase'),/Limite de 8 horas/);
});
test('preços determinísticos por intervalo, filtros e ordenação',()=>{
 const n=SEASON_RELEASE,c=cars[0];assert.equal(marketPrice(c,n),marketPrice(c,n+1));
 assert(Math.abs(marketPrice(c,n)/c.price-1)<=.081);
 const list=sortVehicles(cars);for(let i=1;i<list.length;i++)assert(list[i].year>list[i-1].year||list[i].year===list[i-1].year&&list[i].price>=list[i-1].price);
 assert(filtersMatch(c,{brand:c.brand,minYear:c.year,maxPrice:c.price}));assert(!filtersMatch(c,{minYear:c.year+1}));
});
test('liga começa em Bronze V para todos NPCs; corte legado continua válido',()=>{
 const a=leagueRivals();assert.equal(a.length,105);assert(a.every(p=>p.league===0));
 const x={uid:'first',league:1,score:1e12,roundScore:1e12},y={uid:'last',league:1,score:-1,roundScore:-1};
 const cuts=leagueCuts([...a,...Array.from({length:9},(_,i)=>({uid:"test"+i,virtual:true,league:1,score:100+i,roundScore:100+i})),x,y]);assert.equal(cuts.first,2);assert.equal(cuts.last,0);
 assert(rankingScore({sales:2,revenue:1e6,profit:1e5})>rankingScore({sales:3,revenue:10000,profit:0,defaults:1}));
});
test('API rejeita snapshots e compras de pacotes sem função privilegiada',()=>{
 const s=E.newGame();assert.throws(()=>execute(s,'save',{cash:1e12}),/não autorizado/);
 assert.throws(()=>execute(s,'pack',{id:'pass'}),/WhatsApp/);
 assert.throws(()=>adminEdit(s,{operation:'resources',cash:123},'mod'),/Permissão/);
 adminEdit(s,{operation:'addCar',model:'v143',quantity:1},'gm');assert(inTransit(s).some(x=>x.unit.modelId==='v143'));
 const rules=readFileSync(new URL('../firestore.rules',import.meta.url),'utf8');assert.match(rules,/request.auth.uid == uid/); assert.match(rules,/match \/roles\//);
});
test('transferência real exige estoque, saldo e conserva recursos',()=>{
 const a=E.newGame('Vendedor'),b=E.newGame('Comprador'),u=a.inventory[0],sum=a.cash+b.cash;
 transferVehicle(a,b,u.id,60000);assert.equal(a.cash+b.cash,sum);assert(!a.inventory.some(x=>x.id===u.id));assert(b.inventory.some(x=>x.id===u.id));assert.throws(()=>transferVehicle(a,b,u.id,1));
});
test('fila de 10 clientes: 9 compram, três entradas; eventos e loteria',()=>{
 const s=E.newGame();s.proposalCounter=0;const rows=Array.from({length:10},()=>E.proposal(s));
 assert.equal(rows.filter(x=>x.type==='sell').length,9);assert.equal(rows.filter(x=>x.tradeId).length,3);
 assert.equal(eventTemplates.length,10);const w=chooseLottery([{uid:'a',name:'A'}],100000);assert.equal(w.uid,'a');assert(w.prize>0&&w.prize<=100000);
});
test('todas as telas principais renderizam com estado de conta e painel administrativo',async()=>{
 const V=await import('../src/views.js'),B=await import('../src/beta-ui.js');const s=E.newGame('Teste');s.tutorialComplete=true;s.uiRole='admin';
 const user={uid:'test',email:'a@example.test'};
 const pages={sales:()=>V.sales(s)+B.broadcastPanel({},s),chat:()=>V.chats(s,null,'real')+B.socialReal(s,{},user),market:()=>V.market(s,'all','Todas','',1,false,{}),auctions:()=>V.auctions(s,'active')+B.sharedAuctions(s,{},user),store:()=>V.store(s,'overview'),rank:()=>V.ranking(s,[],'all',user),events:()=>V.events(s,{}),club:()=>V.club(s,'benefits','admin'),rewards:()=>V.rewards(s,1),profile:()=>V.profile(s,user,'overview','Todas'),favorites:()=>B.favoritesPage(s),admin:()=>B.adminPage(s,'admin',{players:[]},{})};
 for(const [page,make] of Object.entries(pages)){const html=V.shell(s,page,make(),'firebase',user,'','admin');assert.match(html,/<main class="content">/);assert.match(html,/<h1[ >]/);assert(!html.includes('undefined'),page);}
});
