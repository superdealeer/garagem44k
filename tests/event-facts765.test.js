import test from "node:test";
import assert from "node:assert/strict";
import {getItem} from "../src/catalog.js";
import {encodeFilterScope764,goalKey,snapshotGoal} from "../src/event-target743.js";
import {normalizeScope,readEventMetric743,recordEventTrade743} from "../src/event-goals743.js";
import {countOperation763} from "../src/event-counters763.js";
import {matchFact765,reference765,updateDebtStreak765} from "../src/systems/events/event-facts765.js";
import {metricValue} from "../src/beta.js";
import {prepareMilestones,updateMilestones,milestoneStatus} from "../src/milestones763.js";
const car=getItem("v1"),base=reference765(car),key=(metric,f)=>goalKey({metric,scope:normalizeScope(metric,encodeFilterScope764(f))});
test("ticket, estado, origem, margem e contraparte são cumulativos por transação",()=>{
 const s={},k=key("sales",{brand:car.brand,origin:"trade",state:"tuned",minTicket:100,profitable:true,uniqueCounterparty:true});
 assert.equal(metricValue(s,k),0);
 const unit={modelId:car.id,tuning:["engine"],dossier72:{origin:"Entrada por troca"}};
 recordEventTrade743(s,car,"sale",150,80,0,"physical",{unit,price:150,counterparty:"a"});
 recordEventTrade743(s,car,"sale",150,80,0,"physical",{unit,price:150,counterparty:"a"});
 recordEventTrade743(s,car,"sale",90,70,0,"physical",{unit,price:90,counterparty:"b"});
 recordEventTrade743(s,car,"sale",150,160,0,"physical",{unit,price:150,counterparty:"c"});
 recordEventTrade743(s,car,"sale",150,80,0,"physical",{unit:{...unit,tuning:[]},price:150,counterparty:"d"});
 recordEventTrade743(s,car,"sale",150,80,0,"physical",{unit,price:150,counterparty:"e"});
 assert.equal(metricValue(s,k),2);
 assert.equal(s.eventCounters763.tradeResold765,5);
});
test("desconto e ágio usam preço efetivo contra base, não custos ou bonificações",()=>{
 const s={},buy=key("purchases",{discountPct:15,origin:"supplier"}),sell=key("sales",{premiumPct:10});
 metricValue(s,buy);metricValue(s,sell);
 recordEventTrade743(s,car,"buy",0,0,0,"supplier",{price:Math.floor(base*.8),origin:"supplier"});
 recordEventTrade743(s,car,"buy",0,0,0,"supplier",{price:Math.ceil(base*.95),origin:"supplier"});
 recordEventTrade743(s,car,"sale",base*2,base*.5,0,"physical",{price:base});
 recordEventTrade743(s,car,"sale",Math.ceil(base*1.2),base*.5,0,"physical",{price:Math.ceil(base*1.2)});
 assert.equal(metricValue(s,buy),1);assert.equal(metricValue(s,sell),1);
});
test("condições de empresa e Detran não misturam operações",()=>{
 const s={},shares=key("sharesBought763",{company:"bank"}),procedure=key("detranProcess764",{model:car.id,procedure:"plate"});
 metricValue(s,shares);metricValue(s,procedure);
 countOperation763(s,"sharesBought763",8,{company:"bank"});countOperation763(s,"sharesBought763",9,{company:"garage"});
 countOperation763(s,"detranProcess764",1,{car,procedure:"inspection"});countOperation763(s,"detranProcess764",1,{car,procedure:"plate"});
 assert.equal(metricValue(s,shares),8);assert.equal(metricValue(s,procedure),1);
 assert.throws(()=>key("sales",{company:"bank"}));assert.throws(()=>key("purchases",{premiumPct:10}));assert.throws(()=>key("stock",{minTicket:10}));
});
test("exposição filtrada exige modelos distintos e estados são combináveis",()=>{
 const s={inventory:[{modelId:car.id,displayed:true},{modelId:car.id,displayed:true}]};
 assert.equal(metricValue(s,key("collectionCount",{brand:car.brand})),1);
 assert.equal(metricValue(s,key("stock",{brand:car.brand,state:"original"})),2);
 assert(matchFact765({state:"painted"},{unit:{modelId:car.id,paintSpent74:100}}));
});
test("sequência sem prejuízo zera numa venda negativa e zero pátio é instantâneo",()=>{
 const s={inventory:[]};recordEventTrade743(s,car,"sale",150,100);recordEventTrade743(s,car,"sale",180,100);
 assert.equal(metricValue(s,"positiveStreak765"),2);recordEventTrade743(s,car,"sale",80,100);
 assert.equal(metricValue(s,"positiveStreak765"),0);assert.equal(metricValue(s,"noPound765"),1);s.inventory.push({detran762:{poundAt:123}});assert.equal(metricValue(s,"noPound765"),0);
});
test("adimplência mede tempo desde a observação, não inventa dias anteriores",()=>{
 const s={inventory:[]},t=1000;updateDebtStreak765(s,t);
 assert.equal(metricValue(s,"debtFreeDays765",t+86400000),1);
 s.inventory.push({detran762:{taxCount:2}});updateDebtStreak765(s,t+90000000);
 assert.equal(metricValue(s,"debtFreeDays765",t+3*86400000),0);
});
test("metas de participação acionária são fotografia da rodada atual",()=>{
 const t=Date.UTC(2027,0,1,3),round=Math.floor((t-10800000)/(48*3600000)),s={market762View:{bank:{round,qty:25}}};
 const k=key("companyPosition765",{company:"bank"});assert(snapshotGoal(k));
 assert.equal(metricValue(s,k,t),25);assert.equal(metricValue(s,k,t+48*3600000),0);
});
test("marcos de estoque usam condição atual, sem subtrair estoque inicial",()=>{
 const t={id:"2027-1",from:100,until:1000,metric:"collectionCount",scope:"brand:"+car.brand,mode:"individual",goal:1};
 const s={inventory:[{modelId:car.id,displayed:true}]};prepareMilestones(s,{[t.id]:t},200,metricValue);updateMilestones(s,200,metricValue);
 assert.equal(s.milestoneProgress763[t.id].value,1);
});
test("contadores avançados são limitados e não criam histórico de compra",()=>{
 const s={};for(let i=0;i<140;i++)metricValue(s,key("sales",{minTicket:i+1}));
 assert.equal(Object.keys(s.eventFacts765).length,128);
 const k=key("sales",{minTicket:1});for(let i=0;i<1000;i++)recordEventTrade743(s,car,"sale",100,50);
 assert.equal(metricValue(s,k),1000);
 assert(JSON.stringify(s.eventFacts765).length<25000);
});

