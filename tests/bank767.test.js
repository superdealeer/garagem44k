import {lotteryHeadline767} from "../src/systems/bank/lottery-ui.js";
import test from "node:test";
import assert from "node:assert/strict";
import {newCompany762,round762,roundStart762,tradeCompany762,exchangeQuote762,discount762,bankRate767,bankExtraParts767,ownership762,logSeats767,logDuration767} from "../src/exchange762.js";
import {orderCost767,pool767,governanceFee767} from "../src/systems/bank/exchange767.js";
import {newDraw767,drawWindow767,drawById767,lotteryBuy767,resolveDraw767,lotteryClaim767,lotteryPool767,day767,numbers767} from "../src/systems/bank/lottery767.js";
import {empirePage} from "../src/empire-ui.js";
import {newGame} from "../src/engine.js";
const round=round762(Date.UTC(2027,0,5,12)),start=roundStart762(round),end=start+172800000;
const player=(name="A")=>({name,cash:1e9});
test("faixas de escassez são aplicadas dentro de uma compra em lote, pool limitado à arrecadação",()=>{
 const c=newCompany762("log",round,2);assert.equal(orderCost767(c,100,start),36250000);
 c.revenue=1000000;assert.equal(pool767(c),1000000);
 const a=player(),before=a.cash;const r=tradeCompany762(c,"a",a,{op:"buy",quantity:100},start+1000);
 assert.equal(c.available,0);assert.equal(before-a.cash,r.cost+r.governance);assert.equal(r.governance,governanceFee767(c,start+1000));
 assert.equal(exchangeQuote762(c,"a",a,start+2000).dividend,0);
});
test("dividendo ponderado pelo tempo e tomada com 10% de queima e crédito único",()=>{
 const c=newCompany762("bank",round,2),a=player(),b=player("B");
 tradeCompany762(c,"a",a,{op:"buy",quantity:100},start);c.revenue=10000000;
 const r=tradeCompany762(c,"b",b,{op:"take",target:"a"},start+86400000);
 assert.equal(c.owners.a.qty,99);assert.equal(c.owners.b.qty,1);assert.equal(c.available,0);
 const credit=c.owners.a.credit;assert.equal(credit,Math.floor(r.cost*.9));assert.equal(r.cost-credit,r.burn);
 const cash=a.cash;tradeCompany762(c,"a",a,{op:"claim"},start+86400001);assert.equal(a.cash,cash+credit);assert.throws(()=>tradeCompany762(c,"a",a,{op:"claim"},start+86400002));
 const dividends=exchangeQuote762(c,"a",a,end).dividend+exchangeQuote762(c,"b",b,end).dividend;assert(dividends<=pool767(c));assert.equal(exchangeQuote762(c,"b",b,end).dividend,Math.floor(pool767(c)*.005));
 tradeCompany762(c,"b",b,{op:"close"},end);assert.throws(()=>tradeCompany762(c,"b",b,{op:"close"},end));
});
test("benefícios por marcos, taxa de governança vencida suspende controle",()=>{
 const c=newCompany762("bank",round,2),s=player();tradeCompany762(c,"a",s,{op:"buy",quantity:100},start+1000);s.market762View={bank:exchangeQuote762(c,"a",s,start+1000),log:{round,qty:50}};
 assert.equal(discount762(s,"bank",start+1000),.3);assert.equal(bankRate767(s,.12,start+1000),.09);assert.equal(bankExtraParts767(s,start+1000),1);
 assert.equal(logSeats767(s,start+1000),1);assert.equal(logDuration767(s,start+1000),.8);assert.equal(discount762(s,"log",start+1000),.3);
 assert.equal(ownership762(s,"bank",start+28801000),99);
 tradeCompany762(c,"a",s,{op:"governance"},start+28801000);s.market762View.bank=exchangeQuote762(c,"a",s,start+28801000);assert.equal(ownership762(s,"bank",start+28801000),100);
});
test("horários BRT e cinco bilhetes por conta, compra gratuita única",()=>{
 const now=Date.UTC(2027,0,5,10),s=player();s.market762View={bank:{round:round762(now),qty:100}};
 assert.equal(new Date(drawWindow767("cash",now).end).getUTCHours(),11);assert.equal(new Date(drawWindow767("auction",now).end).getUTCHours(),15);assert.equal(new Date(drawWindow767("vehicle",now).end).getUTCHours(),23);
 const w=drawWindow767("cash",now),d=newDraw767(w);assert.deepEqual(drawById767(w.id),w);
 lotteryBuy767(d,s,"a",true,now,()=>123);assert.throws(()=>lotteryBuy767(d,s,"a",true,now,()=>3));
 for(let i=0;i<4;i++)lotteryBuy767(d,s,"a",false,now,()=>20+i);
 assert.equal(d.sold,5);assert.equal(d.paid,200000);assert.equal(lotteryPool767(d),5140000);
 assert.throws(()=>lotteryBuy767(d,s,"a",false,now));
 assert.deepEqual(numbers767(0),[1,2,3,4]);assert.deepEqual(numbers767(27404),[27,28,29,30]);
 const v=newDraw767(drawWindow767("vehicle",now));assert.throws(()=>lotteryBuy767(v,s,"a",false,now),/venda/);s.lastSaleDay767=day767(now);s.salesOnDay767=1;lotteryBuy767(v,s,"a",false,now,()=>2);
});
test("jackpot acumula sem vencedor, resgate único e crédito da taxa",()=>{
 const now=Date.UTC(2027,0,5,10),w=drawWindow767("cash",now),d=newDraw767(w),s=player();
 lotteryBuy767(d,s,"a",false,now,()=>1);
 resolveDraw767(d,w.end,{random:()=>2}); // NPC numbers and result coincide -> NPC wins
 assert(d.npc);assert.equal(d.prize,5035000);
 const empty=newDraw767(w,5000000);resolveDraw767(empty,w.end,{random:()=>0});assert.equal(empty.rollover,10000000);
 const won=newDraw767(w);lotteryBuy767(won,s,"a",false,now,()=>0);let calls=0;resolveDraw767(won,w.end,{random:()=>++calls<=30?1:0});assert.equal(won.winner,"a");const before=s.cash;lotteryClaim767(won,s,"a",()=>{},w.end);assert.equal(s.cash,before+won.prize);assert.throws(()=>lotteryClaim767(won,s,"a",()=>{},w.end));
});
test("Banco renderiza abas independentes e lista contas só em visão geral/contas",()=>{
 const s=newGame("Garagem");s.tutorialComplete=true;s.ownerUid="a";s.level=50;s.uiRole="admin";
 for(const tab of ["overview","bills","exchange","credit","lottery","insurance"]){const html=empirePage(s,"bank",[],{uid:"a"},tab,{});assert(!html.includes("bank-tabs767"));if(tab==="credit"){assert(html.includes("Crédito de emergência"));assert(html.includes("Financiar ampliação da garagem"));assert(html.includes("Financiamentos de clientes"));}assert.equal(html.includes('Total lançado'),["overview","bills"].includes(tab));assert.equal(html.includes("Sorteio de Caixa / Pistões"),tab==="lottery");}
});

test("benefícios são neutros antes do carregamento de uma conta",()=>{
 assert.equal(ownership762(null,"bank"),0);assert.equal(discount762(null,"bank"),0);assert.equal(logSeats767(null),0);assert.equal(bankExtraParts767(null),0);
});

test("notícia do jackpot informa horário do próprio sorteio e fundo real dos leilões",()=>{
 const now=Date.parse("2027-01-05T11:30:00-03:00");
 const world={lastLottery767:{id:"cash-previous",type:"cash",rollover:6000000},lotteryAuctionFund767:1234567};
 const result=lotteryHeadline767(world,now,{},true);assert.match(result.title,/ACUMULOU/);assert.match(result.description,/16:00/);assert.match(result.description,/11\.000\.000/);
 const next=lotteryHeadline767(world,now);assert.match(next.description,/12:00/);assert.match(next.description,/1\.234\.567/);
});
