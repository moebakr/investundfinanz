/* Network-first: neue Versionen kommen sofort an, offline hilft der Cache. */
const CACHE="finanzatelier-r7";
const ASSETS=["./","./index.html","./style.css?v=7","./course.js?v=7","./investition.js?v=7","./finanzierung.js?v=7","./nachschlagen.js?v=7","./werkstatt.js?v=7","./transfer.js?v=7","./ui.js?v=7","./material.js?v=7","./sync.js?v=7","./game.js?v=7","./cards.js?v=7","./stations.js?v=7","./path.js?v=7","./plan.js?v=7","./training.js?v=7","./exam.js?v=7","./tour.js?v=7","./app.js?v=7","./hero.webp","./manifest.webmanifest","./icon-180.png","./icon-192.png","./icon-512.png"];
self.addEventListener("install",event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(ASSETS)).then(()=>self.skipWaiting())));
self.addEventListener("activate",event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith("finanzatelier-")&&key!==CACHE).map(key=>caches.delete(key)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",event=>{const req=event.request;if(req.method!=="GET"||new URL(req.url).origin!==self.location.origin)return;
 event.respondWith(fetch(req).then(res=>{if(res&&res.ok){const copy=res.clone();caches.open(CACHE).then(c=>c.put(req,copy))}return res}).catch(()=>caches.match(req).then(hit=>hit||(req.mode==="navigate"?caches.match("./index.html"):undefined))))});
