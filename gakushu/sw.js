// オフライン用。一度ひらくと全部を端末に置き、ネットなしでも動く。CACHE の名前は中身から自動で決まる
const PRE = 'gakushu-', CACHE = PRE + '9b9b07036d';
const FILES = ["./","index.html","manifest.json","css/fonts.css","js/content.js","js/pics.js","js/strokes.js","js/chars.js","js/yomi.js","js/app.js","css/app.css","fonts/klee-0.woff2","fonts/klee-1.woff2","fonts/maru5-0.woff2","fonts/maru5-1.woff2","fonts/maru7-0.woff2","fonts/maru7-1.woff2","fonts/andika-0.woff2","icons/icon-180.png","icons/icon-192.png","icons/icon-512.png"];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
// 同じ場所に ゆめいろタウン などのキャッシュもあるので、自分の古い版だけを消す
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith(PRE) && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.open(CACHE).then(async c => {
    const hit = await c.match(e.request, { ignoreSearch: true }); if (hit) return hit;
    try { const r = await fetch(e.request); if (r.ok) c.put(e.request, r.clone()); return r; } catch (x) { if (e.request.mode === 'navigate') return (await c.match('index.html')) || Response.error(); throw x; }
  }));
});
