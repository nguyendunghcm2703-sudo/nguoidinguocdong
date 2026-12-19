/* Service worker cho Từng Khoảnh Khắc. Bản mới chỉ kích hoạt sau khi người đọc xác nhận. */
var VERSION = 'tkk-dev';
var FONTS = 'tkk-fonts-v1';
var SHELL = ['/','/index.html','/css/style.css','/js/content.js','/js/chiem-nghiem.js','/js/app.js','/manifest.webmanifest','/icons/icon-192.png','/icons/icon-512.png','/icons/apple-touch-icon.png'];

function shellKey(input) {
  var url = new URL(typeof input === 'string' ? input : input.url, self.registration.scope);
  url.search = '__tkk_shell=' + encodeURIComponent(VERSION);
  url.hash = '';
  return new Request(url.href);
}

self.addEventListener('install',function(e){
  /* Cache key riêng để worker cũ không vô tình phục vụ shell của bản đang chờ. */
  e.waitUntil(caches.open(VERSION).then(function(cache){
    return cache.addAll(SHELL.map(function(path){return shellKey(path);}));
  }));
});
self.addEventListener('message',function(e){
  if(e.data&&e.data.type==='SKIP_WAITING')self.skipWaiting();
});
self.addEventListener('activate',function(e){
  e.waitUntil(caches.keys().then(function(keys){
    return Promise.all(keys.filter(function(k){return k!==VERSION&&k!==FONTS;}).map(function(k){return caches.delete(k);}));
  }).then(function(){return self.clients.claim();}));
});
function networkFirst(req){
  return caches.open(VERSION).then(function(cache){
    var fromCache=cache.match(shellKey(req)).then(function(hit){
      if(hit)return hit;
      return cache.match(req).then(function(normalHit){
        if(normalHit)return normalHit;
        return req.mode==='navigate'?cache.match(shellKey(new URL('index.html',self.registration.scope).href)):undefined;
      });
    });
    return new Promise(function(resolve){
      var settled=false;
      var timer=setTimeout(function(){fromCache.then(function(hit){if(hit&&!settled){settled=true;resolve(hit);}});},4000);
      fetch(req,{cache:'no-cache'}).then(function(res){
        clearTimeout(timer);
        if(res&&res.ok)cache.put(req,res.clone()).catch(function(){});
        if(!settled){settled=true;resolve(res);}
      }).catch(function(){
        clearTimeout(timer);
        fromCache.then(function(hit){if(!settled){settled=true;resolve(hit||Response.error());}});
      });
    });
  });
}
function staleWhileRevalidate(req,name){
  return caches.open(name).then(function(cache){
    return cache.match(req).then(function(hit){
      var net=fetch(req).then(function(res){
        if(res&&(res.ok||res.type==='opaque'))cache.put(req,res.clone());
        return res;
      }).catch(function(){return hit;});
      return hit||net;
    });
  });
}
self.addEventListener('fetch',function(e){
  var req=e.request;
  if(req.method!=='GET')return;
  var url=new URL(req.url);
  if(url.origin===self.location.origin&&/\/api\//.test(url.pathname)){
    if(/\/api\/(audio-list|chiem-nghiem|stories|settings)$/.test(url.pathname))e.respondWith(networkFirst(req));
    return;
  }
  if(url.origin===self.location.origin&&/\/audio\//.test(url.pathname))return;
  if(url.origin===self.location.origin&&/\/admin(\.html)?$|\/js\/admin\.js$/.test(url.pathname))return;
  if(url.origin===self.location.origin)e.respondWith(networkFirst(req));
  else if(url.hostname==='fonts.googleapis.com'||url.hostname==='fonts.gstatic.com')e.respondWith(staleWhileRevalidate(req,FONTS));
});
