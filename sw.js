/* Network-first: neue Versionen kommen sofort an, offline hilft der Cache. */
const CACHE="finanzatelier-r3";
const ASSETS=["./","./index.html","./style.css?v=3","./course.js?v=3","./investition.js?v=3","./finanzierung.js?v=3","./nachschlagen.js?v=3","./werkstatt.js?v=3","./transfer.js?v=3","./ui.js?v=3","./game.js?v=3","./cards.js?v=3","./plan.js?v=3","./training.js?v=3","./exam.js?v=3","./app.js?v=3","./hero.webp","./manifest.webmanifest","./icon-180.png","./icon-192.png","./icon-512.png"];
self.addEventListener("install",event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(ASSETS)).then(()=>self.skipWaiting())));
self.addEventListener("activate",event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith("finanzatelier-")&&key!==CACHE).map(key=>caches.delete(key)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",event=>{const req=event.request;if(req.method!=="GET"||new URL(req.url).origin!==self.location.origin)return;
 event.respondWith(fetch(req).then(res=>{if(res&&res.ok){const copy=res.clone();caches.open(CACHE).then(c=>c.put(req,copy))}return res}).catch(()=>caches.match(req).then(hit=>hit||(req.mode==="navigate"?caches.match("./index.html"):undefined))))});
