'use strict';
// ふでロボの おえかき（3ねんせい むけ プログラミング）
// ロボから みた むき（まえへ・みぎを むく・ひだりを むく）と、いくつかの めいれいを まとめる「くりかえし」で、おてほんの かたちを なぞる。

const RB_N = 6;               // てん（ます目の かど）が 6×6
const RB_HEAD = [[0, -1], [1, 0], [0, 1], [-1, 0]]; // 0うえ 1みぎ 2した 3ひだり
const F = (n = 1) => ({ c: 'fd', n });
const RT = () => ({ c: 'rt' });
const LT = () => ({ c: 'lt' });
const REP = (n, ...body) => ({ c: 'rep', n, body });

// sol は おてほんの こたえ（ここから せんを つくる。こたえは みせない）。max は つかえる ブロックの かず。
const RB_LEVELS = [
  { name: 'まっすぐ', start: [2, 4, 0], sol: [F(3)], tip: '「まえへ」を タップ。ブロックを タップすると すすむ かずが かわるよ' },
  { name: 'L の じ', start: [1, 4, 0], sol: [F(3), RT(), F(2)], tip: '「みぎを むく」は ロボから みて みぎだよ' },
  { name: 'かぎ', start: [1, 1, 1], sol: [F(3), RT(), F(2), LT(), F(1)], tip: 'ロボの かおの むきで かんがえよう。「ひだりを むく」も つかうよ' },
  { name: 'とびら', start: [4, 4, 0], sol: [F(3), LT(), F(2), LT(), F(3)], tip: 'したむきに なったら、みぎと ひだりが ぎゃくに なるよ' },
  { name: 'しかく', start: [1, 4, 0], sol: [F(2), RT(), F(2), RT(), F(2), RT(), F(2)], tip: 'しかくを かこう。ブロックは たくさん いるね' },
  { name: 'くりかえしで しかく', start: [1, 4, 0], sol: [REP(4, F(3), RT())], max: 3, rep: true, tip: '「くりかえし」の なかに「まえへ」と「みぎを むく」を いれよう。ブロックは 3こ まで!' },
  { name: 'かいだん', start: [0, 5, 0], sol: [REP(4, F(1), RT(), F(1), LT())], max: 5, rep: true, tip: 'のぼって、みぎへ。おなじ ところを さがして くりかえそう' },
  { name: 'ながしかく', start: [1, 4, 0], sol: [REP(2, F(2), RT(), F(4), RT())], max: 5, rep: true, tip: 'たて 2・よこ 4。なんかい くりかえす?' },
  { name: 'ギザギザ', start: [0, 4, 1], sol: [REP(2, LT(), F(2), RT(), F(1), RT(), F(2), LT(), F(1))], max: 9, rep: true, tip: 'ぎざぎざの ひとつぶんを みつけよう' },
  { name: 'じゅうじ', start: [2, 4, 0], sol: [REP(4, F(1), LT(), F(1), RT(), F(1), RT())], max: 7, rep: true, tip: 'むずかしい! かどを 3つ まがると ひとまわりの 4ぶんの1だよ' },
];

function roboState() {
  if (!S.robo) S.robo = { level: 0, stars: {} };
  return S.robo;
}

const segKey = (a, b) => { const [p, q] = (a[0] < b[0] || (a[0] === b[0] && a[1] < b[1])) ? [a, b] : [b, a]; return `${p[0]},${p[1]}-${q[0]},${q[1]}`; };
const rbCount = (prog) => prog.reduce((s, p) => s + 1 + (p.c === 'rep' ? rbCount(p.body) : 0), 0);

