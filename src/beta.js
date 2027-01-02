import {gameNow} from "./server-clock806.js";
import {rankProjection802} from "./ranking802.js";
import {milestonePublic} from "./milestones763.js";
import {trade754,publicEconomy754} from "./economy754.js";
import {refreshQuota743,consumeQuota743} from "./quota743.js";
import {recordLaunchTrade} from "./launches.js";
import {balance73} from "./balance73.js";
import {sale72} from "./career72.js";
import {contractProgress} from "./contracts71.js";
import {rank64Add,rank64Max} from "./rank64.js";
import {vehicleValue,achievementMetrics} from "./official-2026.js";
import {FINAL_RELEASE,hash32} from "./final-2026.js";
import {goalKey,snapshotGoal,recordEventTrade743,readEventMetric743} from "./event-goals743.js";
import {LEMANS_DEFAULT} from "./lemans743.js";
import {adminProgress,stageViews743} from "./admin-events.js";
import {empireNet} from "./empire.js";
import { careerLevel,rewardMultiplier } from "./progression.js";
import { cars, getItem, divisions, leagueNames } from "./catalog.js";
import { activeVIP, DAY } from "./season.js";
export const dayKey=(now=gameNow())=>new Date(now-3*3600000).toISOString().slice(0,10);
export const leagueDayKey=(now=gameNow())=>dayKey(Math.floor((now-10800000)/(3*DAY))*3*DAY+10800000);
export const dailyLimit=(s,type="sale")=>activeVIP(s)?30:25;
export function refreshLimits(s,now=gameNow()){
 if(s.vip&&!s.vipUntil)s.vipUntil=now+30*DAY; // migração única de VIP legado
 s.vip=activeVIP(s,now);refreshQuota743(s,now);s.dailyPurchases??=0;s.defaults??=0;s.defaultLoss??=0;s.ipvaTokens??=0;s.superTokens??=0;s.megaphones??=5;
 s.dailyRevenue??=0;s.dailyProfit??=0;s.dailyDefaults??=0;s.dailyDefaultLoss??=0;s.league??=0;s.leaguePeriod??=leagueDayKey(now);s.periodBase??={sales:0,revenue:0,profit:0,purchases:0,defaults:0,popularSales:0};
 if(s.leaguePeriod!==leagueDayKey(now)){s.previousRound={day:s.leaguePeriod,league:s.league||0,score:Math.max(0,rankingScore(s)-(s.leagueScoreBase||0))};s.leaguePeriod=leagueDayKey(now);s.leagueScoreBase=rankingScore(s);}
 if(s.limitDay!==dayKey(now)){s.limitDay=dayKey(now);s.dailyPurchases=0;s.dailySales=0;s.dailyRevenue=0;s.dailyProfit=0;s.dailyDefaults=0;s.dailyDefaultLoss=0;}
}
export function quotaLimit(s,channel,type="sale"){return s.adminQuotaLimits?.[channel+":"+type]??balance73().quotas?.[channel+":"+type]??(channel==="auction"?10:channel==="marketplace"?15:channel==="finance"||channel==="salvage"?5:dailyLimit(s,type));}
export function quotaReserved761(s,channel,type){
 const auctions=channel==="auction"?(s.auctions||[]).filter(a=>!a.settled&&(type==="sale"?a.seller==="player":a.leader==="player")).length:0;
 const pending=channel==="physical"?0:(s.sharedReservations||[]).filter(r=>(r.channel||(r.kind==="bid"?"auction":"marketplace"))===channel&&(type==="sale"?["listing","offerVehicle"].includes(r.kind):["offerCash","bid"].includes(r.kind))).reduce((n,r)=>n+(r.count||1),0);
 return auctions+pending;
}
export function ensureQuota(s,type,channel="physical"){refreshLimits(s);const key=channel+":"+type,limit=quotaLimit(s,channel,type);
 const count=channel==="finance"?(s.financeCount||0):channel==="physical"?(type==="sale"?s.quotaSales:s.quotaPurchases)||0:(s.channelQuota?.[key]||0);
 const reserved=quotaReserved761(s,channel,type);
 if(count+reserved>=limit){const e=Error("Limite de operações de "+limit+" "+(type==="sale"?"vendas":"compras")+" atingido. Recarga base de 8 minutos.");e.code="quota-limit";e.channel=channel;e.quotaType=type;throw e;}
}
export const channelGoals761={auction:{purchase:3,sale:3},marketplace:{purchase:5,sale:5},salvage:{purchase:2,sale:2}};
export function channelGoal761(s,channel,type,now=gameNow()){const goal=channelGoals761[channel]?.[type]||0;return {goal,progress:s.channelGoals761?.day===dayKey(now)?s.channelGoals761?.[channel+":"+type]||0:0};}
function useChannel(s,type,channel){const key=channel+":"+type;consumeQuota743(s,key);if(channel!=="physical"){s.lifetimeChannels??={};s.lifetimeChannels[key]=(s.lifetimeChannels[key]||0)+1;const goal=channelGoals761[channel]?.[type];if(goal){const day=dayKey();if(s.channelGoals761?.day!==day)s.channelGoals761={day};const n=s.channelGoals761[key]=(s.channelGoals761[key]||0)+1;if(n===goal)s.xp=(s.xp||0)+25;}}}
export function noteBuy(s,channel="physical",car=null,eventChannel=channel,meta={}){trade754(s,car,"buy");recordEventTrade743(s,car,"buy",0,0,0,eventChannel,meta);recordLaunchTrade(s,cars,car,"buy");contractProgress(s,car,"buy");rank64Add(s,channel==="auction"?"auctionBuy":channel==="marketplace"?"marketBuy":"storeBuy");s.dailyPurchases=(s.dailyPurchases||0)+1;useChannel(s,"purchase",channel);}
export function noteSale(s,received,cost,loss=0,channel="physical",car=null,meta={}){if(received>0){trade754(s,car,"sale");const day=Math.floor((gameNow()-10800000)/86400000);if(s.lastSaleDay767!==day){s.lastSaleDay767=day;s.salesOnDay767=0;}s.salesOnDay767=(s.salesOnDay767||0)+1;}const delta=meta.sales900?0:Math.round(Math.max(0,received-cost)*((balance73().profit??1)-1));s.cash+=delta;s.profit=(s.profit||0)+delta;received+=delta;recordEventTrade743(s,car,"sale",received,cost,loss,channel,meta);if(received>0)recordLaunchTrade(s,cars,car,"sale",received-cost);contractProgress(s,car,"sale");sale72(s,car,received,cost);rank64Add(s,"sales");rank64Add(s,"profit",received-cost);rank64Max(s,"bestProfit",received-cost);rank64Add(s,channel==="auction"?"auctionSell":channel==="marketplace"?"marketSell":"storeSell");if(channel==="marketplace"){rank64Add(s,"marketProfit",received-cost);rank64Max(s,"marketBest",received-cost);}useChannel(s,"sale",channel);s.dailyRevenue=(s.dailyRevenue||0)+received;s.dailyProfit=(s.dailyProfit||0)+received-cost;if(loss>0){s.defaults=(s.defaults||0)+1;s.defaultLoss=(s.defaultLoss||0)+loss;s.dailyDefaults=(s.dailyDefaults||0)+1;s.dailyDefaultLoss=(s.dailyDefaultLoss||0)+loss;}}
export function rankingScore(p){return Math.max(0,Math.round((p.sales||0)*120+(p.revenue||0)/1000+(p.profit||0)/500-(p.defaults||0)*200-(p.defaultLoss||0)/500));}
export function publicSummary(s,uid,now=gameNow()){const summary={uid,name:s.name,milestones763:milestonePublic(s),registeredAt763:s.registeredAt763||0,verified763:s.verified763===true,economy754:publicEconomy754(s,now),careerBadges72:(s.career72?.goalClaims||[]).slice(0,8),location:s.empire?.location||{},avatar:s.empire?.avatar?.character||0,garagePublic:[...(["hidden","presence"].includes(s.marketPrivacy)?[]:s.inventory)].sort((a,b)=>(getItem(b.modelId)?.price||0)-(getItem(a.modelId)?.price||0)).slice(0,10).map(u=>u.modelId),stockPublic:Object.entries((["hidden","presence"].includes(s.marketPrivacy)?[]:s.inventory).reduce((m,u)=>(m[u.modelId]=(m[u.modelId]||0)+1,m),{})).map(([modelId,quantity])=>({modelId,quantity})),league:s.league||0,sales:s.sales,revenue:s.revenue,profit:s.profit,defaults:s.defaults||0,defaultLoss:s.defaultLoss||0,score:rankingScore(s),roundScore:Math.max(0,rankingScore(s)-(s.leagueScoreBase||0)),metrics:achievementMetrics(s),marketplaceEnabled:!!s.club,marketPrivacy:s.marketPrivacy||"public",wealth:s.cash+s.inventory.reduce((a,u)=>a+vehicleValue(getItem(u.modelId),u.condition,u.tuning),0)+s.collection.reduce((a,u)=>a+(getItem(u.modelId)?.price||0),0)+(s.auctions||[]).filter(a=>!a.settled&&(a.seller==="player"||a.leader==="player")).reduce((n,a)=>n+(a.seller==="player"?a.base:a.bid),0)+(s.sharedReservations||[]).reduce((n,r)=>n+(r.vehicle?(getItem(r.vehicle.modelId)?.price||0)*r.vehicle.condition/100:r.price||0),0)+(s.transportTrips||[]).filter(t=>!t.delivered).flatMap(t=>t.cargo).reduce((n,x)=>n+(getItem(x.unit.modelId)?.price||0)*x.unit.condition/100,0)-(s.bills||0)+empireNet(s),exhibitions:(s.empire?.exhibitions||[]).map(e=>({start:e.start,score:e.score})),roundDay:s.leaguePeriod||leagueDayKey(now),previousRound:s.previousRound||null,updated:now};summary.rank802=rankProjection802(s,summary.wealth,careerLevel(s));return summary;}
export function leagueRivals(now=gameNow()) {
 const elapsed=Math.max(0,(now-FINAL_RELEASE)/DAY),cities=["Pelotas","São Paulo","Rio de Janeiro","Curitiba","Porto Alegre"];
 return leagueNames.map((r,i)=>{const speed=.9+(hash32(r.id)%201)/1000,sales=Math.floor(elapsed*8*speed),revenue=sales*(45000+Math.floor(elapsed/7)*20000),profit=Math.round(revenue*.12),defaults=Math.floor(sales*.02),x={id:r.id,uid:r.id,name:r.name.split(" ")[1]+" Motors · "+r.name.split(" ")[0],owner:r.name,league:0,sales,revenue,profit,defaults,wealth:50000+profit,location:{city:cities[i%5],state:["RS","SP","RJ","PR","RS"][i%5],country:"Brasil"},avatar:i%6,style:["prudente","agressivo","premium","econômico","urgente"][i%5],virtual:true};x.score=rankingScore(x);x.roundScore=x.score;return x;});
}
export function leagueCuts(all) {
 const result={}; for(let l=0;l<divisions.length;l++){const group=all.filter(p=>p.league===l).sort((a,b)=>b.roundScore-a.roundScore||b.score-a.score||String(a.uid).localeCompare(String(b.uid)));for(const [i,p] of group.entries())if(!p.virtual)result[p.uid]=i<3&&l<divisions.length-1?l+1:i>=group.length-3&&i>=3&&l>0?l-1:l;}return result;
}
export const PERIOD=14400000;
export const eventTemplates=[
 ["popular","Venda de Populares","popularSales",3],["sales","Mestre de Vendas","sales",5],["revenue","Faturando Alto","revenue",100000],["profit","Margem de Ouro","profit",15000],["purchases","Garagem Renovada","purchases",3],["luxury","Exposição Premium","luxury",2],["stock","Showroom Completo","stock",5],["classics","Semana dos Clássicos","classics",2],["collection","Colecionador","collection",2],["clean","Crédito de Confiança","safeSales",4],
].map(([id,title,metric,goal])=>({id,title,metric,goal}));
const legacyMetricValue=(s,metric)=>({auctionBuy:s.lifetimeChannels?.["auction:purchase"]||0,auctionSell:s.lifetimeChannels?.["auction:sale"]||0,marketBuy:s.lifetimeChannels?.["marketplace:purchase"]||0,marketSell:s.lifetimeChannels?.["marketplace:sale"]||0,salvage:s.salvageCompleted||0,finance:s.financedSales||0,brands:Object.keys(s.empire?.soldBrands||{}).length,collectionCount:s.inventory?.filter(u=>u.displayed).length||0,exhibitions:s.empire?.exhibitions?.length||0,bestMargin:s.bestSaleMargin||0})[metric]??(metric==="stock"?s.inventory.length:metric==="luxury"?s.inventory.filter(u=>["Luxo","CarPass","VIP","Esportivos"].includes(getItem(u.modelId)?.category)).length:metric==="classics"?s.inventory.filter(u=>getItem(u.modelId)?.category==="Clássicos").length:metric==="collection"?s.collection.length:metric==="safeSales"?Math.max(0,s.sales-(s.defaults||0)):(s.eventCounters763?.[metric]??s[metric]??0));
export const metricValue=(s,k,now=gameNow())=>readEventMetric743(s,k,legacyMetricValue,now);
export function eventWindow(now=gameNow()){const slot=Math.floor(now/PERIOD),start=slot*PERIOD,t=eventTemplates[slot%eventTemplates.length];return {...t,id:"period-"+slot,group:"Periódico",start,end:start+PERIOD};}
// O patrimônio, e não apenas o caixa disponível, determina a escala do desafio.
function scale(s){
 const wealth=Math.max(0,(s.cash||0)+(s.inventory||[]).reduce((n,u)=>n+(getItem(u.modelId)?.price||0),0)+(s.collection||[]).reduce((n,u)=>n+(getItem(u.modelId)?.price||0),0));
 return Math.max(1,Math.min(100,Math.max(Math.ceil(Math.sqrt(wealth/150000)),s.level||1)));
}
const cumulative=metric=>!snapshotGoal(metric);
const careerIndex=s=>Math.floor((s.eventClaims||[]).filter(x=>x.startsWith("career-")).length/3);
const seasonInfo=now=>{const d=new Date(now-3*3600000),year=d.getUTCFullYear(),quarter=Math.floor(d.getUTCMonth()/3);return {id:"season-"+year+"-"+quarter,end:Date.UTC(year,quarter*3+3,1,3)};};
const careerGoal=(s,t,i)=>Math.round(t.goal*scale(s)*(i+1));
const baseline=(s,m)=>cumulative(m)?metricValue(s,m):0;
export function betaEvents(s,now=gameNow(),skipUpdate=false){
 if(!skipUpdate)updateEventBaselines(s,now);
 s.eventInstances743??={};
 const decorate=r=>{if(!r.autoRewards)return r;const p=s.adminEventProgress?.[r.id];return {...r,progress:p?.best?.[goalKey(r)]||0,finished:!!p?.finished,stages:stageViews743(s,r,now)};};
 const factor=scale(s),period=eventWindow(now),season=seasonInfo(now),index=careerIndex(s);
 const make=(id,group,title,metric,goal,extra={})=>{const cash=Math.min(12000,Math.max(400,Math.round((goal*(metric==="revenue"?.008:metric==="profit"?.04:350))*Math.min(factor,3))));const override={...(s.eventRewardOverrides?.["template-"+extra.templateId]||{}),...(extra.templateId==="lemans"?{}:s.eventRewardOverrides?.[id]||{}),...(extra.templateId==="lemans"?(s.eventRewardOverrides?.["template-lemans"]||{}):{})};const actualMetric=override.metric||metric;let base=extra.baseline||0;if(actualMetric!==metric){s.eventEditBaselines??={};const key=id+":"+actualMetric;s.eventEditBaselines[key]??=baseline(s,actualMetric);base=s.eventEditBaselines[key];}const progress=Math.max(0,metricValue(s,actualMetric)-base);const r={id,group,title,metric,goal,progress,cash,pistons:Math.min(35,5+Math.floor(careerLevel(s)/2)),fragments:group==="Temporada"?1:0,...extra,...override};if(!override.edited74&&!["Especial","Em breve","Em andamento","Encerrados"].includes(group)){r.pistons=Math.round(Math.min(35,r.pistons)*rewardMultiplier(s));r.cash=Math.round(r.cash*rewardMultiplier(s));}if(r.autoRewards&&!["scheduled","draft"].includes(r.scheduleMode744)&&!id.startsWith("admin-")&&!id.startsWith("launch-stages-")){
 const prior=s.eventInstances743[id];r.start=extra.start??prior?.start??now;const stageTime=(r.stages||[]).reduce((n,t)=>n+(t.duration||0),0);r.end=r.durationHours>0?r.start+r.durationHours*3600000:Math.max(extra.end??prior?.end??r.start+7*DAY,r.start+stageTime);
 if(r.end>=now-7*DAY)s.eventInstances743[id]={id,group,title,metric,goal,extra:{...extra,start:r.start,end:r.end}};
 }return decorate(r);};
 const novice=[["popular","Venda de Populares","popularSales",2],["sales","Mestre de Vendas","sales",3],["revenue","Faturando Alto","revenue",150000]].map(([id,t,m,g])=>make("novice-"+id,"Início",t,m,g,{cash:id==="revenue"?7500:3500,pistons:10,carId:id==="sales"?"v1":null}));
 const career=eventTemplates.slice(0,3).map(t=>{const id="career-"+index+"-"+t.id,plan=s.eventPlans[id];return make(id,"Carreira",t.title,t.metric,plan.goal,{baseline:plan.baseline});});
 const seasonPlan=s.eventPlans[season.id];
 const seasonal=make(season.id,"Temporada","Desafio da temporada","revenue",seasonPlan.goal,{baseline:seasonPlan.baseline,start:Date.UTC(new Date(now-10800000).getUTCFullYear(),Math.floor(new Date(now-10800000).getUTCMonth()/3)*3,1,3),end:season.end,fragments:1});
 const current=s.eventWindow;
 const periodic=make(period.id,"Periódico",period.title,period.metric,current.goal,{start:period.start,end:period.end,baseline:current.baseline,templateId:period.templateId||eventTemplates[Math.floor(now/PERIOD)%eventTemplates.length]?.id});
 const custom=(s.adminEvents||[]).filter(e=>!e.archived&&e.start<=now+7*DAY&&e.end>=now-7*DAY).map(e=>{
  const group=e.end<=now?"Encerrados":e.start>now?"Em breve":"Em andamento",r=make(e.id,group,e.title,e.metric,e.goal,{...e,group,baseline:s.eventBaselines[e.id]});
  if(group==="Em breve")r.progress=0;return r;
 });
 const advanced=Object.entries(s.launchCampaigns||{}).filter(([id,cfg])=>cfg.advanced&&(!cfg.disabled||s.uiRole==="admin")&&(s.uiRole==="admin"||cfg.end>=now-7*DAY)).map(([id,cfg])=>make("launch-stages-"+id,cfg.end<=now?"Encerrados":cfg.start>now?"Em breve":"Em andamento",cfg.title,cfg.metric,cfg.goal,{...cfg,autoRewards:true}));
 const lemans=s.club&&s.lemansUntil?[make("lemans-"+s.lemansUntil,"Especial",LEMANS_DEFAULT.title,LEMANS_DEFAULT.metric,LEMANS_DEFAULT.goal,{...LEMANS_DEFAULT,start:s.lemansUntil-7*DAY,end:s.lemansUntil,templateId:"lemans"})].filter(e=>e.end>=now-7*DAY):[];
 const all=[...lemans,...(s.level<=3?novice:novice.filter(e=>e.autoRewards||!(s.eventClaims||[]).includes(e.id)&&e.progress>=e.goal)),...career,seasonal,periodic,...custom,...advanced].filter(e=>!["scheduled","draft"].includes(e.scheduleMode744));
 // A scheduled override replaces the native rotation with one fixed BRT
 // calendar. Keep the same public ID across edits, and transfer earned claims.
 for(const [source,cfg] of Object.entries(s.eventRewardOverrides||{})){
  if(!["scheduled","draft"].includes(cfg.scheduleMode744))continue;
  const id="scheduled744-"+source;
  const legacy=source==="template-lemans"?"lemans-"+s.lemansUntil:source.startsWith("template-")?Object.keys(s.eventInstances743).find(k=>"template-"+s.eventInstances743[k].extra?.templateId===source):source;
  const p=s.adminEventProgress?.[legacy];
  if(p&&!s.adminEventProgress[id])s.adminEventProgress[id]={...p,schedule744:"legacy"};
  if(legacy&&s.eventClaims?.includes(legacy)&&!s.eventClaims.includes(id))s.eventClaims.push(id);
  if(cfg.scheduleMode744==="draft"||source==="template-lemans"&&!s.club&&s.uiRole!=="admin")continue;
  const start=cfg.scheduledStart744,end=cfg.scheduledEnd744;
  if(!start||!end)continue;
  const group=end<=now?"Encerrados":start>now?"Em breve":"Em andamento";
  if(end<now-7*DAY&&s.uiRole!=="admin")continue;
  const scheduled={...cfg,id,sourceId744:source,start,end,group,autoRewards:true,progress:0};adminProgress(s,scheduled,now,metricValue);all.push(decorate(scheduled));
 }
 const ids=new Set(all.map(e=>e.id));
 for(const [id,x] of Object.entries(s.eventInstances743)){if(x.extra.end<now-7*DAY){delete s.eventInstances743[id];continue;}if(!ids.has(id)&&(!id.startsWith("lemans-")||s.club)&&!["scheduled","draft"].includes(s.eventRewardOverrides?.[id]?.scheduleMode744)&&!(x.extra?.templateId&&["scheduled","draft"].includes(s.eventRewardOverrides?.["template-"+x.extra.templateId]?.scheduleMode744))){const r=make(id,x.group,x.title,x.metric,x.goal,x.extra);if(r.autoRewards&&!["scheduled","draft"].includes(r.scheduleMode744)&&r.end>=now-7*DAY)all.push(r);}}
 return all.filter(e=>!e.disabled74||s.uiRole==="admin");
}
export function updateEventBaselines(s,now=gameNow()){
 if(s.club&&s.clubWelcome&&!s.lemans743Migrated){s.lemans743Migrated=true;s.lemansUntil=now+7*DAY;s.lemansBase=s.sales||0;}
 s.eventClaims??=[];s.eventPlans??={};s.eventBaselines??={};s.eventBaselineMetrics??={};
 const w=eventWindow(now),season=seasonInfo(now),ci=careerIndex(s);
 if(s.eventWindow?.id!==w.id)s.eventWindow={id:w.id,baseline:baseline(s,w.metric),goal:Math.round(w.goal*scale(s))};
 s.eventWindow.goal??=Math.round(w.goal*scale(s));
 const ids=new Set([season.id]);
 s.eventPlans[season.id]??={baseline:baseline(s,"revenue"),goal:500000*scale(s)};
 for(const t of eventTemplates.slice(0,3)){const id="career-"+ci+"-"+t.id;ids.add(id);s.eventPlans[id]??={baseline:ci===0?0:baseline(s,t.metric),goal:careerGoal(s,t,ci)};}
 // Apenas a rodada atual e a temporada atual precisam de metas e baselines.
 for(const id of Object.keys(s.eventPlans))if(!ids.has(id))delete s.eventPlans[id];
 for(const e of s.adminEvents||[])if(e.start<=now&&now<e.end){if(s.eventBaselines[e.id]===undefined||s.eventBaselineMetrics[e.id]&&s.eventBaselineMetrics[e.id]!==e.metric)s.eventBaselines[e.id]=baseline(s,e.metric);s.eventBaselineMetrics[e.id]=e.metric;if(e.autoRewards)adminProgress(s,e,now,metricValue);}
 const edited=[["novice-popular","popularSales"],["novice-sales","sales"],["novice-revenue","revenue"],...eventTemplates.slice(0,3).map(t=>["career-"+ci+"-"+t.id,t.metric]),[season.id,"revenue"],[w.id,w.metric],...(s.lemansUntil>now?[["lemans-"+s.lemansUntil,"sales"]]:[])];
 s.eventEditBaselines??={};const keep=new Set();
 for(const [id,metric] of edited){const change={...(id===w.id?s.eventRewardOverrides?.["template-"+eventTemplates[Math.floor(now/PERIOD)%eventTemplates.length].id]:{}),...s.eventRewardOverrides?.[id]};if(change.metric&&change.metric!==metric){const key=id+":"+change.metric;keep.add(key);s.eventEditBaselines[key]??=baseline(s,change.metric);}}
 for(const key of Object.keys(s.eventEditBaselines))if(!keep.has(key))delete s.eventEditBaselines[key];
 const active=betaEvents(s,now,true);for(const e of active)if(e.autoRewards&&!e.disabled74&&e.start<=now&&now<e.end)adminProgress(s,e,now,metricValue);
 const activeIds=new Set([...active.map(e=>e.id),...(s.adminEvents||[]).filter(e=>e.end>=now-7*DAY).map(e=>e.id)]);
 for(const id of Object.keys(s.eventBaselines))if(!activeIds.has(id)){delete s.eventBaselines[id];delete s.eventBaselineMetrics[id];}
 for(const id of Object.keys(s.adminEventProgress||{}))if(!activeIds.has(id)&&!id.startsWith("scheduled744-"))delete s.adminEventProgress[id];
}
