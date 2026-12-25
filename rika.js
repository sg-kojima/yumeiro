'use strict';
// りかの じっけんしつ（3ねんせい りか「じしゃくの せいしつ」「でんきの とおりみち」）
// よそうしてから たしかめる。てつは じしゃくに つく／きんぞくは でんきを とおす／アルミや どうは でんきは とおすけど じしゃくには つかない。

const OL2 = 'stroke="#7b5a4f" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"';
const RK_ITEMS = [
  { id: 'clip',   name: 'クリップ',         mat: 'てつ',         m: true,  e: true,  svg: `<path d="M20 14 V44 a8 8 0 0 0 16 0 V10 a6 6 0 0 0 -12 0 V40" fill="none" stroke="#8b96a3" stroke-width="4" stroke-linecap="round"/><path d="M20 14 V44 a8 8 0 0 0 16 0 V10 a6 6 0 0 0 -12 0 V40" fill="none" stroke="#dfe6ee" stroke-width="1.4" stroke-linecap="round"/>` },
  { id: 'nail',   name: 'くぎ',             mat: 'てつ',         m: true,  e: true,  svg: `<rect x="17" y="8" width="22" height="7" rx="3" fill="#a3adb8" ${OL2}/><path d="M24 15 H32 V44 L28 54 L24 44 Z" fill="#c4ccd5" ${OL2}/>` },
  { id: 'scis',   name: 'はさみの は',       mat: 'てつ',         m: true,  e: true,  svg: `<path d="M27 30 L46 6 L49 9 L31 33 Z" fill="#dfe6ee" ${OL2}/><path d="M29 30 L10 6 L7 9 L25 33 Z" fill="#c4ccd5" ${OL2}/><circle cx="19" cy="44" r="8" fill="none" stroke="#ff8fb8" stroke-width="5"/><circle cx="37" cy="44" r="8" fill="none" stroke="#ff8fb8" stroke-width="5"/>` },
  { id: 'yen10',  name: '10円玉',           mat: 'どう',         m: false, e: true,  svg: `<circle cx="28" cy="30" r="20" fill="#d9925a" ${OL2}/><circle cx="28" cy="30" r="15" fill="none" stroke="#b7713e" stroke-width="1.6"/><text x="28" y="37" font-size="18" font-weight="bold" fill="#8a4f26" text-anchor="middle">10</text>` },
  { id: 'yen1',   name: '1円玉',            mat: 'アルミニウム', m: false, e: true,  svg: `<circle cx="28" cy="30" r="18" fill="#e9edf2" ${OL2}/><circle cx="28" cy="30" r="13" fill="none" stroke="#b9c2cc" stroke-width="1.6"/><text x="28" y="37" font-size="18" font-weight="bold" fill="#8b96a3" text-anchor="middle">1</text>` },
  { id: 'foil',   name: 'アルミはく',       mat: 'アルミニウム', m: false, e: true,  svg: `<path d="M8 16 L22 10 L30 16 L44 9 L50 22 L44 34 L50 46 L34 50 L24 44 L10 50 L6 36 L12 26 Z" fill="#dfe6ee" ${OL2}/><path d="M16 22 L26 30 L38 22 M20 40 L30 34 L42 42" fill="none" stroke="#fff" stroke-width="2"/>` },
  { id: 'eraser', name: 'けしゴム',         mat: 'ゴム',         m: false, e: false, svg: `<rect x="8" y="20" width="40" height="20" rx="4" fill="#fff" ${OL2}/><rect x="22" y="20" width="26" height="20" fill="#7cc6ff" ${OL2}/><text x="35" y="34" font-size="9" font-weight="bold" fill="#fff" text-anchor="middle">けし</text>` },
  { id: 'chop',   name: 'わりばし',         mat: 'き',           m: false, e: false, svg: `<rect x="14" y="6" width="7" height="46" rx="3" fill="#f2d3a2" ${OL2} transform="rotate(-6 17 29)"/><rect x="30" y="6" width="7" height="46" rx="3" fill="#f2d3a2" ${OL2} transform="rotate(6 33 29)"/>` },
  { id: 'marble', name: 'ビーだま',         mat: 'ガラス',       m: false, e: false, svg: `<circle cx="28" cy="30" r="17" fill="#bfe8ff" fill-opacity=".8" ${OL2}/><path d="M20 30 q8 -10 16 0 q-8 10 -16 0" fill="#ff8fb8" opacity=".8"/><ellipse cx="22" cy="22" rx="5" ry="3" fill="#fff" opacity=".9"/>` },
  { id: 'ruler',  name: 'じょうぎ',         mat: 'プラスチック', m: false, e: false, svg: `<rect x="4" y="22" width="48" height="16" rx="3" fill="#c9f1e0" fill-opacity=".9" ${OL2}/>${[10, 16, 22, 28, 34, 40, 46].map((x, i) => `<path d="M${x} 22 v${i % 2 ? 4 : 7}" stroke="#7b5a4f" stroke-width="1.4"/>`).join('')}` },
  { id: 'note',   name: 'ノート',           mat: 'かみ',         m: false, e: false, svg: `<rect x="12" y="8" width="34" height="44" rx="3" fill="#ffe1ec" ${OL2}/><rect x="18" y="16" width="22" height="9" rx="2" fill="#fff"/><path d="M12 8 V52" stroke="#e06c98" stroke-width="5"/>` },
  { id: 'cup',    name: 'コップ',           mat: 'プラスチック', m: false, e: false, svg: `<path d="M12 12 H44 L40 50 H16 Z" fill="#fff3c9" ${OL2}/><path d="M14 22 H42" stroke="#ffbe4d" stroke-width="3"/>` },
];
const rkItem = (id) => RK_ITEMS.find(i => i.id === id);
const rkItemSVG = (it) => `<svg viewBox="0 0 56 60">${it.svg}</svg>`;