// プログラムを うごかして せんを あつめる（うごきの れつも かえす）
function rbRun(prog, start) {
  let [x, y, h] = start;
  const segs = new Set(), steps = [];
  let out = false;
  const walk = (list, path) => list.forEach((p, i) => {
    if (out) return;
    const id = path.concat(i).join('.');
    if (p.c === 'rep') { for (let r = 0; r < p.n && !out; r++) walk(p.body, path.concat(i)); return; }
    if (p.c === 'rt' || p.c === 'lt') { h = (h + (p.c === 'rt' ? 1 : 3)) % 4; steps.push({ id, turn: p.c === 'rt' ? 1 : -1, x, y, h }); return; }
    for (let k = 0; k < p.n && !out; k++) {
      const nx = x + RB_HEAD[h][0], ny = y + RB_HEAD[h][1];
      if (nx < 0 || ny < 0 || nx >= RB_N || ny >= RB_N) { out = true; steps.push({ id, bump: true, x, y, h }); return; }
      segs.add(segKey([x, y], [nx, ny]));
      steps.push({ id, from: [x, y], x: nx, y: ny, h });
      x = nx; y = ny;
    }
  });
  walk(prog, []);
  return { segs, steps, out };
}

// ステージ 11 から: くりかえしの もようを じどうで つくる
function rbRandomLevel(n) {
  for (let t = 0; t < 4000; t++) {
    const len = rnd(2, n > 14 ? 5 : 4);
    const body = [];
    for (let i = 0; i < len; i++) body.push(i % 2 === 0 ? F(rnd(1, 3)) : (Math.random() < 0.5 ? RT() : LT()));
    if (!body.some(b => b.c !== 'fd')) continue;
    const sol = [REP(rnd(2, 4), ...body)];
    const start = [rnd(0, 5), rnd(0, 5), rnd(0, 3)];
    const r = rbRun(sol, start);
    const plain = rbRun(body, start).segs.size;
    if (r.out || r.segs.size < 5 || r.segs.size <= plain) continue;
    return { name: `チャレンジ ${n - RB_LEVELS.length + 1}`, start, sol, max: rbCount(sol) + 1, rep: true, tip: 'おなじ かたちの くりかえしを みつけよう' };
  }
  return RB_LEVELS[7];
}

function roboSVG() {
  return `<svg viewBox="0 0 64 64">
    <path d="M32 3 L39 13 H25 Z" fill="#ff8fb8" stroke="#7b5a4f" stroke-width="2" stroke-linejoin="round"/>
    <rect x="11" y="12" width="42" height="40" rx="16" fill="#fffdf8" stroke="#7b5a4f" stroke-width="2.2"/>
    <rect x="16" y="18" width="32" height="20" rx="9" fill="#cfeeff" stroke="#7b5a4f" stroke-width="1.8"/>
    <circle cx="25" cy="27" r="3" fill="#4a3b47"/><circle cx="39" cy="27" r="3" fill="#4a3b47"/>
    <path d="M29 32 q3 3 6 0" fill="none" stroke="#4a3b47" stroke-width="1.8" stroke-linecap="round"/>
    <ellipse cx="18" cy="42" rx="3.5" ry="2.2" fill="#ffc1d6"/><ellipse cx="46" cy="42" rx="3.5" ry="2.2" fill="#ffc1d6"/>
    <circle cx="32" cy="46" r="3.4" fill="#ffd45c" stroke="#7b5a4f" stroke-width="1.6"/>
  </svg>`;
}
function rbIcon(c) {
  if (c === 'fd') return `<svg viewBox="0 0 40 40"><path d="M20 5 L32 19 H25 V34 H15 V19 H8 Z" fill="#fff" stroke="#5b4040" stroke-width="2.2" stroke-linejoin="round"/></svg>`;
  if (c === 'rt') return `<svg viewBox="0 0 40 40"><path d="M12 34 V20 Q12 12 20 12 H24 V5 L36 15 L24 25 V18 H20 Q18 18 18 20 V34 Z" fill="#fff" stroke="#5b4040" stroke-width="2.2" stroke-linejoin="round"/></svg>`;
  if (c === 'lt') return `<svg viewBox="0 0 40 40"><g transform="translate(40 0) scale(-1 1)"><path d="M12 34 V20 Q12 12 20 12 H24 V5 L36 15 L24 25 V18 H20 Q18 18 18 20 V34 Z" fill="#fff" stroke="#5b4040" stroke-width="2.2" stroke-linejoin="round"/></g></svg>`;
  return `<svg viewBox="0 0 40 40"><path d="M30 14 A11 11 0 1 0 31 25" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/><path d="M24 12 L33 9 L32 19 Z" fill="#fff"/></svg>`;
}
const RB_LABEL = { fd: 'まえへ', rt: 'みぎを むく', lt: 'ひだりを むく', rep: 'くりかえし' };

