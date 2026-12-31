import {nextExhibition} from "../src/final-2026.js";
import {cars as allCars,getItem as getCar} from "../src/catalog.js";
import test from "node:test";
import assert from "node:assert/strict";
import * as E from "../src/engine.js";
import {cars,getItem,applyCatalog} from "../src/catalog.js";
import {empireCars,EMPIRE_RELEASE} from "../src/imperio-catalog.js";
import {vehicleGroups,marketNews,licensing} from "../src/vehicle-groups.js";
import {filtersMatch,availableAt} from "../src/season.js";
import {execute} from "../src/domain-commands.js";
import {empireState,advanceEmpire,empireCommand,financeQuote,createReceivable,loanLimit,financials,stockPrice,exhibitionReward,exhibitionSlot,staffAllows} from "../src/empire.js";
import {ensureQuota,refreshLimits,betaEvents} from "../src/beta.js";
import {empirePage,empirePages} from "../src/empire-ui.js";
import {mailAction} from "../src/mail.js";
const game=()=>{const s=E.newGame();s.tutorialComplete=true;s.cash=2000000;s.level=25;empireState(s);return s;};
test("Império: IDs estáveis, 42 novos renders e calendário exato",()=>{
 assert.equal(empireCars.length,42);assert.equal(new Set(empireCars.map(c=>c.id)).size,42);
 const c=getItem("emp-ev1-1");assert(!availableAt(c,game(),c.releaseAt-1));assert(availableAt(c,game(),c.releaseAt));assert(vehicleGroups(c).includes("Elétricos"));assert(vehicleGroups(c).includes("Luxo"));assert(filtersMatch(c,{category:"Elétricos",category2:"Luxo",collection:"Elétricos"}));assert(licensing(c)>0);
 assert(marketNews(EMPIRE_RELEASE+300000).active);
});
test("Império: cota gradual, VIP 30 e recuperação parcial em pistões",()=>{
 const s=game();s.quotaSales=25;assert.throws(()=>ensureQuota(s,"sale"),/8 minutos/);const p=s.pistons;execute(s,"empire",{op:"quota",kind:"sale",quantity:3});assert.equal(s.quotaSales,22);assert.equal(s.pistons,p-45);refreshLimits(s,Date.now()+8*3600000);assert.equal(s.quotaSales,0);
});
test("Coleção reserva veículo; personagem preserva dados",t=>{
 t.mock.timers.enable({apis:["Date"],now:new Date("2026-12-30T14:00:00Z")});
 const s=game(),u=s.inventory[0];execute(s,"empire",{op:"display",id:u.id});assert(u.displayed);assert.throws(()=>E.listAuction(s,u.id),/exposição/);execute(s,"empire",{op:"display",id:u.id});assert(!u.displayed);
 execute(s,"empire",{op:"avatar",character:3,city:"Pelotas",state:"RS",country:"Brasil"});assert.equal(s.empire.avatar.character,3);assert.equal(s.empire.location.city,"Pelotas");
});
test("Banco: crédito limitado, parcelas e recebíveis sem misturar caixa",()=>{
 const s=game(),u=s.inventory[0],now=Date.now();const q=financeQuote({defaultRisk:0},100000,30);assert.equal(q.entry,30000);const before=s.cash;const limit=loanLimit(s);assert(limit>=1000);execute(s,"empire",{op:"loan",amount:1000});assert.equal(s.cash,before+1000);assert.equal(financials(s).debt,1120);
 const entry=createReceivable(s,{name:"NPC",defaultRisk:0},u,100000,30,now);assert.equal(entry,50000);assert(financials(s).receivables>50000);assert.equal(s.cash,before+1000);
 const old=s.empire.loans[0].remaining;advanceEmpire(s,now+12*3600000+10);assert(s.empire.loans[0].remaining<old);assert(s.empire.taxDue>0);execute(s,"empire",{op:"payTax"});assert.equal(s.empire.taxDue,0);assert(s.empire.expenses.some(x=>x.kind.includes("IPVA")));
});
test("Bolsa: preços determinísticos, carteira, IPO e caixas distintos",()=>{
 const s=game(),price=stockPrice("popular");assert(price>0);const before=s.cash;execute(s,"empire",{op:"stock",id:"popular",quantity:5,side:"buy"});assert.equal(s.empire.stocks.popular,5);assert(s.cash<before);assert(financials(s).equity>0);
 execute(s,"empire",{op:"stock",id:"popular",quantity:5,side:"sell"});assert.equal(s.empire.stocks.popular,0);assert.throws(()=>execute(s,"empire",{op:"ipo",percent:49}),/Capital aberto/);
});
test("Exposições: custo, veículo indisponível, correio de resultado único",()=>{
 const s=game();const now=Math.floor(Date.now()/3600000)*3600000+60000;
 const u=s.inventory[0],before=s.pistons,start=exhibitionSlot(now);u.modelId=allCars.find(c=>c.brand===nextExhibition(now).brand).id;s.cash=1e9;
 empireCommand(s,{op:"exhibit",id:u.id},{...E,ensureQuota},now);s.empire.exhibitions[0].score=999999;
 const expoId=s.empire.exhibitions[0].id;
 advanceEmpire(s,start+30*60000);assert.equal(s.empire.exhibitions[0].rank,1);assert(u.exhibition);advanceEmpire(s,s.empire.exhibitions[0].returnAt);assert.equal(u.exhibition,undefined);assert.equal(s.pistons,before-100);
 const m=s.empire.mail.find(m=>m.id==="expo-"+expoId);assert.deepEqual(m.reward,exhibitionReward(1));const cash=s.cash;mailAction(s,{},m.id,"claimMail",E.grantCampaignReward,start+30*60000);assert.equal(s.cash,cash+100000);assert.throws(()=>mailAction(s,{},m.id,"claimMail",E.grantCampaignReward,start+30*60000),/resgatado/);advanceEmpire(s,start+31*60000);assert.equal(s.empire.mail.filter(m=>m.id==="expo-"+expoId).length,1);
});
test("Funcionário: regra específica permite prejuízo em populares, não em luxo",()=>{
 const s=game(),u={modelId:"v1",cost:100000};execute(s,"empire",{op:"staffRule",group:"Populares",margin:-10});assert(staffAllows(s,u,95000));assert(!staffAllows(s,{modelId:"emp-ev1-1",cost:100000},95000));
});
test("Páginas novas renderizam com save migrado e eventos em breve",()=>{
 const s=game();s.adminEvents=[{id:"admin-future",title:"Futuro",metric:"sales",goal:2,start:Date.now()+3600000,end:Date.now()+7200000,cash:1000,pistons:1}];assert(betaEvents(s).some(e=>e.id==="admin-future"&&e.group==="Em breve"));assert.throws(()=>E.claimEvent(s,"admin-future"),/não concluído/);
 for(const p of Object.keys(empirePages))assert(empirePage(s,p,[],{uid:"tester"}).length>10,p);
});

