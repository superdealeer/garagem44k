import test from "node:test";
import assert from "node:assert/strict";
import * as E from "../src/engine.js";
import {cars,getItem,applyCatalog,regularCars} from "../src/catalog.js";
import {patch61Cars} from "../src/patch61-catalog.js";
import {criteriaMatch,filtersForRequest,transmissionOf,segmentOf,accelerationSeconds} from "../src/vehicle-traits.js";
import {filtersMatch,availableAt,vipRequired,auctionNPCAllowed} from "../src/season.js";
import {staffAllows,staffCanHandle} from "../src/empire.js";
import {registerClassifications} from "../src/studio.js";
import {marketVehicleCard} from "../src/vehicle-cards.js";
test("28 modelos, calendário, variantes reais e canais",()=>{
 const jan=Date.parse("2027-01-01T00:00:00-03:00"),mar=Date.parse("2027-03-01T00:00:00-03:00");
 assert.equal(patch61Cars.length,28);assert.equal(cars.filter(c=>patch61Cars.some(x=>x.id===c.id)&&c.releaseAt>jan).length,28);assert.equal(patch61Cars.filter(c=>c.segment.startsWith("Motocicleta")).length,10);
 assert(cars.filter(c=>patch61Cars.some(x=>x.id===c.id)&&c.category==="Exclusivo de eventos").length>=10);
 const s=E.newGame();s.pass=true;s.vipUntil=mar+86400000;
 const z=getItem("p61-zonda-revolucion");assert(z.category==="Exclusivo de eventos"||vipRequired(z)===3);assert(!availableAt(z,s,z.releaseAt-1));assert(availableAt(z,s,z.releaseAt));
 const e=getItem("p61-9x8");assert(!auctionNPCAllowed(e,mar));
 applyCatalog(jan-1);assert(!regularCars.some(c=>c.id==="p61-ka-sedan"));
 assert.equal(getItem("p61-ninja-h2r").variantOf,"p61-ninja-h2");assert.equal(getItem("p61-panigale-v4s").variantOf,"p61-panigale-v4r");
 assert(cars.some(c=>c.brand==="Ford"&&c.model==="Ka SE"));applyCatalog(Date.now());
});
test("busca técnica coincide com a faixa e rejeita requisitos desconhecidos",()=>{
 const c=getItem("p61-488-pista"),r={scope:"acceleration",minYear:2020,minPower:700,maxAcceleration:3,transmission:transmissionOf(c),segment:"Coupé",minAmount:1,maxAmount:1e9};
 assert(criteriaMatch(c,r));assert(filtersMatch(c,filtersForRequest(r)));assert.equal(accelerationSeconds(c),2.85);
 const fusca=cars.find(c=>/fusca/i.test(c.model));assert.equal(transmissionOf(fusca),"Manual");assert(!criteriaMatch(fusca,r));
 assert(!filtersMatch(c,{...filtersForRequest(r),maxPrice:1}));
 assert.equal(segmentOf(c),"Coupé");
});
test("marca favorita paga só nos modelos da marca; margem de equipe até 1500%",()=>{
 const c=getItem("p61-488-pista"),p={type:"sell",desiredBrand:"Ferrari",brandBonus:13};assert.equal(E.modelBonusPercent(p,c.id),13);assert.equal(E.modelBonusPercent(p,"p61-963"),0);
 const s=E.newGame();const u={modelId:c.id,cost:100};assert(!staffCanHandle(s,u));s.empire={staffRules:{"Exclusivo de eventos":1500}};assert(staffCanHandle(s,u));assert(!staffAllows(s,u,1599));assert(staffAllows(s,u,1600));
});
test("classificações persistidas e ordem das etiquetas",()=>{
 const r=registerClassifications({newSegment:"Roadster artesanal",collection:"Série azul"},{});assert.equal(r.input.segment,"Roadster artesanal");assert(r.allowed.includes("Roadster artesanal"));assert(r.catalog.__collections.entries.includes("Série azul"));
 const next=registerClassifications({newSegment:"ROADSTER ARTESANAL",collection:"SÉRIE AZUL"},r.catalog);assert.equal(next.input.collection,"Série azul");assert.equal(next.catalog.__segments.entries.length,1);
 const html=marketVehicleCard(getItem("p61-amg-p1"),E.newGame());assert(html.indexOf("Superesportivo")<html.indexOf("Coupé"));assert(html.indexOf("Coupé")<html.indexOf("Edição Limitada"));assert(html.includes("Exclusivo de eventos"));
});
