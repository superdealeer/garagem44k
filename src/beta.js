import { cars, getItem, divisions, leagueNames } from "./catalog.js";
import { activeVIP, DAY } from "./season.js";
export const dayKey=(now=Date.now())=>new Date(now-3*3600000).toISOString().slice(0,10);
export const dailyLimit=s=>activeVIP(s)?100:50;
export function refreshLimits(s,now=Date.now()){
 if(s.vip&&!s.vipUntil)s.vipUntil=now+30*DAY; // migração única de VIP legado
 s.vip=activeVIP(s,now);s.dailyPurchases??=0;s.defaults??=0;s.defaultLoss??=0;s.ipvaTokens??=0;s.superTokens??=0;s.megaphones??=5;
 s.dailyRevenue??=0;s.dailyProfit??=0;s.dailyDefaults??=0;s.dailyDefaultLoss??=0;s.league??=0;s.leaguePeriod??=dayKey(now);s.periodBase??={sales:0,revenue:0,profit:0,purchases:0,defaults:0,popularSales:0};
 if(s.limitDay!==dayKey(now)){if(s.limitDay)s.previousRound={day:s.limitDay,league:s.league||0,score:rankingScore({sales:s.dailySales,revenue:s.dailyRevenue,profit:s.dailyProfit,defaults:s.dailyDefaults,defaultLoss:s.dailyDefaultLoss})};s.limitDay=dayKey(now);s.dailyPurchases=0;s.dailySales=0;s.dailyRevenue=0;s.dailyProfit=0;s.dailyDefaults=0;s.dailyDefaultLoss=0;}
}
export function ensureQuota(s,type){refreshLimits(s);const count=type==="sale"?s.dailySales+(s.auctions||[]).filter(a=>!a.settled&&a.seller==="player").length:s.dailyPurchases+(s.auctions||[]).filter(a=>!a.settled&&a.leader==="player").length;const pending=(s.sharedReservations||[]).filter(r=>type==="sale"?["listing","offerVehicle"].includes(r.kind):["offerCash","bid"].includes(r.kind)).length;if(count+pending>=dailyLimit(s))throw Error("Limite diário de "+dailyLimit(s)+" "+(type==="sale"?"vendas":"compras")+" atingido.");}
export function noteBuy(s){s.dailyPurchases=(s.dailyPurchases||0)+1;}
export function noteSale(s,received,cost,loss=0){s.dailyRevenue=(s.dailyRevenue||0)+received;s.dailyProfit=(s.dailyProfit||0)+received-cost;if(loss>0){s.defaults=(s.defaults||0)+1;s.defaultLoss=(s.defaultLoss||0)+loss;s.dailyDefaults=(s.dailyDefaults||0)+1;s.dailyDefaultLoss=(s.dailyDefaultLoss||0)+loss;}}
export function rankingScore(p){return Math.max(0,Math.round((p.sales||0)*120+(p.revenue||0)/1000+(p.profit||0)/500-(p.defaults||0)*200-(p.defaultLoss||0)/500));}
export function publicSummary(s,uid,now=Date.now()){return {uid,name:s.name,league:s.league||0,sales:s.sales,revenue:s.revenue,profit:s.profit,defaults:s.defaults||0,defaultLoss:s.defaultLoss||0,score:rankingScore(s),roundScore:rankingScore({sales:s.dailySales,revenue:s.dailyRevenue,profit:s.dailyProfit,defaults:s.dailyDefaults,defaultLoss:s.dailyDefaultLoss}),wealth:s.cash+s.inventory.reduce((a,u)=>a+(getItem(u.modelId)?.price||0)*u.condition/100,0)+s.collection.reduce((a,u)=>a+(getItem(u.modelId)?.price||0),0)+(s.sharedReservations||[]).reduce((n,r)=>n+(r.vehicle?(getItem(r.vehicle.modelId)?.price||0)*r.vehicle.condition/100:r.price||0),0),roundDay:s.limitDay||dayKey(now),previousRound:s.previousRound||null,updated:now};}
export function leagueRivals(now=Date.now()) {
 const day=Math.floor((now-3*3600000)/DAY), elapsed=((now-3*3600000)%DAY)/DAY;
 return leagueNames.map((r,i)=>{const jitter=((i*71+day*31)%97)/97;const sales=Math.floor(elapsed*(5+r.league*7+jitter*10));const revenue=sales*(45000+r.league*220000)*(0.7+jitter);const profit=Math.round(revenue*(.06+jitter*.12));const defaults=Math.floor(sales*.025*jitter);const x={id:r.id,uid:r.id,name:r.name.split(" ")[1]+" Motors · "+r.name.split(" ")[0],owner:r.name,league:r.league,sales,revenue:Math.round(revenue),profit,defaults,wealth:Math.round((r.league+1)*500000+revenue*.4),style:["prudente","agressivo","premium","econômico","urgente"][i%5],virtual:true};x.score=rankingScore(x);x.roundScore=x.score;return x;});
}
export function leagueCuts(all) {
 const result={}; for(let l=0;l<divisions.length;l++){const group=all.filter(p=>p.league===l).sort((a,b)=>b.roundScore-a.roundScore||b.score-a.score||String(a.uid).localeCompare(String(b.uid)));for(const [i,p] of group.entries())if(!p.virtual)result[p.uid]=i<5&&l<divisions.length-1?l+1:i>=group.length-5&&i>=5&&l>0?l-1:l;}return result;
}
export const PERIOD=7200000;
export const eventTemplates=[
 ["popular","Venda de Populares","popularSales",3],["sales","Mestre de Vendas","sales",5],["revenue","Faturando Alto","revenue",100000],["profit","Margem de Ouro","profit",15000],["purchases","Garagem Renovada","purchases",3],["luxury","Exposição Premium","luxury",2],["stock","Showroom Completo","stock",5],["classics","Semana dos Clássicos","classics",2],["collection","Colecionador","collection",2],["clean","Crédito de Confiança","safeSales",4],
].map(([id,title,metric,goal])=>({id,title,metric,goal}));
export const metricValue=(s,metric)=>metric==="stock"?s.inventory.length:metric==="luxury"?s.inventory.filter(u=>["Luxo","CarPass","VIP","Esportivos"].includes(getItem(u.modelId)?.category)).length:metric==="classics"?s.inventory.filter(u=>getItem(u.modelId)?.category==="Clássicos").length:metric==="collection"?s.collection.length:metric==="safeSales"?Math.max(0,s.sales-(s.defaults||0)):(s[metric]||0);
export function eventWindow(now=Date.now()){const slot=Math.floor(now/PERIOD),start=slot*PERIOD,t=eventTemplates[slot%eventTemplates.length];return {...t,id:"period-"+slot,group:"Periódico",start,end:start+PERIOD};}
function scale(s){return Math.max(1,Math.min(30,s.level||1,Math.ceil(Math.log10(Math.max(1,s.cash)/100000+1)*5)));}
export function betaEvents(s,now=Date.now()){
 const factor=scale(s),period=eventWindow(now),quarter=Math.floor(new Date(now).getUTCMonth()/3),year=new Date(now).getUTCFullYear();
 const careerIndex=Math.floor((s.eventClaims||[]).filter(x=>x.startsWith("career-")).length/3);
 const make=(id,group,title,metric,goal,extra={})=>{const progress=Math.max(0,metricValue(s,metric)-(extra.baseline||0));const cash=Math.max(2500,Math.round((goal*(metric==="revenue"?.035:metric==="profit"?.12:1800))*factor));return {id,group,title,metric,goal,progress,cash,pistons:250*factor,fragments:group==="Temporada"?1:0,...extra};};
 const novice=[["popular","Venda de Populares","popularSales",2],["sales","Mestre de Vendas","sales",3],["revenue","Faturando Alto","revenue",150000]].map(([id,t,m,g])=>make("novice-"+id,"Início",t,m,g,{carId:id==="sales"?"v1":null}));
 const career=eventTemplates.slice(0,3).map(t=>make("career-"+careerIndex+"-"+t.id,"Carreira",t.title,t.metric,Math.round(t.goal*factor*(careerIndex+1))));
 const season=make("season-"+year+"-"+quarter,"Temporada","Desafio da temporada","revenue",500000*factor,{end:Date.UTC(year,quarter*3+3,1,3),fragments:3});
 const current=s.eventWindow?.id===period.id?s.eventWindow:null;
 const periodic=make(period.id,"Periódico",period.title,period.metric,Math.round(period.goal*factor),{start:period.start,end:period.end,baseline:current?.baseline??metricValue(s,period.metric)});
 const custom=(s.adminEvents||[]).filter(e=>e.start<=now&&now<e.end).map(e=>make(e.id,"Especial",e.title,e.metric,e.goal,{cash:e.cash,pistons:e.pistons,fragments:e.fragments,carId:e.carId||null,start:e.start,end:e.end,baseline:s.eventBaselines?.[e.id]??metricValue(s,e.metric)}));
 return [...(s.level<=3?novice:novice.filter(e=>!s.eventClaims.includes(e.id)&&e.progress>=e.goal)),...career,season,periodic,...custom];
}
export function updateEventBaselines(s,now=Date.now()){
 const w=eventWindow(now);if(s.eventWindow?.id!==w.id)s.eventWindow={id:w.id,baseline:["stock","collection","luxury","classics"].includes(w.metric)?0:metricValue(s,w.metric)};
 s.eventBaselines??={};for(const e of s.adminEvents||[])if(e.start<=now&&now<e.end&&s.eventBaselines[e.id]===undefined)s.eventBaselines[e.id]=["stock","collection","luxury","classics"].includes(e.metric)?0:metricValue(s,e.metric);
}