function rikaState() {
  if (!S.rika) S.rika = { seen: {}, rounds: 0 };
  return S.rika;
}

function magnetSVG() {
  return `<svg viewBox="0 0 90 80"><path d="M10 74 V34 a35 30 0 0 1 70 0 V74 H58 V36 a13 12 0 0 0 -26 0 V74 Z" fill="#fffdf8" ${OL2}/>
    <path d="M10 74 V34 a35 30 0 0 1 35 -30 V20 a14 14 0 0 0 -13 16 V74 Z" fill="#ff7a8a" ${OL2}/>
    <path d="M80 74 V34 a35 30 0 0 0 -35 -30 V20 a14 14 0 0 1 13 16 V74 Z" fill="#7cb4ff" ${OL2}/>
    <rect x="10" y="60" width="22" height="14" fill="#e9edf2" ${OL2}/><rect x="58" y="60" width="22" height="14" fill="#e9edf2" ${OL2}/>
    <text x="21" y="54" font-size="13" font-weight="bold" fill="#fff" text-anchor="middle">N</text><text x="69" y="54" font-size="13" font-weight="bold" fill="#fff" text-anchor="middle">S</text></svg>`;
}
function barMagnetSVG(left, flip) {
  // left: ひだりがわの きょく（'N' か 'S'）
  const right = left === 'N' ? 'S' : 'N';
  const col = (p) => p === 'N' ? '#ff7a8a' : '#7cb4ff';
  return `<svg viewBox="0 0 120 40"${flip ? ' class="flip"' : ''}><rect x="3" y="4" width="57" height="32" rx="6" fill="${col(left)}" ${OL2}/><rect x="60" y="4" width="57" height="32" rx="6" fill="${col(right)}" ${OL2}/>
    <text x="31" y="27" font-size="18" font-weight="bold" fill="#fff" text-anchor="middle">${left}</text><text x="89" y="27" font-size="18" font-weight="bold" fill="#fff" text-anchor="middle">${right}</text></svg>`;
}
function circuitSVG(on) {
  return `<svg viewBox="0 0 300 190" class="rk-circuit ${on ? 'on' : ''}">
    <path d="M76 150 H40 V40 H120 M180 40 H260 V150 H235" fill="none" stroke="#e06c4a" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M156 150 H185" fill="none" stroke="#4a8ad6" stroke-width="5" stroke-linecap="round"/>
    <circle class="rk-glow" cx="150" cy="40" r="44" fill="#fff59a"/>
    <path class="rk-glass" d="M136 52 a18 18 0 1 1 28 0 V62 H136 Z" fill="${on ? '#fff36a' : '#f4fbff'}" ${OL2}/>
    <path d="M142 48 l4 -10 l4 8 l4 -8 l4 10" fill="none" stroke="${on ? '#ff9d3b' : '#b9c2cc'}" stroke-width="2"/>
    <rect x="134" y="62" width="32" height="14" rx="3" fill="#c4ccd5" ${OL2}/>
    <path d="M120 40 H134 M166 40 H180" stroke="#e06c4a" stroke-width="5"/>
    <rect x="76" y="134" width="74" height="32" rx="6" fill="#8fd47c" ${OL2}/><rect x="76" y="134" width="14" height="32" rx="4" fill="#4a3b47"/>
    <rect x="150" y="143" width="6" height="14" rx="2" fill="#c4ccd5" ${OL2}/>
    <text x="120" y="155" font-size="10" font-weight="bold" fill="#fff" text-anchor="middle">かんでんち</text>
    <circle cx="185" cy="150" r="4.5" fill="#fff" stroke="#7b5a4f" stroke-width="2"/><circle cx="235" cy="150" r="4.5" fill="#fff" stroke="#7b5a4f" stroke-width="2"/>
  </svg>`;
}

