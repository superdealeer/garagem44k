import test from "node:test";
import assert from "node:assert/strict";
import {getItem} from "../src/catalog.js";
import {newGame} from "../src/engine.js";
import {enqueueDelivery,advanceTransport,deliveryQuote,auctionQuote,transitCount} from "../src/transport.js";
import {colorGroup,purchaseFamily,collapseColorCards} from "../src/variants.js";
import {makeSegment,changeSegment} from "../src/studio.js";

test("cegonha: no máximo dois exemplares, respeita retorno e reconcilia após ausência",()=>{
 const s=newGame(),now=Date.now(),c=getItem("v1"),before=s.inventory.length;
 for(let i=0;i<5;i++)enqueueDelivery(s,{id:"test-delivery-"+i,modelId:c.id,cost:10000,condition:100},c,{now:now+i*1000});
 assert.deepEqual(s.transportTrips.map(t=>t.cargo.length),[2,2,1]);
 let [a,b,d]=s.transportTrips;
 assert.equal(b.start,a.returnAt);assert.equal(d.start,b.returnAt);
 assert.equal(transitCount(s),5);assert.equal(advanceTransport(s,a.arrival-1),0);
 assert.equal(advanceTransport(s,a.arrival),2);assert.equal(s.inventory.length,before+2);
 assert.equal(advanceTransport(s,b.arrival-1),0);assert.equal(transitCount(s),3);
 assert.equal(advanceTransport(s,d.returnAt+1),3);assert.equal(s.inventory.length,before+5);
 assert.equal(advanceTransport(s,d.returnAt+2),0);assert.equal(s.transportTrips.length,0);
 assert.equal(s.transportHistory.length,5);
});
test("frete e comissão em dinheiro virtual seguem valor do lance",()=>{
 const c=getItem("v1"),lower=deliveryQuote(c,50000),higher=deliveryQuote(c,5000000);
 assert(higher.fee>lower.fee);assert(higher.duration>=lower.duration);
 const q=auctionQuote(c,100000);assert.equal(q.auction,5000);assert.equal(q.fee,900);assert.equal(q.total,105900);
});
test("cores reais do mesmo nome são agrupadas, versões diferentes mantêm ficha e preço",()=>{
 const a={id:"a",brand:"Marca",model:"Modelo",year:2027,color:"Azul",category:"Populares",price:100},
 b={...a,id:"b",color:"Vermelho",variantOf:"a",price:110},
 c={...a,id:"c",model:"Modelo Sport",color:"",variantOf:"a",price:150},
 d={...b,id:"d",variantVisibility:"hidden"};
 assert.deepEqual(colorGroup(a,[a,b,c,d]).map(x=>x.id),["a","b"]);
 assert.deepEqual(purchaseFamily(a,[a,b,c,d]).map(x=>x.id).sort(),["a","b","c"]);
 assert.deepEqual(collapseColorCards([a,b,c]).map(x=>x.id),["a","c"]);
});
test("CRUD de categoria mantém IDs, configuração e canais especiais",()=>{
 const entry=makeSegment("Elétricos","electric",[],"Carros elétricos","assets/hero-market.webp");
 assert.equal(entry.description,"Carros elétricos");assert.equal(entry.background,"electric");
 const a={id:"a",category:entry.name,segment:entry.name},b={id:"b",category:"VIP",segment:entry.name};
 const catalog=changeSegment({a:{config:{color:"Azul"}}},[a,b],[],"Elétricos","Luxo");
 assert.equal(catalog.a.config.category,"Luxo");assert.equal(catalog.a.config.color,"Azul");
 assert.equal(catalog.b.config.segment,"Luxo");assert.equal(catalog.b.config.category,undefined);
 assert.deepEqual(catalog.__segments.entries,[]);
});
