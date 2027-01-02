import test from "node:test";
import assert from "node:assert/strict";
import * as E from "../src/engine.js";
import {getItem} from "../src/catalog.js";
import {fragmentQuote903,consumeFragments} from "../src/garage-evolution.js";
import {adQuote903,adControl903,advanceAd903,closeAd903,factor903} from "../src/systems/sales/marketing903.js";
import {contractQuote903} from "../src/systems/sales/contracts900.js";
import {previewDeal902,draftArgs902,commitDraft902} from "../src/systems/sales/draft902.js";
const game=()=>{const s=E.newGame("Teste 903");s.tutorialComplete=true;s.club=true;s.cash=1e9;s.level=100;return s;};
test("9.0.3: fragmentos específicos primeiro, livres apenas na diferença, falha sem débito",()=>{
 const s=game(),c=getItem("v34"),q=fragmentQuote903(s,c);s.modelFragments={[q.root]:q.needed-1};s.fragments=5000;
 consumeFragments(s,c);assert.equal(s.modelFragments[q.root],0);assert.equal(s.fragments,4999);
 s.modelFragments[q.root]=q.needed+2;consumeFragments(s,c);assert.equal(s.modelFragments[q.root],2);assert.equal(s.fragments,4999);
 s.modelFragments[q.root]=0;s.fragments=0;assert.throws(()=>consumeFragments(s,c),/Fragmentos/);assert.equal(s.fragments,0);
});
test("9.0.3: proposta contratual cobre aquisição e encargos no valor fixado",()=>{
 const s=game(),u=s.inventory[0];const [q]=contractQuote903(s,{items:[u.modelId]});assert(q.price-q.fees>=q.cost*1.1-1);assert(q.cost>=u.cost);
});
test("9.0.3: publicidade escalonada, orçamento reservado, pause, teto, devolução única",()=>{
 const s=game(),u=s.inventory[0],c=getItem(u.modelId),now=Date.now(),budget=500*factor903(c.price);
 const q=adQuote903(s,u,"classifieds",c.price);assert.equal(q.media,800*factor903(c.price));assert.equal(q.listFee,Math.round(c.price*.015));
 const cash=s.cash;E.publishAd(s,u.id,"custom",c.price,now,budget,"premium");const a=s.ads[0];assert.equal(s.cash,cash-budget-a.listFee);assert.equal(a.spent,0);
 advanceAd903(s,a,u,now+120000,()=>{});assert(a.spent>0&&a.spent<=budget);const views=a.views,spent=a.spent;
 adControl903(s,a.id,"pause",undefined,now+120001);advanceAd903(s,a,u,now+360000,()=>assert.fail());assert.equal(a.views,views);assert.equal(a.spent,spent);
 adControl903(s,a.id,"budget",budget*2,now+360000);assert.equal(s.cash,cash-budget*2-a.listFee);
 closeAd903(s,a,now+360000);assert.equal(s.cash,cash-spent-a.listFee);closeAd903(s,a,now+360000);assert.equal(s.cash,cash-spent-a.listFee);
});
test("9.0.3: oferta de compra NPC é local e só abre chat na confirmação",()=>{
 const s=game();let p=null;for(const r of s.rivals){for(const u of r.garage){try{p=E.previewListing903(s,r.id,u.modelId);break;}catch{}}if(p)break;}
 assert(p);assert(!s.chat.some(x=>x.id===p.id));const a=draftArgs902({kind:"listing",deal:p});commitDraft902(s,p.id,a);assert(s.chat.some(x=>x.id===p.id&&x.status==="open"));
});
