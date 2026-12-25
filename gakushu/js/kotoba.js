/* ことば さがし（ひらがなを なぞって ことばを作るパズル）。games.js から KOTOBA(…) で呼ばれる。
   ことばを足すときは、下の PICW（絵つき。お題になる）か MORE（絵なし。見つけたら「おまけ」になる）に足す。
     書き方は「ひらがな=読み上げ用の書き方」、PICW は「ひらがな=読み上げ用=pics.js の名前」。
   足したら、読み上げの録音も足す（tools の game-lines と同じ手順。kotoba-words.js が一覧を出す）。 */
window.KOTOBA = ({ LEVELS, TUNE, VIEW, S, go, el, all, chime, talk, art, hana, shuffle, some, CH, lead, app, X, lvOf, fin, loop, later, won, dictOnly }) => {
const PICW = `いぬ=犬=dog ねこ=猫=cat うし=牛=cow ぶた=豚=pig かめ=亀=turtle くま=熊=bear わに=ワニ=crocodile しか=鹿=deer やぎ=ヤギ=goat へび=蛇=snake とり=鳥=bird さる=猿=monkey ぞう=象=elephant あり=アリ=ant はち=蜂=honeybee むし=虫=bug いか=イカ=squid たこ=タコ=octopus かに=カニ=crab もも=桃=peach くり=栗=chestnut なす=ナス=eggplant かさ=傘=umbrella かぎ=鍵=key いす=椅子=chair ほん=本=open-book まど=窓=window くつ=靴=running-shoe つき=月=crescent-moon ほし=星=star ゆき=雪=snowflake にじ=虹=rainbow くも=雲=cloud なみ=波=water-wave みず=水=glass-of-milk はな=鼻=nose くち=口=mouth みみ=耳=ear あし=足=foot ふね=船=ship ちず=地図=world-map あめ=飴=candy そり=ソリ=sled はし=箸=chopsticks
うさぎ=うさぎ=rabbit きつね=狐=fox いるか=イルカ=dolphin くじら=クジラ=whale ひつじ=羊=ewe らくだ=ラクダ=camel かえる=蛙=frog さかな=魚=fish ひよこ=ひよこ=baby-chick りんご=りんご=red-apple みかん=みかん=tangerine いちご=いちご=strawberry すいか=スイカ=watermelon ぶどう=ぶどう=grapes たまご=卵=egg ごはん=ご飯=cooked-rice きのこ=きのこ=mushroom とけい=時計=alarm-clock めがね=眼鏡=glasses はさみ=ハサミ=scissors てがみ=手紙=envelope くるま=車=automobile さくら=桜=cherry-blossom もみじ=もみじ=maple-leaf おちば=落ち葉=fallen-leaf はなび=花火=fireworks とびら=扉=door ほうき=ほうき=broom おかね=お金=coin けいと=毛糸=yarn
ふくろう=フクロウ=owl はりねずみ=ハリネズミ=hedgehog にわとり=ニワトリ=chicken おおかみ=狼=wolf かたつむり=カタツムリ=snail かぶとむし=カブトムシ=beetle にんじん=人参=carrot たまねぎ=玉ねぎ=onion えんぴつ=鉛筆=pencil おにぎり=おにぎり=rice-ball ひこうき=飛行機=airplane ふうせん=風船=balloon ひまわり=ヒマワリ=sunflower かんむり=冠=crown のこぎり=のこぎり=carpentry-saw ろうそく=ろうそく=candle そろばん=そろばん=abacus てぶくろ=手袋=gloves くつした=靴下=socks はぶらし=歯ブラシ=toothbrush たいよう=太陽=sun せんせい=先生=teacher おひさま=お日さま=sun`;
const MORE = `あお=青 あか=赤 しろ=白 くろ=黒 きいろ=黄色 みどり=緑 むらさき=紫 いえ=家 にわ=庭 やま=山 かわ=川 うみ=海 いけ=池 もり=森 はやし=林 そら=空 かぜ=風 くさ=草 はたけ=畑 みち=道 はし=橋 まち=町 むら=村 くに=国 うえ=上 した=下 なか=中 そと=外 よこ=横 まえ=前 うしろ=後ろ みぎ=右 ひだり=左 はる=春 なつ=夏 あき=秋 ふゆ=冬 あさ=朝 ひる=昼 よる=夜 きのう=昨日 あした=明日 いま=今
あに=兄 あね=姉 おとうと=弟 いもうと=妹 ちち=父 はは=母 ひと=人 こども=子供 おとな=大人 おとこ=男 おんな=女 ともだち=友達 かお=顔 あたま=頭 かみ=紙 くび=首 かた=肩 うで=腕 ゆび=指 おなか=お腹 せなか=背中 ひざ=膝 おしり=お尻 ひげ=髭 まゆげ=眉毛 こえ=声
いと=糸 はり=針 いし=石 すな=砂 つち=土 はこ=箱 かばん=カバン さら=皿 なべ=鍋 ふた=蓋 はた=旗 ふえ=笛 たいこ=太鼓 うた=歌 えほん=絵本 おりがみ=折り紙 つみき=積み木 こま=コマ おに=鬼 ふくろ=袋 ひも=紐 かがみ=鏡 つくえ=机 たな=棚 いた=板 くぎ=釘 くし=くし ぼうし=帽子 ふく=服 そで=袖 おび=帯 わた=綿 ぬの=布 うわばき=上履き かいだん=階段 やね=屋根 かべ=壁 ゆか=床 へや=部屋 ふろ=風呂 せき=席 えき=駅 みせ=店 てら=寺 しろい=白い くろい=黒い あかい=赤い あおい=青い
こめ=米 まめ=豆 いも=芋 ねぎ=ネギ だいこん=大根 ごま=ゴマ しお=塩 さとう=砂糖 みそ=味噌 すし=寿司 そば=そば うどん=うどん もち=餅 だんご=団子 おかし=お菓子 おやつ=おやつ なし=梨 かき=柿 うめ=梅 のり=海苔 おかず=おかず にく=肉 ゆで=茹で
せみ=セミ とんぼ=トンボ くわがた=クワガタ ねずみ=ネズミ たぬき=タヌキ りす=リス うま=馬 とら=トラ さめ=サメ かい=貝 えび=エビ たい=タイ つる=鶴 からす=カラス すずめ=スズメ つばめ=ツバメ はと=鳩 かも=カモ たか=タカ わし=ワシ もぐら=モグラ いのしし=イノシシ しまうま=シマウマ ひと=人 かっぱ=河童 たけ=竹 まつ=松 はす=ハス きく=菊 たね=種 はっぱ=葉っぱ つぼみ=つぼみ えだ=枝 ねっこ=根っこ
おはなし=お話 ことば=言葉 なまえ=名前 もじ=文字 かず=数 いろ=色 かたち=形 おと=音 あじ=味 におい=匂い ゆめ=夢 ひみつ=秘密 げんき=元気 べんとう=弁当 まつり=祭り たび=旅 にもつ=荷物 おみやげ=お土産 たから=宝 しま=島 さか=坂 あな=穴 いど=井戸 かげ=影 ひかり=光 かみなり=雷 けむり=煙 こおり=氷 いなか=田舎 はしご=はしご はかり=はかり すべりだい=滑り台 ぶらんこ=ぶらんこ すなば=砂場 のりもの=乗り物 じてんしゃ=自転車 でんき=電気 でんわ=電話 くすり=薬 けが=怪我 かぜ=風 なみだ=涙 えがお=笑顔 いぬごや=犬小屋 すもう=相撲 しりとり=しりとり なぞなぞ=なぞなぞ かくれんぼ=かくれんぼ おにごっこ=鬼ごっこ なわとび=縄跳び`;
const D = new Map(); // ことば → { w, say, pic }
for (const t of PICW.trim().split(/\s+/)) { const [w, s, pic] = t.split('='); if (!D.has(w)) D.set(w, { w, say: s, pic }); }
for (const t of MORE.trim().split(/\s+/)) { const [w, s] = t.split('='); if (!D.has(w)) D.set(w, { w, say: s }); }
if (dictOnly) return { D };
const WORDS = [...D.values()], PICS_ = WORDS.filter(d => d.pic), POOL = PICS_.flatMap(d => [...d.w]).filter(c => !'ょっ'.includes(c));
const NG = ['しね', 'しぬ', 'ばか', 'くそ', 'ぶす', 'でぶ', 'えろ', 'あほ', 'うんこ', 'ちんこ', 'まんこ', 'ころす', 'きもい', 'ちんちん', 'おっぱい'];
LEVELS.koto = [ // len: お題の字数   mode: moji（絵と字）／ e（絵だけ）／ siri（しりとり）   goal: いくつ見つけたら おわりか
  { id: 'k1', name: 'えと もじ', mode: 'moji', len: [2, 3], w: 5, h: 5, goal: 10 },
  { id: 'k2', name: 'えだけ', mode: 'e', len: [2, 5], w: 6, h: 5, goal: 12 },
  { id: 'k3', name: 'しりとり', mode: 'siri', len: [2, 5], w: 6, h: 5, goal: 10 },
];
const LINES = { moji: 'えを みて、ひらがなを なぞって ことばを つくろう。', siri: 'しりとりだよ。つぎの ことばを なぞって つくろう。', end: 'ことばを たくさん みつけたね！ すごい！', siriEnd: 'しりとり、さいごまで つながったね！ すごい！', n: '「ん」で おわる ことばは、さいごに とって おこう。' };
const tile = c => `<b>${c}</b>`;

/* しりとり: a から始めて n 個つづく道があるか（使ったことばは used） */
const tail = d => { const c = d.w[d.w.length - 1]; return { ゃ: 'や', ゅ: 'ゆ', ょ: 'よ', っ: 'つ' }[c] || c; }; // 小さい「ゃ」などで終わったら、大きい字から続ける
const nextOf = (c, used) => PICS_.filter(d => d.w[0] === c && !used.has(d.w));
const deep = (d, n, used) => { if (n <= 0) return true; const e = tail(d); if (e === 'ん') return false; const u = new Set(used).add(d.w); return nextOf(e, u).some(x => deep(x, n - 1, u)); };

VIEW.koto = () => {
  const lv = lvOf('koto'), W = lv.w, H = lv.h, siri = lv.mode === 'siri', g = Array.from({ length: W }, () => []);
  app.innerHTML = `<div class="gm koto ${lv.mode}" data-s="koku"><header class="gtop g"><button class="ic" id="back" aria-label="やめる">${X}</button><p class="gq k" id="now" aria-live="polite"></p><span class="left"></span></header>
<div class="room"><div class="tray2" style="--w:${W};--h:${H}"><svg class="wire" viewBox="0 0 ${W} ${H}" aria-hidden="true"><polyline fill="none" stroke-width=".16" stroke-linecap="round" stroke-linejoin="round"/></svg></div>
<aside><div class="odai"></div><div class="omake" aria-live="polite"></div></aside></div></div>`;
  el('#back').onclick = () => go('games');
  const box = el('.tray2'), now = el('#now'), wire = el('.wire polyline'), odai = el('.odai'), omake = el('.omake');
  let goals = [], found = [], extra = [], used = new Set(), last = null, path = [], pid = null, busy = false, over = false, idle = 0, chains = 0;
  const tip = () => siri ? last ? `「<u>${tail(last)}</u>」から はじまる ことば` : 'すきな ことばから どうぞ' : lv.mode === 'moji' ? 'おなじ ことばを さがそう' : 'えの なまえを さがそう';
  const put = (b, c, r) => { b.e.style.setProperty('--x', c); b.e.style.setProperty('--y', r); };
  const mk = (ch, c, r) => { const e = document.createElement('div'); e.className = 'mj k'; e.innerHTML = tile(ch); const b = { ch, e }; put(b, c, r); box.append(e); return b; };
  const at = (c, r) => g[c]?.[r];
  const where = b => { for (let c = 0; c < W; c++) { const r = g[c].indexOf(b); if (r >= 0) return [c, r]; } };
  const round = (c, r) => { const o = []; for (let x = -1; x < 2; x++) for (let y = -1; y < 2; y++) if ((x || y) && c + x >= 0 && c + x < W && r + y >= 0 && r + y < H) o.push([c + x, r + y]); return o; };
  const str = p => p.map(b => b.ch).join('');

  /* ます目 m（字か null。[列][段]）の中で ことばを なぞれる道をさがす。fix は動かせない字。書きかえる字が いちばん少ない道を返す */
  const route = (w, m, fix) => { let best = null; const go2 = (c, r, i, p, cost) => { if (best && cost >= best.cost) return; const k = c * H + r, old = m[c][r]; if (old !== w[i]) { if (fix.has(k)) return; if (old) cost++; } if (best && cost >= best.cost) return; p = [...p, k]; if (i === w.length - 1) { best = { cost, p }; return; } for (const [x, y] of shuffle(round(c, r))) if (!p.includes(x * H + y)) go2(x, y, i + 1, p, cost); };
    for (const k of shuffle([...Array(W * H).keys()])) { go2(Math.floor(k / H), k % H, 0, [], 0); if (best?.cost === 0) break; } return best; };
  /* お題のことばが かならず作れるように、足りない字を決める。new: 新しい字、変わった字は その場で めくる */
  const plan = () => {
    for (let t = 0; t < 40; t++) {
      const m = Array.from({ length: W }, (_, c) => Array.from({ length: H }, (_, r) => t > 9 && Math.random() < t / 100 ? null : at(c, r)?.ch || null)), fix = new Set(); let ok = true;
      for (const d of [...goals].sort((a, b) => b.w.length - a.w.length)) { const q = route(d.w, m, fix); if (!q) { ok = false; break; } q.p.forEach((k, i) => { m[Math.floor(k / H)][k % H] = d.w[i]; fix.add(k); }); }
      if (!ok) continue;
      for (let c = 0; c < W; c++) for (let r = 0; r < H; r++) m[c][r] ||= POOL[Math.floor(Math.random() * POOL.length)];
      if (t < 39 && rude(m)) continue;
      return m;
    }
  };
  const rude = m => { const L = []; for (let r = H - 1; r >= 0; r--) L.push(m.map(c => c[r]).join('')); m.forEach(c => L.push([...c].reverse().join(''))); return NG.some(w => w.length < 3 ? L.some(l => l.includes(w)) : route(w, m, new Set([...Array(W * H).keys()]))); };
  const lay = () => { let m = plan(); if (!m) { g.forEach((c, i) => { c.forEach(b => b.e.remove()); g[i] = []; }); m = plan(); } for (let c = 0; c < W; c++) { let k = 0; for (let r = 0; r < H; r++) { const b = at(c, r); if (!b) g[c].push(mk(m[c][r], c, H + k++)); else if (b.ch !== m[c][r]) { b.ch = m[c][r]; b.e.innerHTML = tile(b.ch); b.e.classList.remove('flip'); void b.e.offsetWidth; b.e.classList.add('flip'); } } } void box.offsetWidth; g.forEach((col, c) => col.forEach((b, r) => put(b, c, r))); };

  /* お題 */
  const lenOk = d => d.w.length >= lv.len[0] && d.w.length <= lv.len[1];
  const need = () => { // 足りない お題を足す
    if (siri) { const rest = Math.max(0, lv.goal - found.length - 1); let c = last ? nextOf(tail(last), used) : PICS_.filter(d => !used.has(d.w)); const good = c.filter(d => deep(d, Math.min(rest, 5), used)); if (good.length) c = good; else if (rest) c = c.filter(d => !d.w.endsWith('ん')); if (!c.length && last) c = WORDS.filter(d => d.w[0] === tail(last) && !used.has(d.w) && !(rest && d.w.endsWith('ん'))); goals = some(c, last ? 2 : 3); return goals.length > 0; }
    while (goals.length < 3) { const c = PICS_.filter(d => lenOk(d) && !used.has(d.w) && !goals.includes(d) && !goals.some(x => x.pic === d.pic)), n = lv.mode === 'e' ? [3, 4, 2][goals.length] : 0, a = c.filter(d => n && (n === 4 ? d.w.length > 3 : d.w.length === n)); goals.push(some(a.length ? a : c, 1)[0]); } return true;
  };
  const card = (d, done) => `<div class="od ${done ? 'ok' : ''}"><span class="art">${art(d.pic)}</span>${lv.mode === 'moji' || done ? `<b class="k">${d.w}</b>` : `<b class="k">${'<i></i>'.repeat(d.w.length)}</b>`}${done ? hana : ''}</div>`;
  const show = hit => { el('.left').textContent = `あと ${Math.max(0, lv.goal - found.length)}こ`;
    if (!siri) { odai.innerHTML = goals.map(d => card(d, d === hit)).join(''); return; }
    odai.innerHTML = found.slice(-2).map(d => `<div class="od ln">${d.pic ? `<span class="art">${art(d.pic)}</span>` : ''}<b class="k">${d.w.slice(0, -1)}<u>${d.w[d.w.length - 1]}</u></b></div>`).join('') + (hit ? '' : `<div class="od nx2">${idle > 9 && goals[0]?.pic ? `<span class="art">${art(goals[0].pic)}</span>` : ''}<b class="k"><u>${last ? tail(last) : '？'}</u>…？</b></div>`); };
  const say1 = d => talk(d.say);
  const paint = () => { all('.mj.on').forEach(e => e.classList.remove('on')); path.forEach(b => b.e.classList.add('on')); wire.setAttribute('points', path.map(b => { const [c, r] = where(b); return `${c + .5},${H - r - .5}`; }).join(' ')); now.innerHTML = path.length ? `<span class="wd">${str(path)}</span>` : tip(); };
  const hints = n => { all('.hey').forEach(e => e.classList.remove('hey')); if (!n || !goals.length) return; const m = g.map(c => c.map(b => b.ch)), q = route(goals[0].w, m, new Set([...Array(W * H).keys()])); q?.p.slice(0, n > 1 ? 9 : 1).forEach(k => at(Math.floor(k / H), k % H).e.classList.add('hey')); };
  /* れんさ: 落ちて 新しく まっすぐ並んだ字（左から右、上から下）が ことばに なっていたら 消える */
  const lines = () => { const o = new Map(), scan = a => { for (let i = 0; i < a.length; i++) for (let n = 2; n <= 6 && i + n <= a.length; n++) { const p = a.slice(i, i + n); if (p.some(b => !b)) break; if (D.has(str(p))) o.set(p.map(b => b.id ||= ++uid).join(), p); } }; for (let r = 0; r < H; r++) scan(g.map(c => c[r])); g.forEach(c => scan([...c].reverse())); return o; };
  let uid = 0;
  const take = (d, bs, chain) => { // みつけた
    const hit = goals.includes(d); used.add(d.w); if (siri) { last = d; found.push(d); } else if (hit) found.push(d); else if (!extra.includes(d)) extra.push(d);
    chime(true, [523, 659, 784].map(f => f * 2 ** ((chain - 1) / 6))); later(() => say1(d), 260); show(hit || siri ? d : null); if (!hit && !siri) omake.innerHTML = `<p>おまけ！</p><b class="k">${d.w}</b>`; else omake.innerHTML = ''; if (chain > 1) omake.insertAdjacentHTML('beforeend', `<strong>${chain}れんさ！</strong>`); if (hit && !siri) goals = goals.filter(x => x !== d);
    bs.forEach((b, i) => { b.e.style.animationDelay = i * 60 + 'ms'; b.e.classList.add('gone'); }); chains = Math.max(chains, chain);
    later(() => fall(bs, chain), 700 + bs.length * 60); };
  const fall = (bs, chain) => { const was = lines(), kill = new Set(bs); bs.forEach(b => b.e.remove()); g.forEach((c, i) => { g[i] = c.filter(b => !kill.has(b)); g[i].forEach((b, r) => put(b, i, r)); });
    const end = found.length >= lv.goal; let hit = null; if (!siri && !end) for (const [k, p] of lines()) if (!was.has(k) && !used.has(str(p)) && (!hit || p.length > hit.length || goals.includes(D.get(str(p))))) hit = p;
    if (hit) return later(() => { hit.forEach(b => b.e.classList.add('on')); now.innerHTML = `<span class="wd">${str(hit)}</span>`; later(() => take(D.get(str(hit)), hit, chain + 1), 550); }, 380);
    if (end) return finish();
    later(() => { if (!need()) { last = null; need(); omake.innerHTML = '<p>つづく ことばが もう ないよ。すきな ことばから どうぞ</p>'; } lay(); show(); path = []; paint(); later(() => { busy = false; idle = 0; }, 330); }, chain > 1 ? 250 : 80); };
  const finish = () => { over = true; won(lv.id, found.length); const list = [...found, ...extra]; later(() => fin('koto', siri ? 'しりとり つながったね！' : 'ことば はかせ！', siri ? LINES.siriEnd : LINES.end, `<span class="got2 ${siri ? 'ar' : ''}">${list.map(d => `<b class="k">${d.w}</b>`).join('')}</span>${extra.length ? `おまけの ことばも ${extra.length}こ みつけたよ。` : ''}${chains > 1 ? `${chains}れんさも できた！` : ''}`), 500); };
  const no = (t, line) => { chime(false, [260]); now.innerHTML = t; box.classList.remove('bad'); void box.offsetWidth; box.classList.add('bad'); if (line) talk(line); const mine = now.innerHTML; later(() => { if (!path.length && now.innerHTML === mine) paint(); }, 2600); };
  const done = p => { const w = str(p), d = D.get(w); if (p.length < 2) return paint();
    if (!d) return no(`「${w}」は しらない ことば`);
    if (used.has(w)) return no(`「${w}」は もう つかったよ`);
    if (siri && last && w[0] !== tail(last)) return no(`「${tail(last)}」から はじめてね`);
    if (siri && w.endsWith('ん') && found.length + 1 < lv.goal) return no('「ん」で おわっちゃう！', LINES.n);
    busy = true; hints(0); p.forEach(b => b.e.classList.add('on')); now.innerHTML = `<span class="wd">${w}</span>`; take(d, p, 1); };

  const pick = e => { const q = box.getBoundingClientRect(), u = q.width / W, x = (e.clientX - q.left) / u, y = H - (e.clientY - q.top) / u, c = Math.floor(x), r = Math.floor(y); return Math.hypot(x - c - .5, y - r - .5) < .43 ? at(c, r) : null; };
  const reach = b => { const l = path[path.length - 1]; if (!b || b === l) return; if (path.length > 1 && b === path[path.length - 2]) { path.pop(); return paint(); } const [a, z] = where(l), [c, r] = where(b); if (path.includes(b) || path.length > 6 || Math.max(Math.abs(a - c), Math.abs(z - r)) > 1) return; path.push(b); chime(true, [440 + path.length * 70]); paint(); };
  box.onpointerdown = e => { if (busy || over || pid !== null) return; e.preventDefault(); const b = pick(e); if (!b) return; idle = 0; hints(0); omake.innerHTML = ''; pid = e.pointerId; try { box.setPointerCapture(pid); } catch {} path = [b]; chime(true, [440]); paint(); };
  box.onpointermove = e => { if (e.pointerId !== pid) return; for (const c of e.getCoalescedEvents?.().length ? e.getCoalescedEvents() : [e]) reach(pick(c)); };
  box.onpointerup = box.onpointercancel = e => { if (e.pointerId !== pid) return; pid = null; const p = path; path = []; idle = 0; paint(); if (e.type === 'pointerup') done(p); };
  odai.onclick = e => { const i = [...odai.children].indexOf(e.target.closest('.od')); const d = siri ? found.slice(-2)[i] : goals[i]; if (d && !busy) say1(d); }; // お題をさわると、ことばを読む
  need(); lay(); show(); paint(); talk(siri ? LINES.siri : LINES.moji);
  loop(dt => { if (over) return false; if (busy || pid !== null) return; const was = idle; idle += dt; if (siri && was <= 9 && idle > 9) show(); if (was < 12 && idle >= 12) hints(1); if (was < 20 && idle >= 20) hints(2); if (idle > 28) idle = 12.01; });
};
return { D, LINES, card: b => `<div class="gcard"><div class="gart e">${[...'ねこりんご'].map((c, i) => `<span class="mj k ${i < 2 ? 'on' : ''}" style="left:${[8, 25, 42, 59, 76][i]}%;top:${[52, 24, 52, 24, 52][i]}%">${tile(c)}</span>`).join('')}</div><div><h2>ことば さがし</h2><p>ひらがなを ゆびで なぞって、ことばを つくろう。しりとりも できるよ。</p><div class="glvs">${b}</div></div></div>` };
};
