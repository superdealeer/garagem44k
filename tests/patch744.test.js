import test from "node:test";
import assert from "node:assert/strict";
import * as E from "../src/engine.js";
import {cars,getItem} from "../src/catalog.js";
import {salesGoalView744,settleSalesGoal744,normalizeSalesGoal744,eligibleSalesRewards744} from "../src/sales-goal744.js";
import {normalizeSchedule744,nextDay744} from "../src/event-schedule744.js";
import {betaEvents,metricValue} from "../src/beta.js";
import {processAdminEvents} from "../src/admin-events.js";
import {LEMANS_DEFAULT} from "../src/lemans743.js";
import {staffCanHandle,empireCommand} from "../src/empire.js";
import {variantInfo} from "../src/vehicle-cards.js";
import {quotaPanel,shortQuota744} from "../src/empire-ui.js";
import {setQuotaUsed743} from "../src/quota743.js";
import {eventEditor742} from "../src/beta-ui.js";
const DAY=86400000;
test("metas por etapas: 50 + 100 + 200 vendas novas, sem repetição e sem exigir CarPass",()=>{
 const s=E.newGame(),now=Date.now(),pool=eligibleSalesRewards744(cars,now),awards=[];assert(pool.length);s.tutorialComplete=true;s.pass=false;s.sales=350;
 assert.equal(settleSalesGoal744(s,cars,(c,n)=>awards.push([c.id,n]),now),3);
 assert.deepEqual(awards.map(x=>x[1]),["50","100","200"]);assert.equal(salesGoalView744(s,cars,now).next,400n);assert.equal(settleSalesGoal744(s,cars,()=>assert.fail(),now),0);
 s.salesGoalSettings744=normalizeSalesGoal744({base:500,rewardModelId:pool[0].id},cars,now);s.sales=850;
 assert.equal(settleSalesGoal744(s,cars,(c,n)=>awards.push([c.id,n]),now),1);assert.deepEqual(awards.at(-1),[pool[0].id,"500"]);assert.equal(salesGoalView744(s,cars,now).next,1000n);
 assert.throws(()=>normalizeSalesGoal744({base:5,rewardModelId:"v1"},cars,now),/CarPass/);
});
test("cotas têm duas colunas, relógio curto; showroom protege exemplar e mantém ações",()=>{
 const s=E.newGame(),u=s.inventory[0],c=getItem(u.modelId);s.tutorialComplete=true;empireCommand(s,{op:"protectUnit",id:u.id,protected:true},E);
 assert(!staffCanHandle(s,u));const markup=variantInfo(c,s,"stock",u);
 for(const x of ["Anunciar no Marketplace","Liberar para equipe","Expor veículo","Consertar Veículo","🔒 Protegido"])assert(markup.includes(x),x);
 assert(!markup.includes("real-auction"));assert(markup.indexOf("data-showroom-unit")>markup.indexOf("deck-navigation"));empireCommand(s,{op:"protectUnit",id:u.id,protected:false},E);assert(staffCanHandle(s,u));
 setQuotaUsed743(s,"physical:sale",14,Date.now());setQuotaUsed743(s,"physical:purchase",13,Date.now());
 const q=quotaPanel(s);assert.equal((q.match(/class="quota-item744"/g)||[]).length,2);assert.equal((q.match(/data-countdown-format="short"/g)||[]).length,2);assert.equal(shortQuota744(295000),"04:55");
});
test("Le Mans agendado mantém datas iguais entre jogadores e não inicia antes da hora",()=>{
 const now=Date.now(),start=nextDay744(now)+DAY,config=normalizeSchedule744({scheduleMode744:"scheduled",scheduledStart744:start,durationHours:168},{},now);
 assert.equal(config.scheduledEnd744,start+7*DAY);
 const s=E.newGame(),b=E.newGame();
 for(const [i,p] of [s,b].entries()){Object.assign(p,{club:true,clubWelcome:true,lemans743Migrated:true,lemansUntil:now+(7+i)*DAY,eventRewardOverrides:{"template-lemans":{...LEMANS_DEFAULT,...config}}});const rows=betaEvents(p,now).filter(e=>e.sourceId744==="template-lemans"||e.templateId==="lemans");assert.equal(rows.length,1);assert.equal(rows[0].start,start);assert.equal(rows[0].end,start+7*DAY);assert.equal(rows[0].group,"Em breve");assert(!p.adminEventProgress?.[rows[0].id]);}
 const e=betaEvents(s,now).find(e=>e.sourceId744==="template-lemans");processAdminEvents(s,now,metricValue,()=>assert.fail("prêmio antecipado"),[e]);
 assert.match(eventEditor742("builtin",e.id,s,{eventRewardOverrides:s.eventRewardOverrides}),/name="scheduledStart744"/);
 const legacy="lemans-"+s.lemansUntil;s.adminEventProgress={[legacy]:{base:{},best:{sales:99},stages:[LEMANS_DEFAULT.stages[0].id],stageProgress:{[LEMANS_DEFAULT.stages[1].id]:{claims:["sales"],missed:true,base:{},best:{}}},finished:false}};
 betaEvents(s,now);const p=s.adminEventProgress[e.id];assert(p.stages.includes(LEMANS_DEFAULT.stages[0].id));assert.deepEqual(p.stageProgress[LEMANS_DEFAULT.stages[1].id].claims,["sales"]);assert.equal(p.stageProgress[LEMANS_DEFAULT.stages[1].id].missed,undefined);assert.deepEqual(p.best,{});
 s.eventRewardOverrides["template-lemans"].scheduleMode744="draft";assert(!betaEvents(s,start).some(e=>e.sourceId744==="template-lemans"||e.templateId==="lemans"));
 assert.throws(()=>normalizeSchedule744({scheduleMode744:"scheduled",scheduledStart744:now-DAY,durationHours:168},{},now),/futura/);
});
