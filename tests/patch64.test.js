import test from "node:test";
import assert from "node:assert/strict";
import {patch64Cars,COLOR_RELEASE} from "../src/patch64-catalog.js";
import {applyCatalog,getItem,cars} from "../src/catalog.js";
import {availableAt,marketPrice} from "../src/season.js";
import {purchaseFamily,colorGroup,variantListed} from "../src/variants.js";
import {vehicleValue} from "../src/official-2026.js";
import {initRank64,rank64Add,rank64Summary,rankLabel,rank64Cuts} from "../src/rank64.js";
import {advanceLogin,editTrack,claimTrack} from "../src/event-tracks.js";
import {marketListed} from "../src/market-schedule.js";

test("três veículos e suas pinturas independentes são lançados de sete em sete dias",()=>{
 const day=86400000;
 assert.equal(patch64Cars.length,12);
 const families=patch64Cars.filter(c=>!c.variantOf);assert.equal(families.length,3);
 for(const p of families){
  const all=patch64Cars.filter(c=>c.id===p.id||c.variantOf===p.id);
  assert.equal(all.length,4);
  assert.equal(new Set(all.map(c=>c.media.render.index)).size,4);
  all.forEach((c,i)=>{
   assert.equal(c.releaseAt,COLOR_RELEASE+i*7*day);
   assert.equal(c.price,p.price);
   assert.equal(availableAt(c,{vip:true,pass:true},c.releaseAt-1),false);
   assert.equal(availableAt(c,{},c.releaseAt),true);
   assert.equal(variantListed(c),i===0);
  });
  assert.equal(new Set(all.map(c=>marketPrice(c,COLOR_RELEASE+23*day))).size,1);
  assert.equal(colorGroup(getItem(p.id),purchaseFamily(getItem(p.id),cars)).length,4);
 }
});
test("valor de tuning e controle de categorias",()=>{
 const c={basePrice:100000,category:"Populares",segment:"Sedan"};
 assert.deepEqual([0,1,2,3].map(i=>vehicleValue(c,100,i)),[100000,103000,105000,110000]);
 try{applyCatalog(Date.now(),{__marketControl:{groups:{Carros:{blocked:true}}}});assert.equal(marketListed(c),false);}finally{applyCatalog(Date.now(),{});}
});
test("ranking reinicia contadores legados e promove atividade por categoria",()=>{
 const s={league:19};initRank64(s);assert.equal(s.league,0);assert.equal(rankLabel(0),"Bronze V");rank64Add(s,"storeBuy",1);const r=rank64Summary(s,"day");assert.ok(r.scores.sales>0);assert.equal(r.scores.auction,0);assert.equal(rank64Cuts([{uid:"a",rank64:r}]).a.sales,1);
});
test("login diário avança uma vez ao dia e recompensa não pode ser repetida",()=>{
 const s={};const now=COLOR_RELEASE;assert.equal(advanceLogin(s,now),0);assert.equal(advanceLogin(s,now+1000),0);assert.equal(advanceLogin(s,now+86400000),1);
 const entries=editTrack({}, {kind:"daily",tier:"normal",index:1,cash:100},()=>true);
 const grant=(x,r)=>x.cash=(x.cash||0)+r.cash;
 claimTrack(s,"daily:1:normal",entries,()=>0,grant,now+86400000);assert.equal(s.cash,100);
 assert.throws(()=>claimTrack(s,"daily:1:normal",entries,()=>0,grant,now+86400000));
});