test("Controles de equipe: pausa de especialistas e margem por modelo",async()=>{
 const {salesBonus,riskReduction}=await import("../src/progression.js");const s=game();s.staff=["analyst","advisor"];assert.equal(salesBonus(s),2);assert.equal(riskReduction(s),2);execute(s,"empire",{op:"staffToggle",id:"analyst"});execute(s,"empire",{op:"staffToggle",id:"advisor"});assert.equal(salesBonus(s),0);assert.equal(riskReduction(s),0);
 execute(s,"empire",{op:"staffRule",group:"model:v1",margin:10});assert(!staffAllows(s,{modelId:"v1",cost:100000},105000));assert(staffAllows(s,{modelId:"v2",cost:100000},105000));
});

test("Regressão: proposta traz modelo favorito e mesa com a chance inicial",async()=>{
 const {negotiationDesk}=await import("../src/deal-ui.js");const s=E.newGame("Garagem Browser");s.tutorialComplete=true;execute(s,"buy",{id:"v1"});const u=s.inventory.find(v=>v.modelId==="v1"),target=Math.round(getItem(u.modelId).price*u.condition/100);
 s.proposals=[{id:"browser-preferred",name:"Cliente de teste",type:"sell",style:"flexível",defaultRisk:0,modelId:u.modelId,desiredModelId:u.modelId,unitId:u.id,condition:u.condition,exactBonus:8,target,floor:Math.round(target*.8),ceiling:Math.round(target*1.3),created:Date.now()}];
 E.migrate(s);E.tick(s);const c=E.acceptProposal(s,"browser-preferred");assert.match(negotiationDesk(s,c),/data-deal-chance>90%/);assert.equal(E.negotiationMetrics(s,c,Math.round(target*1.16)).probability,52);
 execute(s,"negotiate",{id:c.id,amount:c.offer,acceptCurrent:true});assert.equal(c.status,"done");assert(c.modelBonusReceived>0);assert(!s.inventory.some(v=>v.id===u.id));
});