function screenRika(msg) {
  setArea('park');
  const st = rikaState();
  const seenN = Object.keys(st.seen).length;
  $('#app').innerHTML = `
    <div class="screen park rikascreen">
      <header class="bar">
        <button class="iconbtn" id="back" aria-label="こうえんへ">↩️</button>
        <h2>りかの じっけんしつ</h2>
        ${walletHTML()}
      </header>
      <div class="layout">
        <section class="interior rk-lab">
          <div class="rk-shelf">${magnetSVG()}<span class="rk-flask">⚗️</span><span class="rk-bulb">💡</span></div>
          <div class="pk-me bounce rk-me">${charSVG(S.partner, 'happy', S.wear)}</div>
          <div class="bubble rk-bubble">${msg || 'まず よそう してから、じっけんで たしかめよう!'}</div>
        </section>
        <section class="menu">
          <button class="gamecard rk-gc" id="m-mag"><span class="gc-ic rk-ic">${magnetSVG()}</span><span><b>じしゃくに つく?</b><small>じしゃくに つく ものを みつけよう</small></span></button>
          <button class="gamecard rk-gc" id="m-ele"><span class="gc-ic rk-ic">💡</span><span><b>あかりが つく?</b><small>でんきを とおす ものは どれ?</small></span></button>
          <button class="gamecard rk-gc" id="m-ns"><span class="gc-ic rk-ic">${barMagnetSVG('N')}</span><span><b>N と S</b><small>じしゃくどうしを ちかづけると?</small></span></button>
          <button class="gamecard rk-gc" id="m-note"><span class="gc-ic rk-ic">📓</span><span><b>りかノート</b><small>わかった こと（${seenN} / ${RK_ITEMS.length}）</small></span></button>
        </section>
      </div>
    </div>`;
  $('#back').onclick = () => screenPark();
  $('#m-mag').onclick = () => { sfx('tap'); rikaQuiz('m'); };
  $('#m-ele').onclick = () => { sfx('tap'); rikaQuiz('e'); };
  $('#m-ns').onclick = () => { sfx('tap'); rikaNS(); };
  $('#m-note').onclick = () => { sfx('tap'); rikaNote(); };
}

function rikaFrame(title) {
  $('#app').innerHTML = `
    <div class="screen park rikascreen">
      <header class="bar">
        <button class="iconbtn" id="back" aria-label="じっけんしつへ">↩️</button>
        <h2>${title}</h2>
        ${walletHTML()}
      </header>
      <div class="layout">
        <section class="interior rk-stage" id="scene"></section>
        <section class="panel" id="q"></section>
      </div>
    </div>`;
  $('#back').onclick = () => screenRika();
}

