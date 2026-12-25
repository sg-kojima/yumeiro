/* シールで かざる: あつめたシールを、ココたちの へやと まちに はる。app.js の最後で DECO(…) が呼ばれ、画面 deco を足す。
     シールの枚数は学習の記録（gakushu1log）を数えるだけで、記録そのものは変えない。はった場所は gakushu1deco に置く。
     1まいの シールは 1かしょに はれる。はがすと 手もとに もどるので、なくならない。
   もようを ふやすときは THEMES に足す（need: シールを何まい あつめたら つかえるか。id は変えない）。 */
window.DECO = ({ C, VIEW, S, go, el, all, say, chime, art, ico, bar, CH, lead, store, set, app, live, count }) => {
const PLACES = [{ id: 'coco', name: 'ココの へや' }, { id: 'luna', name: 'ルナの へや' }, { id: 'berry', name: 'ベリーの へや' }, { id: 'town', name: 'まち' }];
const THEMES = {
  room: [ // wall: かべ  pat: もようの色  kind: もよう  floor・line: ゆか  rug: ラグ
    { id: 'own', name: 'いつもの', need: 0 },
    { id: 'mint', name: 'みずたま', need: 3, wall: '#d9f0e3', pat: '#fff', kind: 'dot', floor: '#e3b67c', line: '#cf9d60', rug: '#f7d667' },
    { id: 'sky', name: 'くもの そら', need: 8, wall: '#bfe3f7', pat: '#fff', kind: 'cloud', floor: '#f0dcb8', line: '#dcc190', rug: '#7fb8e8' },
    { id: 'check', name: 'チェック', need: 15, wall: '#ffe9b8', pat: '#ffd27d', kind: 'check', floor: '#c98d5a', line: '#b17646', rug: '#e8742a' },
    { id: 'heart', name: 'ハート', need: 25, wall: '#ffdbe4', pat: '#ff9fb8', kind: 'heart', floor: '#f3e3e6', line: '#dcc3c9', rug: '#d9443c' },
    { id: 'star', name: 'よぞら', need: 40, wall: '#2f3f78', pat: '#ffe07a', kind: 'star', floor: '#8b78b8', line: '#75629f', rug: '#f3b61f' },
  ],
  town: [ // sky: 空の上と下  hill・land: おかと じめん
    { id: 'day', name: 'ひる', need: 0, sky: ['#7cc4ee', '#dff3fb'], hill: '#9bd08a', land: '#7dbd6c', road: '#ead9b5', leaf: '#3d9147' },
    { id: 'eve', name: 'ゆうがた', need: 5, sky: ['#f0845c', '#ffe0a3'], hill: '#c9a65c', land: '#a9a254', road: '#ecd0a0', leaf: '#6f8a3a' },
    { id: 'night', name: 'よる', need: 12, sky: ['#17264f', '#4f63a8'], hill: '#33597a', land: '#2c5f4f', road: '#8d93b5', leaf: '#1d4a3c' },
    { id: 'snow', name: 'ゆき', need: 20, sky: ['#9fb9d6', '#eaf2fa'], hill: '#dbe8f3', land: '#f7fbff', road: '#cddbe8', leaf: '#5b9a86' },
  ],
};
const OWN = { coco: { wall: '#ffe9d6', pat: '#ffd3b8', kind: 'line', floor: '#e3b67c', line: '#cf9d60', rug: '#ff9fb8' }, luna: { wall: '#e6defa', pat: '#cfc1f0', kind: 'line', floor: '#d6b48c', line: '#bf9a6e', rug: '#8f7bd0' }, berry: { wall: '#ffe1e8', pat: '#ffc6d3', kind: 'line', floor: '#ecc9a0', line: '#d6ad7e', rug: '#5bb18a' } };
const LINES = { how: 'シールを ゆびで うごかして、すきな ところに はろう。', none: 'べんきょうを 1つ おえると、シールが 1まい もらえるよ。', done: 'シールは ぜんぶ はったよ。べんきょうすると また ふえるよ。', theme: 'あたらしい もようが つかえるよ！', nice: ['わあ、すてき！', 'かわいいね！', 'ありがとう！ うれしいな。'] };
const SIZE = [.6, .8, 1, 1.35, 1.8, 2.4], W = 1000, H = 600, BASE = 13; // BASE: ふつうの大きさ（絵の横はばの何％か）
const talk = t => { live.textContent = t; if (set.voice) say(t); };

/* ── 記録 ── put[場所] = [{ s: シール, x, y: 中心の位置（％）, z: SIZE の番号, f: 左右を反対に }] */
const load = () => { const d = store('deco') || {}; return { put: {}, look: {}, seen: {}, ...d }; };
let D = load();
const save = () => store('deco', D), here = () => (D.put[S.at] ||= []);
const have = () => { const m = new Map(); for (let i = 0; i < count(); i++) { const s = C.stickers[i % C.stickers.length], n = m.get(s) || 0; m.delete(s); m.set(s, n + 1); } return m; }; // シール → もらった枚数（さいごに もらった ものが うしろ）
const used = () => { const m = new Map(); Object.values(D.put).forEach(a => a.forEach(o => m.set(o.s, (m.get(o.s) || 0) + 1))); return m; };
const rest = () => { const u = used(); return [...have()].reverse().map(([s, n]) => [s, n - (u.get(s) || 0)]).filter(x => x[1] > 0); };
const kindOf = p => p === 'town' ? 'town' : 'room';
const looks = p => THEMES[kindOf(p)];
const lookOf = p => looks(p).find(t => t.id === D.look[p] && t.need <= count()) || looks(p)[0];
const fresh = p => looks(p).some(t => t.need > (D.seen[kindOf(p)] || 0) && t.need <= count());

/* ── せなかの え ── */
const PAT = {
  line: c => `<path d="M20 0V80M60 0V80" stroke="${c}" stroke-width="14"/>`,
  dot: c => `<circle cx="20" cy="20" r="9" fill="${c}"/><circle cx="60" cy="60" r="9" fill="${c}"/>`,
  cloud: c => `<path d="M12 44a11 11 0 0 1 4-21 15 15 0 0 1 28-3 12 12 0 0 1 8 24z" fill="${c}" opacity=".85"/>`,
  check: c => `<path d="M0 0h40v40H0zM40 40h40v40H40z" fill="${c}" opacity=".55"/>`,
  heart: c => `<path d="M24 38C8 26 10 12 18 12q5 0 6 6 1-6 6-6c8 0 10 14-6 26zM64 76C48 64 50 50 58 50q5 0 6 6 1-6 6-6c8 0 10 14-6 26z" fill="${c}"/>`,
  star: c => `<path d="M22 8l4 9 10 1-7 7 2 10-9-5-9 5 2-10-7-7 10-1z" fill="${c}"/><circle cx="62" cy="58" r="4" fill="${c}"/><circle cx="58" cy="14" r="2.500" fill="${c}"/>`,
};
const FURN = { // へやごとの家具。シールを のせられる たなは どの へやにも ある
  coco: `<rect x="690" y="330" width="26" height="190" rx="10" fill="#b9793f"/><rect x="690" y="430" width="290" height="70" rx="12" fill="#c98d5a"/><rect x="700" y="392" width="280" height="62" rx="24" fill="#fff"/><path d="M790 392h170q24 0 24 24v52H790z" fill="#ff9fb8"/><path d="M790 392h26v76h-26z" fill="#ffd6e0"/><rect x="712" y="372" width="76" height="40" rx="18" fill="#fff6e6" stroke="#ead9b5" stroke-width="3"/><rect x="956" y="370" width="26" height="150" rx="10" fill="#b9793f"/>`,
  luna: `<rect x="668" y="372" width="310" height="20" rx="8" fill="#7a63b5"/><path d="M690 392v132M956 392v132" stroke="#7a63b5" stroke-width="18" stroke-linecap="round"/><rect x="838" y="392" width="106" height="84" rx="8" fill="#a994dc"/><circle cx="891" cy="434" r="7" fill="#fff"/><path d="M912 372v-34" stroke="#5d5a68" stroke-width="8"/><path d="M880 340h64l-14-46h-36z" fill="#f3b61f"/><rect x="884" y="364" width="56" height="9" rx="4" fill="#5d5a68"/><rect x="694" y="352" width="78" height="20" rx="4" fill="#5bb18a"/><rect x="702" y="333" width="66" height="19" rx="4" fill="#e8742a"/>`,
  berry: `<rect x="676" y="352" width="300" height="120" rx="40" fill="#5bb18a"/><rect x="700" y="424" width="252" height="66" rx="16" fill="#8fd0b0"/><rect x="660" y="396" width="56" height="112" rx="26" fill="#4a9c77"/><rect x="936" y="396" width="56" height="112" rx="26" fill="#4a9c77"/><path d="M700 508v20M950 508v20" stroke="#b9793f" stroke-width="14" stroke-linecap="round"/>`,
};
const room = (p, t, id) => { const c = t.id === 'own' ? OWN[p] : t, n = t.id === 'star';
  const win = { coco: `<rect x="70" y="70" width="210" height="170" rx="14" fill="#fff"/><rect x="84" y="84" width="182" height="142" rx="6" fill="${n ? '#17264f' : '#aee0fb'}"/><path d="M175 84V226M84 155H266" stroke="#fff" stroke-width="10"/>`, luna: `<circle cx="178" cy="156" r="104" fill="#fff"/><circle cx="178" cy="156" r="90" fill="#33457f"/><circle cx="200" cy="138" r="34" fill="#ffe07a"/><circle cx="216" cy="128" r="30" fill="#33457f"/><circle cx="130" cy="120" r="4" fill="#fff"/><circle cx="142" cy="196" r="5" fill="#fff"/><circle cx="222" cy="206" r="4" fill="#fff"/>`, berry: `<path d="M70 240V150a100 100 0 0 1 200 0v90z" fill="#fff"/><path d="M84 226V150a86 86 0 0 1 172 0v76z" fill="${n ? '#17264f' : '#aee0fb'}"/><path d="M170 64V226M84 160H256" stroke="#fff" stroke-width="10"/>` }[p];
  return `<defs><pattern id="${id}" width="80" height="80" patternUnits="userSpaceOnUse">${PAT[c.kind](c.pat)}</pattern></defs><path d="M0 0H1000V400H0z" fill="${c.wall}"/><path d="M0 0H1000V400H0z" fill="url(#${id})"/><path d="M0 400H1000V600H0z" fill="${c.floor}"/><path d="M0 450H1000M0 515H1000M180 400V450M520 400V450M840 400V450M90 450V515M400 450V515M690 450V515M250 515V600M610 515V600M900 515V600" stroke="${c.line}" stroke-width="4"/><path d="M0 392H1000V410H0z" fill="#fff"/>${win}<path d="M610 196H950" stroke="#b9793f" stroke-width="18" stroke-linecap="round"/><path d="M650 205v28M910 205v28" stroke="#a0662f" stroke-width="10" stroke-linecap="round"/><ellipse cx="400" cy="528" rx="250" ry="52" fill="${c.rug}"/><ellipse cx="400" cy="528" rx="206" ry="38" fill="none" stroke="#fff" stroke-width="6" stroke-dasharray="16 14" opacity=".8"/>${FURN[p]}`; };
const house = (x, y, wall, roof, n) => `<path d="M${x} ${y}h150v120h-150z" fill="${wall}"/><path d="M${x - 22} ${y + 6}L${x + 75} ${y - 78}L${x + 172} ${y + 6}z" fill="${roof}"/><path d="M${x + 56} ${y + 120}v-52a19 19 0 0 1 38 0v52z" fill="#a0662f"/><path d="M${x + 14} ${y + 32}h30v30h-30zM${x + 106} ${y + 32}h30v30h-30z" fill="${n ? '#ffe07a' : '#cdeafb'}" stroke="#fff" stroke-width="5"/>`;
const tree = (x, y, c, t) => `<path d="M${x} ${y}v-60" stroke="#8a5a30" stroke-width="16" stroke-linecap="round"/><circle cx="${x}" cy="${y - 96}" r="48" fill="${c}"/><circle cx="${x - 30}" cy="${y - 70}" r="32" fill="${c}"/><circle cx="${x + 30}" cy="${y - 70}" r="32" fill="${c}"/>${t ? `<path d="M${x - 38} ${y - 122}a48 48 0 0 1 76 0q-38 18-76 0z" fill="#fff"/>` : ''}`;
const town = (t, id) => { const n = t.id === 'night', w = t.id === 'snow', st = [[90, 60], [210, 130], [330, 50], [470, 110], [590, 48], [700, 140], [960, 190]];
  return `<defs><linearGradient id="${id}" x2="0" y2="1"><stop stop-color="${t.sky[0]}"/><stop offset="1" stop-color="${t.sky[1]}"/></linearGradient></defs><path d="M0 0H1000V400H0z" fill="url(#${id})"/>${n ? st.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4" fill="#fff3c4"/>`).join('') + '<circle cx="850" cy="96" r="50" fill="#ffe9a0"/><circle cx="874" cy="82" r="44" fill="#1f3060"/>' : w ? st.concat([[140, 210], [420, 200], [820, 90], [900, 40]]).map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7" fill="#fff"/>`).join('') : `<circle cx="850" cy="${t.id === 'eve' ? 190 : 96}" r="52" fill="${t.id === 'eve' ? '#ffd25e' : '#ffe07a'}"/><g fill="#fff" opacity=".85"><path d="M170 130a26 26 0 0 1 8-50 36 36 0 0 1 68-6 28 28 0 0 1 16 56zM540 100a20 20 0 0 1 6-38 28 28 0 0 1 52-5 22 22 0 0 1 13 43z"/></g>`}
<path d="M0 330Q180 210 400 300T760 270T1000 310V430H0z" fill="${t.hill}"/><path d="M0 372Q500 330 1000 372V600H0z" fill="${t.land}"/>${tree(60, 400, t.leaf, w)}${tree(945, 400, t.leaf, w)}${house(150, 290, '#fff3e0', w ? '#fff' : '#ff8fa8', n)}${house(425, 280, '#efe9fc', w ? '#fff' : '#8f7bd0', n)}${house(700, 290, '#ffeef2', w ? '#fff' : '#d9443c', n)}<path d="M0 452Q500 412 1000 452V506Q500 466 0 506z" fill="${t.road}"/><ellipse cx="800" cy="556" rx="140" ry="30" fill="${w ? '#bfe0f2' : n ? '#4f79b8' : '#8fd0f0'}"/>`; };
const back = (p, t, id) => `<svg class="bg" viewBox="0 0 ${W} ${H}" aria-hidden="true">${p === 'town' ? town(t, id) : room(p, t, id)}</svg>`;

/* ── がめん ── */
VIEW.deco = () => {
  D = load(); if (!PLACES.some(p => p.id === S.at)) S.at = lead();
  let sel = null, tab = 's', hop = 0;
  const who = S.at === 'town' ? ['coco', 'luna', 'berry'] : [S.at];
  app.innerHTML = `<div class="deco">${bar('シールで かざる', 'ei')}<nav class="dpl g">${PLACES.map(p => `<button data-at="${p.id}" ${p.id === S.at ? 'aria-current="page"' : ''}>${p.name}</button>`).join('')}</nav>
<div class="dst"><div class="scene ${S.at === 'town' ? 'tw' : ''}"><div class="bgs"></div>${who.map(c => `<button class="dch ${c}" data-c="${c}" aria-label="${CH[c].name}">${CH[c].normal}</button>`).join('')}<div class="stk"></div></div></div>
<section class="dtr g" aria-label="シールと もよう"><div class="dtl"><button class="dtab" data-tab="s">シール <b id="left"></b></button><button class="dtab" data-tab="t">もようがえ</button><span class="dtools"><button data-do="big">おおきく</button><button data-do="small">ちいさく</button><button data-do="flip">むき</button><button data-do="off">はがす</button></span></div><div class="dbox"></div></section></div>`;
  const scene = el('.scene'), stk = el('.stk'), box = el('.dbox'), tr = el('.dtr');
  const bg = () => { el('.bgs').innerHTML = back(S.at, lookOf(S.at), 'dp'); };
  const style = (b, o) => { b.style.left = o.x + '%'; b.style.top = o.y + '%'; b.style.width = BASE * SIZE[o.z] + '%'; b.firstChild.style.transform = o.f ? 'scaleX(-1)' : ''; };
  const pick = b => { sel = b; all('.st').forEach(x => x.classList.toggle('on', x === b)); const o = b?.o; all('[data-do]').forEach(x => { x.disabled = !o || x.dataset.do === 'big' && o.z === SIZE.length - 1 || x.dataset.do === 'small' && !o.z; }); };
  const joy = () => { clearTimeout(hop); all('.dch').forEach(b => { b.innerHTML = CH[b.dataset.c].happy; b.classList.remove('joy'); void b.offsetWidth; b.classList.add('joy'); }); hop = setTimeout(() => all('.dch').forEach(b => { b.innerHTML = CH[b.dataset.c].normal; b.classList.remove('joy'); }), 1600); };
  const front = o => { const a = here(); a.splice(a.indexOf(o), 1); a.push(o); };
  const off = b => { const a = here(), i = a.indexOf(b.o); if (i >= 0) a.splice(i, 1); b.remove(); save(); pick(null); tray(); };
  const clamp = v => Math.max(2, Math.min(98, v));
  const at = e => { const r = scene.getBoundingClientRect(); return { x: (e.clientX - r.left) / r.width * 100, y: (e.clientY - r.top) / r.height * 100, out: e.clientY > tr.getBoundingClientRect().top + 8 }; };

  const add = o => { // はってある 1まい
    const b = document.createElement('button'); b.className = 'st'; b.setAttribute('aria-label', 'はった シール'); b.innerHTML = art(o.s); b.o = o; style(b, o); stk.append(b);
    let d = null;
    b.onpointerdown = e => { if (d) return; e.preventDefault(); b.focus({ preventScroll: true }); const p = at(e); d = { id: e.pointerId, dx: o.x - p.x, dy: o.y - p.y, x: o.x, y: o.y, cx: e.clientX, cy: e.clientY, moved: false }; try { b.setPointerCapture(e.pointerId); } catch {} pick(b); };
    b.onpointermove = e => { if (!d || e.pointerId !== d.id) return; if (!d.moved && Math.hypot(e.clientX - d.cx, e.clientY - d.cy) < 6) return; if (!d.moved) { d.moved = true; stk.append(b); front(o); try { b.setPointerCapture(e.pointerId); } catch {} } const p = at(e); o.x = clamp(p.x + d.dx); o.y = clamp(p.y + d.dy); style(b, o); tr.classList.toggle('drop', p.out); };
    b.onpointerup = e => { if (!d || e.pointerId !== d.id) return; const m = d.moved, out = m && at(e).out; d = null; tr.classList.remove('drop'); if (out) return off(b); if (m) save(); };
    b.onpointercancel = e => { if (!d || e.pointerId !== d.id) return; o.x = d.x; o.y = d.y; d = null; tr.classList.remove('drop'); style(b, o); };
    b.onfocus = () => { if (sel !== b) pick(b); };
    b.onkeydown = e => { const v = { ArrowLeft: [-2, 0], ArrowRight: [2, 0], ArrowUp: [0, -3], ArrowDown: [0, 3] }[e.key]; if (v) { e.preventDefault(); o.x = clamp(o.x + v[0]); o.y = clamp(o.y + v[1]); style(b, o); save(); } else if (e.key === 'Delete' || e.key === 'Backspace') { e.preventDefault(); off(b); } };
    return b;
  };
  const stick = (s, x, y) => { const o = { s, x: clamp(x), y: clamp(y), z: 2 }; here().push(o); save(); const b = add(o); b.classList.add('pop'); pick(b); tray(); chime(true, [660, 990]); joy(); if (!rest().length) talk(LINES.done); };

  const tray = () => {
    const r = rest(), n = r.reduce((a, x) => a + x[1], 0), pos = box.scrollLeft; el('#left').textContent = n;
    all('[data-tab]').forEach(b => b.setAttribute('aria-pressed', b.dataset.tab === tab)); el('[data-tab=t]').classList.toggle('nw', fresh(S.at));
    if (tab === 't') {
      const cur = lookOf(S.at), c = count();
      box.className = 'dbox th'; box.innerHTML = looks(S.at).map((t, i) => `<button class="thm" data-t="${t.id}" ${t.need > c ? 'disabled' : ''} aria-pressed="${t === cur}"><i>${back(S.at, t, 'dt' + i)}</i><span>${t.need > c ? `あと ${t.need - c}まい` : t.name}</span></button>`).join('');
      all('[data-t]').forEach(b => b.onclick = () => { D.look[S.at] = b.dataset.t; save(); bg(); chime(true, [523, 784]); joy(); all('[data-t]').forEach(x => x.setAttribute('aria-pressed', x === b)); });
      return;
    }
    box.className = 'dbox'; box.innerHTML = r.length ? r.map(([s, k]) => `<button class="tk ${s === S.got ? 'new' : ''}" data-s="${s}" aria-label="シール">${art(s)}${k > 1 ? `<b>${k}</b>` : ''}</button>`).join('') : `<p>${count() ? LINES.done : LINES.none}</p>`;
    box.scrollLeft = pos;
    all('.tk').forEach(b => { // うえに ひっぱると 絵が ゆびに ついてくる。よこは 列を おくる
      let d = null, dragged = false; const end = () => { d?.g?.remove(); d = null; };
      b.onpointerdown = e => { if (d) return; dragged = false; d = { id: e.pointerId, x: e.clientX, y: e.clientY, g: null }; try { b.setPointerCapture(e.pointerId); } catch {} };
      b.onpointermove = e => { if (!d || e.pointerId !== d.id) return; if (!d.g) { if (Math.hypot(e.clientX - d.x, e.clientY - d.y) < 8) return; dragged = true; d.g = document.createElement('div'); d.g.className = 'gho'; d.g.innerHTML = art(b.dataset.s); d.g.style.width = scene.getBoundingClientRect().width * BASE / 100 + 'px'; app.append(d.g); } d.g.style.left = e.clientX + 'px'; d.g.style.top = e.clientY + 'px'; };
      b.onpointerup = e => { if (!d || e.pointerId !== d.id) return; const g = d.g; end(); if (!g) return; const p = at(e); if (!p.out && p.x > -4 && p.x < 104 && p.y > -4) stick(b.dataset.s, p.x, p.y); };
      b.onpointercancel = end;
      b.onclick = () => { if (dragged) { dragged = false; return; } const i = here().length; stick(b.dataset.s, 18 + i * 23 % 66, 22 + i * 17 % 52); };
    });
  };
  bg(); here().forEach(add); pick(null); tray();
  el('#back').onclick = () => { S.got = null; go('home'); };
  all('[data-at]').forEach(b => b.onclick = () => go('deco', { at: b.dataset.at }));
  all('[data-tab]').forEach(b => b.onclick = () => { tab = b.dataset.tab; box.scrollLeft = 0; if (tab === 't' && fresh(S.at)) talk(LINES.theme); if (tab === 't') { D.seen[kindOf(S.at)] = count(); save(); } tray(); });
  all('[data-do]').forEach(b => b.onclick = () => { const s = sel; if (!s) return; const k = b.dataset.do; if (k === 'off') return off(s); if (k === 'flip') s.o.f = !s.o.f; else s.o.z = Math.max(0, Math.min(SIZE.length - 1, s.o.z + (k === 'big' ? 1 : -1))); style(s, s.o); save(); pick(s); });
  all('.dch').forEach(b => b.onclick = () => { joy(); talk(LINES.nice[Math.floor(Math.random() * LINES.nice.length)]); });
  scene.onpointerdown = e => { if (!e.target.closest('.st')) pick(null); };
  if (!S.told) { S.told = true; talk(!count() ? LINES.none : rest().length ? LINES.how : LINES.done); }
};

/* ── いりぐち ── ホーム・シールちょう・おわりの画面に ボタンを足す */
const wrap = (v, f) => { const old = VIEW[v]; VIEW[v] = () => { old(); f(); }; };
const I = ico('<path d="M4 11l8-7 8 7v9H4z"/><path d="M12 10.500l1.200 2.500 2.800.4-2 2 .5 2.700-2.500-1.300-2.500 1.300.5-2.700-2-2 2.800-.4z"/>');
const open = got => go('deco', { got: got || null, told: false, at: S.at || lead() });
wrap('home', () => { el('#album').insertAdjacentHTML('afterend', `<button class="big" id="deco">${I}かざる</button>`); el('#deco').onclick = () => open(); });
wrap('album', () => { el('.sheet h2').insertAdjacentHTML('afterend', `<button class="big dgo" id="deco">${I}シールで かざる</button>`); el('#deco').onclick = () => open(); });
wrap('end', () => { const s = C.stickers[(count() - 1) % C.stickers.length]; el('.got').insertAdjacentHTML('beforeend', `<button class="big" id="deco">${I}はりに いく</button>`); el('#deco').onclick = () => open(s); });
};