test("manutenção também interrompe dependências de uma negociação",async()=>{
 const {assertSystems}=await import("../src/systems/registry.js");
 const w={system70:{pausedSystems764:{bank:{paused:true},workshop:{paused:true}}}};
 assert.throws(()=>assertSystems(w,"buyBatch762",{items:[{id:"v1",financeParts:3}]},null),/Banco/);
 assert.throws(()=>assertSystems(w,"negotiate",{paintModel:"v1"},null),/Oficina/);
 assert.doesNotThrow(()=>assertSystems(w,"negotiate",{},null));
 assert.doesNotThrow(()=>assertSystems(w,"negotiate",{paintModel:"v1"},"admin"));
});

test("marco de sete dias e premiação global automática sem duplicação",async()=>{
 const {editMilestone,awardCertifiedMilestones763}=await import("../src/milestones763.js");
 const now=Date.UTC(2027,0,1,3),id="2027-1",t=editMilestone({}, {year:2027,index:1,durationDays:7,title:"Corrida",description:"A comunidade",metric:"lifetimeProfit",mode:"unique",goal:5,perPlayer:5000000,audience:"all",cash:500},()=>true,now)[id];
 assert.equal(t.until,now+7*86400000);
 const s={cash:0},grant=(s,r)=>s.cash+=r.cash;
 assert.equal(awardCertifiedMilestones763(s,{[id]:t},now-1,now+10,grant).length,0);
 t.certified={total:5,at:now+600};
 assert.equal(awardCertifiedMilestones763(s,{[id]:t},now+601,now+1000,grant).length,0);
 assert.equal(awardCertifiedMilestones763(s,{[id]:t},now-1,now+1000,grant).length,1);
 assert.equal(awardCertifiedMilestones763(s,{[id]:t},now-1,now+2000,grant).length,0);
 assert.equal(s.cash,500);
});

test("taxas quitadas no Detran integram o custo real da unidade sem capitalizar nova taxa sobre a antiga",async()=>{
 const {detranCommand762,detranTax762,advanceDetran762,docCost762}=await import("../src/detran762.js");
 const t=Date.UTC(2027,0,1,3),u={id:"tax",modelId:car.id,cost:base,dossier72:{origin:"Fornecedor"}};
 const s={ownerUid:"fixture",tutorialComplete:true,cash:base*10,inventory:[u],detranEpoch762:t};
 advanceDetran762(s,t);const tax=detranTax762(u),fee=docCost762(s,u);
 detranCommand762(s,{op:"detranStep762",id:u.id},t);
 assert.equal(u.cost,base+fee);assert.equal(u.detranSpent765,fee);assert.equal(detranTax762(u),tax);
});