function rikaEnd(score, total, kind) {
  const st = rikaState();
  st.rounds++;
  const yen = 5 + score * 3;
  S.money += yen;
  save();
  addXP(1 + score);
  bumpWallet();
  const rule = {
    m: '🧲 てつで できた ものは じしゃくに つく。<br>アルミや どうは きんぞくだけど じしゃくには つかない。',
    e: '💡 きんぞくは でんきを とおす。<br>き・ゴム・ガラス・プラスチック・かみは とおさない。',
    ns: '🧲 ちがう きょく（N と S）は ひきあう。<br>おなじ きょく（N と N、S と S）は しりぞけあう。',
  }[kind];
  $('#q').innerHTML = `<div class="qcard done">
    <div class="bigstars">${[1, 2, 3].map(i => `<i class="${score >= total * i / 3 ? 'on' : ''}">★</i>`).join('')}</div>
    <h3 class="center">${total}もん ちゅう ${score}もん せいかい!</h3>
    <p class="rk-rule">${rule}</p>
    <p class="pay center">おこづかい <b>${yen}円</b></p>
    <div class="row"><button class="btn ok" id="again">もう いっかい</button><button class="btn sub" id="toLab">じっけんしつへ</button></div></div>`;
  $('#again').onclick = () => (kind === 'ns' ? rikaNS() : rikaQuiz(kind));
  $('#toLab').onclick = () => screenRika('たくさん わかったね!');
}

// じしゃく（m）・でんき（e）: よそう → じっけん → けっか
function rikaQuiz(kind) {
  const st = rikaState();
  const isM = kind === 'm';
  rikaFrame(isM ? 'じしゃくに つく?' : 'あかりが つく?');
  // アルミと どうは かならず でる（まちがえやすい ところ）
  const must = shuffle(['foil', 'yen10', 'yen1']).slice(0, 2);
  const yes = shuffle(RK_ITEMS.filter(i => (isM ? i.m : i.e) && !must.includes(i.id))).slice(0, isM ? 2 : 1);
  const no = shuffle(RK_ITEMS.filter(i => !i.m && !i.e)).slice(0, 2);
  const qs = shuffle([...must.map(rkItem), ...yes, ...no]);
  let idx = 0, score = 0;

  const ask = () => {
    if (idx >= qs.length) return rikaEnd(score, qs.length, kind);
    const it = qs[idx];
    const ans = isM ? it.m : it.e;
    $('#scene').innerHTML = isM
      ? `<div class="rk-magbench"><div class="rk-magnet" id="mag">${magnetSVG()}</div><div class="rk-item" id="item">${rkItemSVG(it)}</div></div>`
      : `<div class="rk-elebench">${circuitSVG(false)}<div class="rk-item rk-gap" id="item">${rkItemSVG(it)}</div></div>`;
    $('#q').innerHTML = `<div class="qcard">
      <div class="qhead"><span class="qtitle">よそう ${idx + 1} / ${qs.length}</span></div>
      <p class="qtext"><b>${it.name}</b>（${it.mat}）は<br>${isM ? 'じしゃくに つくかな?' : 'はさむと あかりが つくかな?'}</p>
      <div class="choices"><button class="choice" data-a="1">つく</button><button class="choice" data-a="0">つかない</button></div>
      <div class="qhint" id="hint"></div></div>`;
    speak(`${it.name}は ${isM ? 'じしゃくに つくかな' : 'あかりが つくかな'}`);
    $$('.choice').forEach(b => b.onclick = async () => {
      $$('.choice').forEach(c => { c.disabled = true; c.classList.toggle('wrong', c !== b); });
      const guess = b.dataset.a === '1';
      $('#hint').innerHTML = '🔬 じっけん してみよう…';
      // じっけん
      if (isM) {
        $('#mag').classList.add('near');
        await new Promise(r => setTimeout(r, 650));
        if (ans) { $('#item').classList.add('stick'); sfx('coin'); } else { $('#item').classList.add('nope'); }
      } else {
        $('#item').classList.add('in');
        await new Promise(r => setTimeout(r, 650));
        if (ans) { $('.rk-circuit').classList.add('on'); $('.rk-glass').setAttribute('fill', '#fff36a'); sfx('coin'); }
      }
      await new Promise(r => setTimeout(r, 500));
      if (!$('#hint')) return;
      const ok = guess === ans;
      record('rika', ok);
      const seen = st.seen[it.id] || (st.seen[it.id] = {});
      seen[kind] = true;
      save();
      if (ok) { score++; sfx('ok'); $('.qcard').classList.add('correct'); }
      else { sfx('ng'); $('.qcard').classList.add('shake'); }
      const why = isM
        ? (ans ? `${it.name}は <b>てつ</b>で できているから つくよ。` : it.mat === 'どう' || it.mat === 'アルミニウム' ? `${it.name}は <b>${it.mat}</b>。きんぞく だけど、てつじゃ ないから つかないよ!` : `${it.name}は <b>${it.mat}</b>で できているから つかないよ。`)
        : (ans ? `${it.name}は <b>${it.mat}</b>。きんぞくは でんきを とおすよ。${it.m ? '' : '（じしゃくには つかないけど、でんきは とおす!）'}` : `${it.name}は <b>${it.mat}</b>。きんぞくじゃ ないから でんきを とおさないよ。`);
      $('#hint').innerHTML = `<div class="rk-why"><b class="rk-res">${ok ? '⭕ よそう どおり!' : '🤔 よそうと ちがったね。'}</b><span>${why}</span></div>`;
      $('.qcard').insertAdjacentHTML('beforeend', `<div class="row"><button class="btn ok" id="nx">つぎへ</button></div>`);
      $('#nx').onclick = () => { idx++; ask(); };
    });
  };
  ask();
}

