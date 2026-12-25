/* 「かんがえる」のノート。教材（上半分）と、出し方（下半分の THINK）を ここに まとめてある。
   content.js の あと、app.js の まえに 読み込む。レッスンの形は content.js と同じ。公開後は id と k を変えない。
   めいろの地図 m: 1文字が1ます、/ で つぎの段。 . みち  # 木  S スタート（^ > v < は むきつき）  G ゴール  * いちご
     mode … abs やじるし1まいで1ます / loop 1まいで すうじの かずだけ すすむ / turn まえへ・みぎを むく・ひだりを むく
     max  … つかえる まいすう（loop）   pre … はじめから ならんで いる やじるし（1まい まちがい）
   地図を足したら tools の think-test.js で、とけるか たしかめる。 */
{
const C = window.CONTENT;
C.subjects.push({ id: 'kan', name: 'かんがえる', ja: '考える力', pic: 'compass', terms: ['はじめの いっぽ', 'なれて きたら', 'もうすこし むずかしく', 'ちょうせん'] });
const add = (id, term, title, goal, kind, items, more) => C.lessons.push({ id, sub: 'kan', term, title, goal, kind, items, ...more });
const ks = (a, f) => a.map((x, i) => ({ k: String(i + 1), ...f(x) }));
const p = k => ({ pic: k });

const MAPS = {
  'meiro-1': [{ m: '#S#./...G/...#/....' }, { m: '..../G.#./#..#/..S#' }, { m: '.##./G.../#.#./S...' }, { m: '.G../..../##.#/#S.#' }, { m: '...##/....#/#..../#G#.S' }, { m: '.#.##/....S/#.#../G...#' }, { m: '#.S.#/#.#../..##./..#G.' }, { m: '#.G#./##.../#S#../#....' }],
  'meiro-2': [{ m: '#...#/.S#../..#.G/..#.#/#...#' }, { m: '.#..#/.S.../.###./....#/#.#G#' }, { m: '#..../S.###/#.#../#.##G/.....' }, { m: '#.S../.###./#..../#G..#/..###' }, { m: '#....#/##.G#./###..#/S.##../......' }, { m: '.....#/..#.S#/.#.#.#/.G..#./#####.' }, { m: '.S#.#./.#.###/....#G/###.../.##...' }, { m: '..#G##/.S#.../...##./##..../#####.' }],
  'meiro-3': [{ m: 'S.#.#/...G*/....#/..#..' }, { m: '#..../.#.*./#..##/#.G../..S..' }, { m: '##*../..#.#/#G*S./...../#....' }, { m: '##.S#/...../....*/.#G#./..*##' }, { m: '.##.../S.#.#./#....#/.*...*/#.#.G.' }, { m: 'S...../#G#**#/.*..#./#.#..#/.#....' }, { m: '.#.G#./.##.#*/.#S*../..#.*#/.#....' }, { m: '...###/G...*./#*...#/#...S./###*..' }],
  'meiro-4': [{ m: 'G..##/....S/..##./...#.', mode: 'loop', max: 2 }, { m: '#..G./.#..#/###../#..../S...#', mode: 'loop', max: 2 }, { m: '.###S/...#./...../...#./.G###', mode: 'loop', max: 3 }, { m: 'G##.##/....../##..../###.../..#..S', mode: 'loop', max: 3 }, { m: '.##.../##.S#./#.#.../...##./.#G...', mode: 'loop', max: 4 }, { m: '.S..../..#.../...#.#/.*##G./#####.', mode: 'loop', max: 4 }, { m: '###..#/.....*/#..##./##S.../G..#.#', mode: 'loop', max: 5 }, { m: '#*..##/..#.##/#..###/#.*..G/...#S.', mode: 'loop', max: 5 }],
  'meiro-5': [{ m: 'S.#./#..#/G.../.#..', pre: '1023', max: 4 }, { m: '.#.G./##..#/##.../.S...', pre: '10301', max: 5 }, { m: '##.G#/S.#../....#/.#.#.', pre: '121110', max: 6 }, { m: '##.#./G.#.#/...../.#.#S/...#.', pre: '033003', max: 6 }, { m: '###.G/##..#/#..../.#.#./...S.', pre: '1003000', max: 7 }, { m: '##..S/.#.../#..##/#..../.##.G', pre: '23322110', max: 8 }, { m: '#.##.#/..G##./#...#S/.#..#./#.....', pre: '22330000', max: 8 }, { m: '##S#../##..##/#..#../..#.G./....##', pre: '213221101', max: 9 }],
  'meiro-6': [{ m: '..##/.G../.#../.#^.', mode: 'turn' }, { m: '.<../.##./..#./G..#', mode: 'turn' }, { m: '.#.</..#./#G../##..', mode: 'turn' }, { m: '#.v../.#..#/#..../#..#G', mode: 'turn' }, { m: '#...#/#.#../.<#.G/#....', mode: 'turn' }, { m: '.#.##/.#.##/..#.^/#..#./G....', mode: 'turn' }, { m: '#.##./#...G/..#../>#.#./#...#', mode: 'turn' }, { m: '#.#.#/#..#./...#v/G#.../###..', mode: 'turn' }],
};
const maze = (id, term, title, goal, q) => add(id, term, title, goal, 'maze', ks(MAPS[id], x => ({ q, ...x })), { keep: true });
maze('meiro-1', 0, 'めいろ 1', 'やじるしを順番に並べて、ゴールまで動かす（プログラミングの順次）', 'やじるしを ならべて、ゴールまで いこう。');
add('kage', 0, 'かげあて', '影の形から、もとの絵を見分ける', 'kage', [
  ['snail', ['turtle', 'hedgehog', 'worm']], ['rocket', ['crayon', 'candle', 'pencil']], ['fox', ['wolf', 'cat', 'dog']], ['trumpet', ['guitar', 'key', 'spoon']], ['crab', ['ant', 'lady-beetle', 'bug']], ['sailboat', ['kite', 'umbrella', 'ship']],
  ['rabbit', ['cat', 'hamster', 'goat'], 90], ['key', ['scissors', 'spoon', 'toothbrush'], 180], ['dolphin', ['fish', 'whale', 'bird'], 90], ['airplane', ['bird', 'butterfly', 'rocket'], 180], ['banana', ['crescent-moon', 'hot-pepper', 'carrot'], 180], ['bicycle', ['glasses', 'scissors', 'locomotive'], 180]
].map(([k, x, r]) => ({ k, x, r })));
add('kimari-1', 0, 'きまりを みつけよう 1', '絵の並びの規則を見つけて、次に来るものを考える', 'kimari', ['ABAB', 'ABCABC', 'AABAAB', 'ABBABB', 'AABBAABB', 'ABCBABCB', 'ABACABAC', 'ABCCABCC', 'AABCAABC', 'ABBCABBC'].map(k => ({ k })));
add('hazure', 0, 'なかまはずれは どれ？', '共通点を見つけて、仲間でないものを選ぶ', 'hazure', [
  ['fruit', ['red-apple', 'banana', 'grapes'], 'carrot', 'りんご、バナナ、ぶどうは くだもの。にんじんは やさいだよ。'],
  ['sky', ['airplane', 'bird', 'butterfly'], 'crab', 'ひこうき、とり、ちょうは そらを とぶよ。'],
  ['sea', ['octopus', 'squid', 'whale'], 'lion', 'たこ、いか、くじらは うみに いるよ。'],
  ['wheel', ['automobile', 'bus', 'bicycle'], 'sailboat', 'くるま、バス、じてんしゃには タイヤが あるよ。'],
  ['music', ['guitar', 'trumpet', 'musical-keyboard'], 'camera', 'ギター、ラッパ、けんばんは おとを だす がっきだよ。'],
  ['write', ['pencil', 'crayon', 'artist-palette'], 'toothbrush', 'えんぴつ、クレヨン、えのぐは えを かく ときに つかうよ。'],
  ['winter', ['snowman', 'sled', 'gloves'], 'sunflower', 'ゆきだるま、そり、てぶくろは ふゆの もの。ひまわりは なつに さくよ。'],
  ['light', ['sun', 'candle', 'star'], 'umbrella', 'たいよう、ろうそく、ほしは ひかるよ。'],
  ['six', ['ant', 'honeybee', 'butterfly'], 'dog', 'あり、はち、ちょうは むし。いぬは むしでは ないね。'],
  ['ball', ['soccer-ball', 'basketball', 'baseball'], 'kite', 'まるくて、ころがる ボールの なかまだよ。'],
  ['wear', ['t-shirt', 'jeans', 'socks'], 'books', 'シャツ、ズボン、くつしたは みに つける ものだよ。'],
  ['sweet', ['shortcake', 'doughnut', 'ice-cream'], 'onion', 'ケーキ、ドーナツ、アイスは あまい おやつだよ。'],
].map(([k, a, x, why]) => ({ k, a, x, why })));
maze('meiro-2', 1, 'めいろ 2', '遠回りの道を考えて、やじるしを並べる', 'やじるしを ならべて、ゴールまで いこう。');
add('yosou', 1, 'どこに つくかな？ 1', '命令の列を読んで、動いた先を予想する', 'yosou', ks([3, 3, 4, 4, 5, 5, 6, 6], n => ({ n })), { keep: true });
add('amida', 1, 'あみだくじ', '線をたどって、行き先を見つける', 'amida', ks([[3, 3], [3, 4], [3, 5], [4, 5], [4, 6], [4, 7], [4, 8], [4, 9]], ([w, n]) => ({ w, n })), { keep: true });
add('kimari-2', 1, 'きまりを みつけよう 2', '並びの途中にあてはまる絵を考える', 'kimari', ['ABABAB', 'ABCABCABC', 'AABAABAAB', 'ABBABBABB', 'AABBAABB', 'ABCBABCB', 'ABACABAC', 'ABCDABCD'].map(k => ({ k, hole: true })));
maze('meiro-3', 1, 'いちごを あつめよう', 'いくつかの目的地を回る順番を考える', 'いちごを ぜんぶ ひろって、ゴールまで いこう。');
add('omosa', 1, 'シーソー 1', 'シーソーの図から重さの順番を考える', 'omosa', ks([[3, 0], [3, 2], [3, 0], [3, 1], [3, 2], [3, 1], [3, 0], [3, 1]], ([n, r]) => ({ n, r })), { keep: true });
add('kazu', 2, 'かずの きまり', '数の並びの規則を見つける', 'kazu', [
  ['2-4', [2, 4, 6, 8, 10], 3, '2ずつ ふえて いるよ。'], ['1-3', [1, 3, 5, 7, 9], 4, '2ずつ ふえて いるよ。'], ['5-10', [5, 10, 15, 20, 25], 3, '5ずつ ふえて いるよ。'], ['10-9', [10, 9, 8, 7, 6], 2, '1ずつ へって いるよ。'], ['10-8', [10, 8, 6, 4, 2], 3, '2ずつ へって いるよ。'],
  ['10-20', [10, 20, 30, 40, 50], 2, '10ずつ ふえて いるよ。'], ['1-2-1-3', [1, 2, 1, 3, 1, 4], 5, '1と 1の あいだの かずを みて みよう。2、3の つぎは？'], ['3-6', [3, 6, 9, 12, 15], 4, '3ずつ ふえて いるよ。'], ['1-2-4', [1, 2, 4, 7, 11], 3, 'ふえる かずが 1、2、3と 1つずつ おおきく なるよ。'], ['20-15', [20, 15, 10, 5, 0], 2, '5ずつ へって いるよ。'],
].map(([k, v, h, why]) => ({ k, v, h, why })));
add('hyou', 2, 'ひょうの きまり', '縦と横の二つの見方を組み合わせて考える', 'hyou', ks([2, 2, 3, 3, 3, 3, 4, 4], n => ({ n })), { keep: true });
maze('meiro-4', 2, 'めいろ くりかえし', '「何回進む」でまとめて、短い命令で動かす（プログラミングの反復）', 'すうじで なんます すすむか きめて、ゴールまで いこう。');
add('tsumiki', 2, 'つみきは なんこ？', '見えないところも考えて、積み木を数える', 'tsumiki', ks(['21/1', '22/1', '221/1', '321/1', '222/11', '321/21', '322/211', '331/22/1', '333/21/1', '432/321/1'], h => ({ h })));
add('yosou-2', 2, 'どこに つくかな？ 2', '回数つきの命令を読んで、動いた先を予想する', 'yosou', ks([3, 3, 3, 4, 4, 4, 5, 5], n => ({ n, loop: true })), { keep: true });
maze('meiro-5', 3, 'まちがいを なおそう', '動かない命令の並びから、まちがいを見つけて直す（プログラミングのデバッグ）', 'やじるしが 1まい まちがって いるよ。なおして、ゴールまで いこう。');
add('omosa-2', 3, 'シーソー 2', '4つの重さの順番や、同じ重さの置きかえを考える', 'omosa', [['4a', { n: 4, r: 0 }], ['4b', { n: 4, r: 3 }], ['4c', { n: 4, r: 1 }], ['2x2', { e: [2, 2] }], ['2x3', { e: [2, 3] }], ['3x2', { e: [3, 2] }], ['2x4', { e: [2, 4] }], ['3x3', { e: [3, 3] }]].map(([k, x]) => ({ k, ...x })), { keep: true });
maze('meiro-6', 3, 'めいろ みぎと ひだり', '進む向きを変えながら動かす（自分から見た右と左）', 'むきを かえながら、ゴールまで いこう。');

/* ── めいろの しくみ ── d: 0うえ 1みぎ 2した 3ひだり。turn のときは F まえへ / R みぎを むく / L ひだりを むく */
const D = [[0, -1], [1, 0], [0, 1], [-1, 0]];
const parse = m => { const r = m.split('/'), g = { W: r[0].length, H: r.length, r, st: [], d: 1 }; r.forEach((s, y) => [...s].forEach((c, x) => { if ('S^>v<'.includes(c)) { g.s = [x, y]; if (c !== 'S') g.d = '^>v<'.indexOf(c); } if (c === 'G') g.g = [x, y]; if (c === '*') g.st.push(x + ',' + y); })); g.ok = (x, y) => r[y]?.[x] !== undefined && r[y][x] !== '#'; return g; };
/* やじるしの れつを うごかして、1ますごとの ようすを返す */
const walk = (g, mode, cards) => { let [x, y] = g.s, d = g.d; const got = new Set(), log = []; const won = () => x === g.g[0] && y === g.g[1] && got.size === g.st.length;
  for (let i = 0; i < cards.length; i++) { const c = cards[i]; if (c.d === 'R' || c.d === 'L') { d = (d + (c.d === 'R' ? 1 : 3)) % 4; log.push({ i, x, y, d }); continue; } if (mode !== 'turn') d = c.d; for (let n = c.n || 1; n; n--) { const nx = x + D[d][0], ny = y + D[d][1]; if (!g.ok(nx, ny)) { log.push({ i, x, y, d, hit: [nx, ny] }); return { log }; } x = nx; y = ny; const s = x + ',' + y, star = g.st.includes(s) && !got.has(s); if (star) got.add(s); log.push({ i, x, y, d, star: star && s }); if (won()) return { log, win: true }; } }
  return { log, left: x === g.g[0] && y === g.g[1] }; };
/* いちばん すくない まいすうの こたえ */
const solve = (m, mode = 'abs') => { const g = parse(m), key = s => [s.x, s.y, mode === 'turn' ? s.d : '', s.m].join(), full = (1 << g.st.length) - 1; const q = [{ x: g.s[0], y: g.s[1], d: g.d, m: 0, c: [] }], seen = new Set([key(q[0])]);
  const put = s => { const k = key(s); if (!seen.has(k)) { seen.add(k); q.push(s); } };
  while (q.length) { const s = q.shift(); if (s.x === g.g[0] && s.y === g.g[1] && s.m === full) return s.c; const step = (d, card, max) => { let { x, y, m } = s; for (let n = 1; n <= max; n++) { x += D[d][0]; y += D[d][1]; if (!g.ok(x, y)) return; const j = g.st.indexOf(x + ',' + y); if (j >= 0) m |= 1 << j; put({ x, y, m, d, c: [...s.c, { d: card, n }] }); if (x === g.g[0] && y === g.g[1] && m === full) return; } };
    if (mode === 'turn') { step(s.d, 'F', 1); for (const t of ['R', 'L']) put({ ...s, d: (s.d + (t === 'R' ? 1 : 3)) % 4, c: [...s.c, { d: t, n: 1 }] }); } else for (let d = 0; d < 4; d++) step(d, d, mode === 'loop' ? 5 : 1); }
  return null; };

/* ── 出しかた ── app.js の最後で よばれる */
window.THINK = ({ KINDS, BODY, CH, lead, app, el, all, art, ico, esc, some, shuffle, chart, label, pickQ, figQ, numQ, h2, FIG, chime, stamp, good, finish, msg, now }) => {
const P = window.PICS, rnd = n => Math.floor(Math.random() * n), put = (k, x, y, s, more = '') => `<svg x="${x}" y="${y}" width="${s}" height="${s}" viewBox="0 0 32 32" ${more}>${P[k]}</svg>`;
const ARROW = '<path d="M12 20V5M5.500 11.500L12 5l6.500 6.500"/>', TURN = '<path d="M7 20v-7a5 5 0 0 1 5-5h7M14.500 3.500L19 8l-4.500 4.500"/>';
const arrow = d => { const s = ico(d === 'R' || d === 'L' ? TURN : ARROW); return typeof d === 'number' ? s.replace('<svg ', `<svg style="rotate:${d * 90}deg" `) : d === 'L' ? s.replace('<svg ', '<svg style="scale:-1 1" ') : s; };
const NAME = { 0: 'うえ', 1: 'みぎ', 2: 'した', 3: 'ひだり', F: 'まえへ', R: 'みぎを むく', L: 'ひだりを むく' };
const card = (c, more = '') => `<span class="cd d${c.d}" ${more}>${arrow(c.d)}${c.n > 1 ? `<b>${c.n}</b>` : ''}</span>`;
const GOAL = ['shortcake', 'wrapped-gift', 'balloon', 'teddy-bear', 'ice-cream', 'crown', 'trophy', 'kite'];
/* ます目の ゆか。cell(x, y) で ますの なかみを きめる */
const board = (W, H, cell, more = '') => `<div class="mz" style="--w:${W};--h:${H}"><div class="bd">${Array.from({ length: W * H }, (_, i) => { const x = i % W, y = Math.floor(i / W), [c, b] = cell(x, y); return `<div class="${(x + y) % 2 ? 'o ' : ''}${c}" data-at="${x},${y}">${b}</div>`; }).join('')}${more}</div></div>`;
const me = (x, y, face) => `<div class="me ${face === undefined ? '' : 'dir'}" style="--x:${x};--y:${y};--d:${face || 0}"><i></i><span>${CH[lead()].normal}</span></div>`;

KINDS.maze = (l, i) => ({ type: 'maze', say: i.q, ask: '' });
BODY.maze = () => {
  const Q = now(), it = Q.it, mode = it.mode || 'abs', g = parse(it.m), max = it.max || Math.min(16, solve(it.m, mode).length + 4), keys = mode === 'turn' ? ['L', 'F', 'R'] : [0, 3, 2, 1];
  const pic = GOAL[(+it.k - 1) % GOAL.length];
  el('#body').outerHTML = `<div class="q g mq"><div class="ask"><h2>${esc(it.q)}</h2>${board(g.W, g.H, (x, y) => { const c = g.r[y][x]; return c === '#' ? ['tr', art('deciduous-tree')] : c === 'G' ? ['gl', `<small>ゴール</small>${art(pic)}`] : c === '*' ? ['st', art('strawberry')] : ['', '']; }, me(...g.s, mode === 'turn' ? g.d : undefined))}</div>
<div class="ans mzk"><div class="line2" role="group" aria-label="ならべた やじるし"></div><div class="arr ${mode}">${keys.map(d => `<button data-d="${d}" class="d${d}" aria-label="${NAME[d]}">${arrow(d)}${mode === 'turn' ? `<small>${NAME[d]}</small>` : ''}</button>`).join('')}</div>${mode === 'loop' ? `<div class="cnt"><span>なんます？</span>${[1, 2, 3, 4, 5].map(n => `<button data-c="${n}" class="k">${n}</button>`).join('')}</div>` : ''}<div class="ctl"><button class="big" id="del">けす</button><button class="big go" id="run">すすむ！</button></div></div></div>`;
  const bd = el('.bd'), man = el('.me'), row = el('.line2'); let cards = (it.pre ? [...it.pre] : []).map(c => ({ d: mode === 'turn' ? c : +c, n: 1 })), sel = -1, busy = false, badAt = -1;
  const place = (x, y, d) => { man.style.setProperty('--x', x); man.style.setProperty('--y', y); if (mode === 'turn') man.style.setProperty('--d', d); };
  let face = g.d; const home = () => { face = g.d; place(...g.s, face); all('.st.got').forEach(e => e.classList.remove('got')); };
  const paint = () => { const free = mode === 'loop' ? max - cards.length : +(cards.length < max);
    row.innerHTML = cards.map((c, i) => `<button class="cd d${c.d} ${i === sel ? 'on' : ''} ${i === badAt ? 'ng' : ''}" data-i="${i}" aria-label="${i + 1}まいめ ${NAME[c.d]}${mode === 'loop' ? c.n : ''}">${arrow(c.d)}${mode === 'loop' ? `<b>${c.n}</b>` : ''}</button>`).join('') + '<i class="cd no"></i>'.repeat(Math.max(0, free));
    all('.line2 [data-i]').forEach(b => b.onclick = () => { if (busy || Q.over) return; sel = sel === +b.dataset.i ? -1 : +b.dataset.i; badAt = -1; paint(); if (sel >= 0) msg(mode === 'loop' ? 'やじるしか すうじを おすと、かわるよ。' : 'やじるしを おすと、かわるよ。'); });
    all('[data-c]').forEach(b => b.classList.toggle('on', cards[sel < 0 ? cards.length - 1 : sel]?.n === +b.dataset.c)); el('#del').disabled = el('#run').disabled = !cards.length; };
  all('[data-d]').forEach(b => b.onclick = () => { if (busy || Q.over) return; const d = b.dataset.d, v = mode === 'turn' ? d : +d; badAt = -1; if (sel >= 0) { cards[sel].d = v; if (mode !== 'loop') sel = -1; } else if (cards.length >= max) return msg(mode === 'loop' ? `つかえるのは ${max}まいまでだよ。すうじで まとめよう。` : 'やじるしが いっぱいだよ。みじかい みちを さがそう。'); else cards.push({ d: v, n: 1 }); chime(true, [520]); paint(); });
  all('[data-c]').forEach(b => b.onclick = () => { if (busy || Q.over) return; const c = cards[sel < 0 ? cards.length - 1 : sel]; if (!c) return msg('さきに やじるしを おしてね。'); c.n = +b.dataset.c; badAt = -1; chime(true, [620]); paint(); });
  el('#del').onclick = () => { if (busy || Q.over) return; cards.splice(sel < 0 ? cards.length - 1 : sel, 1); sel = -1; badAt = -1; paint(); };
  const trail = cs => { const t = walk(g, mode, cs).log.filter(s => !s.hit); all('.bd .ft').forEach(e => e.remove()); t.forEach((s, i) => { if (i === t.length - 1) return; const e = bd.querySelector(`[data-at="${s.x},${s.y}"]`); if (!e.querySelector('.ft')) e.insertAdjacentHTML('beforeend', '<u class="ft"></u>'); }); };
  const wait = (f, ms) => setTimeout(() => { if (bd.isConnected) f(); }, ms);
  /* まちがえても ならべた やじるしは のこる。2回で あしあとの ヒント、4回で こたえを 見せる */
  const fail = (t, at) => { chime(false); Q.tries++; badAt = at; msg(t); wait(() => { home(); busy = false; if (Q.tries >= 4) { cards = solve(it.m, mode); badAt = -1; sel = -1; paint(); trail(cards); finish(false); msg('こたえは こう。ゆびで たどって みよう。'); return; } paint(); if (Q.tries >= 2) { trail(solve(it.m, mode)); msg(t + ' しるしを ヒントに して みよう。'); } }, 1100); };
  el('#run').onclick = () => { if (busy || Q.over || !cards.length) return; busy = true; sel = -1; badAt = -1; paint(); msg(''); home(); const r = walk(g, mode, cards); let n = 0;
    const step = () => { const s = r.log[n++]; all('.line2 .cd').forEach((e, i) => e.classList.toggle('go', !!s && i === s.i));
      if (!s) return r.win ? win() : fail(g.st.length && r.left ? 'いちごが のこって いるよ。' : 'まだ ゴールに ついて いないよ。', -1);
      if (s.d !== face) face += (s.d - face % 4 + 6) % 4 - 2; // とおまわりに まわらない
      if (s.hit) { man.style.setProperty('--bx', D[s.d][0]); man.style.setProperty('--by', D[s.d][1]); if (mode === 'turn') place(s.x, s.y, face); man.classList.remove('bump'); void man.offsetWidth; man.classList.add('bump'); return fail(g.r[s.hit[1]]?.[s.hit[0]] ? 'あ、きに ぶつかっちゃった！' : 'あ、そとに でちゃう！', s.i); }
      place(s.x, s.y, face); if (s.star) { bd.querySelector(`[data-at="${s.star}"]`).classList.add('got'); chime(true, [784, 988]); } else chime(true, [440]); wait(step, 430); };
    wait(step, 150); };
  const win = () => { man.querySelector('span').innerHTML = CH[lead()].happy; man.classList.add('yay'); stamp(el('.mz'), true); el('.mzk').inert = true; good(); };
  paint();
};

/* めいれいを よんで、ついた ところを あてる */
KINDS.yosou = (l, i) => { const W = 5, H = 5; for (;;) {
  const s = [rnd(W), rnd(H)], cs = []; let last = -1; for (let n = 0; n < i.n; n++) { let d; do d = rnd(4); while (last >= 0 && (d + 2) % 4 === last || i.loop && d === last); last = d; cs.push({ d, n: i.loop ? 1 + rnd(3) : 1 }); }
  const g = parse(Array(H).fill('.'.repeat(W)).join('/')); Object.assign(g, { s, g: [-1, -1] }); const end = a => { const r = walk(g, 'abs', a), z = r.log[r.log.length - 1]; return z.hit ? null : z.x + ',' + z.y; }, a = end(cs); if (!a || a === s.join()) continue;
  const x = new Set([end(cs.slice(0, -1)), ...cs.map((c, j) => end(cs.map((o, k) => k === j ? { ...o, d: (o.d + 2) % 4 } : o))), ...(i.loop ? cs.map((c, j) => end(cs.map((o, k) => k === j ? { ...o, n: o.n === 1 ? 2 : o.n - 1 } : o))) : [])]); x.delete(null); x.delete(a); x.delete(s.join()); if (x.size < 2) continue;
  const spots = shuffle([a, ...some([...x], 2)]).sort((p, q) => p[2] - q[2] || p[0] - q[0]), nm = ['あ', 'い', 'う'], q = 'やじるしの とおりに すすむと、どこに つく？';
  const bd = why => board(W, H, (x, y) => { const j = spots.indexOf(x + ',' + y), t = why && walk(g, 'abs', cs).log.findIndex(z => z.x === x && z.y === y); return [j < 0 ? '' : 'pt', (j < 0 ? '' : `<b class="k">${nm[j]}</b>`) + (why && t >= 0 && j < 0 ? '<u class="ft"></u>' : '')]; }, me(...s));
  return { ...figQ(nm[spots.indexOf(a)], nm, '', q, 'ひだりの やじるしから、1つずつ ゆびで すすもう。' + (i.loop ? 'すうじは すすむ ますの かずだよ。' : '')), ask: h2(q) + `<div class="line2 show">${cs.map(c => card(c)).join('')}</div>` + bd(), sol: h2(q) + `<div class="line2 show">${cs.map(c => card(c)).join('')}</div>` + bd(true) }; } };

/* きまり: 絵の ならび */
const SETS = [['red-apple', 'banana', 'grapes', 'tangerine', 'melon'], ['dog-face', 'cat-face', 'rabbit-face', 'panda', 'frog'], ['sun', 'cloud', 'star', 'crescent-moon', 'umbrella'], ['tulip', 'sunflower', 'maple-leaf', 'cherry-blossom', 'mushroom'], ['automobile', 'bus', 'train', 'airplane', 'ship']];
KINDS.kimari = (l, i) => { const n = new Set(i.k).size, s = some(SETS[rnd(SETS.length)], Math.max(3, n)), at = c => s['ABCD'.indexOf(c)], unit = (() => { for (let u = 1; ; u++) if ([...i.k].every((c, j) => c === i.k[j % u])) return i.k.slice(0, u); })();
  const seq = [...i.k + (i.hole ? '' : unit)].slice(0, i.hole ? 99 : i.k.length + 1 + rnd(unit.length)), h = i.hole ? unit.length + rnd(seq.length - unit.length - 1) : seq.length - 1, q = i.hole ? '？に はいるのは どれ？' : 'つぎに くるのは どれ？';
  return pickQ(p(at(seq[h])), s.filter(x => x !== at(seq[h])).slice(0, 3).map(p), { ask: h2(q) + `<div class="seq" style="--n:${seq.length > 6 ? Math.ceil(seq.length / 2) : seq.length}">${seq.map((c, j) => j === h ? '<span class="qq">？</span>' : `<span>${art(at(c))}</span>`).join('')}</div>`, say: i.hole ? 'はてなに はいるのは どれ？' : q, why: `おなじ ならびが くりかえして いるよ。<div class="unit">${[...unit].map(c => `<span>${art(at(c))}</span>`).join('')}</div>` }); };
KINDS.kazu = (l, i) => ({ type: 'num', a: i.v[i.h], ask: h2('□に はいる かずは？') + `<p class="nums k">${i.v.map((v, j) => j === i.h ? '<u>?</u>' : `<span>${v}</span>`).join('')}</p>`, say: 'しかくに はいる かずは いくつ？', why: i.why });
KINDS.hazure = (l, i) => pickQ(p(i.x), i.a.map(p), { ask: `<div class="think">${CH[lead()].normal}</div>` + h2('なかまはずれは どれ？') + '<p class="lead">3つは おなじ なかまだよ。</p>', say: 'なかまはずれは どれ？ 3つは おなじ なかまだよ。', why: 'どこが おなじか かんがえよう。' + i.why });
KINDS.kage = (l, i) => pickQ(p(i.k), i.x.map(p), { ask: h2('これは なんの かげ？') + `<div class="art kage" style="rotate:${i.r || 0}deg">${art(i.k)}</div>` + (i.r ? '<p class="lead">むきが かわって いるよ。</p>' : ''), say: 'これは なんの かげ？' + (i.r ? ' むきが かわって いるよ。' : ''), why: 'とがった ところや、でっぱった ところを くらべて みよう。' });

/* ひょう: よこの れつは おなじ いろ、たての れつは おなじ かたち（4 は どの れつにも 1つずつ） */
KINDS.hyou = (l, i) => { const N = i.n === 4 ? 3 : i.n, col = some(['#2272c3', '#e8742a', '#3d9147', '#8a4fbf'], N), fg = some(['tri', 'sq', 'cir', 'dia'], N), shift = i.n === 4, pic = (c, f) => ({ svg: `<svg class="art" viewBox="0 0 100 100" fill="${c}">${FIG[f]}</svg>` }), at = (x, y) => shift ? [col[(x + y) % N], fg[x]] : [col[y], fg[x]], hx = rnd(N), hy = rnd(N), a = at(hx, hy), q = 'あいて いる ところに はいるのは どれ？';
  const x = shuffle([...col.flatMap(c => fg.map(f => [c, f]))].filter(v => v.join() !== a.join())).sort((p, q) => (q[0] === a[0] || q[1] === a[1]) - (p[0] === a[0] || p[1] === a[1])).slice(0, 3).map(v => pic(...v));
  return pickQ(pic(...a), x, { ask: h2(q) + `<div class="tbl" style="--n:${N}">${Array.from({ length: N * N }, (_, j) => j % N === hx && Math.floor(j / N) === hy ? '<span class="qq">？</span>' : `<span>${pic(...at(j % N, Math.floor(j / N))).svg}</span>`).join('')}</div>`, say: q, why: shift ? 'たての れつは おなじ かたち。いろは どの れつにも 1つずつ あるよ。' : 'よこの れつは おなじ いろ、たての れつは おなじ かたちだよ。' }); };

/* シーソー: おもい ほうが さがる */
const seesaw = (a, b, tilt, y = 0, na = 1, nb = 1) => { const w = 300, side = (k, n, cx) => { const s = n > 2 ? 46 : 62; return Array.from({ length: n }, (_, j) => put(k, cx + (n > 2 ? (j % 2 - .5) * 46 - (n === 3 && j === 2 ? -23 : 0) : (j - (n - 1) / 2) * 60) - s / 2, 84 - s - (n > 2 ? Math.floor(j / 2) * 44 : 0), s)).join(''); }; return `<g transform="translate(0 ${y})"><path d="M150 96l26 50h-52z" fill="#8a6a3c"/><g transform="rotate(${tilt * 9} 150 92)"><rect x="8" y="84" width="${w - 16}" height="13" rx="6" fill="#cf9d60"/>${side(a, na, 56)}${side(b, nb, 244)}</g></g>`; };
KINDS.omosa = (l, i) => {
  if (i.e) { const [m, n] = i.e, q = 'メロン 1こは、いちご なんこと おなじ おもさ？'; return numQ(m * n, `<svg class="fig" viewBox="0 0 640 160" style="--w:640px" aria-hidden="true">${seesaw('melon', 'tangerine', 0, 0, 1, m)}<g transform="translate(340)">${seesaw('tangerine', 'strawberry', 0, 0, 1, n)}</g></svg>`, q, `メロンは みかん ${m}こぶん。みかん 1こは いちご ${n}こぶん。みかんを いちごに おきかえよう。<div class="unit">${Array.from({ length: m }, () => `<span class="grp">${art('strawberry').repeat(n)}</span>`).join('')}</div>`); }
  const s = some(['dog-face', 'cat-face', 'rabbit-face', 'panda', 'frog', 'monkey-face'], i.n), pairs = shuffle(s.slice(1).map((_, j) => [j, j + 1])), q = i.r === i.n - 1 ? 'いちばん かるいのは だれ？' : i.r ? '2ばんめに おもいのは だれ？' : 'いちばん おもいのは だれ？';
  const f = pairs.map(([a, b], j) => { const sw = rnd(2), x = (j % 2) * 330, y = Math.floor(j / 2) * 158 + 4; return `<g transform="translate(${pairs.length === 3 && j === 2 ? 165 : x} ${y})">${sw ? seesaw(s[b], s[a], 1) : seesaw(s[a], s[b], -1)}</g>`; }).join('');
  return pickQ(p(s[i.r]), s.filter((_, j) => j !== i.r).map(p), { ask: `<svg class="fig" viewBox="0 0 630 ${pairs.length > 2 ? 322 : 164}" style="--w:630px" aria-hidden="true">${f}</svg>` + h2(q), say: q, why: 'シーソーは おもい ほうが さがるよ。おもい じゅんに ならべて みよう。' });
};

/* つみき: h は おくの れつから。手前ほど ひくいので、かくれて 見えない れつは ない */
const blocks = (rows, num) => { const c = 30, u = 34, Y = rows.length, X = Math.max(...rows.map(r => r.length)), Z = Math.max(...rows.flat()), ox = Y * c + 4, oy = Z * u + 4; let o = ''; rows.forEach((r, y) => r.forEach((h, x) => { for (let z = 0; z < h; z++) { const px = ox + (x - y) * c, py = oy + (x + y) * c / 2 - z * u, pt = a => a.map(([i, j]) => `${px + i},${py + j}`).join(' '), k = c / 2; o += `<g stroke="#5b3f16" stroke-width="2" stroke-linejoin="round"><polygon points="${pt([[0, -u], [c, k - u], [0, c - u], [-c, k - u]])}" fill="#ffe2a8"/><polygon points="${pt([[-c, k - u], [0, c - u], [0, c], [-c, k]])}" fill="#f0b554"/><polygon points="${pt([[c, k - u], [0, c - u], [0, c], [c, k]])}" fill="#d1913a"/></g>`; if (num && z === h - 1) o += `<text x="${px}" y="${py - u + k + 7}" text-anchor="middle" font-size="20" font-weight="700" fill="#2b2a33">${h}</text>`; } })); const w = (X + Y) * c + 8, h = oy + (X + Y) * c / 2 + 4; return `<svg class="fig" viewBox="0 0 ${w} ${h}" style="--w:${w * 1.7}px" aria-hidden="true">${o}</svg>`; };
KINDS.tsumiki = (l, i) => { const r = i.h.split('/').map(s => [...s].map(Number)), q = 'つみきは ぜんぶで なんこ？'; return numQ(r.flat().reduce((a, b) => a + b, 0), blocks(r), q, 'かくれて いる つみきも かぞえよう。うえの すうじは、そこに つんだ かず。ぜんぶ たそう。' + blocks(r, true)); };

/* あみだくじ */
KINDS.amida = (l, i) => { const { w, n } = i, X = j => 50 + j * 100, rs = []; let last = -1; for (let j = 0; j < n; j++) { let c; do c = rnd(w - 1); while (w > 2 && c === last && Math.random() < .8); rs.push(c); last = c; } const go = s => { const o = [[s, 0]]; rs.forEach((c, j) => { const y = j + 1; if (c === s) { o.push([s, y]); s++; o.push([s, y]); } else if (c === s - 1) { o.push([s, y]); s--; o.push([s, y]); } }); o.push([s, n + 1]); return o; };
  const st = shuffle([...Array(w).keys()]).sort((a, b) => go(b).length - go(a).length)[0], t = go(st), end = t[t.length - 1][0], g = some(['shortcake', 'balloon', 'wrapped-gift', 'ice-cream', 'teddy-bear', 'kite'], w), h = 270, Y = y => 56 + y * h / (n + 1), q = 'したへ すすむと、どこに つく？';
  const fig = hint => chart(w * 100, h + 120, `<g stroke="#b98549" stroke-width="9" stroke-linecap="round">${g.map((_, j) => `<path d="M${X(j)} ${Y(0)}V${Y(n + 1)}"/>`).join('')}${rs.map((c, j) => `<path d="M${X(c)} ${Y(j + 1)}H${X(c + 1)}"/>`).join('')}</g>${hint ? `<polyline points="${t.map(([x, y]) => X(x) + ',' + Y(y)).join(' ')}" fill="none" stroke="#d8352f" stroke-width="9" stroke-linejoin="round" stroke-linecap="round"/>` : ''}${g.map((k, j) => put(k, X(j) - 28, h + 60, 56)).join('')}<svg x="${X(st) - 28}" y="-4" width="56" height="60" viewBox="0 0 120 132">${CH[lead()].normal.replace('<svg ', '<svg width="120" height="132" ')}</svg>`);
  return { ...pickQ(p(g[end]), g.filter((_, j) => j !== end).map(p), { say: q, why: 'よこの せんに あったら、かならず まがるよ。' }), ask: h2(q) + fig(), sol: h2(q) + fig(true) }; };
};
window.THINK.solve = solve; window.THINK.walk = walk; window.THINK.parse = parse;
}
