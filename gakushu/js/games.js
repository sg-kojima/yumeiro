/* さんすうの けいさんゲーム。app.js の最後で GAMES(…) が呼ばれ、画面を3つ足す。
     games … えらぶ画面   sora … シャボンだま（計算）   tsumi … つみきパズル（あわせて いくつ）
   調整したいときは、すぐ下の LEVELS と TUNE だけ変えればよい。遊んだ記録は学習の記録（シール）とは別。 */
window.GAMES = ({ C, VIEW, KINDS, S, go, el, all, say, chime, art, ico, hana, bar, some, shuffle, near, CH, lead, store, set, app, live, esc }) => {
const LEVELS = {
  sora: [ // les: 問題を取ってくるレッスン（content.js の id）
    { id: 'add-1', name: 'たしざん', les: ['add-1'] },
    { id: 'sub-1', name: 'ひきざん', les: ['sub-1'] },
    { id: 'mix-1', name: 'まぜこぜ', les: ['add-1', 'sub-1'] },
    { id: 'add-2', name: 'くりあがり', les: ['add-2'] },
    { id: 'sub-2', name: 'くりさがり', les: ['sub-2'] },
  ],
  tsumi: [ // sum: あわせて いくつで 消えるか   goal: なんくみ 消したら おわりか
    { id: 't5', name: 'あわせて 5', sum: 5, goal: 12 },
    { id: 't8', name: 'あわせて 8', sum: 8, goal: 15 },
    { id: 't10', name: 'あわせて 10', sum: 10, goal: 20 },
  ],
};
const TUNE = { qs: 10, rise: 15, cols: 6, rows: 7, fall: 22, partner: .72, hint: 6 }; // rise・fall: 下から上／上から下までの秒数  partner: 相手のいる数が出る割合  hint: 何秒考えたら ヒントを出すか
const LINES = { sora: 'のぼって くる シャボンだまの なかから、こたえを さがして わってね。', soraEnd: 'おつきさまに とうちゃく！ やったね！', tsumi: n => `となりと あわせて ${n}に なるように、つみきを おいてね。`, tsumiEnd: 'つみきの おかたづけ、だいせいこう！', full: 'いっぱいに なっちゃった。もういちど やって みよう。' };
const calm = () => matchMedia('(prefers-reduced-motion:reduce)').matches;
const talk = t => { if (set.voice) say(t); };
const rec = () => store('game') || {};
const won = (id, n) => { const r = rec(), o = r[id] || { n: 0, best: 0 }; r[id] = { n: o.n + 1, best: Math.max(o.best, n) }; store('game', r); };
const lvOf = g => LEVELS[g].find(l => l.id === S.lv) || LEVELS[g][0];
const X = ico('<path d="M6 6l12 12M18 6L6 18"/>');

/* ── え ── */
const balloon = `<svg viewBox="0 0 200 340" aria-hidden="true"><path d="M72 190L58 290M128 190L142 290" stroke="#7a4a22" stroke-width="4"/><path d="M100 6C44 6 12 48 12 96c0 44 36 74 56 94h64c20-20 56-50 56-94C188 48 156 6 100 6z" fill="#d8352f"/><path d="M100 6C76 6 56 48 56 96c0 44 16 74 24 94h40c8-20 24-50 24-94 0-48-20-90-44-90z" fill="#fff3d6"/><path d="M100 6C90 6 84 48 84 96c0 44 5 74 8 94h16c3-20 8-50 8-94 0-48-6-90-16-90z" fill="#f3b61f"/><path d="M40 44c10-14 20-20 32-24" stroke="#fff" stroke-width="7" stroke-linecap="round" fill="none" opacity=".55"/><path d="M66 186h68v10H66z" fill="#a8241f"/></svg>`;
const basket = `<svg viewBox="0 0 100 60" aria-hidden="true"><path d="M8 8h84l-8 42q-1 6-8 6H24q-7 0-8-6z" fill="#cf9d60"/><path d="M12 24h76M15 40h70M34 10l4 46M50 10v46M66 10l-4 46" stroke="#a87838" stroke-width="3"/><rect x="3" y="3" width="94" height="12" rx="6" fill="#a87838"/></svg>`;
const moon = `<svg viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="100" r="92" fill="#ffe9a0"/><g fill="#f3cf6b"><circle cx="62" cy="60" r="17"/><circle cx="142" cy="78" r="12"/><circle cx="126" cy="146" r="20"/><circle cx="56" cy="130" r="10"/></g></svg>`;
const cloud = `<svg viewBox="0 0 200 90" aria-hidden="true"><path d="M30 84a26 26 0 0 1 4-52 40 40 0 0 1 74-12 32 32 0 0 1 50 22 21 21 0 0 1 12 42z" fill="#fff"/></svg>`;
const hill = `<svg viewBox="0 0 1200 200" preserveAspectRatio="none" aria-hidden="true"><path d="M0 90Q260-10 560 80T1200 50V200H0z" fill="#8ccb6e"/><path d="M0 140Q380 50 760 130T1200 110V200H0z" fill="#5fae52"/></svg>`;
/* つみき: 数字と、おなじ数の点。5こで1れつ */
const INK = ['', '#ffd0c9', '#ffdf9a', '#cfe8a8', '#aee3d8', '#b5d8f7', '#d3c9f5', '#f8c6df', '#e6d3b3', '#d5dbe0'], EDGE = ['', '#d9776a', '#d79c2c', '#83ae48', '#4fa796', '#5595cd', '#8b7ad0', '#cd719f', '#ac8851', '#84929e'];
const dots = n => { let o = ''; for (let i = 0; i < n; i++) { const r = Math.floor(i / 5), k = Math.min(5, n - r * 5); o += `<circle cx="${50 + (i % 5 - (k - 1) / 2) * 15}" cy="${(n > 5 ? 72 : 78) + r * 14}" r="5"/>`; } return o; };
const cube = n => `<svg viewBox="0 0 100 100" aria-hidden="true"><rect x="3" y="5" width="94" height="93" rx="14" fill="${EDGE[n]}"/><rect x="3" y="2" width="94" height="89" rx="14" fill="${INK[n]}"/><text x="50" y="${n > 5 ? 57 : 60}" text-anchor="middle" font-size="60">${n}</text><g fill="${EDGE[n]}">${dots(n)}</g></svg>`;

/* ── えらぶ画面 ── */
VIEW.games = () => {
  const r = rec(), btn = g => LEVELS[g].map(l => `<button class="glv" data-g="${g}" data-lv="${l.id}">${l.name}${r[l.id] ? `<i role="img" aria-label="クリアした">${hana}</i>` : ''}</button>`).join('');
  app.innerHTML = bar('けいさん ゲーム', 'san') + `<section class="gsel g">
<div class="gcard"><div class="gart a"><i class="b1">${cloud}</i><i class="b2 ride">${balloon}<span class="who">${CH[lead()].normal}</span><span class="bk">${basket}</span></i><b style="left:52%;top:46%">7</b><b style="left:70%;top:14%">4</b><b style="left:82%;top:52%">9</b></div><div><h2>シャボンだま</h2><p>こたえの シャボンだまを わって、ききゅうで おつきさままで いこう。</p><div class="glvs">${btn('sora')}</div></div></div>
<div class="gcard"><div class="gart b"><span style="left:14%;bottom:0">${cube(6)}</span><span style="left:37%;bottom:0">${cube(3)}</span><span style="left:60%;bottom:0">${cube(8)}</span><span style="left:37%;bottom:52%;rotate:-7deg">${cube(7)}</span></div><div><h2>つみき おかたづけ</h2><p>となりと あわせて きまった かずに なると、つみきが きえるよ。</p><div class="glvs">${btn('tsumi')}</div></div></div></section>`;
  el('#back').onclick = () => go(S.from || 'home'); all('[data-lv]').forEach(b => b.onclick = () => go(b.dataset.g, { lv: b.dataset.lv }));
};
const fin = (g, title, line, body) => { talk(line); live.textContent = title; el('.gm').insertAdjacentHTML('beforeend', `<div class="gend"><div><span class="who">${CH[lead()].happy}</span><h2 tabindex="-1">${title}</h2><p>${body}</p><div class="row"><button class="big go" id="again">もういちど</button><button class="big" id="menu">ほかの ゲーム</button></div></div></div>`); el('#again').onclick = () => go(g); el('#menu').onclick = () => go('games'); el('.gend h2').focus(); };
/* 画面が変わったら止まる くりかえし */
const loop = f => { const root = el('.gm'); let t = performance.now(); const tick = n => { if (!root.isConnected) return; const dt = Math.min(.05, (n - t) / 1000); t = n; if (f(dt) !== false) requestAnimationFrame(tick); }; requestAnimationFrame(tick); };
const later = (f, ms) => { const root = el('.gm'); setTimeout(() => root.isConnected && f(), ms); };

/* ── シャボンだま ── */
VIEW.sora = () => {
  const lv = lvOf('sora'), pool = C.lessons.filter(l => lv.les.includes(l.id)).flatMap(l => l.items.map(i => [l, i])), qs = some(pool, TUNE.qs), star = [...Array(46)].map(() => `<i style="left:${Math.random() * 100}%;top:${Math.random() * 38}%;scale:${.5 + Math.random()}"></i>`).join('');
  app.innerHTML = `<div class="gm sora" data-s="san"><header class="gtop g"><button class="ic" id="back" aria-label="やめる">${X}</button><p class="gq k" id="gq" aria-live="polite"></p><span class="left"></span></header>
<div class="field"><div class="sky">${star}<span class="moon">${moon}</span>${[[8, 52], [58, 60], [30, 71], [72, 78], [12, 86]].map(([x, y]) => `<span class="cl" style="left:${x}%;top:${y}%">${cloud}</span>`).join('')}<span class="hill">${hill}</span></div>
<div class="ride">${balloon}<span class="who">${CH[lead()].normal}</span><span class="bk">${basket}</span></div><div class="lane"></div><div class="ghint" hidden></div></div></div>`;
  el('#back').onclick = () => go('games');
  const field = el('.field'), lane = el('.lane'), sky = el('.sky'), ride = el('.ride'), hint = el('.ghint'); let n = 0, ok = 0, miss = 0, q, bs = [], busy = true;
  const lift = () => { const p = n / qs.length; sky.style.transform = `translateY(${-(1 - p) * 75}%)`; ride.style.bottom = 5 + p * 32 + '%'; el('.left').textContent = `${Math.min(n + 1, qs.length)} / ${qs.length}`; };
  const place = b => { const r = b.r; b.e.style.transform = `translate(${Math.max(0, Math.min(lane.clientWidth - r * 2, b.x * lane.clientWidth - r + Math.sin(b.t * 1.1 + b.x * 9) * 9))}px,${b.y * (lane.clientHeight + r * 2) - r * 2}px)`; };
  const ask = () => {
    const [l, i] = qs[n], k = KINDS.calc(l, i), v = k.a; q = { ...k, v }; miss = 0; hint.hidden = true; lane.style.top = '';
    el('#gq').innerHTML = `${i.a} ${i.op === '+' ? '＋' : '−'} ${i.b} ＝ <u>?</u>`;
    const xs = new Set([v]); for (const d of [...near(v, 0, 20), v + 3, v + 4, v + 5]) if (xs.size < 4) xs.add(d);
    const ys = shuffle([.36, .53, .7, .87]);
    lane.innerHTML = shuffle([...xs]).map(x => `<button class="bub k" data-v="${x}">${x}</button>`).join('');
    bs = all('.bub').map((e, j) => ({ e, v: +e.dataset.v, x: (j + .5) / 4, y: ys[j], t: Math.random() * 6, r: e.offsetWidth / 2 }));
    bs.forEach(b => { place(b); b.e.onclick = () => hit(b); }); busy = false; if (n) talk(k.say);
  };
  const hit = b => {
    if (busy || b.off) return; b.off = true; b.e.disabled = true;
    if (b.v !== q.v) { chime(false); miss++; b.e.classList.add('no'); hint.innerHTML = q.why; hint.hidden = false; lane.style.top = hint.offsetHeight + 12 + 'px'; live.textContent = 'おしい！'; return; }
    busy = true; if (!miss) ok++; chime(true); hint.hidden = true; b.e.classList.add('pop'); b.e.insertAdjacentHTML('beforeend', '<i></i>'.repeat(8)); bs.forEach(o => o !== b && o.e.classList.add('bye'));
    const u = el('#gq u'); u.textContent = q.v; u.className = 'ok'; ride.classList.remove('up'); void ride.offsetWidth; ride.classList.add('up'); n++; lift(); if (n === qs.length) el('.left').textContent = 'ゴール！';
    later(n < qs.length ? ask : () => { won(lv.id, ok); fin('sora', 'おつきさまに とうちゃく！', LINES.soraEnd, `${qs.length}もんの うち ${ok}もん、1かいで わったよ。`); }, n < qs.length ? 1300 : 2900);
  };
  sky.style.transition = 'none'; lift(); void sky.offsetWidth; sky.style.transition = ''; ask(); talk(LINES.sora);
  loop(dt => { for (const b of bs) { if (b.off || busy) continue; b.t += dt; if (!calm()) { b.y -= dt / TUNE.rise; if (b.y < 0) b.y = 1; } place(b); } });
  addEventListener('resize', function f() { if (!field.isConnected) return removeEventListener('resize', f); bs.forEach(b => { b.r = b.e.offsetWidth / 2; place(b); }); });
};

/* ── つみき おかたづけ ── */
VIEW.tsumi = () => {
  const lv = lvOf('tsumi'), T = lv.sum, W = TUNE.cols, H = TUNE.rows, g = Array.from({ length: W }, () => []);
  app.innerHTML = `<div class="gm tsumi" data-s="san"><header class="gtop g"><button class="ic" id="back" aria-label="やめる">${X}</button><p class="gq k">あわせて <u>${T}</u></p><span class="left"></span></header>
<div class="room"><div class="box" style="--w:${W};--h:${H}" tabindex="0" aria-label="つみきばこ。やじるしで うごかして、スペースで おく">${Array.from({ length: W }, (_, c) => `<button class="col" data-c="${c}" tabindex="-1" aria-label="${c + 1}れつめに おく"></button>`).join('')}</div>
<aside><div class="nx"><small>つぎ</small><span id="nx"></span></div><div class="eq k" aria-live="polite"></div><span class="who">${CH[lead()].normal}</span></aside></div></div>`;
  el('#back').onclick = () => go('games');
  const box = el('.box'), who = el('.who'); let done = 0, best = 0, cur = null, nxt, col = Math.floor(W / 2), y = 0, idle = 0, busy = false, over = false, turn = 0;
  const pairs = () => { const o = []; for (let c = 0; c < W; c++) for (let r = 0; r < g[c].length; r++) { const a = g[c][r]; if (g[c][r + 1] && a.v + g[c][r + 1].v === T) o.push([a, g[c][r + 1]]); if (g[c + 1]?.[r] && a.v + g[c + 1][r].v === T) o.push([a, g[c + 1][r]]); } return o; };
  const any = () => 1 + Math.floor(Math.random() * (T - 1));
  const mk = v => { const e = document.createElement('div'); e.className = 'cube k'; e.innerHTML = cube(v); return { v, e }; };
  const put = (b, c, r) => { b.e.style.setProperty('--x', c); b.e.style.setProperty('--y', r); };
  // 相手になる つみきが いちばん上にある数を 多めに出す
  const draw = () => { const tops = g.filter(c => c.length && c.length < H).map(c => T - c[c.length - 1].v); return tops.length && Math.random() < (turn < 3 ? 1 : TUNE.partner) ? tops[Math.floor(Math.random() * tops.length)] : any(); };
  const left = () => { el('.left').textContent = `あと ${Math.max(0, lv.goal - done)}くみ`; };
  const settle = () => g.forEach((c, x) => c.forEach((b, r) => put(b, x, r)));
  const show = () => { el('#nx').innerHTML = cube(nxt); };
  const spawn = () => { if (g.every(c => c.length >= H)) { over = true; return fin('tsumi', 'いっぱいに なっちゃった', LINES.full, `${done}くみ かたづけたよ。`); } cur = mk(nxt); turn++; nxt = draw(); show(); y = 0; idle = turn < 3 ? TUNE.hint - 1.2 : 0; if (g[col].length >= H) col = g.findIndex(c => c.length < H); cur.e.classList.add('now'); put(cur, col, H); box.append(cur.e); aim(); busy = false; };
  const aim = () => all('.col').forEach((c, i) => c.classList.toggle('on', i === col));
  const hints = on => { all('.hey').forEach(e => e.classList.remove('hey')); if (on && cur) g.forEach(c => { const t = c[c.length - 1]; if (t && c.length < H && t.v + cur.v === T) t.e.classList.add('hey'); }); };
  const drop = c => { if (busy || over || !cur) return; if (g[c].length >= H) { box.classList.remove('bad'); void box.offsetWidth; box.classList.add('bad'); return; }
    busy = true; hints(false); col = c; aim(); const b = cur; cur = null; b.e.classList.remove('now'); void b.e.offsetWidth; g[c].push(b); put(b, c, g[c].length - 1); later(() => clear(1), 280); };
  const clear = chain => { const ps = pairs(); if (!ps.length) { if (done >= lv.goal) { over = true; won(lv.id, best); return later(() => fin('tsumi', 'おかたづけ だいせいこう！', LINES.tsumiEnd, `${done}くみ かたづけたよ。${best > 1 ? `さいこうは ${best}れんさ！` : ''}`), 500); } if (chain === 1) chime(false, [240]); return spawn(); }
    const gone = new Set(ps.flat()); done += ps.length; best = Math.max(best, chain); left(); chime(true, [523, 659, 784].map(f => f * 2 ** ((chain - 1) / 6)));
    el('.eq').innerHTML = ps.slice(0, 3).map(([a, b]) => `<p>${a.v} と ${b.v}で <b>${T}</b></p>`).join('') + (chain > 1 ? `<strong>${chain}れんさ！</strong>` : ''); who.innerHTML = CH[lead()].happy; who.classList.remove('joy'); void who.offsetWidth; who.classList.add('joy');
    gone.forEach(b => b.e.classList.add('gone')); later(() => { gone.forEach(b => b.e.remove()); g.forEach((c, i) => { g[i] = c.filter(b => !gone.has(b)); }); settle(); later(() => clear(chain + 1), 330); }, 620); };
  // はじめの2だん。最初から消える組は作らない
  for (let r = 0; r < 2; r++) for (let c = 0; c < W; c++) { let v; do v = any(); while (v + (g[c][r - 1]?.v || 0) === T || v + (g[c - 1]?.[r]?.v || 0) === T); const b = mk(v); g[c].push(b); put(b, c, r); box.append(b.e); }
  nxt = draw(); left(); spawn(); talk(LINES.tsumi(T));
  all('.col').forEach(b => b.onclick = () => drop(+b.dataset.c));
  box.onkeydown = e => { const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (d) { col = Math.max(0, Math.min(W - 1, col + d)); aim(); if (cur) put(cur, col, H - y); } else if (e.key === ' ' || e.key === 'ArrowDown' || e.key === 'Enter') drop(col); else return; e.preventDefault(); };
  box.focus({ preventScroll: true });
  loop(dt => { if (over) return false; if (busy || !cur) return; const was = idle; idle += dt; if (was < TUNE.hint && idle >= TUNE.hint) hints(true); if (calm()) return; y += dt * H / TUNE.fall; if (H - y <= g[col].length) { if (g[col].length >= H) col = g.findIndex(c => c.length < H); return drop(col); } put(cur, col, H - y); });
};

/* ── いりぐち ── ホームと さんすうのノートに ボタンを足す */
const wrap = (v, f) => { const old = VIEW[v]; VIEW[v] = () => { old(); f(); }; };
const enter = from => go('games', { from });
wrap('home', () => { if (set.off.includes('san')) return; el('#par').insertAdjacentHTML('beforebegin', `<button class="big" id="game">${ico('<rect x="3" y="12" width="8" height="8" rx="1.5"/><rect x="13" y="12" width="8" height="8" rx="1.5"/><rect x="8" y="3" width="8" height="8" rx="1.5"/>')}けいさん ゲーム</button>`); el('#game').onclick = () => enter('home'); });
wrap('sub', () => { if (S.sub !== 'san') return; el('.sheet').insertAdjacentHTML('afterbegin', `<button class="gin" id="game"><span class="cubes">${cube(3)}${cube(7)}</span><b>けいさん ゲーム</b><span>シャボンだまと つみきで あそぼう</span></button>`); el('#game').onclick = () => enter('sub'); });
};
