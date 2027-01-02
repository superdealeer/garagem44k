import {gameNow} from "../../server-clock806.js";
import {quote767,trade767,fullBenefits767} from "./exchange767.js";
import {countOperation763} from "../../event-counters763.js";
// Global issuance: 100 indivisible percentage points per company. Never import
// simulated legacy shares into this ledger. Company documents are authoritative.
export const COMPANIES762=Object.freeze({log:{name:"44K Log",base:250000},bank:{name:"Banco Central",base:400000},salvage:{name:"Ferro-velho",base:150000},auction:{name:"Casa de Leilões",base:350000},workshop:{name:"Oficina e Estética",base:180000},detran:{name:"Detran",base:230000},garage:{name:"Garagem 44K",base:250000000}});
export const companyIds762=Object.keys(COMPANIES762);
// Fixed 48-hour rounds, midnight in Brasília (UTC-03). No principal refund.
export const ROUND_MS762=48*3600000;
const validClock769=c=>Number.isSafeInteger(c?.round)&&Number.isSafeInteger(c?.startAt);
export const round762=(now=gameNow(),clock)=>validClock769(clock)&&now>=clock.startAt?clock.round+Math.floor((now-clock.startAt)/ROUND_MS762):Math.floor((now-3*3600000)/ROUND_MS762);
export const roundStart762=(round,clock)=>validClock769(clock)&&round>=clock.round?clock.startAt+(round-clock.round)*ROUND_MS762:round*ROUND_MS762+3*3600000;
export const companyStart769=c=>Number.isSafeInteger(c.startAt)?c.startAt:roundStart762(c.round);
export function advanceEmptyRound769(clock,companies,expected,now=gameNow()){
 const round=round762(now,clock);if(Number(expected)!==round)throw Error("A rodada mudou; atualize antes de confirmar.");
 if(companies.some(c=>c&&(c.available!==100||Object.keys(c.owners||{}).length)))throw Error("Existem participações ou créditos na rodada. Não será encerrada antecipadamente.");
 return {round:round+1,startAt:Math.floor(now/1000)*1000};
}
export const companyKey762=(id,round=round762())=>round+"-"+id;
export const newCompany762=(id,round=round762(),version=1,clock)=>({id,round,...(validClock769(clock)&&round>=clock.round?{startAt:roundStart762(round,clock)}:{}),available:100,owners:{},revenue:0,operations:0,minimum:250000000,...(version===2&&id!=="garage"?{version:2,lastTrade:{at:Math.floor(roundStart762(round,clock)/1000),target:""}}:{})});
export const position762=(company,uid)=>company?.owners?.[uid]||{qty:0,index:0,lastRevenue:0,name:"",settled:false};
export const dividendIndex762=c=>Math.floor(c.revenue/500);
export function sharePrice762(c,s){return c.id==="garage"?Math.floor((s.revenue||0)*8/10):COMPANIES762[c.id].base+(100-c.available)*1000+Math.floor(c.revenue/100000);}
export function exchangeQuote762(c,uid,s,now=gameNow()){if(c.version===2)return quote767(c,uid,now);const p=position762(c,uid);return {round:c.round,id:c.id,closesAt:companyStart769(c)+ROUND_MS762,settled:!!p.settled,winner:Object.values(c.owners).find(x=>x.qty===100)?.name||"",available:c.available,qty:p.qty,price:sharePrice762(c,s),dividend:c.id==="garage"?0:Math.max(0,(dividendIndex762(c)-p.index)*p.qty),minimum:c.minimum,lastRevenue:p.lastRevenue,revenue:c.revenue,operations:c.operations};}
export function tradeCompany762(c,uid,s,args,now=gameNow()){
 if(!c||!COMPANIES762[c.id]||!uid)throw Error("Empresa indisponível.");
 if(c.version===2){const r=trade767(c,uid,s,args,now);if(r.dividend)countOperation763(s,"dividends763",r.dividend,{company:c.id});if(["buy","take"].includes(args.op))countOperation763(s,"sharesBought763",args.op==="take"?1:Number(args.quantity),{company:c.id});return r;}
 const p=position762(c,uid),q=exchangeQuote762(c,uid,s),revenue=s.revenue||0;
 if(args.op==="close"){
  if(now<companyStart769(c)+ROUND_MS762||!p.qty||p.settled)throw Error("Rodada ainda ativa ou encerramento já resgatado.");
  s.cash+=q.dividend;countOperation763(s,"dividends763",q.dividend,{company:c.id});c.owners[uid]={...p,index:dividendIndex762(c),settled:true};return {cash:q.dividend,qty:p.qty,closed:true};
 }
 if(now<companyStart769(c)||now>=companyStart769(c)+ROUND_MS762)throw Error("A rodada encerrou. Atualize as cotações.");
 if(args.op==="claim"){
  if(!q.dividend)throw Error("Não há dividendos disponíveis.");
  s.cash+=q.dividend;countOperation763(s,"dividends763",q.dividend,{company:c.id});c.owners[uid]={...p,index:dividendIndex762(c)};return {cash:q.dividend,qty:p.qty};
 }
 const n=Number(args.quantity);
 if(args.op!=="buy"||!Number.isSafeInteger(n)||n<1||n>c.available)throw Error("Participação indisponível.");
 if(c.id==="garage"&&(n!==1||q.price<c.minimum||p.lastRevenue&&revenue*10<p.lastRevenue*11))throw Error("Exigências de faturamento ou preço mínimo não atingidas.");
 const cost=q.price*n;if(!Number.isSafeInteger(cost)||s.cash<cost)throw Error("Caixa insuficiente.");
 // Pay accrued dividends before changing the quantity; no retroactive returns.
 s.cash+=q.dividend-cost;countOperation763(s,"dividends763",q.dividend,{company:c.id});countOperation763(s,"sharesBought763",n,{company:c.id});c.available-=n;c.owners[uid]={qty:p.qty+n,index:dividendIndex762(c),lastRevenue:c.id==="garage"?revenue:0,name:String(s.name||"Jogador").slice(0,50),settled:false};
 if(c.id==="garage")c.minimum=Math.floor((c.minimum*13+9)/10);
 return {cost,dividend:q.dividend,qty:p.qty+n};
}
export function noteService762(s,id,amount,now=gameNow()){if(!COMPANIES762[id]||id==="garage"||!Number.isSafeInteger(amount)||amount<=0)return;const round=round762(now,s.marketClock769);if(s.serviceRound762!==round){s.serviceRound762=round;s.serviceTotals762={};}const a=s.serviceTotals762??={};a[id]=Math.min(1e12,(a[id]||0)+amount);}
export const ownership762=(s,id,now=gameNow())=>s?.market762View?.[id]?.round===round762(now,s?.marketClock769)?Math.max(0,Math.min(fullBenefits767(s.market762View[id],now)?100:99,Number(s.market762View[id].qty)||0)):0;
export const discount762=(s,id,now=gameNow())=>{const n=ownership762(s,id,now);if(id==="bank")return n===100?.30:n>=67?.20:n>=34?.10:0;if(id==="detran")return n===100?.8:n>=75?.75:n>=25?.5:0;if(["log","workshop","salvage"].includes(id))return n===100?.5:n>=50?.30:n>=25?.15:0;return n===100?.5:Math.floor(n/10)*.025;};
export const garageDiscount762=(s,car)=>{const n=ownership762(s,"garage");return ["VIP","CarPass","Fragmentos"].includes(car.category)?(n>=50?.025:0):Math.floor(Math.min(n,50)/5)*.025;};

// A discount reduces the amount actually paid without leaving an outstanding balance.
export const bankPayment762=(s,amount,now=gameNow())=>Math.max(0,Math.round(amount*(1-discount762(s,"bank",now))));

export const bankRate767=(s,rate,now=gameNow())=>rate*(ownership762(s,"bank",now)>=67?.75:1);
export const bankExtraParts767=(s,now=gameNow())=>ownership762(s,"bank",now)>=34?1:0;
export const logSeats767=(s,now=gameNow())=>ownership762(s,"log",now)===100?3:ownership762(s,"log",now)>=25?1:0;
export const logDuration767=(s,now=gameNow())=>ownership762(s,"log",now)>=50?.8:1;
export const workshopTime767=(s,now=gameNow())=>ownership762(s,"workshop",now)>=50?.75:1;
export const salvageTime767=(s,now=gameNow())=>ownership762(s,"salvage",now)>=50?.8:1;
