// Airfield Database v23 - cache-first service worker.
// Everything is cached on first load; the app then runs fully offline and never waits on the network.
// Bump CACHE when shipping a new version so old files are replaced.
var CACHE='afdb-v23';
var FILES=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','icon-maskable-512.png','apple-touch-icon.png'].concat(["taxi/EGUL_airport_map_highlighted.pdf", "taxi/EGUN_airport_map_highlighted.pdf", "taxi/ETAD_airport_map_highlighted.pdf", "taxi/ETAR_airport_map_highlighted.pdf", "taxi/FJDG_airport_map_highlighted.pdf", "taxi/KCEF_airport_map_highlighted.pdf", "taxi/KDOV_airport_map_highlighted.pdf", "taxi/KPSM_airport_map_highlighted.pdf", "taxi/KSUU_airport_map_highlighted.pdf", "taxi/OBBI_airport_map_highlighted.pdf", "taxi/OEPS_airport_map_highlighted.pdf", "taxi/OKKK_airport_map_highlighted.pdf", "taxi/PAED_airport_map_highlighted.pdf", "taxi/PGUA_airport_map_highlighted.pdf", "taxi/PHNL_airport_map_highlighted.pdf", "taxi/RJTY_airport_map_highlighted.pdf", "taxi/RKSO_airport_map_highlighted.pdf", "taxi/RODN_airport_map_highlighted.pdf"]);
self.addEventListener('install',function(e){e.waitUntil(caches.open(CACHE).then(function(c){return c.addAll(FILES)}).then(function(){return self.skipWaiting()}))});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return k!==CACHE}).map(function(k){return caches.delete(k)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener('fetch',function(e){if(e.request.method!=='GET')return;
 e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(function(r){return r||fetch(e.request).catch(function(){return caches.match('index.html')})}))});