// N と S
function rikaNS() {
  rikaFrame('N と S');
  const qs = shuffle([['N', 'S'], ['S', 'N'], ['N', 'N'], ['S', 'S'], [pick(['N', 'S']), pick(['N', 'S'])]]);
  qs.push(['mid']);
  let idx = 0, score = 0;
  const ask = () => {
    if (idx >= qs.length) return rikaEnd(score, qs.length, 'ns');
    const q = qs[idx];
    if (q[0] === 'mid') return askMid();
    const [a, b] = q; // a: ひだりの じしゃくの みぎはし、b: みぎの じしゃくの ひだりはし
    const pull = a !== b;
    const leftOf = a === 'N' ? 'S' : 'N';
    $('#scene').innerHTML = `<div class="rk-nsbench"><div class="rk-bar l" id="bl">${barMagnetSVG(leftOf)}</div><div class="rk-bar r" id="br">${barMagnetSVG(b)}</div></div>`;
    $('#q').innerHTML = `<div class="qcard">
      <div class="qhead"><span class="qtitle">よそう ${idx + 1} / ${qs.length}</span></div>
      <p class="qtext"><b class="rk-p ${a}">${a}</b> と <b class="rk-p ${b}">${b}</b> を ちかづけると?</p>
      <div class="choices"><button class="choice" data-a="1">くっつく</button><button class="choice" data-a="0">はなれる</button></div>
      <div class="qhint" id="hint"></div></div>`;
    $$('.choice').forEach(btn => btn.onclick = async () => {
      $$('.choice').forEach(c => { c.disabled = true; c.classList.toggle('wrong', c !== btn); });
      $('.rk-nsbench').classList.add(pull ? 'pull' : 'push');
      if (pull) setTimeout(() => sfx('coin'), 450);
      await new Promise(r => setTimeout(r, 900));
      if (!$('#hint')) return;
      const ok = (btn.dataset.a === '1') === pull;
      record('rika', ok);
      if (ok) { score++; sfx('ok'); $('.qcard').classList.add('correct'); } else { sfx('ng'); $('.qcard').classList.add('shake'); }
      $('#hint').innerHTML = `<div class="rk-why"><b class="rk-res">${ok ? '⭕ せいかい!' : '🤔 ざんねん。'}</b><span>${pull ? 'ちがう きょく どうしは <b>ひきあう</b>（くっつく）よ。' : 'おなじ きょく どうしは <b>しりぞけあう</b>（はなれる）よ。'}</span></div>`;
      $('.qcard').insertAdjacentHTML('beforeend', `<div class="row"><button class="btn ok" id="nx">つぎへ</button></div>`);
      $('#nx').onclick = () => { idx++; ask(); };
    });
  };
  const askMid = () => {
    $('#scene').innerHTML = `<div class="rk-nsbench mid"><div class="rk-bar c">${barMagnetSVG('N')}</div><div class="rk-clips">${Array.from({ length: 7 }, (_, i) => `<i style="--i:${i}">${rkItemSVG(rkItem('clip'))}</i>`).join('')}</div></div>`;
    $('#q').innerHTML = `<div class="qcard">
      <div class="qhead"><span class="qtitle">よそう ${idx + 1} / ${qs.length}</span></div>
      <p class="qtext">ぼうじしゃくを クリップの なかに いれたよ。<br>クリップが いちばん たくさん つくのは どこ?</p>
      <div class="choices"><button class="choice" data-a="1">りょうはし</button><button class="choice" data-a="0">まんなか</button></div>
      <div class="qhint" id="hint"></div></div>`;
    $$('.choice').forEach(btn => btn.onclick = async () => {
      $$('.choice').forEach(c => { c.disabled = true; c.classList.toggle('wrong', c !== btn); });
      $('.rk-nsbench').classList.add('lift');
      sfx('coin');
      await new Promise(r => setTimeout(r, 1000));
      if (!$('#hint')) return;
      const ok = btn.dataset.a === '1';
      record('rika', ok);
      if (ok) { score++; sfx('ok'); $('.qcard').classList.add('correct'); } else { sfx('ng'); $('.qcard').classList.add('shake'); }
      $('#hint').innerHTML = `<div class="rk-why"><b class="rk-res">${ok ? '⭕ せいかい!' : '🤔 ざんねん。'}</b><span>じしゃくの はしの <b>きょく（N・S）</b>が いちばん つよく ひきつけるよ。</span></div>`;
      $('.qcard').insertAdjacentHTML('beforeend', `<div class="row"><button class="btn ok" id="nx">けっかを みる</button></div>`);
      $('#nx').onclick = () => { idx++; ask(); };
    });
  };
  ask();
}

