const C="dgf-v103";
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(["manifest.webmanifest","icon-512.png","zxing.min.js","html5-qrcode.min.js","quagga.min.js","zxing-wasm-reader.js","zxing_reader.wasm"])))});
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{
  if(e.request.url.includes("googleapis.com")||e.request.url.includes("accounts.google.com")||e.request.url.includes("script.google.com")||e.request.url.includes("script.googleusercontent.com")||e.request.url.includes("api.nal.usda.gov")||e.request.url.includes("openfoodfacts.org")||e.request.url.includes("unpkg.com")||e.request.url.includes("jsdelivr.net")||e.request.method!=="GET")return;
  // Network-first for pages so updates land immediately; cache fallback offline.
  e.respondWith(fetch(e.request).then(r=>{const copy=r.clone();caches.open(C).then(c=>c.put(e.request,copy));return r;})
    .catch(()=>caches.match(e.request)));
});
