const C="monkey-chaos-1",put=r=>caches.open(C).then(c=>c.put("./",r)),get=()=>fetch("./",{cache:"no-cache"}),S=self;
S.addEventListener("install",e=>e.waitUntil(get().then(put).then(()=>S.skipWaiting())));
S.addEventListener("activate",e=>e.waitUntil(S.clients.claim()));
S.addEventListener("fetch",e=>{
const h=S.registration.scope,u=e.request.url.split(/[?#]/)[0];
if(e.request.mode!="navigate"||u!=h&&u!=h+"index.html")return;
e.respondWith(get().then(r=>{if(!r.ok)throw r;e.waitUntil(put(r.clone()));return r}).catch(()=>caches.match("./")))
});
