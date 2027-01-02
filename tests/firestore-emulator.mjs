import {companyKey762,round762} from "../src/exchange762.js";
/* Integração REAL com SDK Firebase e regras no emulador.
   Este script recusa qualquer execução que não aponte para loopback.
   Nunca usa o projeto garagem44k de produção. */
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {initializeTestEnvironment,assertFails} from '@firebase/rules-unit-testing';
import * as app from 'firebase/app';
import * as auth from 'firebase/auth';
import * as db from 'firebase/firestore';
import {FirebaseStore} from '../src/storage.js';
import {contractOffers,eligibleBrands} from '../src/contracts71.js';
import {config910} from '../src/systems/suppliers/policy910.js';
const projectId='demo-garagem44k';
const firestoreHost=process.env.FIRESTORE_EMULATOR_HOST;
const authHost=process.env.FIREBASE_AUTH_EMULATOR_HOST;
if(!/^(127\.0\.0\.1|localhost):\d+$/.test(firestoreHost||'')||!/^(127\.0\.0\.1|localhost):\d+$/.test(authHost||''))throw Error("Use os emuladores locais, nunca produção.");
const [host,port]=firestoreHost.split(':');
const env=await initializeTestEnvironment({projectId,firestore:{host,port:Number(port),rules:readFileSync(new URL('../firestore.rules',import.meta.url),'utf8')}});
const apps=[];
function client(name){
 const a=app.initializeApp({projectId,apiKey:'demo-key',authDomain:projectId+'.firebaseapp.com'},name);apps.push(a);
 const s=new FirebaseStore();s.app=a;s.a=auth;s.d=db;s.auth=auth.getAuth(a);s.db=db.getFirestore(a);
 auth.connectAuthEmulator(s.auth,'http://'+authHost,{disableWarnings:true});db.connectFirestoreEmulator(s.db,host,Number(port));s.configured=true;return s;
}
try{
 await env.clearFirestore();
 const a=client('admin'),b=client('player'),c=client('second-device');
 const suffix=Date.now();
 await a.register('admin-'+suffix+'@example.test','testPassword123','Garagem A');
 await b.register('player-'+suffix+'@example.test','testPassword123','Garagem B');
 await c.login('player-'+suffix+'@example.test','testPassword123');
 assert.equal(c.state.name,'Garagem B');
 assert.equal(b.user.uid,c.user.uid);
 await assertFails(db.setDoc(db.doc(b.db,'roles',b.user.uid),{role:'admin',banned:false}));
 await assertFails(db.getDoc(db.doc(b.db,'players',a.user.uid)));
 await assertFails(db.setDoc(db.doc(b.db,'players',a.user.uid),{state:b.state,updated:Date.now()}));
 await env.withSecurityRulesDisabled(async ctx=>db.setDoc(db.doc(ctx.firestore(),'roles',a.user.uid),{role:'admin',banned:false}));
 await a.command('sync');
 assert.equal(a.role,'admin');
 // 7.7.1: only an authenticated administrator can retire the exact test notice.
 const stamp=Date.now(),noticeBase={type:'Evento',message:'Teste',modelId:'v1',start:stamp-1000,end:stamp+60000,createdAt:Date.parse('2026-12-28T00:00:00-03:00'),reward:{cash:100}};
 const retired={...noticeBase,id:'test-771',title:'Fim de Ano Milionário'},kept={...noticeBase,id:'keep-771',title:'Evento legítimo'};
 await db.updateDoc(db.doc(a.db,'world','current'),{announcements:[retired,kept]});
 await assertFails(db.updateDoc(db.doc(b.db,'world','current'),{announcements:[]}));
 await assert.rejects(b.admin({operation:'purgeTestAnnouncement771'}),/restrito/);
 await assert.rejects(b.command('claimNotice',{id:retired.id}),/Nenhuma recompensa disponível/);
 assert.equal((await a.admin({operation:'purgeTestAnnouncement771'})).removedCount,1);
 assert.deepEqual((await db.getDoc(db.doc(b.db,'world','current'))).data().announcements,[kept]);
 assert.equal((await a.admin({operation:'purgeTestAnnouncement771'})).removedCount,0);
 await a.admin({operation:'endAnnouncement',id:kept.id});

 // Regressão de segurança: consulta do documento estrangeiro não é estado de jogo.
 const actor=a.user.uid,other=b.user.uid,adminBefore=a.state.name,ownPistons=a.state.pistons;
 const inspected=await a.admin({operation:'inspect',uid:other});assert.equal(inspected.inspectedState.name,'Garagem B');assert.equal(inspected.targetUid,other);assert.equal(inspected.state,undefined);
 await a.admin({operation:'resources',uid:other,pistons:5000});const edited=await a.admin({operation:'inspect',uid:other});assert.equal(edited.inspectedState.pistons,5000);assert.equal(a.state.name,adminBefore);assert.equal(a.state.pistons,ownPistons);assert.equal(a.auth.currentUser.uid,actor);
 await a.command('sync');await b.command('sync');assert.equal(a.state.ownerUid,actor);assert.equal(b.state.pistons,5000);assert.equal(b.role,null);assert.equal(edited.role,null);
 await assertFails(db.setDoc(db.doc(b.db,'roles',other),{role:'admin',banned:false}));await assert.rejects(b.admin({operation:'inspect',uid:actor}),/restrito/);
 await assertFails(db.updateDoc(db.doc(b.db,'world','current'),{launchCampaigns:{x:{disabled:true}}}));

 await a.admin({operation:'pack',uid:b.user.uid,pack:'vip'});
 await a.admin({operation:'pack',uid:b.user.uid,pack:'pass'});
 await c.command('sync');
 assert(c.state.vip&&c.state.pass);
 await assert.rejects(b.command('pack',{id:'pistons1'}),/WhatsApp/);
 // Motor 9: abertura e seleção locais; somente a confirmação grava no emulador real.
 const {previewDeal902,draftArgs902}=await import('../src/systems/sales/draft902.js');
 const {quoteCommercial901}=await import('../src/systems/sales/settlement901.js');
 const own=b.state.inventory[0];
 await a.admin({operation:'adminSalesOffer900',uid:b.user.uid,modelId:own.modelId,profile:'pragmatico',vip:'false',rounds:5});
 await b.command('sync');const npc=b.state.proposals[0],before=JSON.stringify(b.state),cashBefore902=b.state.cash;
 const draft=previewDeal902(b.state,npc.id,own.id),q=quoteCommercial901(b.state,draft.deal,own,draft.deal.offer,{});
 assert.equal(JSON.stringify(b.state),before);
 assert.equal((await db.getDoc(db.doc(b.db,'players',b.user.uid))).data().state.proposals[0].id,npc.id);
 await b.command('negotiate',{id:npc.id,amount:draft.deal.offer,acceptCurrent:true,...draftArgs902(draft)});
 await c.command('sync');
 assert(!c.state.inventory.some(x=>x.id===own.id));
 assert.equal(c.state.chat.find(x=>x.id===npc.id).cashReceived,q.cash);
 assert.equal(c.state.cash,cashBefore902+q.cash);

 await a.admin({operation:'resources',uid:a.user.uid,level:5});await a.admin({operation:'resources',uid:b.user.uid,level:5});await a.command('sync');
 const u=a.state.inventory[0],price=55000;
 const l=await a.exchange({operation:'offerCar',model:u.modelId,unit:u.id,price});
 await b.exchange({operation:'makeOffer',id:l.id,price});
 const offers=await db.getDocs(db.query(db.collection(a.db,'offers'),db.where('to','==',a.user.uid)));
 await a.exchange({operation:'acceptOffer',id:l.id,offer:offers.docs[0].id});
 await b.command('sync');await c.command('sync');
 assert.equal(c.state.inventory.filter(x=>x.id===u.id).length,1);
 assert.equal((await a.profile(b.user.uid)).name,'Garagem B');
 // Tema/correio: escrita admin, bloqueio direto de conta comum e resgate único no SDK real.
 await a.admin({operation:'theme',theme:{brand:'Estúdio emulado',screens:{chat:{title:'Connect emulado'}}}});
 await assertFails(db.updateDoc(db.doc(b.db,'world','current'),{theme:{brand:'Não autorizado'}}));
 const preview756=await a.admin({operation:'edition756',mode:'preview'});assert.equal(preview756.theme.edition756,'preview');
 await assert.rejects(b.admin({operation:'edition756',mode:'public'}),/restrito|administrador/);
 const public756=await a.admin({operation:'edition756',mode:'public'});assert.equal(public756.theme.edition756,'public');
 const traditional756=await a.admin({operation:'edition756',mode:'traditional'});assert.equal(traditional756.theme.brand,'Estúdio emulado');assert.equal(traditional756.theme.edition756,'traditional');
 await a.admin({operation:'edition756',mode:'preview'});
 await a.admin({operation:'sendMail',title:'Teste',body:'Mensagem emulada',type:'Presente',pistons:25});
 const world=(await db.getDoc(db.doc(b.db,'world','current'))).data(),mail=world.mail[0],coins=b.state.pistons;
 await b.command('claimMail',{id:mail.id});
 await assert.rejects(c.command('claimMail',{id:mail.id}));
 await c.command('sync');assert.equal(c.state.pistons,coins+25);
 await a.admin({operation:'archiveMail',id:mail.id});
 await a.admin({operation:'ban',uid:b.user.uid});
 await assert.rejects(b.command('sync'));
 await a.admin({operation:'unban',uid:b.user.uid});
 await b.command('sync');
 // 5.1: edição integral de estreias, prêmio automático em etapas e recolha em lote.
 const future='v145',release=new Date(Date.now()+20*86400000-3*3600000).toISOString().slice(0,16);
 await a.admin({operation:'vehicleFull',modelId:future,brand:'BMW',model:'Estreia emulada',price:987654,launchPrice:777777,year:2027,power:456,seats:5,fuel:'Híbrido',transmission:'DCT',engine:'Motor emulado',torque:'680 Nm',releaseMode:'date',release,channel:'Exclusivo de eventos',segment:'Luxo',variantVisibility:'visible',variantListed:'true'});
 await c.command('sync');
 const {getItem}=await import('../src/catalog.js'),{inTransit}=await import('../src/transport.js'),{eventTemplates}=await import('../src/beta.js');
 assert.equal(getItem(future).editableBasePrice,987654);assert.equal(getItem(future).price,777777);assert.equal(getItem(future).specs.engine,'Motor emulado');
 const t=eventTemplates.find(x=>x.metric==='sales'),now=Date.now();
 const event={operation:'event',template:t.id,title:'Emulador etapas',start:now-1000,end:now+86400000,goal:2,carId:future,carQuantity:1,stages:[{metric:'sales',goal:1,reward:{pistons:7}}]};
 const created=await a.admin(event),id=created.events.at(-1).id;await b.command('sync');const balance=b.state.pistons;
 await env.withSecurityRulesDisabled(async ctx=>{const ref=db.doc(ctx.firestore(),'players',b.user.uid),doc=await db.getDoc(ref);await db.updateDoc(ref,{state:{...doc.data().state,sales:doc.data().state.sales+2,xp:500}});});
 await b.command('sync');await c.command('sync');assert(c.state.eventClaims.includes(id));assert.equal(c.state.pistons,balance+7);assert.equal(inTransit(c.state).filter(x=>x.unit.modelId===future).length,1);
 await assert.rejects(a.admin({...event,title:'Duplicado'}),/reservado/);
 const result=(await b.command('empire',{op:'collectAll'})).result;assert(result>=5);assert.equal((await c.command('empire',{op:'collectAll'})).result,0);
 await a.admin({operation:'endEvent',id});
 // 5.2: recibos idempotentes em duas sessões, com SDK e regras reais.
 const prevFavorite=(b.state.favoriteCars||[]).includes('v1'),rid='favorite-retry-'+Date.now();
 await b.command('favorite',{id:'v1',requestId:rid});await c.command('favorite',{id:'v1',requestId:rid});
 assert.equal(c.state.favoriteCars.includes('v1'),!prevFavorite);
 const beforeRevision=c.state.syncRevision;await b.command('sync');await c.command('sync');assert(c.state.syncRevision>=beforeRevision);
 // Clubes cooperativos: a associação e a ficha pessoal são gravadas atomicamente.
 await a.exchange({operation:'clubCreate70',name:'Clube homologado'});
 const clubId=a.state.expansion70.clubId;assert(clubId);
 await b.exchange({operation:'clubJoin70',id:clubId});
 assert.equal(b.state.expansion70.clubId,clubId);
 await b.exchange({operation:'clubContribute70'});
 const club=(await a.get('clubs70',clubId)).data();assert.equal(Object.keys(club.members).length,2);
 await assertFails(db.updateDoc(db.doc(b.db,'clubs70',clubId),{name:'Invasão'}));
 await a.exchange({operation:'clubProfile72',logo:'🏁',theme:'Azul',headquarters:'Sede homologada'});
 await a.exchange({operation:'clubRole72',member:b.user.uid,role:'Diretor'});
 await b.exchange({operation:'clubMessage72',text:'Mensagem privada de homologação'});
 const privateRoom=await a.listClubs70(),clubView=privateRoom.find(x=>x.id===clubId);
 assert.equal(clubView.details.headquarters,'Sede homologada');assert.equal(clubView.details.roles[b.user.uid],'Diretor');
 assert(clubView.messages.some(x=>x.text==='Mensagem privada de homologação'));
 await assertFails(db.setDoc(db.doc(b.db,'clubs70',clubId,'details','profile'),{logo:'🏁',theme:'Azul',headquarters:'Invasão',roles:{}}));
 await b.exchange({operation:'clubLeave70'});
 await assertFails(db.getDocs(db.collection(b.db,'clubs70',clubId,'messages')));
 await a.exchange({operation:'clubLeave70'});
 // 7.1: contratos e expedições persistem em duas sessões, sem cobranças duplicadas.
 await env.withSecurityRulesDisabled(async ctx=>{const ref=db.doc(ctx.firestore(),'players',b.user.uid),doc=await db.getDoc(ref);await db.updateDoc(ref,{state:{...doc.data().state,cash:Math.max(1000000,doc.data().state.cash),level:50,xp:10000000}});});
 await b.command('sync');
 const eligible=eligibleBrands(b.state),brand=[...eligible.keys()][0];assert(brand,"Fixture deve possuir fabricante elegível pelo nível");
 const affinity=config910(b.state).affinityUnlock;
 await env.withSecurityRulesDisabled(async ctx=>{const ref=db.doc(ctx.firestore(),'players',b.user.uid),doc=await db.getDoc(ref);await db.updateDoc(ref,{state:{...doc.data().state,manufacturerAffinity910:{...doc.data().state.manufacturerAffinity910,[brand]:affinity}}});});
 await b.command('sync');const contract=contractOffers(b.state).find(x=>x.brand===brand);assert(contract,"Contrato deve ser liberado ao atingir a afinidade exigida");
 await b.command('brandContract',{op:'brandAccept',id:contract.brand});
 await c.command('sync');assert.equal(c.state.brandContracts71[contract.brand].active.stage,1);
 const searchRequest='barn-search-'+Date.now();
 await b.command('barn71',{op:'search',id:'rural',requestId:searchRequest});
 await c.command('barn71',{op:'search',id:'rural',requestId:searchRequest});
 assert.equal(c.state.barn71.visited.rural,1);assert(c.state.barn71.searches.rural.items.length>0);
 assert.equal(c.state.barn71.searches.rural.ready,b.state.barn71.searches.rural.ready);
 // 7.5.3: branch admin cross-UID, actual Firestore rules and idempotent cargo.
 await a.admin({operation:'resources',uid:b.user.uid,level:50,cash:200000000,capacity:Math.max(250,b.state.capacity)});
 await b.command('sync');await b.command('career72',{op:'branch',name:'Filial emulada',group:'popular',location:'RS'});
 const branch=b.state.branchNetwork750.find(x=>x.name==='Filial emulada').id;
 await b.command('branchTruck750',{branch});
 const transferUnit=b.state.inventory.find(x=>!x.service&&!x.displayed&&!x.exhibition&&!x.warrantyLoan&&!x.branch72&&!x.history?.quarantine);
 assert(transferUnit);await b.command('branchTransfer750',{branch,direction:'out',ids:[transferUnit.id]});
 const branchInspect=await a.admin({operation:'inspect',uid:b.user.uid,branchId:branch});
 assert.equal(branchInspect.inspectedState.name,'Filial emulada');assert(branchInspect.deliveries.some(x=>x.id===transferUnit.id));
 await a.admin({operation:'resources',uid:b.user.uid,branchId:branch,pistons:4321});
 assert.equal((await a.admin({operation:'inspect',uid:b.user.uid,branchId:branch})).inspectedState.pistons,4321);
 const delivered=await a.admin({operation:'adminCompleteDeliveries753',uid:b.user.uid,branchId:branch,mode:'selected',units:[transferUnit.id]});
 assert.equal(delivered.deliveredCount,1);assert.equal((await a.admin({operation:'adminCompleteDeliveries753',uid:b.user.uid,branchId:branch,mode:'selected',units:[transferUnit.id]})).deliveredCount,0);
 assert.equal(a.auth.currentUser.uid,actor);assert.equal(a.state.name,adminBefore);
 await b.selectBranch750(branch);assert.equal(b.state.pistons,4321);assert.equal(b.state.inventory.filter(x=>x.id===transferUnit.id).length,1);
 await b.selectBranch750('');
 // 7.6.2: global share supply is validated by real Firestore security rules.
 await a.admin({operation:'resources',uid:a.user.uid,level:100,cash:1000000000});
 await a.admin({operation:'resources',uid:b.user.uid,level:100,cash:1000000000});
 await assert.rejects(b.command('empire',{op:'marketInit762'}),/administrador/);
 console.log('Bolsa: inicializando rodada');
 await a.command('empire',{op:'marketInit762'});
 const companyRef=db.doc(b.db,'companies762',companyKey762('log'));
 await assertFails(db.updateDoc(companyRef,{available:0}));
 console.log('Bolsa: compra de 99%');
 await a.command('empire',{op:'marketBuy762',id:'log',quantity:99,requestId:'emulator-99'});
 console.log('Bolsa: disputa da última ação');
 const globalRace762=await Promise.allSettled([a.command('empire',{op:'marketBuy762',id:'log',quantity:1,requestId:'emulator-a'}),b.command('empire',{op:'marketBuy762',id:'log',quantity:1,requestId:'emulator-b'})]);
 assert.equal(globalRace762.filter(x=>x.status==='fulfilled').length,1);
 const issued=(await db.getDoc(companyRef)).data();assert.equal(issued.available,0);assert.equal(Object.values(issued.owners).reduce((n,x)=>n+x.qty,0),100);
 // 8.0.5: a final 1% must work for both roles, not merely for the
 // other contestant in a race. Preserve the mandatory governance fee.
 for(const [client,id] of [[a,"salvage"],[b,"workshop"]]){
   await client.command("empire",{op:"marketBuy762",id,quantity:99,requestId:"regression-99-"+id});
   const cashBefore=client.state.cash;
   const final=await client.command("empire",{op:"marketBuy762",id,quantity:1,requestId:"regression-100-"+id});
   const data=(await db.getDoc(db.doc(client.db,"companies762",companyKey762(id)))).data();
   assert.equal(data.available,0);assert.equal(data.owners[client.user.uid].qty,100);
   assert(final.result.governance>0);assert.equal(client.state.cash,cashBefore-final.result.cost-final.result.governance);
 }
 console.log("8.0.5: controle de 100% validado para administrador e jogador.");
 // Closed round: no principal refund, final accrued dividends once only.
 const previousRound=round762()-1,previousKey=companyKey762("bank",previousRound);
 await env.withSecurityRulesDisabled(async ctx=>{
   const ref=db.doc(ctx.firestore(),'companies762',previousKey);
   await db.setDoc(ref,{id:"bank",round:previousRound,available:0,owners:{[b.user.uid]:{qty:100,index:0,lastRevenue:0,name:"Garagem B",settled:false}},revenue:500000,operations:1,minimum:250000000});
 });
 console.log('Bolsa: rodada encerrada');
 await b.command('empire',{op:'marketRefresh762'});
 assert(b.state.market762Previous.some(q=>q.id==="bank"&&q.winner==="Garagem B"));
 const beforeClose=b.state.cash;
 await assertFails(db.updateDoc(db.doc(b.db,'companies762',previousKey),{available:100}));
 await assert.rejects(b.command('empire',{op:'marketBuy762',id:'bank',quantity:1,round:previousRound}),/rodada encerrou/);
 await b.command('empire',{op:'marketClose762',id:'bank',round:previousRound});
 assert.equal(b.state.cash,beforeClose+100000);
 await assert.rejects(b.command('empire',{op:'marketClose762',id:'bank',round:previousRound}),/resgatado/);
 assert.equal((await db.getDoc(db.doc(b.db,'companies762',previousKey))).data().owners[b.user.uid].settled,true);
 assert.equal((await db.getDoc(db.doc(b.db,'companies762',companyKey762('bank')))).data().available,100);
 // 7.6.5: takeover credits strictly once, and shared lottery purchase caps.
 const beforeTake=(await db.getDoc(companyRef)).data();
 const target=a.user.uid,prevQty=beforeTake.owners[target].qty;
 await b.command('empire',{op:'marketTake767',id:'log',target,requestId:'take-test'});
 const afterTake=(await db.getDoc(companyRef)).data();assert.equal(afterTake.owners[target].qty,prevQty-1);assert(afterTake.owners[target].credit>0);
 const credited=afterTake.owners[target].credit,cashA=(await db.getDoc(db.doc(a.db,'players',target))).data().state.cash;
 await a.command('empire',{op:'marketClaim762',id:'log'});assert.equal(a.state.cash,cashA+credited);
 await assert.rejects(a.command('empire',{op:'marketClaim762',id:'log'}),/crédito/);
 await b.command('empire',{op:'lotteryRefresh767'});
 const {drawWindow767,newDraw767}=await import('../src/systems/bank/lottery767.js'),cashDraw=drawWindow767('cash'),drawRef=db.doc(b.db,'lotteries767',cashDraw.id),cashBefore=b.state.cash;
 const ticketBatch=await b.command('empire',{op:'lotteryBuy767',id:cashDraw.id,quantity:4,requestId:'ticket-batch-801'});
 assert.equal(ticketBatch.result.count,4);assert(!ticketBatch.result.legacyRules);
 await b.command('empire',{op:'lotteryBuy767',id:cashDraw.id,quantity:4,requestId:'ticket-batch-801'});
 assert.equal(b.state.cash,cashBefore-200000);
 const oldEntry=(await db.getDoc(drawRef)).data().entries[b.user.uid];
 await b.command('empire',{op:'lotteryBuy767',id:cashDraw.id,requestId:'ticket-single'});
 assert.deepEqual((await db.getDoc(drawRef)).data().entries[b.user.uid].tickets.slice(0,4),oldEntry.tickets);
 assert.equal(b.state.cash,cashBefore-250000);
 assert.equal((await db.getDoc(drawRef)).data().entries[b.user.uid].tickets.length,5);
 await assert.rejects(c.command('empire',{op:'lotteryBuy767',id:cashDraw.id}),/Limite/);
 await assertFails(db.updateDoc(drawRef,{paid:999999999}));
 await assert.rejects(b.command('empire',{op:'lotteryResolve767',id:cashDraw.id}),/administrador/);
 const closedLot={...newDraw767(drawWindow767('auction',Date.now()-86400000)),status:'closed',winner:b.user.uid,winnerName:b.state.name,prize:12345,claimed:false,rollover:0,closedAt:Date.now()-1000};
 await env.withSecurityRulesDisabled(async ctx=>db.setDoc(db.doc(ctx.firestore(),'lotteries767',closedLot.id),closedLot));
 const beforeLotto=(await db.getDoc(db.doc(b.db,'players',b.user.uid))).data().state.cash;
 await b.command('empire',{op:'lotteryClaim767',id:closedLot.id});
 await assert.rejects(c.command('empire',{op:'lotteryClaim767',id:closedLot.id}),/resgatado/);assert.equal(b.state.cash,beforeLotto+12345);
 console.log('Bolsa 7.6.5: tomada e crédito único; loteria: compra limitada, escrita indevida negada, resgate único.');
 // 7.6.3: protected department and certified server-wide prize, two devices.
 await a.admin({operation:'systemMaintenance764',system:'workshop',paused:true,message:'Teste isolado'});
 await assert.rejects(b.command('workshop761',{op:'stage',id:'fixture',stage:1}),/manutenção|Teste isolado/);
 await assertFails(db.updateDoc(db.doc(b.db,'world','current'),{'system70.pausedSystems764.workshop.paused':false}));
 await a.admin({operation:'systemMaintenance764',system:'workshop',paused:false});
 const today=new Date(Date.now()-10800000),year=today.getUTCFullYear(),index=today.getUTCMonth()*2+(today.getUTCDate()<16?1:2),mid=year+'-'+index;
 await a.admin({operation:'editMilestone763',year,index,title:'Marco homologado',metric:'lifetimeSales',mode:'unique',goal:1,perPlayer:1,minContribution:1,audience:'all',pistons:777});
 await assert.rejects(b.admin({operation:'certifyMilestone763',id:mid}),/restrito/);
 await a.admin({operation:'certifyMilestone763',id:mid});
 const beforeMilestone=(await db.getDoc(db.doc(b.db,'players',b.user.uid))).data().state.pistons;
 const awards=await Promise.allSettled([b.command('sync'),c.command('sync')]);
 assert(awards.some(x=>x.status==='fulfilled'));
 await c.command('sync');
 assert.equal(c.state.milestoneClaims763.filter(x=>x===mid).length,1);
 assert.equal(c.state.pistons,beforeMilestone+777);
 await b.command('sync');assert.equal(b.state.pistons,c.state.pistons);
 console.log('Marcos: entrega automática única em duas sessões; manutenção individual protegida.');
 // Maintenance: authenticated players, direct SDK writes and anonymous status.
 const closed=await a.admin({operation:'maintenance',enabled:true,message:'Homologação',appearance:'traditional'});assert.equal(closed.theme.edition757,'traditional');assert.equal(closed.maintenance.release,JSON.parse(readFileSync(new URL('../package.json',import.meta.url),'utf8')).version);
 assert.equal(closed.publicStatus,true);
 const held=await b.enter();assert.equal(held.maintenance,true);
 await assert.rejects(b.command('sync'),/manutenção/i);
 await assertFails(db.setDoc(db.doc(b.db,'players',b.user.uid),{state:b.state,updated:Date.now()}));
 assert.equal((await a.command('sync')).role,'admin');
 const opened=await a.admin({operation:'maintenance',enabled:false,appearance:'cockpit'});assert.equal(opened.theme.edition757,'public');
 assert.equal(opened.publicStatus,true);assert.equal((await b.enter()).maintenance,undefined);
 // 7.6.8: recover a saved, expired free paint job through authenticated init.
 const catalog769=await import('../src/catalog.js'),engine769=await import('../src/engine.js'),x769=await import('../src/exchange762.js');
 let painted769;await env.withSecurityRulesDisabled(async ctx=>{
   const ref=db.doc(ctx.firestore(),'players',a.user.uid),raw=(await db.getDoc(ref)).data().state,unit=raw.inventory[0],model=catalog769.cars.find(c=>c.color73||c.color74);
   assert(unit&&model);const t=Date.now()-120000;unit.service={type:"paint761",modelId:model.id,color:model.color||"original",fee:0,start:t,end:t+60000};await db.updateDoc(ref,{state:raw});painted769={id:unit.id,model:model.id};
 });
 await a.command('init');assert.equal(a.state.inventory.find(u=>u.id===painted769.id).modelId,painted769.model);assert(!a.state.inventory.find(u=>u.id===painted769.id).service);
 // Existing shareholder positions cannot be confiscated by advancing.
 const roundBefore769=x769.round762();
 await assert.rejects(a.admin({operation:"adminMarketAdvance769",expectedRound:roundBefore769}),/participações/);
 await assert.rejects(b.admin({operation:"adminMarketAdvance769",expectedRound:roundBefore769}),/restrito/);
 // Controlled emulator fixture only: simulate an untouched round, then
 // validate atomic opening and a normal (non-admin) purchase in the new round.
 await env.withSecurityRulesDisabled(async ctx=>{for(const id of x769.companyIds762)await db.setDoc(db.doc(ctx.firestore(),"companies762",x769.companyKey762(id,roundBefore769)),x769.newCompany762(id,roundBefore769,2));});
 const advanced769=await a.admin({operation:"adminMarketAdvance769",expectedRound:roundBefore769});
 assert.equal(advanced769.system70.marketClock769.round,roundBefore769+1);
 await b.command("empire",{op:"marketRefresh762"});
 assert.equal(b.state.market762Round,roundBefore769+1);
 await b.command("empire",{op:"marketBuy762",id:"bank",quantity:1,round:roundBefore769+1});
 assert.equal(b.state.market762View.bank.qty,1);
 await assert.rejects(a.admin({operation:"adminMarketAdvance769",expectedRound:roundBefore769+1}),/participações/);
 await a.admin({operation:"adminAuctionSchedule769",start0:"08:00",end0:"12:00",start1:"13:00",end1:"18:00"});
 await assertFails(db.updateDoc(db.doc(b.db,"world","current"),{"system70.auctionSchedule769.revision":123}));
 console.log("7.6.8: pintura pendente recuperada, rodada vazia avançada, compra no relógio novo e horários protegidos.");
 // 8.0.3: physical migration of a legacy account; active rights and receipt
 // guards stay in the root, the stock/history move to versioned documents.
 const pilot=client("modular-pilot"),second=client("modular-second");
 const pilotEmail="pilot-"+suffix+"@example.test";
 await pilot.register(pilotEmail,"testPassword123","Piloto Modular");
 await a.admin({operation:"resources",uid:pilot.user.uid,cash:20000000,level:100});
 const pref=db.doc(pilot.db,"players",pilot.user.uid);
 await env.withSecurityRulesDisabled(async ctx=>{
  const ref=db.doc(ctx.firestore(),"players",pilot.user.uid),state=(await db.getDoc(ref)).data().state;
  state.ledger=Array.from({length:135},(_,i)=>({id:"archive-"+i,at:Date.now()-i,type:"Teste",amount:i,description:"Movimentação"}));
  await db.updateDoc(ref,{state});
 });
 const original=(await db.getDoc(pref)).data().state;
 await a.admin({operation:"storage803",mode:"pilot",pilot:pilot.user.uid});
 await pilot.command("init");
 const modular=(await db.getDoc(pref)).data();
 assert.equal(modular.schema803,1);assert.equal(modular.state.inventory,undefined);assert.equal(modular.state.cash,original.cash);
 const vref=db.doc(pilot.db,"players",pilot.user.uid,"modules803","veiculos"),vr=(await db.getDoc(vref)).data();
 assert.deepEqual(vr.state.inventory,original.inventory);
 const href=db.collection(pilot.db,"players",pilot.user.uid,"history803"),oldDocs=await db.getDocs(href);
 assert.equal(oldDocs.size,1);assert.equal(oldDocs.docs[0].data().rows.length,35);
 assert.equal(pilot.state.ledger.length,100);
 await assertFails(db.getDoc(db.doc(b.db,"players",pilot.user.uid,"modules803","veiculos")));
 await assertFails(db.updateDoc(vref,{"state.inventory":[]}));
 await assertFails(db.setDoc(pref,{state:original,updated:Date.now()}));
 await second.login(pilotEmail,"testPassword123");
 assert.equal(second.state.inventory.length,pilot.state.inventory.length);
 await pilot.command("rename",{name:"Piloto Modular 803",requestId:"rename803"});
 await second.command("init");assert.equal(second.state.name,"Piloto Modular 803");
 await a.admin({operation:"resources",uid:pilot.user.uid,cash:25000000});
 await pilot.command("init");assert.equal(pilot.state.cash,25000000);
 await pilot.command("empire",{op:"marketRefresh762"});
 await pilot.command("empire",{op:"marketBuy762",id:"log",quantity:1,round:pilot.state.market762Round,requestId:"market-803"});
 assert.equal(pilot.state.market762View.log.qty,1);assert(pilot.state.cash<25000000);
 await a.admin({operation:"storage803",mode:"pause"});
 await pilot.command("init");assert.equal((await db.getDoc(pref)).data().schema803,1);
 console.log("8.0.3: migração atômica, histórico separado, permissões, duas sessões, edição administrativa e Bolsa modular.");
 // 8.0.5: real purchase of a shared-stock model in a migrated account.
 await a.admin({operation:"supplierConfig910",enabled:false}); // exercise the explicitly enabled legacy fallback
 await a.admin({operation:"stock804",enabled:true});
 await pilot.command("init");assert.equal(pilot.state.stock804Enabled,true);
 const stockQuote=await pilot.stockQuote804("v1");
 await pilot.command("buy",{id:"v1",quantity:1,maxScarcity:stockQuote.scarcity,requestId:"stock-805"});
 const stockRef=db.doc(pilot.db,"supplierStock804",stockQuote.id),remaining=(await db.getDoc(stockRef)).data();
 assert.equal(remaining.remaining,stockQuote.remaining-1);
 await assertFails(db.updateDoc(stockRef,{remaining:remaining.remaining+1}));
 await a.admin({operation:"stock804",enabled:false});
 await a.admin({operation:"supplierConfig910",enabled:true});
 await pilot.command("init");assert.equal(pilot.state.supplier910Enabled,true);
 const modernQuote=await pilot.stockQuote910("v1");
 await pilot.command("buy",{id:"v1",quantity:1,payment:"cash",transport:"log",requestId:"stock-910-emulator"});
 const modernRef=db.doc(pilot.db,"supplierStock910",modernQuote.id),modernRemaining=(await db.getDoc(modernRef)).data();
 assert.equal(modernRemaining.remaining,modernQuote.remaining-1);
 await assertFails(db.updateDoc(modernRef,{remaining:modernRemaining.remaining+1}));
 console.log("8.0.5: estoque compartilhado em save modular, reposição e proteção contra reposição indevida.");

 // 8.0.6: authoritative server sample, rules and a single real transaction
 // for four independently charged Detran buttons, on a modular account.
 await pilot.refreshServerClock806(true);
 const clockRef=db.doc(pilot.db,"serverClock806",pilot.user.uid),clockSnap=await db.getDocFromServer(clockRef);
 assert(clockSnap.data().at.toMillis()>Date.now()-60000);
 await assertFails(db.setDoc(clockRef,{at:db.Timestamp.fromMillis(1)}));
 await assertFails(db.getDoc(db.doc(b.db,"serverClock806",pilot.user.uid)));
 const car806=getItem("v1"),unitIds806=Array.from({length:4},(_,i)=>"detran806-"+i);
 await env.withSecurityRulesDisabled(async ctx=>{
  const fs=ctx.firestore(),ref=db.doc(fs,"players",pilot.user.uid,"modules803","veiculos"),d=(await db.getDoc(ref)).data();
  const units=unitIds806.map(id=>({id,modelId:car806.id,cost:car806.price,condition:100,cleanliness:100,acquired:Date.now(),wearAt:Date.now(),dossier72:{origin:"Fornecedor"},detran762:{step:0,steps:4,finish:0,lastSlot:Math.floor(Date.now()/43200000),tax:0,import:0,taxCount:0,importCount:0,noticeAt:0,poundAt:0}}));
  await db.updateDoc(ref,{"state.inventory":[...(d.state.inventory||[]),...units]});
 });
 pilot.playerStorage803.clear();await pilot.command("init");
 const items806=unitIds806.map((id,i)=>({id:"req806-"+i,cmd:"empire",args:{op:"detranStep762",id}}));
 const cash806=pilot.state.cash,tx806=pilot.performance801.transactions,r806=await pilot.command("localBatch806",{items:items806});
 assert.equal(pilot.performance801.transactions-tx806,1);assert.equal(r806.result.count,4);assert(r806.result.spent>0);assert.equal(pilot.state.cash,cash806-r806.result.spent);
 const replay806=await pilot.command("localBatch806",{items:items806});assert.equal(replay806.result.spent,0);assert.equal(pilot.state.cash,cash806-r806.result.spent);
 console.log("8.0.6: relógio real protegido, 4 procedimentos do Detran em uma transação, cobrança agregada e recibos idempotentes.");

 // 8.0.8: collective operations reuse one transaction and one receipt.
 const {bulkPlan808}=await import("../src/bulk-plan808.js");
 await env.withSecurityRulesDisabled(async ctx=>{
  const fs=ctx.firestore(),ref=db.doc(fs,"players",pilot.user.uid,"modules803","veiculos"),d=(await db.getDoc(ref)).data();
  for(const u of d.state.inventory)if(unitIds806.includes(u.id)){u.detran762.step=1;u.detran762.finish=0;}
  await db.updateDoc(ref,{"state.inventory":d.state.inventory});
  const of=db.doc(fs,"players",pilot.user.uid,"modules803","oficina");
  const projects=Array.from({length:4},(_,i)=>({id:"p808-"+i,modelId:"v1",base:100000,cost:5000,paidCost767:5000,phase:0,missing:10,phaseAt:Date.now()-60000,duration:86400000,restorationVersion:2}));
  await db.setDoc(of,{"state":{"empire":{"salvage":projects}}},{merge:true});
 });
 pilot.playerStorage803.clear();await pilot.command("init");
 const detran808=bulkPlan808(pilot.state,"detranStep",1).filter(x=>unitIds806.includes(x.id)).map(({id,quantity,cost})=>({id,quantity,cost}));
 assert.equal(detran808.length,4);
 const before808=pilot.state.cash,tx808=pilot.performance801.transactions,detArgs808={kind:"detranStep",phase:1,items:detran808,requestId:"bulk808-detran"};
 const result808=await pilot.command("bulk808",detArgs808);
 assert.equal(result808.result.count,4);assert.equal(pilot.performance801.transactions-tx808,1);assert.equal(pilot.state.cash,before808-result808.result.spent);
 const replay808=await pilot.command("bulk808",detArgs808);assert.equal(replay808.result.spent,0);assert.equal(pilot.state.cash,before808-result808.result.spent);
 const parts808=bulkPlan808(pilot.state,"salvageStep",0).filter(x=>x.id.startsWith("p808-")).map(({id,quantity,cost})=>({id,quantity,cost}));
 assert.equal(parts808.length,4);const partCash808=pilot.state.cash,partTx808=pilot.performance801.transactions;
 const partResult808=await pilot.command("bulk808",{kind:"salvageStep",phase:0,items:parts808,requestId:"bulk808-parts"});
 assert.equal(partResult808.result.count,40);assert.equal(pilot.performance801.transactions-partTx808,1);assert.equal(pilot.state.cash,partCash808-partResult808.result.spent);
 assert(pilot.state.empire.salvage.filter(p=>p.id.startsWith("p808-")).every(p=>p.phase===1&&p.missing===0));
 console.log("8.0.8: DETRAN e 40 peças de 4 projetos em uma transação cada, cobrança e recibo idempotentes.");

 // 9.1.3 private drafts: guard status/definitions, publish, preserve a claimed day.
 const studio=(action,extra={})=>a.admin({operation:"eventStudio913",kind:"daily",action,...extra});
 const first=await studio("load"),payload={schema:"garagem44k.events",version:1,kind:"daily",entries:[{kind:"daily",index:0,tier:"normal",reward:{cash:100}}]};
 await assertFails(db.getDoc(db.doc(b.db,"eventStudio913","daily")));
 await assert.rejects(b.admin({operation:"eventStudio913",kind:"daily",action:"load"}),/restrito/);
 const imported=await studio("import",{expectedRevision:first.eventStudio913.draft.revision,payload});
 assert.equal(imported.eventStudio913.draft.status,"Construção");
 const completed=await studio("status",{expectedRevision:imported.eventStudio913.draft.revision,status:"Completo"});
 const published=await studio("publish",{expectedRevision:completed.eventStudio913.draft.revision});
 await pilot.command("init");await pilot.command("eventTrack",{id:"daily:0:normal"});
 assert(pilot.state.trackClaims.includes("daily:0:normal"));
 const updated=await studio("import",{expectedRevision:published.eventStudio913.draft.revision,payload:{...payload,entries:[{...payload.entries[0],reward:{cash:200}}]}});
 const complete2=await studio("status",{expectedRevision:updated.eventStudio913.draft.revision,status:"Completo"});
 const published2=await studio("publish",{expectedRevision:complete2.eventStudio913.draft.revision});
 await pilot.command("init");await assert.rejects(pilot.command("eventTrack",{id:"daily:0:normal"}),/indisponível/);
 const reset=await studio("hygiene",{expectedRevision:published2.eventStudio913.draft.revision,confirm:"HIGIENIZAR"});
 assert(reset.eventStudio913.epoch.revision>=1);
 await pilot.command("init");assert(!pilot.state.trackClaims.includes("daily:0:normal"));
 console.log("9.1.3: rascunho privado, publicação, resgate único e higienização reconciliada.");
 // 9.1.4 login with successful Authentication but denied data is recoverable.
 const reconnect=client("recovery-914"),recoveryMail914="player-"+suffix+"@example.test";
 const originalEnter=reconnect.enter.bind(reconnect);reconnect.enter=async()=>{throw Object.assign(Error("Indisponível para teste"),{code:"permission-denied"});};
 await assert.rejects(reconnect.login(recoveryMail914,"testPassword123"),e=>e.gameAccess914===true);
 assert.equal(reconnect.auth.currentUser.uid,b.user.uid);
 reconnect.enter=originalEnter;await reconnect.enter();assert.equal(reconnect.state.ownerUid,b.user.uid);
 console.log("9.1.4: sessão Auth mantida após falha no carregamento e acesso recuperado.");
 console.log('OK: Firebase Auth real no emulador, 2 UIDs/3 sessões, regras, admin, entrega, venda, ban/desban e sincronização.');
}finally{
 await env.cleanup();
 for(const a of apps)await app.deleteApp(a);
}
