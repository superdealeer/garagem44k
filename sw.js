const CACHE="garagem44k-v51";
const ROOT=new URL("./",self.location.href);
const CORE=["./","./index.html","./styles.css?v=5.1","./manifest.webmanifest","./assets/app-icon-192.png","./assets/app-icon-512.png"];
self.addEventListener("install",e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE))));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith("garagem44k-")&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{
 const r=e.request,u=new URL(r.url);
 if(r.method!=="GET"||u.origin!==ROOT.origin||!u.pathname.startsWith(ROOT.pathname)||u.pathname.endsWith("/firebase-config.js"))return;
 if(r.mode==="navigate"){e.respondWith(fetch(r).catch(()=>caches.match("./index.html")));return;}
 if(!/\.(js|css|png|webp|jpg|jpeg|svg|woff2?|webmanifest)$/i.test(u.pathname))return;
 // Immutable versioned modules and artwork; no auth or database data is cached.
 e.respondWith(caches.open(CACHE).then(async c=>{const hit=await c.match(r);if(hit)return hit;const res=await fetch(r);if(res.ok&&res.type==="basic")try{await c.put(r,res.clone());}catch{}return res;}));
});