function screenRobo() {
  setArea('park');
  const st = roboState();
  const n = st.level;
  const lv = n < RB_LEVELS.length ? RB_LEVELS[n] : rbRandomLevel(n);
  const target = rbRun(lv.sol, lv.start).segs;
  const MAX = lv.max || Math.max(rbCount(lv.sol) + 2, 6);
  const prog = [];
  let into = null;   // いま ブロックを いれる くりかえし（null なら そと）
  let runs = 0, running = false;
  const P = (i) => 50 + i * 100;

  const dots = [];
  for (let y = 0; y < RB_N; y++) for (let x = 0; x < RB_N; x++) dots.push(`<circle cx="${P(x)}" cy="${P(y)}" r="7" fill="#fff" stroke="#d9c7e8" stroke-width="2"/>`);
  const tgtLines = [...target].map(k => { const [a, b] = k.split('-').map(s => s.split(',').map(Number)); return `<line x1="${P(a[0])}" y1="${P(a[1])}" x2="${P(b[0])}" y2="${P(b[1])}"/>`; }).join('');

  $('#app').innerHTML = `
    <div class="screen park roboscreen">
      <header class="bar">
        <button class="iconbtn" id="back" aria-label="こうえんへ">↩️</button>
        <h2>ふでロボの おえかき</h2>
        ${walletHTML()}
      </header>
      <div class="layout">
        <section class="fp-wrap">
          <div class="fp-stage">ステージ ${n + 1}「${lv.name}」</div>
          <div class="rb-board" id="board">
            <svg viewBox="0 0 600 600" id="rbsvg">
              <g class="rb-target">${tgtLines}</g>
              <g id="ink"></g>
              <g>${dots.join('')}</g>
            </svg>
            <div class="rb-robo" id="robo"><div class="rb-robo-in" id="roboIn">${roboSVG()}</div></div>
          </div>
          <p class="muted center rb-legend"><span class="rb-dash"></span> おてほん　<span class="rb-pen"></span> ロボが かいた せん</p>
        </section>
        <section class="panel">
          <div class="qcard fp-panel rb-panel">
            <div class="qhead"><span class="qtitle">プログラム</span><span class="fp-count" id="count"></span></div>
            <p class="fp-tip">${lv.tip}</p>
            <div class="rb-prog" id="prog"></div>
            <div class="rb-cmds">
              ${['fd', 'lt', 'rt'].map(c => `<button class="rb-cmd ${c}" data-c="${c}">${rbIcon(c)}<small>${RB_LABEL[c]}</small></button>`).join('')}
              ${lv.rep ? `<button class="rb-cmd rep" data-c="rep">${rbIcon('rep')}<small>くりかえし</small></button>` : ''}
              <button class="fp-cmd del" id="del"><b>⌫</b><small>けす</small></button>
            </div>
            <div class="qhint" id="rbhint"></div>
            <div class="row"><button class="btn sub" id="clear">ぜんぶ けす</button><button class="btn ok" id="run">▶ スタート</button></div>
          </div>
        </section>
      </div>
    </div>`;
  $('#back').onclick = () => { running = false; screenPark(); };

  const robo = $('#robo'), roboIn = $('#roboIn'), ink = $('#ink'), hint = $('#rbhint');
  let deg = 0;
  const putRobo = (x, y, h, anim = true) => {
    robo.style.transition = anim ? '' : 'none';
    robo.style.left = (P(x) / 6) + '%';
    robo.style.top = (P(y) / 6) + '%';
    if (h !== undefined) { roboIn.style.transition = anim ? '' : 'none'; deg = h * 90; roboIn.style.transform = `rotate(${deg}deg)`; }
  };
  putRobo(lv.start[0], lv.start[1], lv.start[2], false);

  const blockHTML = (p, id) => {
    if (p.c === 'rep') {
      return `<div class="rb-rep ${into === p ? 'on' : ''}" data-id="${id}">
        <button class="rb-rephead" data-id="${id}">${rbIcon('rep')}<span>くりかえし</span><b class="rb-num" data-id="${id}">${p.n}</b><span>かい</span></button>
        <div class="rb-repbody" data-id="${id}">${p.body.map((q, j) => blockHTML(q, id + '.' + j)).join('') || '<span class="muted">ここに いれる</span>'}</div>
      </div>`;
    }
    return `<button class="rb-block ${p.c}" data-id="${id}">${rbIcon(p.c)}${p.c === 'fd' ? `<b class="rb-n">${p.n}</b>` : ''}</button>`;
  };
  const nodeAt = (id) => id.split('.').map(Number).reduce((acc, k, i) => (i === 0 ? prog[k] : acc.body[k]), null);

  const drawProg = () => {
    $('#prog').innerHTML = prog.length ? prog.map((p, i) => blockHTML(p, String(i))).join('') : '<span class="muted">したの ブロックを タップして ならべよう</span>';
    $('#count').textContent = `ブロック ${rbCount(prog)} / ${MAX}`;
    $$('.rb-block').forEach(b => b.onclick = (e) => {
      e.stopPropagation();
      if (running) return;
      const p = nodeAt(b.dataset.id);
      if (p.c === 'fd') { p.n = p.n % 5 + 1; sfx('tap'); drawProg(); }
    });
    $$('.rb-num').forEach(b => b.onclick = (e) => {
      e.stopPropagation();
      if (running) return;
      const p = nodeAt(b.dataset.id);
      p.n = p.n % 5 + 1; if (p.n < 2) p.n = 2;
      sfx('tap'); drawProg();
    });
    $$('.rb-rephead, .rb-repbody').forEach(b => b.onclick = (e) => {
      e.stopPropagation();
      if (running) return;
      const p = nodeAt(b.dataset.id);
      into = into === p ? null : p;
      sfx('tap'); drawProg();
    });
  };
  $('#prog').onclick = () => { if (!running && into) { into = null; drawProg(); } };
  drawProg();

  $$('.rb-cmd').forEach(b => b.onclick = () => {
    if (running) return;
    if (rbCount(prog) >= MAX) { toast(lv.rep ? `ブロックは ${MAX}こ まで。「くりかえし」で まとめよう` : `ブロックは ${MAX}こ まで`); return; }
    const c = b.dataset.c;
    if (c === 'rep') {
      if (into) { toast('くりかえしの なかに くりかえしは いれられないよ'); return; }
      const r = REP(2); prog.push(r); into = r;
    } else {
      const list = into ? into.body : prog;
      const last = list[list.length - 1];
      if (c === 'fd' && last && last.c === 'fd' && last.n < 5) last.n++;
      else list.push(c === 'fd' ? F(1) : c === 'rt' ? RT() : LT());
    }
    sfx('tap'); drawProg();
  });
  $('#del').onclick = () => {
    if (running) return;
    if (into) { if (into.body.length) into.body.pop(); else { prog.splice(prog.indexOf(into), 1); into = null; } }
    else prog.pop();
    sfx('tap'); drawProg();
  };
  $('#clear').onclick = () => { if (running) return; prog.length = 0; into = null; ink.innerHTML = ''; putRobo(lv.start[0], lv.start[1], lv.start[2], false); hint.innerHTML = ''; drawProg(); };

  const sleep = (ms) => new Promise(r => setTimeout(r, ms));
  $('#run').onclick = async () => {
    if (running) return;
    if (!prog.length) { toast('ブロックを ならべてね'); return; }
    if (prog.some(p => p.c === 'rep' && !p.body.length)) { toast('からっぽの くりかえしが あるよ'); return; }
    running = true; runs++; into = null; drawProg();
    ink.innerHTML = ''; hint.innerHTML = '';
    putRobo(lv.start[0], lv.start[1], lv.start[2], false);
    $('#run').disabled = true;
    const res = rbRun(prog, lv.start);
    for (const s of res.steps) {
      if (!document.body.contains(robo)) return;
      $$('#prog [data-id]').forEach(el => el.classList.toggle('now', el.dataset.id === s.id && !el.classList.contains('rb-repbody') && !el.classList.contains('rb-num')));
      if (s.bump) {
        sfx('ng');
        robo.classList.add('bump');
        const bad = $(`.rb-block[data-id="${s.id}"]`); if (bad) bad.classList.add('bad');
        hint.innerHTML = '💥 ごつん! かみの そとには いけないよ。ひかった ブロックを なおそう';
        await sleep(500); robo.classList.remove('bump');
        break;
      }
      if (s.turn) { deg += s.turn * 90; roboIn.style.transition = ''; roboIn.style.transform = `rotate(${deg}deg)`; sfx('tap'); await sleep(380); continue; }
      const ok = target.has(segKey(s.from, [s.x, s.y]));
      ink.insertAdjacentHTML('beforeend', `<line class="${ok ? '' : 'out'}" x1="${P(s.from[0])}" y1="${P(s.from[1])}" x2="${P(s.x)}" y2="${P(s.y)}"/>`);
      putRobo(s.x, s.y);
      await sleep(400);
    }
    if (!document.body.contains(robo)) return;
    $$('#prog .now').forEach(el => el.classList.remove('now'));
    running = false;
    $('#run').disabled = false;
    if (res.out) return;
    const extra = [...res.segs].filter(k => !target.has(k)).length;
    const left = [...target].filter(k => !res.segs.has(k)).length;
    if (!extra && !left) return clear();
    sfx('ng');
    hint.innerHTML = extra ? `🖍️ おてほんから はみだした せんが ${extra}ほん あるよ（ピンクの せん）` : `✏️ おしい! あと ${left}ほん かこう`;
  };

  function clear() {
    const stars = runs === 1 ? 3 : runs <= 3 ? 2 : 1;
    st.stars[n] = Math.max(st.stars[n] || 0, stars);
    st.level = n + 1;
    const yen = 10 + stars * 5 + (lv.rep ? 5 : 0);
    S.money += yen;
    save();
    addXP(2 + stars);
    celebrate(runs === 1);
    bumpWallet();
    sparkle(robo, 10);
    setTimeout(() => {
      if (!document.body.contains(robo)) return;
      $('.rb-panel').innerHTML = `<div class="bigstars">${[1, 2, 3].map(i => `<i class="${i <= stars ? 'on' : ''}">★</i>`).join('')}</div>
        <h3 class="center">「${lv.name}」かけた!</h3>
        <p class="pay center">おこづかい <b>${yen}円</b></p>
        <p class="muted center">${runs === 1 ? 'いっかいで せいこう! プログラマーだね!' : `${runs}かいめで せいこう。なおして できたね!`}</p>
        ${lv.rep ? `<p class="center rb-note">くりかえしを つかうと、ブロック ${rbCount(prog)}こで かけたよ</p>` : ''}
        <div class="row"><button class="btn ok" id="next">つぎの ステージ</button><button class="btn sub" id="redo">もう いっかい</button></div>`;
      $('.rb-panel').classList.add('done');
      $('#next').onclick = () => screenRobo();
      $('#redo').onclick = () => { st.level = n; save(); screenRobo(); };
    }, 1200);
  }
}
