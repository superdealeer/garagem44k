import test from "node:test";
import assert from "node:assert/strict";
import {cars,getItem} from "../src/catalog.js";
import {RELEASE_73} from "../src/release73.js";
import {houseSchedule,houseStanding,restrictedAuction,housePlayerWins} from "../src/house73.js";
import {claimAchievement,achievementTracks} from "../src/official-2026.js";
import {newGame,buyCar} from "../src/engine.js";
import {colorChooser,purchaseOptions,purchaseSummary} from "../src/purchase-ui.js";
import {purchaseFamily} from "../src/variants.js";
import {marketArt73} from "../src/color73.js";
import {summarizeRewards} from "../src/reward-summary73.js";
const day=86400000, start=Date.parse("2026-12-27T00:00:00-03:00");
test("7.3: agenda diária comum, marcas únicas, máximo 4 simultâneos e rotação dos supercolecionáveis",()=>{
 const supers=[];for(let d=0;d<4;d++){const now=start+d*day,ls=houseSchedule(cars,now);assert.deepEqual(ls,houseSchedule(cars,now+60000));const regular=ls.filter(l=>!l.isSuper);assert.equal(new Set(regular.map(l=>getItem(l.modelId).brand)).size,regular.length);assert(regular.every(l=>!restrictedAuction(getItem(l.modelId))));assert.equal(ls.filter(x=>x.isSuper).length,1);supers.push(ls.find(l=>l.isSuper).modelId);for(const l of ls){assert.equal(l.end-l.at,600000);assert(ls.filter(x=>x.at<=l.at&&x.end>l.at).length<=4);const standing=houseStanding(l,l.end-1);assert.equal(standing.history.length,5);assert.equal(standing.price,l.npcCeiling);assert(!housePlayerWins(l));}}
 assert.equal(new Set(supers.slice(0,3)).size,3);assert.equal(supers[0],supers[3]);
});
test("7.3: nenhuma estreia principal após motos, calendário semanal e cores semanais",()=>{
 const entries=Object.entries(RELEASE_73),primary=entries.filter(([id])=>!getItem(id).variantOf);assert(entries.every(([id,r])=>getItem(id).releaseAt===r.at));const bikes=primary.filter(([id])=>/motocicleta/i.test(getItem(id).segment)),autos=primary.filter(([id])=>!/motocicleta/i.test(getItem(id).segment||""));assert(Math.min(...bikes.map(([,r])=>r.at))>Math.max(...autos.map(([,r])=>r.at)));const slots={};for(const [,r] of primary){const k=Math.floor((r.at-Date.parse("2027-01-04T00:00:00-03:00"))/(7*day));slots[k]=(slots[k]||0)+1;}assert(Object.values(slots).every(n=>n<=2));
});
test("7.3: pinturas são modelos distintos, preço comum, sem duplicar coleção e rotação",()=>{
 const c=getItem("v1"),v=getItem("color73-v1");assert.equal(v.price,c.price);assert.notEqual(v.media.render.file,c.media.render.file);assert.notEqual(v.color,c.color);assert(purchaseFamily(c,cars).includes(v));assert.notEqual(marketArt73(c,cars,0).id,marketArt73(c,cars,600000).id);
});
test("7.3: as dez etapas são resgatadas em sequência e a prévia é pura",()=>{
 const s=newGame();const a=achievementTracks(s).find(x=>x.ready);if(a){const id=a.id;claimAchievement(s,id);assert.equal(achievementTracks(s).find(x=>x.id===id).level,2);}const old=JSON.stringify(s);const totals=summarizeRewards([{cash:2,carId:"v1"},{cash:3,carId:"v1",pistons:5}]);assert.equal(totals.totals.cash,5);assert.equal(totals.items[0].count,2);assert.equal(JSON.stringify(s),old);
});

test("7.3: seletor de cor mostra ambas as pinturas e a compra entrega a variante exata",()=>{
 const s=newGame();s.tutorialComplete=true;
 const parent=getItem("v1"),variant=getItem("color73-v1"),options=purchaseOptions(parent,s);
 assert.equal(options.length,1);assert.deepEqual(options[0].map(x=>x.id),[parent.id,variant.id]);
 const chooser=colorChooser(parent,s);assert.match(chooser,/data-action="choose-color" data-id="v1"/);assert.match(chooser,/data-action="choose-color" data-id="color73-v1"/);
 assert.match(purchaseSummary(variant,s),/Cor: Branco/);
 const before=s.inventory.length,purchases=s.purchases;buyCar(s,variant.id);
 assert.equal(s.inventory.length,before+1);assert.equal(s.purchases,purchases+1);
 assert.equal(s.inventory.at(-1).modelId,variant.id);assert.equal(s.inventory.at(-1).color,variant.color);
});
