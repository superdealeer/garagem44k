import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import * as E from "../src/engine.js";
import {cars,getItem} from "../src/catalog.js";
import {LEMANS_IDS,LEMANS_DEFAULT} from "../src/lemans743.js";
import {eventOnly,normalizeStages,processAdminEvents,adminProgress,stageViews743} from "../src/admin-events.js";
import {goalKey,recordEventTrade743,normalizeScope,validateStageScopes} from "../src/event-goals743.js";
import {metricValue,betaEvents,updateEventBaselines,quotaLimit} from "../src/beta.js";
import {consumeQuota743,refreshQuota743,quotaUsed,setQuotaUsed743,quotaNext743} from "../src/quota743.js";
import {eventEditor742,eventManager742} from "../src/beta-ui.js";
import {buyerConfig74} from "../src/buyer74.js";
import {rewardFields} from "../src/campaign-ui.js";
import {auctionNPCAllowed} from "../src/season.js";
const H=3600000,DAY=24*H;
test("Le Mans: sete exclusivos diferentes, três novos renders, sete janelas de 24h",()=>{
 assert.equal(new Set(LEMANS_IDS).size,7);assert.equal(LEMANS_DEFAULT.stages.length,7);
 for(const [i,id] of LEMANS_IDS.entries()){const c=getItem(id);assert(c&&eventOnly(c)&&c.collection==="Le Mans");assert.equal(auctionNPCAllowed(c,Date.now()+365*DAY),false);assert.equal(LEMANS_DEFAULT.stages[i].reward.carId,id);assert.equal(LEMANS_DEFAULT.stages[i].duration,DAY);}
 assert(fs.statSync(new URL("../assets/lemans743.webp",import.meta.url)).size>10000);
 validateStageScopes(LEMANS_DEFAULT.stages);
});
test("condições por marca/modelo/coleção: trades reais, não alteração de contador",()=>{
 const s=E.newGame(),vw=cars.find(c=>c.brand==="Volkswagen"),bmw=cars.find(c=>c.brand==="BMW");assert(vw&&bmw);
 s.purchases+=100;s.sales+=50;assert.equal(metricValue(s,goalKey({metric:"purchases",scope:"brand:Volkswagen"})),0);
 recordEventTrade743(s,bmw,"buy");recordEventTrade743(s,vw,"buy");recordEventTrade743(s,vw,"sale",200,150);
 assert.equal(metricValue(s,goalKey({metric:"purchases",scope:"brand:Volkswagen"})),1);
 assert.equal(metricValue(s,goalKey({metric:"sales",scope:"model:"+vw.id})),1);
 assert.equal(metricValue(s,goalKey({metric:"profit",scope:"brand:Volkswagen"})),50);
 s.inventory=[{modelId:vw.id,displayed:true},{modelId:bmw.id,displayed:false}];
 assert.equal(metricValue(s,goalKey({metric:"collectionCount",scope:"brand:Volkswagen"})),1);
 assert.equal(metricValue(s,goalKey({metric:"collectionCount",scope:"brand:BMW"})),0);
 assert.throws(()=>normalizeScope("sales","brand:Marca inexistente"));
 assert.throws(()=>normalizeScope("xp","brand:BMW"));
});
test("7.4.3: cinco condições, prêmios diários independentes, prazo perdido e idempotência",()=>{
 const s=E.newGame(),now=Date.now(),vw=cars.find(c=>c.brand==="Volkswagen"),bmw=cars.find(c=>c.brand==="BMW"),awards=[];
 const stages=normalizeStages([{title:"Dia 1",metric:"purchases",scope:"brand:Volkswagen",goal:2,hours:24,conditions:[{metric:"sales",scope:"brand:Volkswagen",goal:1},{metric:"stock",scope:"brand:Volkswagen",goal:1},{metric:"collectionCount",scope:"brand:Volkswagen",goal:1},{metric:"profit",scope:"brand:Volkswagen",goal:50}],reward:{carId:LEMANS_IDS[0]}},{title:"Dia 2",metric:"purchases",scope:"brand:BMW",goal:1,hours:24,reward:{carId:LEMANS_IDS[1]}},{title:"Dia 3",metric:"purchases",scope:"brand:BMW",goal:1,hours:24,reward:{carId:LEMANS_IDS[2]}}],()=>true);
 const e={id:"admin-test743",metric:"sales",goal:0,start:now,end:now+3*DAY,autoRewards:true,stages};s.adminEvents=[e];
 adminProgress(s,e,now,metricValue);recordEventTrade743(s,vw,"buy");recordEventTrade743(s,bmw,"buy");recordEventTrade743(s,vw,"sale",200,100);s.inventory=[{modelId:vw.id,displayed:true}];processAdminEvents(s,now+1,metricValue,r=>awards.push(r.carId));assert.equal(awards.length,0);
 recordEventTrade743(s,vw,"buy");processAdminEvents(s,now+2,metricValue,r=>awards.push(r.carId));assert.deepEqual(awards,[LEMANS_IDS[0]]);processAdminEvents(s,now+3,metricValue,r=>awards.push(r.carId));assert.equal(awards.length,1);
 const d3=now+2*DAY;adminProgress(s,e,d3,metricValue);recordEventTrade743(s,bmw,"buy");processAdminEvents(s,d3+1,metricValue,r=>awards.push(r.carId));assert.deepEqual(awards,[LEMANS_IDS[0],LEMANS_IDS[2]]);assert.equal(stageViews743(s,e,d3+1)[1].missed,true);
});
test("template Le Mans global e rotação automática recebem etapas; edição aparece nas contas",()=>{
 const now=Date.now(),s=E.newGame(),other=E.newGame();for(const p of [s,other]){p.club=true;p.clubWelcome=true;p.lemans743Migrated=true;p.lemansUntil=now+7*DAY;}
 other.lemansUntil+=H;s.eventRewardOverrides=other.eventRewardOverrides={"template-lemans":{...LEMANS_DEFAULT,title:"Le Mans editado"}};
 const a=betaEvents(s,now).find(e=>e.templateId==="lemans"),b=betaEvents(other,now+H).find(e=>e.templateId==="lemans");assert.equal(a.title,"Le Mans editado");assert.equal(a.stages.length,7);assert.equal(b.stages.length,7);assert.notEqual(a.id,b.id);
 const world={eventRewardOverrides:s.eventRewardOverrides};assert.match(eventManager742(s,world),/template-lemans/);const html=eventEditor742("builtin",a.id,s,world);assert.equal((html.match(/data-event-stage /g)||[]).length,7);assert.match(html,/scopeType/);assert.match(html,/durationHours/);assert.match(html,/lemans743-499p/);
});
test("cotas: 25 normal, recarga de um em cinco minutos, canais independentes, sem acumular além do teto",()=>{
 const s=E.newGame(),now=Date.now();const a="physical:sale",b="physical:purchase",c="auction:purchase";
 assert.equal(quotaLimit(s,"physical"),25);
 setQuotaUsed743(s,a,25,now);setQuotaUsed743(s,b,10,now+60000);setQuotaUsed743(s,c,4,now+120000);
 refreshQuota743(s,now+300000);assert.equal(quotaUsed(s,a),24);assert.equal(quotaUsed(s,b),10);assert.equal(quotaUsed(s,c),4);
 refreshQuota743(s,now+900000);assert.equal(quotaUsed(s,a),22);assert.equal(quotaUsed(s,b),8);assert.equal(quotaUsed(s,c),2);
 refreshQuota743(s,now+2*H+5*60000);assert.equal(quotaUsed(s,a),0);assert.equal(quotaNext743(s,a),0);
 const later=now+3*H;consumeQuota743(s,a,later);assert.equal(quotaNext743(s,a,later),later+300000);assert.equal(quotaUsed(s,a),1);
});
test("comprador: salvar modelos específicos, remover e pausar; filtros compartilhados",()=>{
 const s=E.newGame();s.staff.push("buyer74");buyerConfig74(s,{models:"v1,v2,"+LEMANS_IDS[0],channels:"supplier,auction",margin:15,enabled:"true"});assert.deepEqual(s.buyer74.models,["v1","v2"]);
 buyerConfig74(s,{models:"",channels:"",margin:10,enabled:"false"});assert.deepEqual(s.buyer74.models,[]);assert.equal(s.buyer74.enabled,false);
 const form=rewardFields({carId:LEMANS_IDS[0]},"Prêmio",{prefix:"stage_0_",event:true});assert.match(form,/data-catalog-kind="eventCar"/);assert.match(form,/name="stage_0_carId"/);assert.match(form,/p61-9x8/);
});
