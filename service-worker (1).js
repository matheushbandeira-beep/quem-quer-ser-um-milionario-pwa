
self.addEventListener('install', function(e) {
  e.waitUntil(
    caches.open('milionario-store').then(function(cache) {
      return cache.addAll([
        './quem_quer_ser_um_milionario_mobile.html',
        './manifest.json'
      ]);
    })
  );
});

self.addEventListener('fetch', function(e) {
  e.respondWith(
    caches.match(e.request).then(function(response) {
      return response || fetch(e.request);
    })
  );
});
