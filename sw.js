// Network-first, offline fallback. Cache is isolated to this app.
const CACHE = 'vuhub-double-zero-v46';
const CORE = ['./','index.html','operations.html','operations.css','operations.js','academy-data.js','gym.html','nihongo.html','ngu-phap.html','ngu-phap-50.js','nihongo-tu.js','double-zero.css','double-zero.js','kana-game.js','fx.js','nihongo.js','quest.js','extras.js','theme.js','journal.js','maps.js','vu.js','clock.js','spy.js','cargames.js','talk.js','practice.js','mini-agent.js','meo-meo.js','lock.js','intro.js','shop.js','lich.js','home.js','yen.js','manifest.json','apple-touch-icon.png','icon-512.png','icon-192.png','data/news.json'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE && (k.startsWith('vuhub-double-zero-')||/^vuhub-v\d+$/.test(k))).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch', e=>{
 const req=e.request, url=new URL(req.url);
 if(req.method!=='GET'||url.origin!==self.location.origin||!url.pathname.startsWith(new URL(self.registration.scope).pathname))return;
 const key=url.origin+url.pathname;
 e.respondWith(fetch(req).then(async res=>{if(res.ok){const c=await caches.open(CACHE);await c.put(key,res.clone());}return res;}).catch(async()=>{const c=await caches.open(CACHE);return await c.match(key)|| (req.mode==='navigate'?await c.match(new URL('index.html',self.registration.scope).href):null)||Response.error();}));
});
