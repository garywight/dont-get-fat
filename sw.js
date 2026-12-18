const C="dgf-v1";
self.addEventListener("install",e=>e.waitUntil(caches.open(C).then(c=>c.addAll([".","index.html","manifest.webmanifest","icon-512.png"]))));
self.addEventListener("fetch",e=>{if(e.request.url.includes("googleapis.com"))return;
e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)))});
