import {gameNow} from "../../server-clock806.js";
import {bankRate767,bankExtraParts767} from "../../exchange762.js";
import {countOperation763} from "../../event-counters763.js";
import {careerLevel,reputation} from "../../progression.js";
const CYCLE=12*3600000;
export function dealerTerms762(s){const level=careerLevel(s),rep=reputation(s);return {allowed:level>=5&&rep>=20&&!s.empire?.debt,maxParts:(level>=100?24:level>=70?18:level>=50?12:level>=30?9:level>=15?6:3)+bankExtraParts767(s),down:level>=70?.2:level>=30?.3:.5,rate:bankRate767(s,Math.max(.06,.28-level*.0018-rep*.0004))};}
export function dealerFinanceQuote762(s,total,parts){
 const t=dealerTerms762(s),n=Number(parts);if(!t.allowed||!Number.isSafeInteger(n)||n<1||n>t.maxParts)throw Error("Financiamento indisponível nesse nível/reputação.");
 if((s.empire?.loans||[]).length>=8)throw Error("Limite de financiamentos ativos.");
 const entry=Math.ceil(total*t.down),principal=total-entry,remaining=Math.ceil(principal*(1+t.rate));return {entry,principal,remaining,installment:Math.ceil(remaining/n),count:n,rate:t.rate};
}
export function dealerLoan762(s,q,now=gameNow(),meta={}){
 if(!q||!q.principal)return;
 if(q.remaining<q.principal||s.empire?.debt||(s.empire?.loans||[]).length>=8)throw Error("Crédito indisponível.");
 (s.empire??={}).loans??=[];s.empire.loans.push({id:globalThis.crypto?.randomUUID?.()||String(Math.random()),initial:q.principal,remaining:q.remaining,installment:q.installment,count:q.count,next:now+CYCLE,vehicleCredit762:true});countOperation763(s,"dealerFinanceCount763",1,meta);countOperation763(s,"dealerFinanceVolume763",q.principal,meta);
}
