// オフライン用。一度ひらくと全部を端末に置き、ネットなしでも動く。CACHE の名前は中身から自動で決まる
const PRE = 'gakushu-', CACHE = PRE + 'dd539fdad6';
const FILES = ["./","index.html","manifest.json","css/fonts.css","js/content.js","js/think.js","js/pics.js","js/strokes.js","js/chars.js","js/yomi.js","js/voice.js","js/kotoba.js","js/games.js","js/deco.js","js/app.js","css/app.css","css/games.css","css/think.css","css/kotoba.css","css/deco.css","fonts/klee-0.woff2","fonts/klee-1.woff2","fonts/klee-2.woff2","fonts/maru5-0.woff2","fonts/maru5-1.woff2","fonts/maru5-2.woff2","fonts/maru7-0.woff2","fonts/maru7-1.woff2","fonts/maru7-2.woff2","fonts/andika-0.woff2","icons/icon-180.png","icons/icon-192.png","icons/icon-512.png"];
// 録音は大きいので別に置き、中身が変わったときだけ取り直す。取れなくても画面は動く（あとで鳴らすときに取る）
const VOICE = PRE + 'voice-3aeea732', SOUNDS = ["voice/65ac6f25.mp3","voice/4040dd7a.mp3","voice/56a36e8e.mp3","voice/0486057e.mp3","voice/96d6fd6f.mp3","voice/367a6919.mp3","voice/368e069a.mp3","voice/88e4afeb.mp3","voice/cdf0c733.mp3","voice/b9343445.mp3","voice/75691aed.mp3","voice/4ce4ed62.mp3","voice/59d56720.mp3","voice/bd6fb65f.mp3","voice/0b2757fb.mp3","voice/ea2b066f.mp3","voice/9e840b8a.mp3","voice/02900e3f.mp3","voice/49bf7d9c.mp3","voice/376cb696.mp3","voice/ce09b778.mp3","voice/dd6de767.mp3"];
// ファイル名は中身から決まるので、前の版で取った録音はそのまま使い、増えた分だけ取る
const sounds = async () => { const c = await caches.open(VOICE); for (const f of SOUNDS) if (!await c.match(f)) { const old = await caches.match(f); if (old) await c.put(f, old); else await c.add(new Request(f, { cache: 'reload' })); }
  for (const k of await caches.keys()) if (k.startsWith(PRE + 'voice-') && k !== VOICE) await caches.delete(k); };
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
// 同じ場所に ゆめいろタウン などのキャッシュもあるので、自分の古い版だけを消す
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith(PRE) && k !== CACHE && !k.startsWith(PRE + 'voice-')).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('message', e => { if (e.data === 'sounds') e.waitUntil(sounds().catch(() => {})); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.open(/\/voice\/\w+\.mp3$/.test(new URL(e.request.url).pathname) ? VOICE : CACHE).then(async c => {
    const hit = await c.match(e.request, { ignoreSearch: true }); if (hit) return hit;
    try { const r = await fetch(e.request); if (r.ok) c.put(e.request, r.clone()); return r; } catch (x) { if (e.request.mode === 'navigate') return (await c.match('index.html')) || Response.error(); throw x; }
  }));
});
