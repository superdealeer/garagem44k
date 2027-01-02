import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import {cars,getItem} from "../src/catalog.js";
import {BODY_SEGMENTS,CHANNELS804,normalizeTaxonomy,collectionsFor,matchCollection,matchSegment,categoryMatches} from "../src/vehicle-taxonomy804.js";
import {stockPlan804,stockRoot804,stockState804,stockSlot804,stockDay804,scarcity804,purchaseStock804,stockRows804,preorderAt804} from "../src/supplier-stock804.js";
import {supplierDelivery760,enqueueDelivery,routeCount804,advanceTransport} from "../src/transport.js";
import {newGame,buyCar} from "../src/engine.js";
import {purchaseBlock,requiredLevel} from "../src/season.js";
test("804 catálogo estático: 498 IDs únicos e três dimensões independentes",()=>{
 const rows=fs.readdirSync(new URL("../src/catalog-data/",import.meta.url)).filter(x=>/^vehicles-\d+\.json$/.test(x)).flatMap(f=>JSON.parse(fs.readFileSync(new URL("../src/catalog-data/"+f,import.meta.url))));
 assert.equal(rows.length,498);assert.equal(new Set(rows.map(x=>x.id)).size,498);
 for(const c of rows){assert(BODY_SEGMENTS.includes(c.segment),c.id);assert(CHANNELS804.includes(c.category),c.id);assert(Array.isArray(c.collections)&&new Set(c.collections).size===c.collections.length,c.id);assert(!Object.hasOwn(c,"categories"));assert.equal(normalizeTaxonomy(c).segment,c.segment);}
 assert.equal(rows.find(c=>c.id==="v45").segment,"Sedã");assert.equal(rows.find(c=>c.id==="v60").segment,"Fastback");assert.equal(rows.find(c=>c.id==="v1").segment,"Hatch");
 assert(cars.every(c=>BODY_SEGMENTS.includes(c.segment)));
});
test("804 procedência de exemplar não contamina outras unidades",()=>{
 const c=getItem("v1"),a={salvage:true,dossier72:{origin:"Leilão de galpão"}},b={dossier72:{origin:"Fornecedor"}};
 assert(matchCollection(c,"Restaurados",a));assert(matchCollection(c,"Origem Leilão",a));assert(!matchCollection(c,"Restaurados",b));assert(!collectionsFor(c).includes("Restaurados"));assert(matchSegment(c,"Hatchback"));assert(categoryMatches(c,"Mercado"));
});
test("804 estoque por raiz, reset até o máximo às 00h e 12h e escassez limitada",()=>{
 const c=getItem("v1"),mid=Date.parse("2027-01-02T12:00:00-03:00"),q=stockState804(c,null,mid-1);
 assert.equal(stockSlot804(mid),stockSlot804(mid-1)+1);assert.equal(stockDay804(mid),stockDay804(mid-1));
 assert.equal(stockState804(c,{...q,remaining:1},mid).remaining,q.capacity);
 assert.equal(scarcity804({...q,remaining:0}),.2);assert.equal(scarcity804(q),0);
 const variant=cars.find(x=>x.variantOf&&getItem(x.variantOf));assert.equal(stockPlan804(variant).id,stockRoot804(variant).id);
});
test("804 lotes parciais, cap individual e nenhuma mutação quando compra integral falha",()=>{
 const c=getItem("v1"),now=Date.parse("2027-01-02T12:01:00-03:00"),q=stockState804(c,null,now),stock=new Map([[q.id,{...q,remaining:2}]]),s={cash:100};
 const buy=(state,id)=>{state.cash-=1;};
 assert.throws(()=>purchaseStock804(s,s,[{id:c.id,quantity:3}],stock,now,buy),/esgotado/);assert.equal(s.cash,100);
 const r=purchaseStock804(s,s,[{id:c.id,quantity:3}],stock,now,buy,{partial:true});assert.equal(r.count,2);assert.equal(s.cash,98);assert.equal(r.stockWrites[0].remaining,0);
 s.supplierPersonal804.counts[q.id]=q.personal;assert.throws(()=>purchaseStock804(s,s,[{id:c.id,quantity:1}],new Map([[q.id,q]]),now,buy),/individual/);
 assert.throws(()=>stockRows804("buy",{id:c.id,quantity:20}),/15/);
});
test("804 logística por canal, partidas independentes e encomenda não ocupa viagem anterior",()=>{
 const s=newGame();s.tutorialComplete=true;s.ownerUid="tester";const now=Date.now(),base=getItem("v1");
 const market=supplierDelivery760(s,base),vip=supplierDelivery760(s,{...base,category:"VIP"});
 assert.equal(market.channel804,"Mercado");assert.equal(vip.channel804,"VIP");assert(vip.duration>market.duration);
 enqueueDelivery(s,{id:"m",modelId:base.id},base,{market:true,toDetran:true,channel804:"Mercado",now});
 enqueueDelivery(s,{id:"v",modelId:base.id},base,{market:true,toDetran:true,channel804:"VIP",now});
 assert.equal(s.transportTrips.length,2);assert.equal(routeCount804(s,"Mercado"),1);assert.equal(routeCount804(s,"VIP"),1);
 enqueueDelivery(s,{id:"future",modelId:base.id},base,{market:true,toDetran:true,channel804:"Mercado",earliestStart:now+3600000,now});
 assert.equal(s.transportTrips.length,2);assert(s.deliveryEntitlements.some(x=>x.unit.id==="future"));
 advanceTransport(s,now+3600000);assert(!s.deliveryEntitlements.some(x=>x.unit.id==="future"));
});
test("804 CarPass não ignora nível e janela de encomenda é 48h",()=>{
 const c=cars.find(v=>v.category==="CarPass"&&requiredLevel(v)>10&&!v.releaseAt),now=Date.now(),s={ownerUid:"u",tutorialComplete:true,level:1,pass:true};
 if(c)assert.match(purchaseBlock(c,s,now),/Nível/);
 const model={...getItem("v1"),category:"Em breve",futureCategory:"Mercado",customRelease:true,releaseAt:now+3600000};
 assert.equal(preorderAt804(model,s,now),model.releaseAt);assert.equal(preorderAt804({...model,releaseAt:now+49*3600000},s,now),0);
});
