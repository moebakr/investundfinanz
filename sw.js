/* Network-first: neue Versionen kommen sofort an, offline hilft der Cache. */
const CACHE="finanzatelier-r6";
const ASSETS=["./","./index.html","./style.css?v=6","./course.js?v=6","./investition.js?v=6","./finanzierung.js?v=6","./nachschlagen.js?v=6","./werkstatt.js?v=6","./transfer.js?v=6","./ui.js?v=6","./material.js?v=6","./sync.js?v=6","./game.js?v=6","./cards.js?v=6","./stations.js?v=6","./path.js?v=6","./plan.js?v=6","./training.js?v=6","./exam.js?v=6","./app.js?v=6","./hero.webp","./manifest.webmanifest","./icon-180.png","./icon-192.png","./icon-512.png"];
self.addEventListener("install",event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(ASSETS)).then(()=>self.skipWaiting())));
self.addEventListener("activate",event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith("finanzatelier-")&&key!==CACHE).map(key=>caches.delete(key)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",event=>{const req=event.request;if(req.method!=="GET"||new URL(req.url).origin!==self.location.origin)return;
 event.respondWith(fetch(req).then(res=>{if(res&&res.ok){const copy=res.clone();caches.open(CACHE).then(c=>c.put(req,copy))}return res}).catch(()=>caches.match(req).then(hit=>hit||(req.mode==="navigate"?caches.match("./index.html"):undefined))))});
