import {gameNow} from "../../server-clock806.js";
// Global non-refundable shares, 48h, share-seconds weighted dividends.
// Versioned independently: legacy rounds keep their original index contract.
export const SCALE767=100000000, ROUND_SECONDS767=172800,CYCLE_SECONDS767=28800,OFFSET_SECONDS767=10800;
const BASE={log:250000,bank:400000,salvage:150000,auction:350000,workshop:180000,detran:230000};
export const npcVolume767=c=>Math.min(1e12,c.operations*250000);
export const base767=(c,now=gameNow())=>{
 // Integer ratios match Firestore at every rounding boundary (no 0.95 float).
 const v=Number(BigInt(BASE[c.id])*BigInt(SCALE767+Math.min(1e12,c.revenue+npcVolume767(c)))/BigInt(SCALE767));
 return !c.revenue&&now>=((start(c)+CYCLE_SECONDS767)*1000)?Math.floor(v*95/100):v;
};
export const tierPrice767=(c,sold=100-c.available,now=gameNow())=>Math.floor(base767(c,now)*(sold>=80?2.5:sold>=50?1.5:1));
export function orderCost767(c,n,now=gameNow()){let total=0;for(let i=0;i<n;i++)total+=tierPrice767(c,100-c.available+i,now);return total;}
export const pool767=c=>Math.min(c.revenue,tierPrice767(c)*30);
const start=c=>Number.isSafeInteger(c.startAt)?c.startAt/1000:c.round*ROUND_SECONDS767+OFFSET_SECONDS767;
const end=c=>start(c)+ROUND_SECONDS767;
const sec=now=>Math.floor(now/1000);
const cycle=t=>Math.floor((t-OFFSET_SECONDS767)/CYCLE_SECONDS767);
export const pos767=(c,uid)=>c.owners[uid]||{qty:0,held:0,since:start(c),credit:0,name:"",settled:false,gov:-1};
const held=(p,t)=>p.held+p.qty*Math.max(0,t-p.since);
export const div767=(c,p)=>Math.floor(pool767(c)*(held(p,end(c))/(100*ROUND_SECONDS767)));
export const governanceFee767=(c,now=gameNow())=>tierPrice767(c,100-c.available,now)*2;
export function quote767(c,uid,now=gameNow()){
 const p=pos767(c,uid),closed=sec(now)>=end(c),sold=100-c.available,price=tierPrice767(c,100-c.available,now);
 return {version:2,round:c.round,id:c.id,closesAt:end(c)*1000,settled:p.settled,winner:Object.values(c.owners).find(x=>x.qty===100)?.name||"",available:c.available,qty:p.qty,price,basePrice:base767(c,now),npcVolume:npcVolume767(c),pool:pool767(c),dividend:closed&&!p.settled?div767(c,p):0,projectedDividend:!p.settled?Math.floor(pool767(c)*(held(p,Math.min(end(c),sec(now)))/(100*ROUND_SECONDS767))):0,credit:p.credit,minimum:c.minimum,revenue:c.revenue,operations:c.operations,gov:p.gov,governance:p.qty===100?Math.max(0,cycle(sec(now))-p.gov)*governanceFee767(c,now):0,takePrice:Math.floor((price*12+9)/10),owners:Object.entries(c.owners).filter(([id,p])=>id!==uid&&p.qty>0).map(([uid,p])=>({uid,name:p.name,qty:p.qty})),sold};
}
export function trade767(c,uid,s,args,now=gameNow()){
 const t=sec(now),p=pos767(c,uid),q=quote767(c,uid,now),live=t>=start(c)&&t<end(c),op=args.op;
 const name=String(s.name||"Jogador").slice(0,50);
 if(p.settled)throw Error("Posição encerrada.");
 if(op==="close"){
  if(live||t<end(c)||!(p.qty||p.held||p.credit))throw Error("Rodada ainda ativa ou posição inexistente.");
  const dividend=div767(c,p),credit=p.credit;s.cash+=dividend+credit;c.owners[uid]={...p,credit:0,settled:true};return {cash:dividend+credit,dividend,qty:p.qty,closed:true};
 }
 if(!live)throw Error("A rodada encerrou.");
 if(op==="claim"){
  if(!p.credit)throw Error("Nenhum crédito de tomada disponível; dividendos no encerramento.");
  s.cash+=p.credit;c.owners[uid]={...p,credit:0};return {cash:p.credit,qty:p.qty};
 }
 if(op==="governance"){
  if(p.qty!==100||!q.governance||s.cash<q.governance)throw Error("Taxa indisponível ou caixa insuficiente.");
  s.cash-=q.governance;c.owners[uid]={...p,gov:cycle(t)};return {cost:q.governance,qty:p.qty};
 }
 if(op!=="buy"&&op!=="take")throw Error("Operação inválida.");
 const taking=op==="take",n=taking?1:Number(args.quantity),target=taking?c.owners[args.target]:null;
 if(!Number.isSafeInteger(n)||n<1||(!taking&&n>c.available)||taking&&(c.available!==0||!target||args.target===uid||target.qty<1)||p.qty+n>100)throw Error("Participação indisponível.");
 const cost=taking?q.takePrice:orderCost767(c,n,now),governance=p.qty+n===100?governanceFee767({...c,available:taking?0:c.available-n},now):0;
 if(!Number.isSafeInteger(cost+governance)||s.cash<cost+governance)throw Error("Caixa insuficiente.");
 s.cash-=cost+governance;
 if(taking){c.owners[args.target]={...target,qty:target.qty-1,held:held(target,t),since:t,credit:target.credit+Math.floor(cost*9/10)};}else c.available-=n;
 c.owners[uid]={...p,qty:p.qty+n,held:held(p,t),since:t,name,gov:p.qty+n===100?cycle(t):p.gov};
 c.lastTrade={at:t,target:taking?args.target:""};
 return {cost,governance,qty:p.qty+n,burn:taking?cost-Math.floor(cost*9/10):cost};
}
export const fullBenefits767=(q,now)=>q?.version!==2||q.qty!==100||q.gov>=cycle(sec(now));
