import test from "node:test";
import assert from "node:assert/strict";
import {newCompany762,exchangeQuote762,round762,tradeCompany762,companyIds762} from "../src/exchange762.js";
import {exchangePanel762} from "../src/systems/bank/exchange-ui.js";
import {lotteryNoticeAllowed768,lotteryNoticeDecision768,lotteryNoticeData768,lotteryNoticeMarkup768} from "../src/systems/bank/lottery-notice.js";
import {drawWindow767,newDraw767,lotteryPool767} from "../src/systems/bank/lottery767.js";
import {getItem} from "../src/catalog.js";
const now=Date.parse("2027-01-05T17:30:00-03:00");
test("Bolsa: sete emblemas, cota e disponibilidade reais, comandos de negociação intactos",()=>{
 const round=round762(now),s={uiRole:"admin",cash:1e9,market762Round:round,market762View:{}};
 for(const id of companyIds762){const c=newCompany762(id,round,2);if(id==="bank")tradeCompany762(c,"a",s,{op:"buy",quantity:34},now);s.market762View[id]=exchangeQuote762(c,"a",s,now);}
 const html=exchangePanel762(s,20,now);
 assert.equal((html.match(/class="exchange-emblem768"/g)||[]).length,7);
 assert.match(html,/Sua cota: <b>34%/);
 assert.match(html,/34 por cento/);
 assert.match(html,/data-empire-op="marketBuy762"/);
 assert.match(html,/data-share-total766/);
 assert.match(html,/exchange-valuation768/);
 assert.match(html,/Participações ativas/);
});
test("Aviso do veículo usa o mesmo modelo e inventário de imagens do sorteio verdadeiro",()=>{
 const w=drawWindow767("vehicle",now),d=newDraw767(w);
 const data=lotteryNoticeData768({lottery767View:{[d.id]:d}}, {},now);
 assert.equal(data.type,"vehicle");
 assert.equal(data.car.id,d.prizeCarId);
 assert.equal(data.car.price,getItem(d.prizeCarId).price);
 assert.equal(data.title,"Novo sorteio disponível");
 assert.match(data.schedule,/20h00 BRT/);
 const html=lotteryNoticeMarkup768(data,now);
 assert.match(html,/data-model-image=/);
 assert.match(html,/data-action="lottery-notice-dismiss"/);
 assert.match(html,/data-action="lottery-notice-open"/);
 assert.match(html,/1 venda realizada no dia/);
 assert.match(html,/data-countdown=/);
});
test("Aviso de acumulação utiliza prêmio real, horário e próprio tipo; valor não inventado",()=>{
 const w=drawWindow767("cash",now),d=newDraw767(w,6000000);
 d.paid=100000;
 const world={lastLottery767:{id:"cash-anterior",type:"cash",rollover:6000000}};
 const data=lotteryNoticeData768({lottery767View:{[d.id]:d}},world,now,"result");
 assert.equal(data.title,"Acumulou!");assert.equal(data.amount,lotteryPool767(d));assert.match(data.schedule,/00h00 BRT/);
 assert.match(lotteryNoticeMarkup768(data,now),/jackpot768/);
 const pending=lotteryNoticeData768({lottery767Heads:{cash:"prior"},lottery767View:{prior:{status:"open",end:now-100}}},world,now,"result");
 assert.equal(pending.pending,true);assert.equal(pending.confirmed,false);
});
test("Avisos não interrompem negociação, modal, swipe ou edição; intervalo e deduplicação",()=>{
 const safe={uid:"player",stage:"game",complete:true,page:"market"};
 assert(lotteryNoticeAllowed768(safe));
 for(const v of [{page:"sales"},{page:"chat"},{modal:true},{swipe:true},{negotiating:true},{editing:true},{busy:true},{pointer:true},{hidden:true},{lotteryPage:true},{blocked:true},{complete:false},{menu:true}])assert(!lotteryNoticeAllowed768({...safe,...v}),JSON.stringify(v));
 const first=lotteryNoticeDecision768({}, {},now);
 const state={...first,at:now};
 assert.equal(lotteryNoticeDecision768(state,{},now+1000),null);
 assert.equal(lotteryNoticeDecision768(state,{},now+120000),null);
 const result=lotteryNoticeDecision768(state,{lastLottery767:{id:"cash-1",type:"cash"}},now+120000);
 assert.equal(result.kind,"result");
 assert.equal(lotteryNoticeDecision768({...result,at:now+120000},{lastLottery767:{id:"cash-1",type:"cash"}},now+130000),null);
});
