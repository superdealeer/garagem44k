import test from "node:test";
import assert from "node:assert/strict";
import * as E from "../src/engine.js";
import {getItem} from "../src/catalog.js";
import {dossier72,stamp72,transfer72,historyValue72} from "../src/identity72.js";
import {career72,command72,advance72,orderOffer72,orderUnits72,score72,customer72,noteClient72} from "../src/career72.js";
import {stockVehicleCard,auctionVehicleCard} from "../src/vehicle-cards.js";
import {barnCommand,searchSite} from "../src/barn71.js";
import {specializations72,branchPanel72,careerGoals72} from "../src/career72-ui.js";
import {macroEvent72} from "../src/vehicle-groups.js";
import {setMarketControl} from "../src/market-control.js";
const api={sell:E.sellCareer72,ensureSale:E.ensureSale72,noteQuota:E.noteQuota72,tuneCash:E.tuneCash72};
const now=Date.parse("2026-12-30T14:00:00Z"),game=()=>{const s=E.newGame("Homologação 7.2");s.tutorialComplete=true;s.level=50;s.cash=100000000;s.capacity=100;return s;};
test("7.2: ficha individual mostra km, série, originalidade, procedência; transferência mantém identidade",()=>{
 const s=game(),u=s.inventory[0],c=getItem(u.modelId);stamp72(u);const d=dossier72(u,c);
 assert.match(stockVehicleCard(c,s,u),/Número de série/);assert.match(stockVehicleCard(c,s,u),/ km/);assert.match(stockVehicleCard(c,s,u),/Proprietários anteriores/);
 transfer72(u,"Antiga loja","Nova loja",now);assert.equal(dossier72(u,c).serial,d.serial);assert.equal(dossier72(u,c).km,d.km);assert.equal(dossier72(u,c).owners,d.owners+1);
});
test("7.2: primeiro clique no leilão contém comando de lance mínimo, sem exigir ficha",()=>{
 const s=game();E.spawnAuction(s,0,false,getItem("v1"),now);const a=s.auctions.at(-1);const html=auctionVehicleCard(getItem(a.modelId),s,a);
 assert.match(html,/vehicle-quick-action"><button[^>]*data-action="bid"[^>]*data-auto-minimum="true"/);
 const old=s.cash;E.bidAuction(s,a.id,0,now,true);assert.equal(a.leader,"player");assert(old>s.cash);assert.throws(()=>E.bidAuction(s,a.id,0,now,true));
});
test("7.2: especialização pesquisa com dinheiro virtual, finalização única",()=>{
 const s=game();command72(s,{op:"focus",id:"classic"},api,now);command72(s,{op:"research",id:"classic"},api,now);
 const e=career72(s);assert.equal(e.focus,"classic");assert(e.research.classic.active>now);advance72(s,now+3600000);advance72(s,now+3600001);assert.equal(e.research.classic.level,1);assert.equal(e.stats.research,1);assert.match(specializations72(s),/Curadoria/);
});
test("7.2: filial tem estoque próprio, equipe e resultado de venda",()=>{
 const s=game(),u=s.inventory[0];command72(s,{op:"branch",name:"Rede local",location:"RS",group:"popular",manager:"Aline"},api,now);const b=career72(s).branches[0];
 command72(s,{op:"branchAssign",branch:b.id,id:u.id},api,now);assert.equal(u.branch72,b.id);assert.throws(()=>E.listAuction(s,u.id));assert.match(branchPanel72(s),/Rede local/);
 command72(s,{op:"branchSell",branch:b.id,id:u.id},api,now);assert(!s.inventory.some(x=>x.id===u.id));assert.equal(b.sales,1);assert(b.revenue>0);assert(b.expenses>0);
});
test("9.0: encomenda entrega estoque real, caução, recompensa única e reputação",async()=>{
 const {contracts900,orderAction900}=await import("../src/systems/sales/contracts900.js");
 const {salesFees900}=await import("../src/systems/bank/account900.js");
 const s=game();E.migrate(s,now);const o=contracts900(s,now).find(x=>x.status==="offered");assert(o?.items.length>=1);
 const before=s.cash,rep=s.sales900.reputation;orderAction900(s,{mode:"accept",id:o.id},{sellCareer72:E.sellCareer72},now);
 assert.equal(s.cash,before-o.deposit);assert.equal(o.status,"active");
 const full=s.inventory;s.inventory=[];assert.throws(()=>orderAction900(s,{mode:"complete",id:o.id},{sellCareer72:E.sellCareer72},now),/Reúna/);s.inventory=full;
 const units=o.items.map(id=>s.inventory.find(u=>u.modelId===id));assert(units.every(Boolean));
 const net=units.reduce((n,u)=>n+getItem(u.modelId).price-salesFees900(s,u,getItem(u.modelId).price).total,0);
 orderAction900(s,{mode:"complete",id:o.id},{sellCareer72:E.sellCareer72},now);
 assert.equal(o.status,"done");assert.equal(s.cash,before+net+o.bonus);assert.equal(s.sales900.reputation,Math.min(100,rep+2));assert(units.every(u=>!s.inventory.some(x=>x.id===u.id)));
 assert.throws(()=>orderAction900(s,{mode:"complete",id:o.id},{sellCareer72:E.sellCareer72},now));
});
test("7.2: competição usa atributos, reserva unidade e resolve uma vez",()=>{
 const s=game(),u=s.inventory[0];assert(score72(u,"elegance")>0);command72(s,{op:"compete",id:u.id,kind:"elegance"},api,now);assert(u.exhibition);advance72(s,now+900000);
 const cash=s.cash;advance72(s,now+900001);assert.equal(s.cash,cash);assert.equal(s.career72.results.length,1);assert(!u.exhibition);assert.equal(dossier72(u).exhibitions,1);
});
test("7.2: galpão registra procedência, negociação e preservação",()=>{
 const s=game();E.migrate(s,now);barnCommand(s,{op:"search",id:"rural"},now,{uid:E.uid,reservedSlots:E.reservedSlots});const site=searchSite(s,"rural",now+180000),x=site.search.items[0];assert(x);
 barnCommand(s,{op:"inspect",id:x.id},now+180000,{uid:E.uid,reservedSlots:E.reservedSlots});barnCommand(s,{op:"negotiate",id:x.id},now+1200000,{uid:E.uid,reservedSlots:E.reservedSlots});assert(x.negotiated);
 barnCommand(s,{op:"preserve",id:x.id},now+1200001,{uid:E.uid,reservedSlots:E.reservedSlots});const v=s.empire.salvage.at(-1);assert(v.preserveOriginal);assert(v.cost<=v.base*.75);
});
test("7.2: clientes lembram negociações e contratos de carreira são idempotentes",()=>{
 const s=game(),c=getItem("v1"),p={id:"p",type:"sell",name:"Cliente fiel",modelId:c.id,target:10000,floor:9000,ceiling:12000,defaultRisk:2};
 noteClient72(s,c,10000,8000,p,now-3600000);customer72(s,p,5,now);assert.equal(p.name,"Cliente fiel");assert(p.relationshipBonus72>0);assert(p.target>10000);const e=career72(s);e.stats.sold=30;command72(s,{op:"goalClaim",id:"sold"},api,now);assert.match(careerGoals72(s),/Negociante · 2\/10/);assert.throws(()=>command72(s,{op:"goalClaim",id:"sold"},api,now));
});
test("7.2: evento econômico compartilhado e controle administrativo expira",()=>{
 const m={title:"Teste",group:"Importados",delta:.12,start:now-1,end:now+1000};setMarketControl({story:m});assert.equal(macroEvent72(now).title,"Teste");assert.notEqual(macroEvent72(now+1001).title,"Teste");setMarketControl(null);
});
