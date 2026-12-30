import test from "node:test";
import assert from "node:assert/strict";
import {newCompany762,tradeCompany762,exchangeQuote762,discount762,garageDiscount762,round762,roundStart762,ownership762,companyKey762} from "../src/exchange762.js";
import {advanceDetran762,detranAuctionEligible762,detranBlocked762,detranCommand762,poundCost762} from "../src/detran762.js";
import {staffContract762,accrueStaff762,staffEfficiency,settleStaff762,staffSlotLimit762} from "../src/staff-management.js";
import {dealerTerms762,dealerFinanceQuote762,dealerLoan762} from "../src/dealer-credit762.js";
import {cars} from "../src/catalog.js";
import {newGame,buyBatch762} from "../src/engine.js";
import {empireState} from "../src/empire.js";
import {eventOnly} from "../src/admin-events.js";
const now=Date.parse("2026-12-30T12:00:00Z"),H=3600000;
test("Bolsa: 100 participações globais, rendimentos apenas do período de posse e resgate único",()=>{
 const c=newCompany762("log"),a={cash:1e9},b={cash:1e9};
 tradeCompany762(c,"a",a,{op:"buy",quantity:99});c.revenue=500000;
 tradeCompany762(c,"b",b,{op:"buy",quantity:1});
 assert.equal(c.available,0);assert.equal(exchangeQuote762(c,"b",b).dividend,0);
 assert.throws(()=>tradeCompany762(c,"b",b,{op:"buy",quantity:1}),/indisponível/);
 const prev=a.cash;tradeCompany762(c,"a",a,{op:"claim"});assert.equal(a.cash-prev,99000);
 assert.throws(()=>tradeCompany762(c,"a",a,{op:"claim"}),/Não há/);
 c.revenue+=500;assert.equal(exchangeQuote762(c,"b",b).dividend,1);
});
test("Garagem 44K: preço de 80% da receita, piso global e aumento de 10% do faturamento",()=>{
 const c=newCompany762("garage"),s={cash:1e12,revenue:400e6};
 tradeCompany762(c,"a",s,{op:"buy",quantity:1});assert.equal(c.minimum,325e6);
 s.revenue=410e6;assert.throws(()=>tradeCompany762(c,"a",s,{op:"buy",quantity:1}),/Exigências/);
 s.revenue=440e6;tradeCompany762(c,"a",s,{op:"buy",quantity:1});assert.equal(c.minimum,422500000);
 const benefits={market762View:{garage:{qty:50,round:round762()},detran:{qty:75,round:round762()}}};
 assert.equal(garageDiscount762(benefits,{category:"Mercado"}),.25);
 assert.equal(garageDiscount762(benefits,{category:"VIP"}),.025);
 assert.equal(discount762(benefits,"detran"),.75);
});
test("Detran: migração não paralisa estoque existente, novo exemplar requer documentos, três parcelas e prazo de apreensão",()=>{
 const s=newGame("Teste");s.ownerUid="a";s.tutorialComplete=true;s.cash=1e12;empireState(s,now);
 advanceDetran762(s,now);assert(!detranBlocked762(s.inventory[0]));
 const c=cars.find(c=>!eventOnly(c)&&c.category==="Mercado")||cars.find(c=>c.id==="v1");
 const u={id:"new",modelId:c.id,cost:c.price,dossier72:{origin:"Fornecedor"}};
 s.inventory.push(u);advanceDetran762(s,now);assert(detranBlocked762(u));assert.equal(u.detran762.steps,4);
 for(let i=0;i<4;i++){detranCommand762(s,{op:"detranStep762",id:u.id},now+i*H);advanceDetran762(s,now+(i+1)*H);}
 assert(!detranBlocked762(u));advanceDetran762(s,now+36*H);assert(u.detran762.noticeAt);assert(!u.detran762.poundAt);
 advanceDetran762(s,now+49*H);assert(u.detran762.poundAt);assert(detranBlocked762(u));assert(poundCost762(s,u,now+49*H)>=10000);
 detranCommand762(s,{op:"detranRedeem762",id:u.id},now+49*H);assert(!detranBlocked762(u));assert.equal(u.detran762.taxCount,0);
});
test("Detran não pode leiloar carro de evento ou exemplar de acionista protegido",()=>{
 const c=cars.find(eventOnly)||cars.find(c=>c.category==="VIP"),u={modelId:c.id,detran762:{poundAt:now}};
 assert.equal(detranAuctionEligible762({},u,now+40*H),false);
 assert.equal(detranAuctionEligible762({market762View:{detran:{qty:75,round:round762()}}},{modelId:"v1",detran762:{poundAt:now}},now+40*H),false);
});
test("Funcionário tem vagas progressivas e deixa de produzir com 24 horas de salários em atraso",()=>{
 const s={ownerUid:"a",tutorialComplete:true,cash:1e9,staff:[],empire:{}};
 assert.equal(staffSlotLimit762(14,"seller"),0);assert.equal(staffSlotLimit762(15,"seller"),1);
 staffContract762(s,{op:"staffHire762",role:"seller",fee:1000},15,now);
 assert.throws(()=>staffContract762(s,{op:"staffHire762",role:"seller",fee:1000},15,now),/Vaga/);
 accrueStaff762(s,now+25*H);assert.equal(s.staffSlots762[0].hours,24);assert.equal(staffEfficiency(s,"seller"),0);
 settleStaff762(s,now+25*H);assert(staffEfficiency(s,"seller")>0);
});
test("Financiamento de aquisição avança por nível e gera parcelas, não dinheiro fictício",()=>{
 const s={level:100,reputation:100,empire:{loans:[]},sales:1000,purchases:1000,xp:1e10,tutorialComplete:true};
 const t=dealerTerms762(s);assert(t.allowed);assert(t.maxParts>=18);
 const q=dealerFinanceQuote762(s,100000,12);assert(q.entry<100000);assert(q.remaining>q.principal);
 dealerLoan762(s,q,now);assert.equal(s.empire.loans[0].remaining,q.remaining);
 assert.equal(s.empire.loans[0].next,now+12*H);
 assert.throws(()=>dealerFinanceQuote762({...s,level:1,xp:0,sales:0,purchases:0},100000,24));
});
test("Compra em lote inválida não aplica uma compra parcial",()=>{
 const s=newGame("Lote");const before=JSON.stringify(s);assert.throws(()=>buyBatch762(s,[{id:"v1",quantity:1},{id:"not-a-model",quantity:1}]));assert.equal(JSON.stringify(s),before);
});
test("Hub de gerenciamento renderiza todos os oito departamentos inclusive Detran",async()=>{
 const {cockpitHub758}=await import("../src/presentation/cockpit758.js");const html=cockpitHub758(newGame("Hub"),"management","admin");assert(html.includes("Detran"));assert.equal((html.match(/class="hub-module758"/g)||[]).length,8);
});
test("Compradores individuais respeitam modelo, canal, teto de preço e descanso por funcionário",async()=>{
 const {buyerCan74,buyerDone74}=await import("../src/buyer74.js");
 const [a,b]=cars.filter(c=>!eventOnly(c)&&c.id.startsWith("v")&&!c.variantOf).slice(0,2);
 const s={tutorialComplete:true,cash:1e10,staff:["buyer74"],inventory:[],staffSlots762:[{id:"buyer74-1",role:"buyer74",hours:0,model:a.id,channel:"supplier",margin:0},{id:"buyer74-2",role:"buyer74",hours:0,model:b.id,channel:"auction",margin:0}]};
 const aPrice=a.editableBasePrice??a.basePrice??a.price,bPrice=b.editableBasePrice??b.basePrice??b.price;
 assert(buyerCan74(s,a,"supplier",aPrice,now));assert(!buyerCan74(s,a,"auction",aPrice,now));assert(!buyerCan74(s,a,"supplier",aPrice+1,now));
 buyerDone74(s,a,"supplier",aPrice,now);assert(!buyerCan74(s,a,"supplier",aPrice,now));assert(buyerCan74(s,b,"auction",bPrice,now));
});

test("Bolsa: rodadas de 48h, encerramento sem devolver capital e benefício expira",()=>{
 const r=round762(now),t=roundStart762(r),c=newCompany762("log",r),s={name:"Loja",cash:1e9};
 const before=s.cash;tradeCompany762(c,"a",s,{op:"buy",quantity:100},t);assert.equal(s.cash,before-25000000);
 c.revenue=500000;s.market762View={log:exchangeQuote762(c,"a",s)};
 assert.equal(ownership762(s,"log",t+48*H-1),100);assert.equal(ownership762(s,"log",t+48*H),0);
 assert.throws(()=>tradeCompany762(c,"a",s,{op:"buy",quantity:1},t+48*H),/encerrou/);
 const debit=s.cash;tradeCompany762(c,"a",s,{op:"close"},t+48*H);assert.equal(s.cash,debit+100000);
 assert.throws(()=>tradeCompany762(c,"a",s,{op:"close"},t+48*H),/resgatado/);
 const next=newCompany762("log",r+1);assert.equal(next.available,100);assert.notEqual(companyKey762("log",r),companyKey762("log",r+1));assert.equal(exchangeQuote762(c,"a",s).winner,"Loja");
});
