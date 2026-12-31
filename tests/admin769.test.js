import test from "node:test";
import assert from "node:assert/strict";
import {newGame,migrate} from "../src/engine.js";
import {getItem} from "../src/catalog.js";
import {paintOptions74} from "../src/variants74.js";
import {workshopCommand761} from "../src/workshop761.js";
import {advanceGarage} from "../src/garage-evolution.js";
import {round762,roundStart762,newCompany762,companyIds762,advanceEmptyRound769,tradeCompany762,exchangeQuote762,ownership762} from "../src/exchange762.js";
import {adminTimerRows769,expediteTimers769} from "../src/systems/admin/timers769.js";
import {editMilestone,prepareMilestones,updateMilestones,milestoneStatus,milestoneProgressKey769} from "../src/milestones763.js";
import {milestonePage} from "../src/milestone-ui763.js";
import {adminPage} from "../src/beta-ui.js";
import {editAuctionSchedule769,auctionScheduleConfig769,auctionWindow762,houseSchedule} from "../src/house73.js";
import {cars} from "../src/catalog.js";
import {metricValue} from "../src/beta.js";
const now=Date.parse("2027-01-05T09:00:00-03:00");
test("pintura grátis da acionista termina no próximo login sem repetir cobrança ou prêmio",()=>{
 const s=newGame("Admin"),u=s.inventory[0];s.level=100;s.xp=1e7;s.cash=1e9;s.tutorialComplete=true;
 const model=cars.find(c=>paintOptions74(c,s,now).length>0);assert(model);u.modelId=model.id;const variant=paintOptions74(model,s,now)[0];
 s.market762View={workshop:{round:round762(now),qty:100}};const before=s.cash;
 const job=workshopCommand761(s,{op:"paint",id:u.id,model:variant.id},now);assert.equal(job.fee,0);assert.equal(job.end,now+60000);assert.equal(s.cash,before);
 const saved=JSON.parse(JSON.stringify(s));migrate(saved,now+60001);const restored=saved.inventory.find(v=>v.id===u.id);
 assert.equal(restored.modelId,variant.id);assert.equal(restored.service,undefined);assert.equal(metricValue(saved,"workshopPaint764"),1);
 advanceGarage(saved,now+120000);assert.equal(metricValue(saved,"workshopPaint764"),1);assert.equal(saved.cash,before);
});
test("marco ativo permite corrigir metas sem apagar progresso; troca de condição reinicia a contagem",()=>{
 const input={year:2027,index:1,metric:"sales",mode:"unique",goal:2,perPlayer:25,minContribution:3,cash:100};
 let entries=editMilestone({},input,()=>true,now),t=entries["2027-1"],s={sales:0};
 const read=(s,k)=>s[k]||0;prepareMilestones(s,entries,now,read);s.sales=10;updateMilestones(s,now+1,read);
 entries=editMilestone(entries,{...input,perPlayer:20},()=>true,now+2);assert.equal(entries[t.id].from,t.from);assert.equal(milestoneProgressKey769(entries[t.id]),t.id);assert.equal(s.milestoneProgress763[t.id].value,10);
 entries=editMilestone(entries,{...input,metric:"purchases"},()=>true,now+3);const next=entries[t.id];assert.notEqual(milestoneProgressKey769(next),t.id);assert.equal(milestoneStatus(next,[{uid:"a",milestones763:{[t.id]:99}}],"a",now+4).own,0);
 prepareMilestones(s,entries,now+4,read);assert.equal(s.milestoneProgress763[milestoneProgressKey769(next)].value,0);
 const html=milestonePage({milestoneClaims763:[]},{system70:{milestones763:{[t.id]:t}}},"admin",[],"a",now+5);assert.match(html,/Jogadores que atingiram a meta/);assert.match(html,/25 vendas por jogador/);assert.match(html,/Requisito separado para resgate: 3 vendas/);assert.match(html,/milestone-edit/);
});
test("rodada global antecipada só sem acionistas e com relógio persistido",()=>{
 const round=round762(now),empty=companyIds762.map(id=>newCompany762(id,round,2));const cfg=advanceEmptyRound769(null,empty,round,now);assert.equal(cfg.round,round+1);assert.equal(round762(now,cfg),round+1);assert.equal(roundStart762(round+2,cfg),now+172800000);
 const s={name:"A",cash:1e9,marketClock769:cfg},c=newCompany762("log",cfg.round,2,cfg);tradeCompany762(c,"a",s,{op:"buy",quantity:25},now);s.market762View={log:exchangeQuote762(c,"a",s,now)};assert.equal(ownership762(s,"log",now),25);assert.equal(s.market762View.log.closesAt,now+172800000);
 assert.throws(()=>advanceEmptyRound769(cfg,[c],cfg.round,now+1),/participações/);
});
test("horário global altera novas janelas e IDs sem invalidar lote já registrado",()=>{
 const cfg=editAuctionSchedule769(null,{start0:"10:00",end0:"12:00",start1:"14:00",end1:"18:00"},now);
 assert.equal(auctionWindow762(now,cfg).open,true);assert.equal(auctionWindow762(now+11*60000,cfg).open,false);const late=now+61*60000;
 assert.equal(auctionWindow762(late,cfg).open,true);assert.deepEqual(auctionScheduleConfig769(cfg,late).windows,[[600,720],[840,1080]]);
 assert(houseSchedule(cars,late,cfg).every(l=>Number(l.id.split("-").at(-1))>=10000));
 assert.throws(()=>editAuctionSchedule769(cfg,{start0:"10:00",end0:"12:00",start1:"11:00",end1:"18:00"},now),/sobreposição/);
});
test("temporizadores antecipam apenas serviços já contratados e não cobram novamente",()=>{
 const s=newGame("Admin");s.ownerUid="a";s.tutorialComplete=true;s.level=100;const u=s.inventory[0],cash=s.cash;
 u.service={type:"mechanic",start:now,end:now+60000};u.condition=50;s.researchActive={id:"nonexistent",start:now,end:now+60000};
 assert.equal(adminTimerRows769(s,now).length,2);assert.equal(expediteTimers769(s,{timerType:"workshop",timerId:u.id},now).length,1);assert.equal(u.condition,100);assert.equal(s.cash,cash);assert(s.researchActive);
 assert.throws(()=>expediteTimers769(s,{timerType:"workshop",timerId:u.id},now),/concluído/);
});
test("admin tem departamentos e apenas o painel ativo; moderador não recebe controles globais",()=>{
 const s=newGame("Admin");const admin={players:[]};
 assert.match(adminPage(s,"admin",admin,{},"cycles"),/adminMarketAdvance769/);
 assert.doesNotMatch(adminPage(s,"admin",admin,{},"accounts"),/data-admin-operation="adminMarketAdvance769"/);
 assert.doesNotMatch(adminPage(s,"mod",admin,{},"cycles"),/adminMarketAdvance769/);
 assert.match(adminPage(s,"admin",admin,{},"timers"),/Operação coletiva/);
});
