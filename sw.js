const VERSION="914", STATIC="garagem44k-static-"+VERSION, ART="garagem44k-art-"+VERSION;
const ROOT=new URL("./",self.location.href),CORE=["./","./index.html","./styles.css?v=9.1.4","./src/systems/sales/sales900.css?v=9.1.4","./src/systems/sales/marketplace903.css?v=9.1.4","./deck-741.css?v=9.1.4","./src/presentation/departments766.css?v=9.1.4","./src/presentation/bank-identity768.css?v=9.1.4","./src/presentation/admin-console769.css?v=9.1.4","./src/presentation/cockpit758.css?v=9.1.4","./src/presentation/navigation770.css?v=9.1.4","./manifest.webmanifest","./assets/app-icon-192.png","./assets/app-icon-512.png",...Array.from({length:8},(_,i)=>"./src/catalog-data/vehicles-"+String(i+1).padStart(2,"0")+".json?v=9.1.4")];
const pending=new Map();let assetWrites=0;
self.addEventListener("install",e=>e.waitUntil(caches.open(STATIC).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith("garagem44k-")&&![STATIC,ART].includes(k)).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
async function cacheResponse(cache,request,response,art=false){
 if(!response.ok||response.type!=="basic")return;
 try{await cache.put(request,response.clone());if(art&&++assetWrites%12===0){const keys=await cache.keys();for(const key of keys.slice(0,Math.max(0,keys.length-144)))await cache.delete(key);}}catch{}
}
async function staticRequest(r,art,event){
 const c=await caches.open(art?ART:STATIC),hit=await c.match(r);if(hit)return hit;
 let task=pending.get(r.url);
 if(!task){
  task=fetch(r);pending.set(r.url,task);
  const writing=task.then(res=>cacheResponse(c,r,res,art)).catch(()=>{}).finally(()=>pending.delete(r.url));
  event.waitUntil(writing);
 }
 return (await task).clone();
}
async function navigate(r){
 const cache=await caches.open(STATIC);
 try{const res=await fetch(r,{cache:"no-store"});if(res.ok)await cacheResponse(cache,r,res);return res;}
 catch{return await cache.match(r)||await cache.match(new URL(r.url).pathname.endsWith("studio.html")?"./studio.html":"./index.html")||Response.error();}
}
self.addEventListener("fetch",e=>{
 const r=e.request,u=new URL(r.url);
 // Nunca armazenamos respostas de autenticação, Firestore, páginas privadas ou dados de conta.
 if(r.method!=="GET"||u.origin!==ROOT.origin||!u.pathname.startsWith(ROOT.pathname)||u.pathname.endsWith("/firebase-config.js")||u.pathname.includes("/src/event-data/"))return;
 if(r.mode==="navigate"){e.respondWith(navigate(r));return;}
 if(/\/assets\/(classics|custom|legends|luxury|mainstream|premium|prestige|vip)-showroom\.png$/.test(u.pathname)){u.pathname=u.pathname.replace(/\.png$/,".webp");e.respondWith(staticRequest(new Request(u.href),true,e));return;}
 const isArt=/\.(png|webp|jpg|jpeg|svg|avif|woff2?)$/i.test(u.pathname);
 if(isArt||/\.(js|css|webmanifest|json)$/i.test(u.pathname))e.respondWith(staticRequest(r,isArt,e));
});
// Notification clicks return to the installed game (no arbitrary remote URLs).
self.addEventListener("notificationclick",event=>{
 event.notification.close();
 event.waitUntil((async()=>{const clients=await self.clients.matchAll({type:"window",includeUncontrolled:true});const current=clients.find(c=>c.url.startsWith(ROOT.href));if(current)return current.focus();return self.clients.openWindow(ROOT.href);})());
});
