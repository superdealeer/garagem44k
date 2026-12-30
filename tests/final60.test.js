import test from "node:test";
import assert from "node:assert/strict";
import * as E from "../src/engine.js";
import {getItem,cars,packs} from "../src/catalog.js";
import {queueCount,advanceTransport,deliveryQuote,inTransit} from "../src/transport.js";
import {collectionReward,collectionModels,leagueLabel,nextExhibition,taxValue,financeConfig} from "../src/final-2026.js";
import {screenFingerprint,parseMoney} from "../src/final-ui.js";
import {empireCommand,empireState,salvageOffers,advanceEmpire,financeQuote} from "../src/empire.js";
import {ensureQuota,noteBuy,noteSale} from "../src/beta.js";
import {empirePage} from "../src/empire-ui.js";
import * as V from "../src/views.js";
import {execute} from "../src/domain-commands.js";
const game=()=>{const s=E.newGame("Teste 6.0");s.tutorialComplete=true;s.cash=2e9;s.pistons=100000;s.xp=100000;empireState(s);return s;};
test("6.0: refresh não depende de revisões nem do relógio; saldos visíveis alteram impressão",()=>{
 const s=game(),a=screenFingerprint(s,"sales");s.syncRevision=100;s.empire.cycle=100;assert.equal(screenFingerprint(s,"sales"),a);s.cash++;assert.notEqual(screenFingerprint(s,"sales"),a);
 assert.equal(parseMoney("1.234.567"),1234567);assert.equal(parseMoney("70.789"),70789);
});
test("6.0: fila limitada, carga em duas unidades, direitos de pacote preservados",()=>{
 const s=game();E.simPurchase(s,"pass");assert.equal(queueCount(s),6);assert(inTransit(s).length>6);assert(s.transportTrips.every(t=>t.cargo.length<=2));assert(deliveryQuote(getItem("v143")).duration<=300*60000);assert(deliveryQuote(getItem("v1")).duration>=10*60000);
 const balance=s.cash;assert.throws(()=>E.buyCar(s,cars.find(c=>c.category==="CarPass"&&!c.releaseAt).id),/Fila/);assert.equal(s.cash,balance);
 let steps=0;while(s.transportTrips.length&&steps++<100)advanceTransport(s,s.transportTrips.at(-1).returnAt);assert.equal(inTransit(s).length,0);assert(s.passGrants.every(id=>s.inventory.some(u=>u.modelId===id)));
});
test("6.0: restauração 75%, filtros e parcelas configuráveis",()=>{
 const s=game(),now=Date.now(),api={...E,ensureQuota,noteBuy,noteSale};const offer=salvageOffers(s,now)[0],c=getItem(offer.modelId);assert(c.year<=2015);
 empireCommand(s,{op:"salvage",id:offer.id},api,now);const x=s.empire.salvage[0];assert.equal(x.missing,10);
 for(let i=0;i<10;i++)empireCommand(s,{op:"salvageStep",id:x.id},api,x.phaseAt);while(x.phase<5)empireCommand(s,{op:"salvageStep",id:x.id},api,x.phaseAt);advanceEmpire(s,x.phaseAt);
 const u=s.inventory.at(-1);assert.equal(u.modelId,c.id);assert(u.cost===Math.floor(offer.base*.75));
 s.level=100;empireCommand(s,{op:"financeConfig",enabled:true,maxPercent:60,installments:14},api,now);assert.equal(financeConfig(s).installments,14);assert.equal(financeQuote({defaultRisk:0},100000,40,14).count,14);
 assert(taxValue(s)>0);assert.equal(leagueLabel(0),"Bronze V");assert.equal(leagueLabel(7500),"Diamante");
 const expo=nextExhibition(now);assert.equal(expo.end-expo.start,30*60000);assert.equal(expo.start-expo.cut,15*60000);
 const r=collectionReward(collectionModels("Ferrari",now));assert(r.cash>=50000&&r.cash<=100000000);
});
test("6.0: telas geram HTML, packs reais e marketplace disponível",()=>{
 const s=game();for(const screen of ["bank","pilot","collection","salvage","exhibitions"])assert(empirePage(s,screen).includes("<"));
 assert.match(V.landing(),/COMEÇA AQUI/);assert.match(V.onboarding(0),/Dispensar/);assert.match(V.market(s,"stock:all","Todas","",1),/Garagem/);
 assert(packs.find(p=>p.id==="vip").price);assert(packs.find(p=>p.id==="club").price===24.9);
});

test("correio: nova publicação é entregue uma vez, mesmo após remoção das antigas",async()=>{
 const {releaseNotice,empireState}=await import("../src/empire.js");
 const s={};const e=empireState(s);
 e.finalUpdateMail=true;
 releaseNotice(s,{id:"patch-2026-final-60",title:"Antiga",body:"antiga"},100);
 assert.equal(e.mail.length,0);
 const news={id:"deployment-1",title:"Nova",body:"mudanças"};
 releaseNotice(s,news,100);releaseNotice(s,news,200);
 assert.equal(e.mail.length,1);
 e.mail=[];
 releaseNotice(s,news,300);assert.equal(e.mail.length,0);
 releaseNotice(s,{id:"deployment-2",title:"Nova 2",body:"correção"},400);
 assert.equal(e.mail.length,1);assert.equal(e.mail[0].id,"deployment-2");
});
