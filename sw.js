// Dùng ngoại tuyến: ưu tiên bản mới trên mạng, mất mạng thì dùng bản đã lưu
const CACHE = 'vuhub-v32';
const CORE = ['./', 'index.html', 'kana-game.js', 'fx.js', 'nihongo.js', 'quest.js', 'extras.js', 'theme.js', 'journal.js', 'maps.js', 'vu.js', 'clock.js', 'spy.js', 'cargames.js', 'talk.js', 'practice.js', 'mini-agent.js', 'shop.js', 'lich.js', 'gym.html', 'home.js', 'manifest.json', 'apple-touch-icon.png', 'icon-512.png', 'data/news.json'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE)
    .then((c) => Promise.all(CORE.map((u) => c.add(new Request(u, { cache: 'reload' })).catch(() => {}))))
    .then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  const own = url.origin === self.location.origin;
  const font = url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com';
  if (!own && !font) return; // bản đồ và tìm đường luôn cần mạng
  const key = own ? url.origin + url.pathname : req.url;
  e.respondWith(
    fetch(req).then((res) => {
      if (res.ok || res.type === 'opaque') {
        const copy = res.clone();
        e.waitUntil(caches.open(CACHE).then((c) => c.put(key, copy)));
      }
      return res;
    }).catch(() => caches.match(key).then((hit) => hit || (req.mode === 'navigate' ? caches.match(new URL('index.html', self.location).href) : Response.error())))
  );
});
