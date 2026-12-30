const V='maysoon-12d0eb45';
const FILES=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','favicon.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('maysoon-')&&n!==V).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
// الشبكة أولاً ليصل التحديث فوراً، والنسخة المخزنة عند انقطاع الإنترنت
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
e.respondWith(fetch(r).then(res=>{if(res.ok){const copy=res.clone();caches.open(V).then(c=>c.put(r,copy))}return res}).catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||(r.mode==='navigate'?caches.match('index.html'):Response.error()))))});
