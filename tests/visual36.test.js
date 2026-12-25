import test from "node:test";
import assert from "node:assert/strict";
import {cars,getItem,applyCatalog} from "../src/catalog.js";
import {newGame,eventList} from "../src/engine.js";
import {compactImg,img} from "../src/ui.js";
import {eventArtMap} from "../src/event-art.js";
import {normalizeFrame,visualPatch,visualKey} from "../src/visual-assets.js";
import {eventTemplates} from "../src/beta.js";
import {makeAnnouncement,activeAnnouncements} from "../src/announcements.js";
import {announcementBanner} from "../src/announcement-ui.js";
import {marketVehicleCard} from "../src/vehicle-cards.js";
import {editImagesModal} from "../src/visual-admin-ui.js";
test("imagem principal, render compacto e enquadramento são independentes",()=>{
 const base=getItem("v1");assert.match(compactImg(base),/automatic-cutout/);
 const patch=visualPatch({image:"https://example.com/card.webp",compactImage:"https://example.com/transparent.webp",zoom:170,x:50,y:70,fit:"contain"});
 applyCatalog(Date.now(),{v1:{media:patch}});
 const c=getItem("v1");assert.match(img(c),/card\.webp/);assert.match(img(c),/--photo-zoom:1\.7/);assert.match(compactImg(c),/explicit-cutout/);assert.match(compactImg(c),/transparent\.webp/);
 assert.match(editImagesModal(c),/Salvar imagens/);assert.match(marketVehicleCard(c,{...newGame(),uiRole:"admin"}),/admin-images/);
 assert(!marketVehicleCard(c,newGame()).includes("admin-images"));
 assert.throws(()=>visualPatch({image:"javascript:alert(1)"}),/imagem/);
 assert.deepEqual(normalizeFrame({zoom:999,x:-5,y:200}),{zoom:220,x:0,y:100,fit:"cover"});
 applyCatalog(Date.now(),{});
});
test("identidade dos eventos é única inclusive quando dois administradores escolhem o mesmo carro",()=>{
 const s=newGame(),now=Date.now();
 const events=[...eventList(s,now),...eventTemplates.map(t=>({id:"fake-period-"+t.id,group:"Periódico",templateId:t.id})),{id:"special-1",group:"Especial",artModelId:"v1"},{id:"special-2",group:"Especial",artModelId:"v1"}];
 const map=eventArtMap(events,s,now),art=events.map(e=>visualKey(getItem(map.get(e.id))));
 assert.equal(art.length,new Set(art).size);assert(art.every(Boolean));assert.deepEqual([...map],[...eventArtMap(events,s,now)]);
});
test("comunicado tem calendário BRT e conteúdo escapado; apenas dentro da janela",()=>{
 const now=Date.parse("2026-12-25T12:00:00-03:00");
 const a=makeAnnouncement({title:"<script>teste</script>",message:"<b>aviso</b>",type:"Comunicado",modelId:"v1",start:"2026-12-26T10:00",end:"2026-12-27T10:00"},now,"a",id=>!!getItem(id));
 assert.equal(a.start,Date.parse("2026-12-26T10:00:00-03:00"));const world={announcements:[a]};
 assert.equal(activeAnnouncements(world,now).length,0);assert.equal(activeAnnouncements(world,a.start).length,1);assert.equal(activeAnnouncements(world,a.end).length,0);
 const html=announcementBanner(world,false,a.start);assert.match(html,/&lt;script&gt;/);assert(!html.includes("<script>"));assert.match(html,/compact-car/);
 assert.throws(()=>makeAnnouncement({title:"a",message:"b",type:"Comunicado",modelId:"missing"},now,"x",()=>false),/veículo/);
});
test("recorte de fundo uniforme mantém o objeto, com alfa nas bordas",async()=>{
 const {matteEdgeBackground}=await import("../src/vehicle-image.js"),w=30,h=20,data=new Uint8ClampedArray(w*h*4);
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=(y*w+x)*4,car=x>=6&&x<=24&&y>=7&&y<=15;data[i]=car?180:35;data[i+1]=car?95:35;data[i+2]=car?30:35;data[i+3]=255;}
 const cut=matteEdgeBackground(data,w,h,20);assert.equal(cut.data[3],0);assert.equal(cut.data[(10*w+10)*4+3],255);assert(cut.bounds.x>0);
});