// りかノート: しらべた ものの ひょう
function rikaNote() {
  const st = rikaState();
  rikaFrame('りかノート');
  $('#scene').innerHTML = `<div class="rk-notebook">
    <table class="rk-table"><thead><tr><th></th><th>もの</th><th>🧲 じしゃく</th><th>💡 でんき</th></tr></thead><tbody>
    ${RK_ITEMS.map(it => { const s = st.seen[it.id] || {}; return `<tr><td class="rk-ti">${rkItemSVG(it)}</td><td>${it.name}<small>${s.m || s.e ? it.mat : '？'}</small></td>
      <td>${s.m ? (it.m ? '<b class="y">つく</b>' : '<b class="n">つかない</b>') : '<span class="muted">？</span>'}</td>
      <td>${s.e ? (it.e ? '<b class="y">とおす</b>' : '<b class="n">とおさない</b>') : '<span class="muted">？</span>'}</td></tr>`; }).join('')}
    </tbody></table></div>`;
  const all = (k) => RK_ITEMS.every(it => (st.seen[it.id] || {})[k]);
  $('#q').innerHTML = `<div class="qcard">
    <div class="qhead"><span class="qtitle">わかった こと</span></div>
    <p class="rk-rule">${all('m') ? '🧲 <b>てつ</b>で できた ものだけが じしゃくに つく。' : '🧲 「じしゃくに つく?」で ぜんぶ しらべると わかるよ'}</p>
    <p class="rk-rule">${all('e') ? '💡 <b>きんぞく</b>（てつ・どう・アルミニウム）は でんきを とおす。' : '💡 「あかりが つく?」で ぜんぶ しらべると わかるよ'}</p>
    ${all('m') && all('e') ? '<p class="rk-rule">✨ アルミと どうは、でんきは とおすけど じしゃくには つかない!</p>' : ''}
    <p class="muted center">？の ところは まだ しらべて いないよ</p></div>`;
}
