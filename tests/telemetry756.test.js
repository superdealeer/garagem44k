import test from "node:test";
import assert from "node:assert/strict";
import {normalizeTheme} from "../src/theme.js";
import {telemetryEnabled756,editionMode756} from "../src/telemetry756.js";
import {defaults756,collectNotices756,readNoticeState756,saveNoticeState756} from "../src/notifications756.js";

test("Black Edition: preview exclusiva de admin autenticado, público e reversão",()=>{
 assert.equal(editionMode756({}),"preview");
 for (const role of [null,"player","mod","gm"])assert.equal(telemetryEnabled756({},role,true),false);
 assert.equal(telemetryEnabled756({},"admin",true),true);
 assert.equal(telemetryEnabled756({},"admin",false),false);
 assert.equal(telemetryEnabled756({edition756:"public"},null,true),true);
 assert.equal(telemetryEnabled756({edition756:"public"},null,false),false);
 assert.equal(telemetryEnabled756({edition756:"traditional"},"admin",true),false);
 const old={brand:"Garagem",colors:{bg:"#ffffff"},screens:{sales:{title:"Vendas"}}};
 const changed=normalizeTheme({...old,edition756:"public"});
 assert.equal(changed.brand,old.brand);assert.deepEqual(changed.colors,old.colors);
 assert.equal(normalizeTheme({...changed,edition756:"traditional"}).screens.sales.title,"Vendas");
});
test("Notificações: recuperação completa, novos eventos, lançamento e entrega; sem repetição",()=>{
 const prefs=defaults756(),baseline=collectNotices756({},prefs,{quota:{sales:2,buys:1},events:[{id:"existing"}],mail:0},1000);
 assert.equal(baseline.fresh.length,0);
 const snap={quota:{sales:0,buys:1},deliveries:[{id:"u1",title:"Carro chegou"}],events:[{id:"existing"},{id:"e1",title:"Novo evento"}],launches:[{id:"c1",at:1500,title:"Novo carro"}],mail:1};
 const next=collectNotices756(baseline.data,prefs,snap,2000);
 assert.deepEqual(new Set(next.fresh.map(x=>x.type)),new Set(["sales","delivery","event","launch","mail"]));
 assert.equal(collectNotices756(next.data,prefs,snap,3000).fresh.length,0);
 const off=collectNotices756(baseline.data,{...prefs,delivery:false,event:false},snap,2000);
 assert.equal(off.fresh.some(x=>x.type==="delivery"||x.type==="event"),false);
});
test("Preferências isoladas por UID; histórico isolado por matriz/filial",()=>{
 const m=new Map(),store={getItem:k=>m.get(k),setItem:(k,v)=>m.set(k,v)};
 const a=readNoticeState756(store,"a","");a.prefs.delivery=false;a.data.items=[{id:"private"}];saveNoticeState756(store,"a","",a);
 assert.equal(readNoticeState756(store,"b","").prefs.delivery,true);
 assert.equal(readNoticeState756(store,"b","").data.items.length,0);
 assert.equal(readNoticeState756(store,"a","filial").prefs.delivery,false);
 assert.equal(readNoticeState756(store,"a","filial").data.items.length,0);
});
