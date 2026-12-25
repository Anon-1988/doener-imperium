var CACHE="doener-v1";
var DATEIEN=["./","./index.html","./manifest.json","./icon-192.png","./icon-512.png"];

self.addEventListener("install",function(e){
  e.waitUntil(caches.open(CACHE).then(function(c){return c.addAll(DATEIEN);}));
  self.skipWaiting();
});

self.addEventListener("activate",function(e){
  e.waitUntil(caches.keys().then(function(namen){
    return Promise.all(namen.map(function(n){
      if(n!==CACHE){return caches.delete(n);}
    }));
  }));
  self.clients.claim();
});

self.addEventListener("fetch",function(e){
  e.respondWith(
    fetch(e.request).then(function(antwort){
      var kopie=antwort.clone();
      caches.open(CACHE).then(function(c){c.put(e.request,kopie);});
      return antwort;
    }).catch(function(){
      return caches.match(e.request);
    })
  );
});
