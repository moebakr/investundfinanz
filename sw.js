/* Network-first: neue Versionen kommen sofort an, offline hilft der Cache. */
const CACHE="finanzatelier-r5";
const ASSETS=["./","./index.html","./style.css?v=5","./course.js?v=5","./investition.js?v=5","./finanzierung.js?v=5","./nachschlagen.js?v=5","./werkstatt.js?v=5","./transfer.js?v=5","./ui.js?v=5","./material.js?v=5","./sync.js?v=5","./game.js?v=5","./cards.js?v=5","./plan.js?v=5","./training.js?v=5","./exam.js?v=5","./app.js?v=5","./hero.webp","./manifest.webmanifest","./icon-180.png","./icon-192.png","./icon-512.png"];
self.addEventListener("install",event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(ASSETS)).then(()=>self.skipWaiting())));
self.addEventListener("activate",event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith("finanzatelier-")&&key!==CACHE).map(key=>caches.delete(key)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",event=>{const req=event.request;if(req.method!=="GET"||new URL(req.url).origin!==self.location.origin)return;
 event.respondWith(fetch(req).then(res=>{if(res&&res.ok){const copy=res.clone();caches.open(CACHE).then(c=>c.put(req,copy))}return res}).catch(()=>caches.match(req).then(hit=>hit||(req.mode==="navigate"?caches.match("./index.html"):undefined))))});
