import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync,readdirSync} from "node:fs";
import {cars,getItem,applyCatalog} from "../src/catalog.js";
import {availableAt,auctionNPCAllowed,purchaseBlock} from "../src/season.js";
import {paintOptions74} from "../src/variants74.js";
import {launchMail} from "../src/final-2026.js";
import {execute} from "../src/domain-commands.js";
import * as E from "../src/engine.js";
import {salvageOffers} from "../src/empire.js";
import {technicalPanel} from "../src/vehicle-cards.js";
const day=86400000;
const at=Date.parse("2026-12-29T10:30:00-03:00");
const list=()=>cars.filter(c=>c.id.startsWith("launch755-")).sort((a,b)=>a.releaseAt-b.releaseAt);
test("7.5.5: 91 lançamentos distintos, um por dia, inclusive para VIP e CarPass",()=>{
 const rows=list();assert.equal(rows.length,91);
 for(const [i,c] of rows.entries()){
  assert.equal(c.releaseAt,at+i*day);assert.equal(c.customRelease,true);
  assert(!availableAt(c,{pass:true,vipUntil:c.releaseAt+day},c.releaseAt-1));
  assert(availableAt(c,{},c.releaseAt));assert(!auctionNPCAllowed(c,c.releaseAt-1));
  assert(c.levelRequired>=1&&c.levelRequired<=100);assert(c.media.render);assert(c.verifiedSpecs755.sources.length);
 }
 assert.equal(rows[0].color,"Azul");assert.equal(rows.at(-1).model,"SP2");
 assert.equal(new Set(rows.map(c=>c.media.render.file+":"+c.media.render.index)).size,91);
});
test("7.5.5: herança de cor, fontes auditadas e restrições de acesso",()=>{
 const p=getItem("launch755-001"),v=getItem("launch755-002");
 assert.equal(v.variantOf,p.id);assert.equal(v.levelRequired,p.levelRequired);
 assert.deepEqual(v.verifiedSpecs755,p.verifiedSpecs755);assert.equal(v.basePrice,p.basePrice);
 assert(!paintOptions74(p,{pass:true},at).some(c=>c.id===v.id));
 assert(paintOptions74(p,{pass:true},at+day).some(c=>c.id===v.id));
 const rare=getItem("launch755-008"),s=E.newGame("Teste");
 assert.match(purchaseBlock(rare,{level:100},rare.releaseAt),/outra categoria/);
 s.empire??={mail:[]};s.empire.mail??=[];
 const ids=[];launchMail(s,rare.releaseAt,(_s,_t,_d,_r,_n,id)=>ids.push(id));
 assert(!ids.includes("launch-gift-"+rare.id));
 const html=technicalPanel(p);assert.match(html,/Referências consultadas/);assert.match(html,/https:\/\//);
});
test("7.5.5: CarPass não recebe cores ou outros lançamentos do futuro",()=>{
 const s=E.newGame("Passe");s.tutorialComplete=true;s.pass=true;
 applyCatalog(at,{});E.grantPassCars(s,at);
 assert(s.passGrants.includes("launch755-001"));assert(!s.passGrants.includes("launch755-002"));
 E.grantPassCars(s,at+day);assert(s.passGrants.includes("launch755-002"));
 assert(!s.passGrants.includes("launch755-003"));applyCatalog(Date.now(),{});
});
test("7.5.5: as ações da academia exercitam o motor real em um estado isolado",(t)=>{t.mock.timers.enable({apis:["Date"],now:Date.parse("2026-12-30T09:00:00-03:00")});
 const s=E.newGame("Treinamento"),fresh=E.newGame("Conta real");s.tutorialComplete=true;s.club=true;s.cash=2500000;s.level=35;s.xp=500;s.capacity=16;s.tuningParts=5;s.pistons=3000;
 const u=s.inventory[0];execute(s,"empire",{op:"protectUnit",id:u.id,protected:true});assert(u.staffProtected);
 execute(s,"workshop761",{id:u.id,op:"stage",stage:1,parts:true});assert.equal(u.service?.type,"tuning761");
 const shop=s.inventory[1];execute(s,"ad",{id:shop.id,plan:E.adPlans[0].id,asking:getItem(shop.modelId).price});
 assert(s.ads.some(a=>a.unitId===shop.id));
 execute(s,"staff",{id:"analyst"});assert(s.staff.includes("analyst"));
 execute(s,"bills",{});assert.equal(s.bills,0);
 const offer=salvageOffers(s,Date.now(),{})[0];assert(offer);execute(s,"empire",{op:"salvage",id:offer.id});assert.equal(s.empire.salvage.length,1);
 E.spawnAuction(s,0,false,getItem("v1"));const a=s.auctions.at(-1);execute(s,"bid",{id:a.id,autoMinimum:true});assert.equal(a.leader,"player");
 execute(s,"reward",{level:1,premium:false});assert(s.claimed.includes("f1"));
 execute(s,"research",{id:"inspection"});assert.equal(s.researchActive.id,"inspection");
 assert.equal(fresh.cash,125000);assert.equal(fresh.tutorialComplete,false);assert(!fresh.club);
});
