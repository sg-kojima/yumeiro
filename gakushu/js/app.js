/* 画面と出題のしくみ。教材は content.js、書き順は strokes.js、絵は pics.js。 */
{
const C = window.CONTENT, P = window.PICS, K = window.STROKES;
const app = document.getElementById('app'), live = document.getElementById('live');
const TERM = ['にゅうがく まえ', '1がっき', '2がっき', '3がっき'], TERMJ = ['入学前', '1学期', '2学期', '3学期'];
const esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const day = (t = Date.now()) => { const d = new Date(t); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const some = (a, n) => shuffle(a).slice(0, n);
const el = s => app.querySelector(s), all = s => [...app.querySelectorAll(s)];
const LES = new Map(C.lessons.map(l => [l.id, l])), SUB = new Map(C.subjects.map(s => [s.id, s]));
const item = (l, k) => LES.get(l)?.items.find(i => i.k === k);

/* ── 絵 ── */
const art = p => `<svg class="pic" viewBox="0 0 32 32" aria-hidden="true">${P[p] || ''}</svg>`;
const ico = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const I = { home: ico('<path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z"/>'), x: ico('<path d="M6 6l12 12M18 6L6 18"/>'), say: ico('<path d="M4 9v6h4l5 4V5L8 9zM16.500 9q2 3 0 6M19 6.500q4 5.500 0 11"/>'), pen: ico('<path d="M5 19l1-5L16 4l4 4L10 18zM14 6l4 4"/>'), chart: ico('<path d="M5 20v-7M12 20V5M19 20v-10"/>'), seal: ico('<path d="M12 3l2.600 5.600 6 .8-4.400 4.200 1.100 6-5.300-3-5.300 3 1.100-6L3.400 9.400l6-.8z"/>') };
const stamp = (box, big) => { box.insertAdjacentHTML('beforeend', hana.replace('class="hana"', `class="hana maru${big ? ' big-maru' : ''}"`).replace(/<path /g, '<path pathLength="1" ')); }; // せいかいの はなまる。うずまき、花びらの順に描く
const hana = (() => { // はなまる: うずまき＋花びら
  let d = ''; for (let t = 0; t <= 2.35 * 2 * Math.PI; t += .16) { const r = 5 + t * 3.05, a = t - .6; d += (d ? 'L' : 'M') + (100 + r * Math.cos(a)).toFixed(1) + ' ' + (100 + r * Math.sin(a)).toFixed(1); }
  let e = ''; const n = 9; for (let i = 0; i <= n; i++) { const a = i * 2 * Math.PI / n - .4, b = a - Math.PI / n, x = r => (100 + r * Math.cos(a)).toFixed(1) + ' ' + (100 + r * Math.sin(a)).toFixed(1); e += i ? `Q${(100 + 112 * Math.cos(b)).toFixed(1)} ${(100 + 112 * Math.sin(b)).toFixed(1)} ${x(60)}` : 'M' + x(60); }
  return `<svg class="hana" viewBox="0 0 200 200" role="img" aria-label="はなまる" fill="none" stroke="#d8352f" stroke-width="6.500" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/><path d="${e}"/></svg>`;
})();
const FIG = { tri: '<path d="M50 12L92 86H8z"/>', tri2: '<path d="M14 20L88 40L34 90z"/>', sq: '<path d="M16 16H84V84H16z"/>', rect: '<path d="M6 32H94V70H6z"/>', dia: '<path d="M50 6L94 50L50 94L6 50z"/>', cir: '<circle cx="50" cy="50" r="42"/>' };
const face = c => typeof c === 'string' ? `<span class="k">${esc(c)}</span>` : c.pic ? `<span class="art">${art(c.pic)}</span>` : c.svg ? c.svg : c.fig ? `<svg class="art" viewBox="0 0 100 100" fill="var(--c)">${FIG[c.fig]}</svg>` : c.en ? `<span class="en">${esc(c.en)}${c.kana ? `<small>${esc(c.kana)}</small>` : ''}</span>` : `<span class="k">${esc(c.txt)}</span>`;
/* 10のわくに ならべた おはじき。cols は1こずつの種類 a / b / x(とった) / o(から) */
const beads = s => { const n = s.length, fr = Math.ceil(n / 10), w = fr * 164 - 14; let o = ''; for (let f = 0; f < fr; f++) { o += `<rect x="${f * 164 + 1}" y="1" width="148" height="62" rx="8" fill="#fff" stroke="#b9a35a" stroke-width="2"/>`; for (let i = 0; i < 10; i++) { const c = s[f * 10 + i], x = f * 164 + 17 + (i % 5) * 29, y = 17 + Math.floor(i / 5) * 29; if (c) o += c === 'x' ? `<circle cx="${x}" cy="${y}" r="11" fill="none" stroke="#a8a3ae" stroke-width="2.500" stroke-dasharray="4 3"/>` : c === 'o' ? '' : `<circle cx="${x}" cy="${y}" r="11.500" fill="${c === 'a' ? '#2272c3' : '#e8742a'}"/>`; } } return `<svg viewBox="0 0 ${w} 64" width="${w * 1.15}" aria-hidden="true">${o}</svg>`; };
const tens = n => { const t = Math.floor(n / 10), u = n % 10; let o = '', x = 4; for (let i = 0; i < t; i++, x += 24) { o += `<rect x="${x}" y="4" width="18" height="140" rx="4" fill="#2272c3"/>`; for (let j = 1; j < 10; j++) o += `<path d="M${x} ${4 + j * 14}h18" stroke="#fff" stroke-width="1.500"/>`; } x += 12; for (let j = 0; j < u; j++) o += `<rect x="${x + (j > 4 ? 26 : 0)}" y="${126 - (j % 5) * 22}" width="18" height="18" rx="4" fill="#e8742a"/>`; const w = x + (u > 5 ? 48 : u ? 22 : 0); return `<svg viewBox="0 0 ${w} 148" width="${w * 1.35}" style="max-width:100%;height:auto;flex:none" aria-hidden="true">${o}</svg>`; };
const clock = (h, m) => { let o = '<circle cx="100" cy="100" r="95" fill="#fff" stroke="#2272c3" stroke-width="8"/>'; for (let i = 0; i < 60; i++) o += `<path d="M100 ${i % 5 ? 13 : 11}V${i % 5 ? 17 : 21}" stroke="#2b2a33" stroke-width="${i % 5 ? 1.2 : 3}" transform="rotate(${i * 6} 100 100)"/>`; for (let i = 1; i < 13; i++) { const a = i * Math.PI / 6; o += `<text x="${100 + 66 * Math.sin(a)}" y="${107 - 66 * Math.cos(a)}" text-anchor="middle" font-size="20" font-weight="700">${i}</text>`; } return `<svg viewBox="0 0 200 200" style="width:min(340px,46vh);max-width:100%" role="img" aria-label="とけい">${o}<path d="M100 100V56" stroke="#d8352f" stroke-width="9" stroke-linecap="round" transform="rotate(${h % 12 * 30 + m / 2} 100 100)"/><path d="M100 100V24" stroke="#2b2a33" stroke-width="5" stroke-linecap="round" transform="rotate(${m * 6} 100 100)"/><circle cx="100" cy="100" r="7"/></svg>`; };

/* ── 保存 ── 1回の学習＝1件。端末内に置き、使えるときはアカウントにも控える */
const LS = 'gakushu1', store = (k, v) => { try { if (v === undefined) return JSON.parse(localStorage.getItem(LS + k)); localStorage.setItem(LS + k, JSON.stringify(v)); } catch { return null; } };
let log = (store('log') || []).filter(s => s && s.id), db = null, base = '', saved = false;
const set = { n: 8, voice: true, off: [], ...(store('set') || {}) };
const byTime = () => log.sort((a, b) => a.at - b.at);
const push = async s => { try { await db.doc(base + '/' + s.id).set(s); return true; } catch { return false; } };
let sent = new Set();
const connect = async () => {
  if (!window.claude?.use) return;
  try {
    const [d, u] = await Promise.all([claude.use('db'), claude.use('user')]); if (!d || !u) return;
    const id = await u.id(); if (!id) return; db = d; base = 'data/users/' + id;
    db.collection(base).onSnapshot(async snap => {
      const have = new Set(log.map(s => s.id)); let add = 0;
      snap.docs.forEach(x => { const s = x.data(); if (s?.id && Array.isArray(s.r)) { sent.add(s.id); if (!have.has(s.id)) { log.push(s); add++; } } });
      if (add) { byTime(); store('log', log); if (['hello', 'home', 'sub', 'album', 'par'].includes(S.v)) draw(); }
      if (snap.metadata?.fromCache) return;
      saved = true;
      for (const s of [...log]) if (!sent.has(s.id)) { sent.add(s.id); if (!await push(s)) { sent.delete(s.id); break; } }
    }, () => { saved = false; });
  } catch { db = null; }
};

/* ── 声 ── 端末の音声を優先し、なければ Claude の音声 */
let tts = null, voices = [];
const synth = window.speechSynthesis, loadV = () => { voices = synth?.getVoices() || []; }; loadV(); synth?.addEventListener?.('voiceschanged', loadV);
// 端末には「おもしろ声」も入っていて、先頭の声が自然とは限らない。自然に読める声を先にする
const ODD = /eddy|flo\b|grandma|grandpa|reed|rocko|sandy|shelley|albert|bad news|bahh|bells|boing|bubbles|cellos|fred|good news|jester|junior|kathy|organ|ralph|superstar|trinoids|whisper|wobble|zarvox/i;
const FINE = [/natural|nanami|aria|jenny/i, /premium|プレミアム/i, /enhanced|拡張/i, /google (日本語|us)/i, /siri/i, /kyoko|o-?ren|samantha|allison|\bava\b|haruka|ayumi|zira/i];
const voicesOf = en => { const sc = v => { const n = v.name + ' ' + v.voiceURI, k = FINE.findIndex(x => x.test(n)); return (ODD.test(n) ? 90 : k < 0 ? 20 : k) + (/^en(?!.US)/.test(v.lang) ? 30 : 0) + (v.localService === false && !navigator.onLine ? 200 : 0); }; return voices.filter(v => v.lang.startsWith(en ? 'en' : 'ja')).map(v => [sc(v), v]).sort((a, b) => a[0] - b[0]).map(x => x[1]); };
const voice = en => { const ls = voicesOf(en); return !en && ls.find(v => v.voiceURI === set.koe) || ls[0]; };
/* 日本語は、VOICEVOX で作った録音（voice/*.mp3）を鳴らす。録音がない文は、端末の声で読む */
const REC = window.VOICE, packs = new Map(), au = new Audio(); let turn = 0, unlocked = false;
// mp3 の先頭には、置き場所で ID3 という付属情報が付くことがある。目次の位置は音の先頭から数えるので、そこは飛ばす
const pack = n => { if (!packs.has(n)) packs.set(n, fetch(REC.packs[n]).then(r => { if (!r.ok) throw r.status; return r.arrayBuffer(); }).then(b => { const h = new Uint8Array(b, 0, 10); return h[0] === 73 && h[1] === 68 && h[2] === 51 ? b.slice(10 + (h[6] << 21 | h[7] << 14 | h[8] << 7 | h[9])) : b; }).catch(e => { packs.delete(n); throw e; })); return packs.get(n); };
const lines = t => t.match(/[^。？！]+[。？！]*」?/g) || [t];
const recOf = t => { const c = lines(t).map(x => REC?.clips[x]); return !set.koe && c.every(Boolean) ? c : null; };
const playRec = async (c, me) => { const b = await Promise.all(c.map(async ([n, at, len]) => (await pack(n)).slice(at, at + len))); if (me !== turn) return; const u = URL.createObjectURL(new Blob(b, { type: 'audio/mpeg' })); if (au.src.startsWith('blob:')) URL.revokeObjectURL(au.src); au.src = u; await au.play(); };
addEventListener('click', () => { if (unlocked) return; unlocked = true; if (au.src) return; au.src = 'data:audio/wav;base64,UklGRiUAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQEAAACA'; au.play().catch(() => {}); }, true); // iPad では、最初のタップで音を出せるようにしておく
const canSay = en => !!(!en && REC || voice(en) || tts);
const hush = () => { turn++; au.pause(); try { synth?.cancel(); tts?.stop(); } catch {} };
let uts = []; const say = (t, en) => { if (!t) return; hush(); if (!en) { t = yomi(t); const c = recOf(t), me = turn; if (c) return playRec(c, me).catch(e => { if (me === turn && e?.name !== 'NotAllowedError' && e?.name !== 'AbortError') device(t); }); } device(t, en); };
const device = (t, en) => { const v = voice(en); // 1文ずつ読む（長い文が途中で切れる端末があるため）
  if (v) { uts = (en ? [t] : lines(t)).map(x => { const u = new SpeechSynthesisUtterance(x); u.voice = v; u.lang = v.lang; u.rate = en ? .8 : .95; return u; }); uts.forEach(u => synth.speak(u)); } else tts?.speak(t, { language: en ? 'en' : 'ja', rate: .9 }).catch(() => {}); };
let ac; const chime = (good, tune) => { if (!set.voice) return; try { ac ||= new (window.AudioContext || window.webkitAudioContext)(); ac.resume(); (tune || (good ? [660, 880] : [330])).forEach((f, i) => { const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + i * .12; o.frequency.value = f; g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(.12, t + .02); g.gain.exponentialRampToValueAtTime(.0001, t + .28); o.connect(g).connect(ac.destination); o.start(t); o.stop(t + .3); }); } catch {} };

/* ── 記録から わかること ── */
const subs = () => C.subjects.filter(s => !set.off.includes(s.id));
const open = () => C.lessons.filter(l => !(l.since > day()) && !set.off.includes(l.sub));
const rate = s => s.r.length ? s.r.filter(x => x.ok).length / s.r.length : 0;
const best = (id, before = Infinity) => log.reduce((m, s) => s.l === id && s.at < before ? Math.max(m, rate(s)) : m, -1);
const misses = () => { const m = new Map(); for (const s of log) for (const x of s.r) { const id = x.l + '|' + x.k; if (x.ok) m.delete(id); else m.set(id, x); } return [...m.values()].filter(x => item(x.l, x.k) && !set.off.includes(LES.get(x.l).sub)); };
const plan = () => { // きょうの3つ: こくご・さんすう と、日替わりで えいご／せいかつ など
  const t0 = new Date(); t0.setHours(0, 0, 0, 0); const dn = Math.round(t0 / 864e5), en = subs().map(s => s.id);
  const rest = en.filter(s => s !== 'koku' && s !== 'san'), pick = ['koku', 'san'].filter(s => en.includes(s));
  const trip = open().filter(l => l.trip >= day()); if (trip.length) rest.sort((a, b) => (b === 'ei') - (a === 'ei')); // 旅行までは えいごを 毎日
  for (let i = 0; pick.length < 3 && i < rest.length; i++) pick.push(rest[trip.length ? i : (dn + i) % rest.length]);
  return pick.map(sub => { const ls = (sub === 'ei' && trip.length ? trip : open().filter(l => l.sub === sub)).sort((a, b) => a.term - b.term); const last = id => log.reduce((m, s) => s.l === id && s.at < t0 ? Math.max(m, s.at) : m, 0); return ls.find(l => best(l.id, +t0) < .8) || [...ls].sort((a, b) => last(a.id) - last(b.id))[0]; }).filter(Boolean);
};
const doneToday = id => log.some(s => s.l === id && day(s.at) === day());

/* ── ココたち ── 子どもが選んだ1人が相棒（set.pal）。声かけ・問題中・おわりの画面に出る */
const CH = window.CHARS, CAST = Object.keys(CH);
const lead = () => CH[set.pal] ? set.pal : 'coco';
const back = n => { const t = new Date(); t.setDate(t.getDate() - n); return day(t); };
const streak = () => { const s = new Set(log.map(x => day(x.at))); let n = 0; while (s.has(back(n + 1))) n++; return n; }; // きのうまで続いた日数
const TALK = {
  coco: ['きょうも べんきょうしに きて、えらいね！', 'ゆっくりで いいよ。いっしょに やろうね。'],
  luna: ['きょうも ひらいて くれたんだね。えらい！', 'きょうは なにが できるように なるかな？'],
  berry: ['きょうも きたね！ すごい、えらいね！', 'げんきに はじめよう！'],
};
const hello = () => { const id = lead(), h = new Date().getHours(), hi = h < 4 ? 'こんばんは！' : h < 11 ? 'おはよう！' : h < 18 ? 'こんにちは！' : 'こんばんは！', n = streak(), [a, b] = TALK[id];
  if (!log.length) return [`${hi} ${CH[id].name}だよ。`, 'きょうから いっしょに べんきょう しようね。'];
  if (n >= 2) return [`${hi} ${n + 1}にち つづけて きたね。えらい！`, b];
  if (n === 1) return [`${hi} きのうも がんばったね。`, a];
  if (!log.some(s => day(s.at) >= back(3))) return [`${hi} また あえて うれしいな。`, a];
  return [`${hi} ${a}`, b]; };
const cheer = (ok, n) => { const t = plan(), all = t.length && t.every(l => doneToday(l.id)); return all ? 'きょうの じかんわり、ぜんぶ できたね！ すごい！' : ok === n ? 'わあ、ぜんぶ せいかいだ！' : ok >= n / 2 ? 'さいごまで がんばったね。えらいよ！' : 'むずかしいのに よく がんばったね。なおしも やって みよう。'; };

/* ── 出題 ── それぞれ {ask, say, en, type, opts, a, why} を返す */
const others = (l, it, n, f = x => x.k) => some([...new Set(l.items.map(f))].filter(x => x !== f(it)), n);
const pickQ = (a, x, more) => ({ type: 'pick', a, opts: more?.fixed || shuffle([a, ...x]), ...more });
const h2 = t => `<h2>${esc(t)}</h2>`;
const near = (n, lo, hi) => { const s = new Set(); for (const d of shuffle([-1, 1, 2, -2, 10, -10])) if (n + d >= lo && n + d <= hi) s.add(n + d); return [...s].slice(0, 3); };
const chart = (w, h, body) => `<svg class="fig" viewBox="0 0 ${w} ${h}" style="--w:${w}px" aria-hidden="true">${body}</svg>`;
const label = (x, y, t) => `<text x="${x}" y="${y}" text-anchor="middle" font-size="26" font-weight="700" fill="#2b2a33">${t}</text>`;
const numQ = (a, pic, q, why, eg = '') => ({ type: 'num', a, ask: `${eg ? `<div class="figs">${eg}${pic}</div>` : pic}${h2(q)}<p class="expr s k"><u>?</u></p>`, say: q, why });
const figQ = (a, opts, pic, q, why) => pickQ(a, [], { fixed: opts, ask: pic + h2(q), say: q, why });
const KINDS = {
  trace: (l, i) => ({ type: 'trace', say: i.say || i.word || i.k, en: i.en }),
  pick: (l, i) => pickQ(i.a, i.x, { fixed: i.fixed, why: i.why, say: i.say || (i.text ? i.text + '\n' : '') + (i.q.includes('□') ? 'しかくに はいる じは どれ？' : i.q), en: i.en,
    ask: (i.text ? `<p class="text k${i.text.length > 90 ? ' long' : ''}">${esc(i.text)}</p>` : '') + (i.pic ? `<div class="art">${art(i.pic)}</div>` : '') + (i.q.includes('□') ? `<p class="blank k">${esc(i.q)}</p>` + h2('□に はいるのは？') : i.en ? `<p class="blank en">${esc(i.q)}</p>` + h2('どんな いみ？') : h2(i.q)) }),
  first: (l, i) => pickQ(i.k[0], some([...'あいうえおかきくけこさしすせそたちつてとなにのはひふへほまみむもやゆよらりれ'].filter(c => c !== i.k[0]), 2), { ask: `<div class="art">${art(i.pic)}</div>` + h2('はじめの おとは どれ？'), say: i.k + '。はじめの おとは どれ？', why: `「${i.k}」の はじめは「${i.k[0]}」。` }),
  spell: (l, i) => ({ type: 'spell', a: [...i.k], opts: shuffle([...i.k, ...some([...'あきしつなのまもらろへほ'].filter(c => !i.k.includes(c)), 6 - i.k.length)]), ask: `<div class="art">${art(i.pic)}</div>` + h2('もじを ならべて ことばを つくろう'), say: i.k, why: `「${i.k}」だよ。` }),
  order: (l, i) => ({ type: 'order', a: i.a, opts: shuffle(i.a), ask: h2(i.q), say: i.q, why: i.why }),
  yomi: (l, i) => pickQ(i.y, others(l, i, 2, x => x.y), { ask: `<p class="expr k">${esc(i.w)}</p>` + h2('なんと よむ？'), say: 'なんと よむ かな？', why: `「${i.w}」は「${i.y}」と よむよ。` }),
  count: (l, i) => ({ type: 'num', a: i.n, ask: h2('いくつ あるかな？') + `<div style="display:grid;grid-template-columns:repeat(5,minmax(0,78px));gap:12px;justify-content:center;width:100%">${`<div>${art(i.pic)}</div>`.repeat(i.n)}</div>`, say: 'いくつ あるかな？', why: '1こずつ ゆびで さわって かぞえよう。' + beads('a'.repeat(i.n)) }),
  nth: (l, i) => { const row = some(['dog-face', 'cat-face', 'rabbit-face', 'bear', 'panda', 'frog'], 5), a = row[i.left ? i.n - 1 : 5 - i.n], q = `${i.left ? 'ひだり' : 'みぎ'}から ${i.n}ばんめは だれ？`; return pickQ({ pic: a }, some(row.filter(x => x !== a), 3).map(pic => ({ pic })), { ask: `<div style="display:grid;grid-template-columns:auto repeat(5,minmax(0,84px)) auto;gap:10px;align-items:center"><b>ひだり</b>${row.map(x => `<div>${art(x)}</div>`).join('')}<b>みぎ</b></div>` + h2(q), say: q, why: `${i.left ? 'ひだり' : 'みぎ'}の はしを 1ばんめと して、じゅんに かぞえよう。` }); },
  split: (l, i) => ({ type: 'num', a: i.t - i.a, ask: h2(`${i.t}は ${i.a}と いくつ？`) + `<p class="expr k">${i.a} と <u>?</u></p>`, say: `${i.t}は、${i.a}と いくつ？`, why: `あおが ${i.a}こ。オレンジの かずを かぞえよう。` + beads('a'.repeat(i.a) + 'b'.repeat(i.t - i.a)) }),
  calc: (l, i) => { const { a, b, op } = i, v = op === '+' ? a + b : a - b; let why; if (op === '+') why = a < 10 && b < 10 && v > 10 ? `${b}を ${10 - a}と ${v - 10}に わける。${a}に ${10 - a}を たして 10。10と ${v - 10}で いくつ？` + beads('a'.repeat(a) + 'b'.repeat(b)) : `あおと オレンジ、あわせて いくつ？` + (v ? beads('a'.repeat(a) + 'b'.repeat(b)) : ''); else why = a > 10 ? `${a}は 10と ${a - 10}。10から ${b}を ひいて ${10 - b}。${10 - b}と ${a - 10}で いくつ？` + beads('a'.repeat(10 - b) + 'x'.repeat(b) + 'b'.repeat(a - 10)) : `${a}こから ${b}こ とると、のこりは いくつ？` + beads('a'.repeat(v) + 'x'.repeat(b)); return { type: 'num', a: v, ask: `<p class="expr k">${a} ${op === '+' ? '＋' : '−'} ${b} ＝ <u>?</u></p>`, say: `${a} ${op === '+' ? 'たす' : 'ひく'} ${b}は、いくつ？`, why }; },
  expr: (l, i) => { const v = i.v, t = v.reduce((s, x) => s + x, 0), s = v.map((x, j) => (j ? (x < 0 ? ' − ' : ' ＋ ') : '') + Math.abs(x)).join(''); return { type: 'num', a: t, ask: `<p class="expr s k">${s} ＝ <u>?</u></p>`, say: v.map((x, j) => (j ? (x < 0 ? 'ひく' : 'たす') : '') + Math.abs(x)).join(' ') + 'は、いくつ？', why: v.length > 2 ? `まえから じゅんに。さいしょは ${v[0]} ${v[1] < 0 ? '−' : '＋'} ${Math.abs(v[1])} で ${v[0] + v[1]}。` : v.every(x => x % 10 === 0) ? `10の まとまりで かんがえよう。10が ${v[0] / 10}こ ${v[1] < 0 ? 'から' : 'と'} ${Math.abs(v[1]) / 10}こ。` : `10の まとまりは そのまま。一のくらいを けいさんしよう。` }; },
  tens: (l, i) => ({ type: 'num', a: i.n, ask: h2('いくつ あるかな？') + tens(i.n), say: 'いくつ あるかな？ ながい ぼうは 10だよ。', why: `ながい ぼうは 1ぽんで 10。10が ${Math.floor(i.n / 10)}こ と、1が ${i.n % 10}こ。` }),
  clock: (l, i) => { const f = (h, m) => `${h}じ${m === 30 ? 'はん' : m ? m + 'ふん' : ''}`, a = f(i.h, i.m), n = i.h % 12 + 1, pv = (i.h + 10) % 12 + 1; const x = l.id === 'clock-1' ? [f(n, i.m), f(i.h, i.m ? 0 : 30), f(pv, i.m)] : [f(n, i.m), f(i.h, (i.m + 10) % 60 || 5), f(i.h, (i.m + 55) % 60 || 10)]; return pickQ(a, [...new Set(x)].filter(y => y !== a), { ask: clock(i.h, i.m) + h2(l.id === 'clock-1' ? 'なんじ？' : 'なんじ なんぷん？'), say: 'とけいを よもう。なんじ かな？', why: i.m ? `みじかい はりは ${i.h}と ${n}の あいだだから ${i.h}じ。ながい はりは ${i.m / 5}の ところで ${i.m === 30 ? 'はん' : i.m + 'ふん'}。` : `みじかい はりが ${i.h}、ながい はりが 12。` }); },
  ana: (l, i) => ({ type: 'num', a: i.a, ask: `<p class="expr s k">${i.l}<u>?</u>${i.r}</p>`, say: 'しかくに はいる かずは いくつ？', why: i.op === '+' ? `${i.had}に いくつ たすと ${i.all}に なる？ オレンジを かぞえよう。` + beads('a'.repeat(i.had) + 'b'.repeat(i.a)) : `${i.all}こから いくつ とると、のこりが ${i.had}こに なる？` + beads('a'.repeat(i.had) + 'x'.repeat(i.a)) }),
  /* 長さ・かさ・広さ・絵グラフ: 図の数は出すたびに変わる */
  len: (l, i) => {
    const n = i.m === 'masu' ? 1 : i.m === 'diff' ? 2 : 3, ns = some([3, 4, 5, 6, 7, 8], n), at = ns.map(v => Math.floor(Math.random() * Math.min(3, 11 - v))), W = 10, u = 40, C = ['#2272c3', '#e8742a', '#4c9a52'], nm = ['あ', 'い', 'う'];
    let g = ''; for (let x = 0; x <= W; x++) g += `<path d="M${40 + x * u} 0V${n * 60}" stroke="#ddd6c4"/>`; for (let y = 0; y <= n; y++) g += `<path d="M40 ${y * 60}H${40 + W * u}" stroke="#ddd6c4"/>`;
    const pic = chart(44 + W * u, n * 60 + 2, g + ns.map((v, y) => `<rect x="${40 + at[y] * u}" y="${y * 60 + 14}" width="${v * u}" height="32" rx="4" fill="${C[y]}"/>` + (n > 1 ? label(16, y * 60 + 38, nm[y]) : '')).join(''));
    const cnt = 'ますの かずを かぞえよう。' + ns.map((v, y) => `${n > 1 ? nm[y] + 'は ' : ''}${v}つ`).join('、') + 'ぶん。';
    if (i.m === 'masu') return numQ(ns[0], pic, 'テープの ながさは、ますの いくつぶん？', 'ひだりの はしから、ますを ひとつずつ かぞえよう。');
    if (i.m === 'diff') return numQ(Math.abs(ns[0] - ns[1]), pic, 'ながい ほうは、ますの いくつぶん ながい？', cnt);
    const t = i.m === 'long' ? Math.max(...ns) : Math.min(...ns); return figQ(nm[ns.indexOf(t)], nm, pic, `いちばん ${i.m === 'long' ? 'ながい' : 'みじかい'} テープは どれ？`, 'はしの ばしょが ちがうから、' + cnt);
  },
  kasa: (l, i) => {
    const nm = ['あ', 'い', 'う'], cup = (x, y) => `<path d="M${x} ${y}h30l-4 34h-22z" fill="#bfe0f7" stroke="#2272c3" stroke-width="2.500" stroke-linejoin="round"/>`;
    if (i.m === 'level') { const hs = some([40, 65, 90, 115, 140], 3), t = Math.max(...hs); return figQ(nm[hs.indexOf(t)], nm, chart(400, 210, hs.map((h, j) => `<rect x="${28 + j * 126}" y="${170 - h}" width="92" height="${h}" fill="#8cc6ee"/><path d="M${28 + j * 126} 10V170h92V10" fill="none" stroke="#4a5568" stroke-width="5" stroke-linejoin="round"/>` + label(74 + j * 126, 203, nm[j])).join('')), 'おなじ いれもの。いちばん おおく はいって いるのは？', 'いれものの おおきさが おなじ ときは、みずの たかさを くらべよう。'); }
    const ns = some([3, 4, 5, 6, 7, 8, 9], 2), pic = chart(430, 180, ns.map((v, y) => label(18, y * 92 + 54, nm[y]) + `<path d="M44 ${y * 92 + 14}h44v14l8 10v40H36V${y * 92 + 38}l8-10z" fill="#8cc6ee" stroke="#4a5568" stroke-width="3" stroke-linejoin="round"/><path d="M106 ${y * 92 + 46}h14m-6-6l6 6-6 6" fill="none" stroke="#4a5568" stroke-width="3"/>` + Array.from({ length: v }, (_, c) => cup(132 + (c % 7) * 42, y * 92 + (v > 7 ? 6 + Math.floor(c / 7) * 42 : 28))).join('')).join('')), why = `コップの かずを かぞえよう。あは ${ns[0]}はい、いは ${ns[1]}はい。`.replace(/3はい/g, '3ばい').replace(/([68])はい/g, '$1ぱい');
    return i.m === 'diff' ? numQ(Math.abs(ns[0] - ns[1]), pic, 'おおい ほうは、コップ なんばいぶん おおい？', why) : figQ(nm[ns[0] > ns[1] ? 0 : 1], ['あ', 'い'], pic, 'みずが おおく はいって いたのは どっち？', why);
  },
  area: (l, i) => {
    const N = 20, a = some([6, 7, 8, 9, 11, 12, 13, 14], 1)[0], b = N - a, u = 56; let g = ''; for (let c = 0; c < N; c++) { const x = Math.floor(c / 4), y = x % 2 ? 3 - c % 4 : c % 4; g += `<rect x="${1 + x * u}" y="${1 + y * u}" width="${u}" height="${u}" fill="${c < a ? '#2272c3' : '#f0a261'}" stroke="#fff" stroke-width="3"/>`; }
    const pic = chart(282, 226, g), why = `ますの かずで くらべよう。あおは ${a}こ、オレンジは ${b}こ。`;
    return i.m === 'wide' ? figQ(a > b ? 'あお' : 'オレンジ', ['あお', 'オレンジ'], pic, 'ひろいのは どっち？', why) : i.m === 'masu' ? numQ(a, pic, 'あおの ひろさは、ますの いくつぶん？', 'たてに 4こずつ ならんで いるよ。') : numQ(Math.abs(a - b), pic, 'ひろい ほうは、ますの いくつぶん ひろい？', why);
  },
  graph: (l, i) => {
    const F = [['red-apple', 'りんご'], ['tangerine', 'みかん'], ['banana', 'バナナ'], ['strawberry', 'いちご'], ['peach', 'もも']], fs = some(F, 4), ns = some([1, 2, 3, 4, 5, 6, 7], 4), hi = Math.max(...ns), lo = Math.min(...ns), u = 44;
    const pic = chart(4 * 84 + 4, 7 * u + 34, Array.from({ length: 8 }, (_, y) => `<path d="M2 ${y * u + 2}H338" stroke="#ddd6c4"/>`).join('') + Array.from({ length: 5 }, (_, x) => `<path d="M${2 + x * 84} 2V${7 * u + 2}" stroke="#ddd6c4"/>`).join('') + fs.map(([p, n], x) => Array.from({ length: ns[x] }, (_, y) => `<svg x="${24 + x * 84}" y="${(6 - y) * u + 4}" width="40" height="40" viewBox="0 0 32 32">${P[p]}</svg>`).join('') + `<text x="${44 + x * 84}" y="${7 * u + 26}" text-anchor="middle" font-size="19" font-weight="700" fill="#2b2a33">${n}</text>`).join(''));
    if (i.m === 'count') { const x = Math.floor(Math.random() * 4); return numQ(ns[x], pic, `${fs[x][1]}は なんこ？`, `「${fs[x][1]}」の れつを、したから かぞえよう。`); }
    if (i.m === 'diff') return numQ(hi - lo, pic, 'いちばん おおい ものと、いちばん すくない ものの ちがいは なんこ？', `いちばん おおいのは ${hi}こ、いちばん すくないのは ${lo}こ。`);
    const t = i.m === 'most' ? hi : lo; return figQ(fs[ns.indexOf(t)][1], fs.map(f => f[1]), pic, i.m === 'most' ? 'いちばん おおいのは どれ？' : 'いちばん すくないのは どれ？', 'えが つみあがった たかさを くらべよう。');
  },
  tri: (l, i) => {
    const u = 72, P3 = { a: [0, 0, 1, 0, 0, 1], b: [0, 0, 1, 0, 1, 1], c: [0, 0, 1, 1, 0, 1], d: [1, 0, 1, 1, 0, 1] }, w = Math.max(...i.t.map(t => +t[0])) + 1, h = Math.max(...i.t.map(t => +t[1])) + 1;
    const fig = line => chart(w * u + 6, h * u + 6, i.t.map(t => { const q = P3[t[2]].map((v, j) => 3 + (v + +t[j % 2]) * u); return `<path d="M${q[0]} ${q[1]}L${q[2]} ${q[3]}L${q[4]} ${q[5]}z" fill="#e8742a" stroke="${line ? '#fff' : '#e8742a'}" stroke-width="${line ? 3 : 1.5}" stroke-linejoin="round"/>`; }).join(''));
    return { ...numQ(i.t.length, fig(), 'この さんかくを なんまい つかうと できる？', '', chart(u + 6, u + 6, `<path d="M3 3V${u + 3}H${u + 3}z" fill="#2272c3"/>`)), why: 'せんで わけると、こう なるよ。' + fig(true) };
  },
  story: (l, i) => { let q = i.q, [a, b] = i.e.split(/[+-]/).map(Number); const op = i.e.includes('+') ? '+' : '-'; if (i.nums) { [a, b] = some(i.nums, 1)[0]; q = i.tpl.replace('{0}', a).replace('{1}', b); } return { type: 'num', a: op === '+' ? a + b : a - b, unit: i.unit, ask: `<div class="art" style="height:min(110px,16vh)">${art(i.pic)}</div><p class="text k">${esc(q)}</p><p class="expr s k"><u>?</u> ${i.unit}</p>`, say: q, why: `しきは ${a} ${op === '+' ? '＋' : '−'} ${b}。${i.why || (op === '+' ? 'あわせる ときは たしざん。' : 'のこりや ちがいは ひきざん。')}` }; },
  /* えいごを こえに 出す。say … まねして いう / when … 場面に合う言い方 / reply … きかれて こたえる */
  talk: (l, i) => {
    if (i.m === 'say') return { type: 'speak', say: i.en, en: true };
    const f = x => ({ en: x.en, kana: x.kana }), why = `「${i.en}」は「${i.ja}」だよ。`;
    if (i.m === 'reply') return pickQ(f(i), i.x, { ask: `<p class="blank en">${esc(i.hear)}<small>${esc(i.hk)}</small></p>` + h2('なんて こたえる？'), say: i.hear, en: true, why, after: i.en });
    return pickQ(f(i), some(l.items.filter(x => x.m === 'when' && x !== i), 2).map(f), { ask: `<div class="art">${art(i.pic)}</div>` + h2(i.when), say: i.when, why, after: i.en });
  },
  word: (l, i) => { const f = x => x.pic ? { pic: x.pic } : { txt: x.txt }, w = `「${i.k}」は「${i.ja}」だよ。`; if (Math.random() < .6) return pickQ(f(i), some(l.items.filter(x => x !== i), 3).map(f), { ask: `<p class="expr s en">${i.k}</p>` + h2('どれ かな？'), say: i.k, en: true, why: w }); return pickQ({ en: i.k }, others(l, i, 2).map(en => ({ en })), { ask: (i.pic ? `<div class="art">${art(i.pic)}</div>` : `<p class="expr k">${i.txt}</p>`) + h2('えいごで どれ？'), say: i.k, en: true, mute: true, why: w }); },
  letter: (l, i) => { const lo = i.k.toLowerCase(), hear = canSay(true) && Math.random() < .5; return hear ? pickQ({ en: i.k }, others(l, i, 3).map(en => ({ en })), { ask: h2('きこえた もじは どれ？') + `<button class="sp" data-say aria-label="もういちど きく">${I.say}</button>`, say: i.k, en: true, why: `「${i.k}」だよ。` }) : pickQ({ en: lo }, others(l, i, 3, x => x.k.toLowerCase()).map(en => ({ en })), { ask: `<p class="expr en">${i.k}</p>` + h2('こもじは どれ？'), say: i.k, en: true, why: `「${i.k}」の こもじは「${lo}」。` }); },
};

/* ── 画面 ── */
const S = { v: 'home' }; let Q = null, timer = 0;
const go = (v, more) => { hush(); clearTimeout(timer); Object.assign(S, { v }, more); draw(); scrollTo(0, 0); app.querySelector('h1,h2')?.setAttribute('tabindex', '-1'); };
const draw = () => VIEW[S.v]();
const start = (keys, l) => go('run', { run: { l: l || null, keys, i: 0, r: [], t: Date.now() } });
const startLesson = id => { const l = LES.get(id); let its = l.items; if (!l.keep) { const seen = new Map(), bad = new Set(misses().filter(x => x.l === id).map(x => x.k)); log.forEach(s => s.r.forEach(x => x.l === id && seen.set(x.k, (seen.get(x.k) || 0) + 1))); its = shuffle(its).sort((a, b) => bad.has(b.k) - bad.has(a.k) || (seen.get(a.k) || 0) - (seen.get(b.k) || 0)).slice(0, set.n); its = shuffle(its); } start(its.map(i => ({ l: id, k: i.k })), id); };
const bar = (t, sub, back, extra = '') => `<header class="top g" ${sub ? `data-s="${sub}"` : ''}><button class="ic" id="back" aria-label="もどる">${back || I.home}</button><h1>${t}</h1>${extra}</header>`;
const mark = l => { const b = best(l.id); return b < 0 ? '' : b >= .8 ? hana.replace('hana', 'mark') : `<svg class="mark" viewBox="0 0 60 60" role="img" aria-label="やった"><circle cx="30" cy="30" r="19" fill="none" stroke="#d8352f" stroke-width="4"/></svg>`; };
const VIEW = {
  hello() {
    const pick = c => { set.pal = c; store('set', set); draw(); const [a, b] = hello(); if (set.voice) say(a + b); };
    if (!CH[set.pal]) { // はじめての日: 相棒をえらぶ
      app.innerHTML = `<section class="hello"><div class="talk"><h1>だれと いっしょに べんきょう する？</h1><p>あいぼうを ひとり えらんでね。</p></div><div class="cast">${CAST.map(c => `<button class="star pick" data-pal="${c}">${CH[c].normal}</button>`).join('')}</div><div class="floor names">${CAST.map(c => `<button class="big" data-pal="${c}">${CH[c].name}</button>`).join('')}</div></section>`;
      return all('[data-pal]').forEach(b => b.onclick = () => pick(b.dataset.pal));
    }
    const id = lead(), [a, b] = hello(), o = CAST.filter(c => c !== id), pal = c => `<button class="pal" data-pal="${c}" aria-label="${CH[c].name}を あいぼうに する">${CH[c].normal}</button>`;
    app.innerHTML = `<section class="hello"><div class="talk"><h1>${a}</h1><p>${b}</p></div><div class="cast">${pal(o[0])}<button class="star" data-say aria-label="${CH[id].name}の こえを きく">${CH[id].happy}</button>${pal(o[1])}</div><div class="floor"><button class="big go" id="begin">はじめる</button></div></section>`;
    all('[data-pal]').forEach(b => b.onclick = () => pick(b.dataset.pal)); el('.star').onclick = () => say(a + b); el('#begin').onclick = () => { store('hi', day()); go('home'); };
  },
  home() {
    const d = new Date(), t = plan(), left = t.filter(l => !doneToday(l.id)).length, m = misses().length, ss = subs();
    app.innerHTML = `<section class="board g"><div><h1 class="k">きょうの じかんわり</h1><p class="sub">${!t.length ? 'ノートを えらんでね。' : left ? `あと ${left}つ。すきな ものから はじめよう。` : 'ぜんぶ できたね。よく がんばりました。'}</p></div>
<p class="date k"><span><b>${d.getMonth() + 1}</b>がつ<b>${d.getDate()}</b>にち</span><span>${['にち', 'げつ', 'か', 'すい', 'もく', 'きん', 'ど'][d.getDay()]}ようび</span></p>
<button class="buddy" aria-label="${CH[lead()].name}と はなす">${CH[lead()][left ? 'normal' : 'happy']}</button>
<div class="today">${t.map((l, i) => `<button class="card" data-s="${l.sub}" data-l="${l.id}"><b>${i + 1}　${SUB.get(l.sub).name}</b><span class="k">${esc(l.title)}</span><em>${l.keep ? l.items.length : Math.min(set.n, l.items.length)}もん</em>${doneToday(l.id) ? hana : `<i class="art">${art(SUB.get(l.sub).pic)}</i>`}</button>`).join('')}</div></section>
<section class="desk g"><div class="notes" style="--n:${ss.length}">${ss.map(s => { const ls = open().filter(l => l.sub === s.id); return `<button class="note" data-s="${s.id}" data-sub="${s.id}"><strong class="k">${s.name}</strong><small>${ls.filter(l => best(l.id) >= .8).length} / ${ls.length}</small></button>`; }).join('')}</div>
<div class="tray"><button class="big" id="redo" ${m ? '' : 'disabled'}>${I.pen}なおし ${m}もん</button><button class="big" id="album">${I.seal}シールちょう ${log.length}まい</button><button class="big" id="par">${I.chart}おうちのかたへ</button></div></section>`;
    all('[data-l]').forEach(b => b.onclick = () => startLesson(b.dataset.l)); all('[data-sub]').forEach(b => b.onclick = () => go('sub', { sub: b.dataset.sub }));
    el('.buddy').onclick = () => go('hello');
    el('#redo').onclick = () => start(some(misses(), 8).map(({ l, k }) => ({ l, k }))); el('#album').onclick = () => go('album'); el('#par').onclick = () => go('par');
  },
  sub() {
    const ls = open().filter(l => l.sub === S.sub), ago = day(Date.now() - 30 * 864e5);
    app.innerHTML = bar(SUB.get(S.sub).name, S.sub) + `<section class="sheet g" data-s="${S.sub}">${['えいごで はなそう', ...(SUB.get(S.sub).terms || TERM)].map((t, i) => { const x = ls.filter(l => i ? l.term === i - 1 && !l.trip : l.trip); return x.length ? `<h2>${t}</h2><div class="list">${x.map(l => `<button class="les k" data-l="${l.id}">${l.since > ago ? '<span class="new">あたらしい</span>' : ''}${esc(l.title)}${mark(l)}</button>`).join('')}</div>` : ''; }).join('')}</section>`;
    el('#back').onclick = () => go('home'); all('[data-l]').forEach(b => b.onclick = () => startLesson(b.dataset.l));
  },
  run() {
    const R = S.run, x = R.keys[R.i], l = LES.get(x.l), it = item(x.l, x.k); Q = { ...KINDS[l.kind](l, it), it, l, tries: 0, over: false };
    app.innerHTML = `<div class="run" data-s="${l.sub}"><header class="top g"><button class="ic" id="back" aria-label="やめる">${I.x}</button><div class="dots" role="img" aria-label="${R.keys.length}もんちゅう ${R.i + 1}もんめ">${R.keys.map((_, i) => `<i class="${i < R.i ? 'd' : i === R.i ? 'n' : ''}"></i>`).join('')}</div>${canSay(Q.en) ? `<button class="ic" data-say aria-label="よみあげる">${I.say}</button>` : ''}</header><div id="body" style="display:contents"></div><footer class="foot g"><span id="face">${CH[lead()].normal}</span><p id="msg"></p><button class="big go" id="next" hidden>つぎへ</button></footer></div>`;
    const quit = el('#back'); quit.onclick = () => { if (quit.dataset.sure || !R.r.length) return go('home'); quit.dataset.sure = 1; msg('やめる ときは、もういちど ×を おしてね。'); setTimeout(() => delete quit.dataset.sure, 4000); };
    el('#next').onclick = next; BODY[Q.type](); all('[data-say]').forEach(b => b.onclick = () => say(Q.say, Q.en));
    const pv = R.i && item(R.keys[R.i - 1].l, R.keys[R.i - 1].k); // 同じお話の2問目からは問いだけ読む
    if (set.voice && !Q.mute) say(it.text && pv?.text === it.text ? it.q : Q.say, Q.en);
  },
  end() {
    const R = S.done, ok = R.r.filter(x => x.ok).length, n = R.r.length, sub = LES.get(R.r[0].l).sub, st = C.stickers[(log.length - 1) % C.stickers.length], m = misses().length;
    app.innerHTML = `<section class="end g" data-s="${sub}">${hana}<div><h1>${ok === n ? 'ぜんぶ できた！' : 'よく がんばりました'}</h1><p>${n}もんの うち ${ok}もん、1かいで できたよ。</p><div class="say"><span>${CH[lead()].happy}</span><p>${cheer(ok, n)}</p></div><div class="got"><span class="art">${art(st)}</span><span>シールを 1まい もらったよ。</span></div><div class="row"><button class="big go" id="h">じかんわりに もどる</button>${m && ok < n ? '<button class="big" id="r">まちがいを なおす</button>' : ''}</div></div></section>`;
    el('#h').onclick = () => go('home'); if (el('#r')) el('#r').onclick = () => start(some(misses(), 8).map(({ l, k }) => ({ l, k })));
  },
  album() {
    const n = C.stickers.length, pg = Math.floor(Math.max(0, log.length - 1) / n), have = log.length - pg * n;
    app.innerHTML = bar(`シールちょう　${log.length}まい`, 'ei') + `<section class="sheet g" data-s="ei"><h2>がくしゅうを 1つ おえると、シールが 1まい ふえるよ。</h2><div class="album">${C.stickers.map((s, i) => i < have ? `<div class="f">${art(s)}</div>` : '<div></div>').join('')}</div></section>`;
    el('#back').onclick = () => go('home');
  },
  par() {
    const days = [...Array(7)].map((_, i) => { const t = new Date(); t.setDate(t.getDate() - 6 + i); return t; }), mins = days.map(d => Math.round(log.filter(s => day(s.at) === day(d)).reduce((a, s) => a + s.sec, 0) / 60)), top = Math.max(10, ...mins), ms = misses(), g = new Map(); ms.forEach(x => g.set(x.l, [...(g.get(x.l) || []), x.k]));
    app.innerHTML = bar('おうちのかたへ', 'san') + `<section class="par g"><h2>この1週間の学習時間</h2><div class="week">${days.map((d, i) => `<div>${mins[i]}分<i style="height:${mins[i] / top * 70}%"></i>${d.getMonth() + 1}/${d.getDate()}</div>`).join('')}</div>
<h2>教科ごとの進み具合</h2><p>1回でできた問題が8割以上の回があると「できた」に数えます。</p><div class="prog">${C.subjects.map(s => { const ls = C.lessons.filter(l => l.sub === s.id && !(l.since > day())), k = ls.filter(l => best(l.id) >= .8).length; return `<div data-s="${s.id}"><b>${s.ja}</b><span class="bar"><i style="width:${k / ls.length * 100}%"></i></span><span>${k} / ${ls.length}</span></div>`; }).join('')}</div>
<h2>にがてな問題</h2>${g.size ? `<ul>${[...g].slice(0, 12).map(([id, ks]) => `<li>${SUB.get(LES.get(id).sub).ja}「${esc(LES.get(id).goal)}」… ${ks.length}問${['trace', 'calc', 'expr', 'yomi', 'word', 'letter'].includes(LES.get(id).kind) ? `（${ks.slice(0, 6).map(k => esc(LES.get(id).kind === 'expr' ? k.split(',').map((v, i) => i && v > 0 ? '+' + v : v).join('') : k)).join('、')}）` : ''}</li>`).join('')}</ul>` : '<p>今のところありません。間違えた問題は、正解するまでここと「なおし」に残ります。</p>'}
<h2>設定</h2><div class="set"><label>1回の問題数<select id="sn">${[5, 8, 10].map(n => `<option ${n === set.n ? 'selected' : ''}>${n}</option>`).join('')}</select></label><label>問題の読み上げと効果音<input type="checkbox" id="sv" ${set.voice ? 'checked' : ''}></label>${voicesOf().length ? `<label>読み上げの声<select id="vj"><option value="">${REC ? '録音の声（おすすめ）' : `おまかせ（${esc(voicesOf()[0].name)}）`}</option>${voicesOf().map(v => `<option value="${esc(v.voiceURI)}" ${v.voiceURI === set.koe ? 'selected' : ''}>${esc(v.name)}</option>`).join('')}</select></label>` : ''}${C.subjects.map(s => `<label>${s.ja}を表示する<input type="checkbox" data-off="${s.id}" ${set.off.includes(s.id) ? '' : 'checked'}></label>`).join('')}</div>
<h2>教材の内容</h2><p>学期は学校で習う時期のめやすです。教科書や学校によって順番が変わります。「かんがえる」は学校の教科ではなく、プログラミングの入り口や、きまり見つけなどの問題です。やさしい順に並んでいます。</p><ul>${TERMJ.map((t, i) => `<li><b>${t}</b>　${C.subjects.filter(s => !s.terms).map(s => { const x = C.lessons.filter(l => l.sub === s.id && l.term === i && !(l.since > day())); return x.length ? `${s.ja}${x.length}` : ''; }).filter(Boolean).join('、')}</li>`).join('')}</ul>
<h2>記録と出典</h2><p>${saved ? '学習の記録は、開いている人のアカウントに保存されています。同じアカウントなら別のタブレットでも続きから使えます。' : '学習の記録は、いまはこの端末のブラウザに保存しています。'}</p><p class="fine">教材の更新日 ${C.updated}。書き順は <a href="https://kanjivg.tagaini.net">KanjiVG</a>（© Ulrich Apel、CC BY-SA 3.0）、絵は Fluent Emoji（© Microsoft、MIT）${REC ? `、日本語の読み上げは ${REC.credit}` : ''} を使っています。</p></section>`;
    el('#back').onclick = () => go('home'); const keep = () => store('set', set); el('#sn').onchange = e => { set.n = +e.target.value; keep(); }; if (el('#vj')) el('#vj').onchange = e => { set.koe = e.target.value; keep(); say('わたしは がっこうへ いきます。きょうも いっしょに べんきょう しようね。'); }; el('#sv').onchange = e => { set.voice = e.target.checked; keep(); };
    all('[data-off]').forEach(b => b.onchange = () => { const off = C.subjects.map(s => s.id).filter(id => !el(`[data-off=${id}]`).checked); if (off.length === C.subjects.length) { b.checked = true; return; } set.off = off; keep(); });
  },
};
const msg = (t, red) => { const m = el('#msg'); m.innerHTML = t; m.className = red ? 'r' : ''; if (t) { const f = el('#face'); f.innerHTML = CH[lead()][red ? 'happy' : 'normal']; f.className = ''; void f.offsetWidth; f.className = red ? 'joy' : 'nod'; } live.textContent = m.textContent; };
const next = () => { clearTimeout(timer); const R = S.run; R.i++; if (R.i < R.keys.length) return go('run'); const s = { id: 's' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7), l: R.l || 'redo', at: Date.now(), sec: Math.min(3600, Math.round((Date.now() - R.t) / 1000)), r: R.r }; log.push(s); store('log', log); if (db) { sent.add(s.id); push(s).then(ok => { if (!ok) sent.delete(s.id); }); } go('end', { done: s, run: null }); };
const finish = ok => { Q.over = true; const x = S.run.keys[S.run.i]; S.run.r.push({ l: x.l, k: x.k, ok }); el('#next').hidden = false; };
const good = () => { chime(true); const ok = !Q.tries; finish(ok); msg(ok ? 'せいかい！' : 'できたね！', true); if (Q.after) say(Q.after, true); else if (Q.en && Q.type === 'pick' && Q.mute) say(Q.say, true); timer = setTimeout(next, Q.after ? 3000 : Q.en && Q.mute ? 2300 : 2100); };
/* 1回目のまちがいは ヒントを出して もういちど。2回目は こたえを見せる */
const bad = reveal => { chime(false); Q.tries++; const talk = Q.it.text || Q.l.kind === 'story'; if (!talk && !el('.hint')) el('.ask').insertAdjacentHTML('beforeend', `<div class="hint">${Q.why}</div>`); if (!talk) el('.ask').scrollTop = 1e4; if (Q.tries < 2) msg(['pick'].includes(Q.type) && Q.opts.length === 2 ? 'おしい！ よく みて みよう。' : 'おしい！ もういちど やって みよう。'); else { reveal(); if (Q.sol) el('.ask').innerHTML = Q.sol; finish(false); msg('こたえを みて おぼえよう。'); if (Q.after) say(Q.after, true); }
  if (talk) { msg((Q.tries < 2 ? 'おしい！ ' : 'こたえを みよう。') + Q.why); el('#msg').className = 'why'; } }; // 長い文の問題は、文が隠れないように相棒がヒントを話す
const BODY = {
  pick() {
    const short = Q.opts.every(o => typeof o === 'string' ? o.length < 4 : o.txt || o.en?.length === 1);
    el('#body').outerHTML = `<div class="q g ${Q.it.text ? 'rd' : ''}"><div class="ask">${Q.ask}</div><div class="ans ${Q.opts.length === 4 ? 'two' : ''}">${Q.opts.map((o, i) => `<button class="ch ${short ? 'short' : ''}" data-i="${i}">${face(o)}</button>`).join('')}</div></div>`;
    const right = Q.opts.findIndex(o => o === Q.a || JSON.stringify(o) === JSON.stringify(Q.a)), show = () => { const b = el(`[data-i="${right}"]`); b.classList.add('yes'); return b; };
    all('.ch').forEach(b => b.onclick = () => { if (Q.over || b.classList.contains('no')) return; if (+b.dataset.i === right) { stamp(show()); good(); } else { b.classList.add('no'); bad(show); } });
  },
  /* まねして いう: 1回目は きいて まねする。2回目は えいごを かくして、おぼえて いう。声は録音も判定もしない */
  speak() {
    const it = Q.it; let step = 0;
    el('#body').outerHTML = `<div class="q g"><div class="ask"><div class="art">${art(it.pic)}</div><p class="blank en" id="en">${esc(it.en)}<small>${esc(it.kana)}</small></p><h2>${esc(it.ja)}</h2>${it.tip ? `<div class="hint">${esc(it.tip)}</div>` : ''}</div><div class="ans speak"><p class="step"></p>${canSay(true) ? `<button class="big" id="hear">${I.say}おてほんを きく</button>` : ''}<button class="big go" id="said">いえた！</button></div></div>`;
    const paint = () => { el('.step').innerHTML = step ? 'こんどは みないで いって みよう。' : 'きいて、おおきな こえで まねしよう。'; el('#en').classList.toggle('hide', !!step); };
    if (el('#hear')) el('#hear').onclick = () => { el('#en').classList.remove('hide'); say(it.en, true); };
    el('#said').onclick = () => { if (Q.over) return; if (!step) { step = 1; paint(); if (set.voice) say(`${it.ja}。えいごで いって みよう。`); return; } el('#en').classList.remove('hide'); all('.speak button').forEach(b => { b.disabled = true; }); stamp(el('.ans'), true); chime(true); finish(true); msg('じょうずに いえたね！', true); say(it.en, true); timer = setTimeout(next, 3000); };
    paint();
  },
  num() {
    el('#body').outerHTML = `<div class="q g"><div class="ask">${Q.ask}${Q.ask.includes('<u>') ? '' : '<p class="expr s k"><u>?</u></p>'}</div><div class="ans"><div class="pad k">${[1, 2, 3, 4, 5, 6, 7, 8, 9].map(n => `<button data-n="${n}">${n}</button>`).join('')}<button class="w" data-n="c">けす</button><button data-n="0">0</button><button class="w ok" data-n="ok">こたえる</button></div></div></div>`;
    let v = ''; const u = el('.ask u'), put = () => { u.textContent = v || '?'; };
    const hit = n => { if (Q.over) return; if (n === 'c') v = ''; else if (n === 'ok') { if (!v) return msg('すうじを いれてね。'); if (+v === Q.a) { put(); stamp(el('.ans'), true); return good(); } v = ''; put(); return bad(() => { v = String(Q.a); put(); }); } else if (v.length < 3) v = v === '0' ? n : v + n; put(); };
    all('.pad button').forEach(b => b.onclick = () => hit(b.dataset.n)); Q.key = hit;
  },
  seq(slots, tiles, fill) {
    el('#body').outerHTML = `<div class="q g"><div class="ask">${Q.ask}${slots}</div><div class="ans">${tiles}<button class="big" id="undo">ひとつ もどす</button></div></div>`;
    let got = []; const paint = () => { all('[data-slot]').forEach((s, i) => { s.classList.toggle('f', i < got.length); fill(s, i < got.length ? Q.opts[got[i]] : '', i); }); all('.ch').forEach((b, i) => { b.disabled = got.includes(i); b.classList.toggle('no', b.disabled); }); };
    el('#undo').onclick = () => { if (!Q.over) { got.pop(); paint(); } };
    all('.ch').forEach((b, i) => b.onclick = () => { if (Q.over || got.length >= Q.a.length) return; got.push(i); paint(); if (got.length < Q.a.length) return; if (got.every((g, j) => Q.opts[g] === Q.a[j])) { stamp(el('.ans'), true); return good(); } setTimeout(() => { if (Q.over) return; bad(() => all('[data-slot]').forEach((s, i) => { s.classList.add('f'); fill(s, Q.a[i], i); })); if (!Q.over) { got = []; paint(); } }, 500); }); paint();
  },
  spell() { BODY.seq(`<div class="slots k">${Q.a.map(() => '<span data-slot></span>').join('')}</div>`, `<div class="tiles">${Q.opts.map(o => `<button class="ch short k">${o}</button>`).join('')}</div>`, (s, t) => { s.textContent = t; }); },
  order() { BODY.seq(`<ol class="line">${Q.a.map(() => '<li data-slot></li>').join('')}</ol>`, Q.opts.map(o => `<button class="ch k">${esc(o)}</button>`).join(''), (s, t, i) => { s.innerHTML = `<b>${i + 1}</b>${esc(t)}`; }); },
  /* なぞりがき: 1画ずつ、始点・向き・形を見本の線と比べる。1回目は見本つき、2回目は見本なし */
  trace() {
    const it = Q.it, st = K[it.k], NS = 'http://www.w3.org/2000/svg';
    el('#body').outerHTML = `<div class="write g"><div class="word k">${it.pic ? `<div class="art">${art(it.pic)}</div>` : ''}<p class="${it.en ? 'en' : ''}">${esc(it.word || '')}</p></div><div class="kami"><svg class="masu" viewBox="0 0 109 109" role="img" aria-label="「${esc(it.k)}」を かく ところ"><path class="grid" d="M54.500 0V109M0 54.500H109"/><g id="gd"></g><g id="dn"></g><g id="ng"></g></svg></div><div class="side"><p class="step"></p><button class="big" id="demo">おてほん</button><button class="big" id="redo">かきなおす</button></div></div>`;
    const svg = el('.masu'), gd = el('#gd'), dn = el('#dn'), ng = el('#ng'); let step = 0, n = 0, miss = 0, here = 0, pts = null, held = null, line, pid = null, pen = false, busy = false;
    const probe = document.createElementNS(NS, 'path'); probe.style.display = 'none'; svg.append(probe);
    const model = d => { probe.setAttribute('d', d); const L = probe.getTotalLength(); return Array.from({ length: 25 }, (_, i) => { const q = probe.getPointAtLength(L * i / 24); return [q.x, q.y]; }); };
    const M = st.map(model), dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
    const even = p => { const c = [0]; for (let i = 1; i < p.length; i++) c.push(c[i - 1] + dist(p[i], p[i - 1])); const L = c[c.length - 1]; let j = 0; return { L, p: Array.from({ length: 25 }, (_, i) => { const t = L * i / 24; while (j < p.length - 2 && c[j + 1] < t) j++; const s = c[j + 1] - c[j] || 1, f = Math.min(1, (t - c[j]) / s); return [p[j][0] + (p[j + 1][0] - p[j][0]) * f, p[j][1] + (p[j + 1][1] - p[j][1]) * f]; }) }; };
    const paint = () => {
      const help = !step || here > 1; el('.step').textContent = step ? 'じぶんで かこう' : 'なぞって かこう';
      gd.innerHTML = (step ? '' : st.map(d => `<path d="${d}" stroke="#d9d6df" stroke-width="7"/>`).join('')) + (help && st[n] ? `<path d="${st[n]}" stroke="var(--c)" opacity=".38" stroke-width="7"/><circle cx="${M[n][0][0]}" cy="${M[n][0][1]}" r="5" fill="var(--c)"/><text x="${M[n][0][0]}" y="${M[n][0][1] + 2.4}" text-anchor="middle" font-size="7" font-weight="700" fill="#fff">${n + 1}</text>` + (matchMedia('(prefers-reduced-motion:reduce)').matches ? '' : `<circle r="3" fill="#fff" stroke="var(--c)" stroke-width="1.500"><animateMotion dur="1.8s" repeatCount="indefinite" path="${st[n]}"/></circle>`) : '');
      dn.innerHTML = st.slice(0, n).map(d => `<path d="${d}" stroke="#2b2a33" stroke-width="7"/>`).join('');
    };
    const at = e => { const q = new DOMPoint(e.clientX, e.clientY).matrixTransform(svg.getScreenCTM().inverse()); return [q.x, q.y]; };
    /* 判定は「だいたい合っていればよい」。少しずれた線、小さめ・大きめの線も通す。向きと順番だけは見る */
    const judge = () => {
      const m = M[n], len = m.reduce((s, q, i) => i ? s + dist(q, m[i - 1]) : 0, 0), u = even(pts); if (pts.length < 2 || u.L < 3 && len > 6) return null;
      const avg = (k, x, y, back) => u.p.reduce((s, q, i) => s + dist([q[0] + x, q[1] + y], k[back ? 24 - i : i]), 0) / 25;
      const fit = (k, back) => { let x = 0, y = 0; for (let i = 0; i < 25; i++) { x += (k[i][0] - u.p[i][0]) / 25; y += (k[i][1] - u.p[i][1]) / 25; } const h = Math.hypot(x, y), f = h > 14 ? 14 / h : 1; return avg(k, x * f, y * f, back); }; // 全体のずれは 14 まで大目に見る
      const w = (step ? 1.2 : 1) + Math.min(here, 3) * .15, mean = fit(m), rev = fit(m, true), a = dist(u.p[0], m[0]), z = dist(u.p[24], m[24]);
      if (mean < 13 * w && mean < rev && a < 28 * w && z < 32 * w && u.L > len * .4 && u.L < len * 2 + 60) return true;
      if (rev < 11 && rev < mean) return 'むきが はんたいだよ。ばんごうの ところから かこう。';
      if (st.some((_, j) => j > n && fit(M[j]) < 8 && dist(u.p[0], M[j][0]) < 18 && dist(u.p[24], M[j][24]) < 18)) return `${n + 1}ばんめの せんを さきに かこう。`;
      if (!held && a < 24 && u.L < len * .8 && u.L > len * .12 && z > 20 && u.p.every(q => m.some(k => dist(q, k) < 16))) { held = pts; return 'つづきを かいて いいよ。'; } // 途中で手が離れたら、続きから書ける
      return 'おしい！ せんの はじまりと おわりを よく みよう。';
    };
    const end = () => { const was = held, r = judge(), keep = held && !was; if (!keep) { held = null; line?.remove(); } pts = null; pid = null; if (r === null) return; if (keep) return msg(r); if (r !== true) { miss++; here++; svg.classList.remove('bad'); void svg.getBoundingClientRect(); svg.classList.add('bad'); msg(r); return paint(); } here = 0; n++; msg(''); paint(); if (n < st.length) return; chime(true); if (!step) { busy = true; msg('じょうず！ つぎは じぶんで かいて みよう。'); setTimeout(() => { if (!dn.isConnected) return; busy = false; step = 1; n = 0; paint(); }, 1100); } else { stamp(svg.parentNode, true); finish(miss <= st.length + 3); msg('よく かけました！', true); timer = setTimeout(next, 2300); } };
    svg.onpointerdown = e => { if (Q.over || busy || pid !== null || pen && e.pointerType === 'touch') return; e.preventDefault(); pen ||= e.pointerType === 'pen'; pid = e.pointerId; try { svg.setPointerCapture(pid); } catch {} pts = held ? [...held, at(e)] : [at(e)]; if (held) line?.remove(); line = document.createElementNS(NS, 'polyline'); line.setAttribute('stroke', 'var(--c)'); line.setAttribute('stroke-width', '6'); ng.append(line); };
    svg.onpointermove = e => { if (e.pointerId !== pid) return; for (const c of e.getCoalescedEvents?.().length ? e.getCoalescedEvents() : [e]) { const q = at(c); if (dist(q, pts[pts.length - 1]) > .4) pts.push(q); } line.setAttribute('points', pts.map(q => q[0].toFixed(1) + ',' + q[1].toFixed(1)).join(' ')); };
    svg.onpointerup = e => { if (e.pointerId === pid) end(); }; svg.onpointercancel = e => { if (e.pointerId === pid) { line?.remove(); held = null; pts = null; pid = null; } };
    el('#redo').onclick = () => { if (Q.over || busy) return; n = 0; here = 0; held = null; line?.remove(); msg(''); paint(); };
    el('#demo').onclick = async () => { if (Q.over || busy) return; busy = true; gd.innerHTML = ''; dn.innerHTML = ''; for (const d of st) { const p = document.createElementNS(NS, 'path'); p.setAttribute('d', d); p.setAttribute('stroke', 'var(--c)'); p.setAttribute('stroke-width', '7'); dn.append(p); const L = p.getTotalLength(), ms = 300 + L * 9; p.style.strokeDasharray = L; await p.animate([{ strokeDashoffset: L }, { strokeDashoffset: 0 }], { duration: ms, easing: 'ease-in-out' }).finished.catch(() => {}); p.style.strokeDasharray = ''; await new Promise(r => setTimeout(r, 220)); if (!dn.isConnected) return; } await new Promise(r => setTimeout(r, 500)); if (!dn.isConnected) return; busy = false; paint(); };
    paint();
  },
};
addEventListener('keydown', e => { if (S.v !== 'run' || !Q) return; if (Q.over && e.key === 'Enter' && document.activeElement?.id !== 'next') return next(); if (Q.type === 'num' && !Q.over) { if (/^\d$/.test(e.key)) Q.key(e.key); else if (e.key === 'Backspace') Q.key('c'); else if (e.key === 'Enter' && document.activeElement?.closest?.('.pad') === null) Q.key('ok'); } });

/* ── けいさんゲーム（games.js）── */
window.GAMES?.({ C, VIEW, KINDS, S, go, el, all, say, chime, art, ico, hana, bar, some, shuffle, near, CH, lead, store, set, app, live, esc });

/* ── シールで かざる（deco.js）── */
window.DECO?.({ C, VIEW, S, go, el, all, say, chime, art, ico, bar, CH, lead, store, set, app, live, count: () => log.length });

/* ── かんがえる もんだい（think.js）── */
window.THINK?.({ KINDS, BODY, CH, lead, app, el, all, art, ico, esc, some, shuffle, chart, label, pickQ, figQ, numQ, h2, FIG, chime, stamp, good, finish, msg, now: () => Q });

/* ── はじまり ── */
const boot = d => { if (d?.v && VIEW[d.v] && (d.v !== 'run' || d.run?.keys.every(x => item(x.l, x.k)))) { Object.assign(S, d); if (S.run && S.run.r.length > S.run.i) S.run.r.length = S.run.i; } if (S.v === 'home' && store('hi') !== day()) S.v = 'hello'; draw(); connect(); };
document.addEventListener('visibilitychange', () => { if (!document.hidden && S.v === 'home') { if (store('hi') !== day()) S.v = 'hello'; draw(); } }); // 開いたまま日が変わったとき
window.claude?.hot?.snapshot(() => ({ ...S }));
window.claude?.hot?.ready ? window.claude.hot.ready(boot) : boot(window.claude?.hot?.data);
window.claude?.use?.('tts').then(t => { tts = t; }).catch(() => {});
}
