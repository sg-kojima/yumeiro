// オフライン用。一度ひらくと全部を端末に置き、ネットなしでも動く。CACHE の名前は中身から自動で決まる
const PRE = 'gakushu-', CACHE = PRE + 'fc3937257a';
const FILES = ["./","index.html","manifest.json","css/fonts.css","js/content.js","js/pics.js","js/strokes.js","js/chars.js","js/yomi.js","js/voice.js","js/app.js","css/app.css","fonts/klee-0.woff2","fonts/klee-1.woff2","fonts/maru5-0.woff2","fonts/maru5-1.woff2","fonts/maru7-0.woff2","fonts/maru7-1.woff2","fonts/andika-0.woff2","icons/icon-180.png","icons/icon-192.png","icons/icon-512.png"];
// 録音は大きいので別に置き、中身が変わったときだけ取り直す。取れなくても画面は動く（あとで鳴らすときに取る）
const VOICE = PRE + 'voice-ed0ef036', SOUNDS = ["voice/73f8b74b.mp3","voice/f9b6a90e.mp3","voice/728f63de.mp3","voice/077eabe2.mp3","voice/dcdcfd6f.mp3","voice/e82a28f2.mp3","voice/2cdc1f47.mp3","voice/e5496628.mp3","voice/d8f14a5b.mp3","voice/75f9c77c.mp3","voice/47a9f1d7.mp3","voice/85160e91.mp3"];
const sounds = async () => { const c = await caches.open(VOICE); for (const f of SOUNDS) if (!await c.match(f)) await c.add(new Request(f, { cache: 'reload' })); };
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
// 同じ場所に ゆめいろタウン などのキャッシュもあるので、自分の古い版だけを消す
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith(PRE) && k !== CACHE && k !== VOICE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('message', e => { if (e.data === 'sounds') e.waitUntil(sounds().catch(() => {})); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.open(/\/voice\/\w+\.mp3$/.test(new URL(e.request.url).pathname) ? VOICE : CACHE).then(async c => {
    const hit = await c.match(e.request, { ignoreSearch: true }); if (hit) return hit;
    try { const r = await fetch(e.request); if (r.ok) c.put(e.request, r.clone()); return r; } catch (x) { if (e.request.mode === 'navigate') return (await c.match('index.html')) || Response.error(); throw x; }
  }));
});
