// FIRRY v16 - offline-first service worker.
// Opens instantly from the cache with NO network (in flight). When online it quietly refreshes the
// cache in the background; the new version is used the next time the app is opened.
var CACHE='firry-v18';
var FILES=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','apple-touch-icon.png'];
self.addEventListener('install',function(e){
  e.waitUntil(caches.open(CACHE).then(function(c){
    return Promise.all(FILES.map(function(f){return fetch(new Request(f,{cache:'reload'})).then(function(r){if(r&&r.ok)return c.put(f,r)}).catch(function(){})}))
  }).then(function(){return self.skipWaiting()}));
});
self.addEventListener('activate',function(e){
  e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return k!==CACHE&&k.indexOf('firry-')===0}).map(function(k){return caches.delete(k)}))}).then(function(){return self.clients.claim()}));
});
self.addEventListener('fetch',function(e){
  var req=e.request;if(req.method!=='GET')return;
  var url=new URL(req.url);if(url.origin!==location.origin)return;
  var nav=req.mode==='navigate';
  e.respondWith(caches.open(CACHE).then(function(c){
    return c.match(nav?'index.html':req,{ignoreSearch:true}).then(function(hit){
      var net=fetch(req,{cache:'no-cache'}).then(function(r){if(r&&r.ok){c.put(nav?'index.html':req,r.clone())}return r}).catch(function(){return null});
      if(hit){e.waitUntil(net);return hit}              // cached: answer immediately, refresh in background
      return net.then(function(r){return r||c.match('index.html').then(function(h){return h||new Response('FIRRY is not cached yet - open it once with internet.',{status:503,headers:{'Content-Type':'text/plain'}})})});
    });
  }));
});
