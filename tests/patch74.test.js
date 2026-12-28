import {test} from "node:test";
import assert from "node:assert/strict";
import * as E from "../src/engine.js";
import {cars,getItem,applyCatalog} from "../src/catalog.js";
import {family74,paintOptions74,paintFee74,repaint74,variantReason74} from "../src/variants74.js";
import {variantInfo} from "../src/vehicle-cards.js";
import {buyerConfig74,buyerCan74,buyerLocal74} from "../src/buyer74.js";
import {tuningPreference74,chance} from "../src/negotiation.js";
import {vehicleValue} from "../src/official-2026.js";
import {dailyPot74,lotteryWindow} from "../src/lottery.js";
import {betaEvents} from "../src/beta.js";
test("7.4: showroom mostra a família e bloqueios sem permitir compra",()=>{
 const s=E.newGame();s.tutorialComplete=true;
 const c=getItem("v1"),v=getItem("color73-v1");assert(family74(c).includes(v));
 const html=variantInfo(c,s);assert.match(html,/data-variant-deck/);assert.match(html,/data-action="choose-color" data-id="color73-v1"/);
 assert.match(variantReason74({...v,variantVisibility:"locked"},s),/BLOQUEADA/);
});
test("7.4: pintar mantém identidade, custo de aquisição e tuning; usa outro render",()=>{
 const s=E.newGame();s.tutorialComplete=true;E.buyCar(s,"v1");const u=s.inventory.at(-1),id=u.id,cost=u.cost,cash=s.cash;u.tuning=["engine"];assert(paintOptions74(getItem(u.modelId),s).some(v=>v.id==="color73-v1"));
 repaint74(s,id,"color73-v1");assert.equal(u.id,id);assert.equal(u.cost,cost);assert.equal(u.modelId,"color73-v1");assert.deepEqual(u.tuning,["engine"]);assert.equal(s.cash,cash-paintFee74(u));assert.equal(u.color,getItem(u.modelId).color);assert.throws(()=>repaint74(s,id,"v2"));
});
test("7.4: tuning aumenta cotação e altera chance de acordo com perfil",()=>{
 const c=getItem("v1"),p={type:"sell",style:"flexível",target:10000,ceiling:15000,tuningPreference74:"tuned"},u={tuning:["wheels","engine"]};
 assert(vehicleValue(c,100,u.tuning)>vehicleValue(c,100,[]));
 assert(chance({...p,tuningChance74:tuningPreference74(p,u)},11000)>chance({...p,tuningChance74:tuningPreference74(p,{tuning:[]})},11000));
 assert(tuningPreference74({...p,tuningPreference74:"original"},u)<0);
});
test("7.4: especialista respeita modelo, teto, limite e compra real do fornecedor",()=>{
 const s=E.newGame();s.tutorialComplete=true;s.staff=["buyer74"];s.inventory=[];s.cash=1e7;
 buyerConfig74(s,{models:"v1",channels:"supplier",margin:10,enabled:"true"});const c=getItem("v1");assert(!buyerCan74(s,getItem("v2"),"supplier",100));assert(!buyerCan74(s,c,"supplier",1e9));
 s.buyer74.margin=1500;assert(buyerLocal74(s,{buy:E.buyCar}));assert.equal(s.inventory[0].modelId,"v1");assert(!buyerCan74(s,c,"supplier",100));
});
test("7.4: fundo diário não carrega saldo do dia anterior",()=>{
 const t=Date.UTC(2026,11,27,12);assert.equal(dailyPot74({lastDraw:lotteryWindow(t),lotteryPot:8000},t),8000);assert.equal(dailyPot74({lastDraw:lotteryWindow(t),lotteryPot:8000},t+86400000),0);
});
test("7.4: evento editado entrega valores definidos, e desativação impede resgate",()=>{
 const s=E.newGame();const e=betaEvents(s).find(x=>x.id==="novice-sales");assert(e);s.eventRewardOverrides={[e.id]:{cash:999,pistons:55,edited74:true}};assert.equal(betaEvents(s).find(x=>x.id===e.id).pistons,55);
 s.eventRewardOverrides[e.id].disabled74=true;assert(!betaEvents(s).some(x=>x.id===e.id));assert.throws(()=>E.claimEvent(s,e.id));
});
test("7.4: render novo preserva cadastro dinâmico e cria três IDs estáveis",()=>{
 const def={id:"custom-jaguar-fixture",dynamic:true,brand:"Jaguar",model:"XE 2.0 Turbo R-Sport",year:2018,basePrice:125000,price:125000,category:"Luxo",power:240,fuel:"Gasolina",media:{image:"https://example.com/old.png"},baseSpecs:{engine:"2.0 turbo"}};
 const overrides={[def.id]:{definition:def,config:{releaseAt:Date.UTC(2027,0,1),customRelease:true},specs:{engine:"2.0 turbo"}}};
 try{applyCatalog(Date.now(),overrides);const p=getItem(def.id);assert.equal(p.media.render.file,"assets/jaguar-xe-74.webp");const list=cars.filter(c=>c.variantOf===p.id);assert.equal(list.length,3);assert.equal(new Set(list.map(c=>c.media.render.index)).size,3);assert(list.every(c=>c.releaseAt===p.releaseAt&&c.specs.engine==="2.0 turbo"));}finally{applyCatalog(Date.now(),{});}
});
