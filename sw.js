// Airfield Database v28 - cache-first service worker.
// Everything is cached on first load; the app then runs fully offline and never waits on the network.
// Bump CACHE when shipping a new version so old files are replaced.
var CACHE='afdb-v28';
var FILES=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','icon-maskable-512.png','apple-touch-icon.png'].concat(["taxi/EGUL.jpg", "taxi/EGUN.jpg", "taxi/ETAD.jpg", "taxi/ETAR.jpg", "taxi/FJDG.jpg", "taxi/KCEF.jpg", "taxi/KDOV.jpg", "taxi/KPSM.jpg", "taxi/KSUU.jpg", "taxi/OBBI.jpg", "taxi/OEPS.jpg", "taxi/OKKK.jpg", "taxi/PAED.jpg", "taxi/PGUA.jpg", "taxi/PHNL.jpg", "taxi/RJTY.jpg", "taxi/RKSO.jpg", "taxi/RODN.jpg"]);
self.addEventListener('install',function(e){e.waitUntil(caches.open(CACHE).then(function(c){return c.addAll(FILES)}).then(function(){return self.skipWaiting()}))});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return k!==CACHE}).map(function(k){return caches.delete(k)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener('fetch',function(e){if(e.request.method!=='GET')return;
 e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(function(r){return r||fetch(e.request).catch(function(){return caches.match('index.html')})}))});
