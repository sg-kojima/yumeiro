'use strict';
// ゆきなと モフの ひみつきち: むすめさんが かんがえた あたらしい フィールド（2026-12）。
// ねこの ゆきな（ブルーベリーと あじさいが すき）と モフ（さくらんぼと ラベンダーと ゆきなが すき）。
// さくらんぼ＆ブルーベリーの のうえん（木を うえる・とる・うる）／ハートの クッキング（ジャム・ラブパフェ・はちみつ）／
// おひさま キャッチ／ふたりの おうち（ゆきなのへや・モフのへや・ふたりのへや、カーテンを しめると ハート）。

const HL = 'stroke="#5b4040" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"';
const hkInner = (svg) => svg.replace(/<\/?svg[^>]*>/g, '');

/* ---------- データ ---------- */
const HK_CHARS = {
  yukina: { name: 'ゆきな', likes: 'ブルーベリーが だいすきで、あじさいも すき♡' },
  mofu:   { name: 'モフ',   likes: 'さくらんぼが だいすきで、ラベンダーも すき。ゆきなと いっしょに いるのも だいすき♡' },
};
const HK_GOODS = {
  cherry:    { name: 'さくらんぼ',   unit: 'こ',  price: 10 },
  blueberry: { name: 'ブルーベリー', unit: 'こ',  price: 5 },
  lavender:  { name: 'ラベンダー',   unit: 'ほん' },
};
// のうえんの 木: いちど うえると、とっても また みが なる
const HK_TREES = {
  cherry:    { name: 'さくらんぼの 木',   secs: 80, yield: 3, good: 'cherry', cost: 50 },
  blueberry: { name: 'ブルーベリーの 木', secs: 50, yield: 5, good: 'blueberry', cost: 50 },
  lavender:  { name: 'ラベンダー',        secs: 40, yield: 2, good: 'lavender', cost: 30 },
};
const HK_RECIPES = [
  { id: 'bluejam',    name: 'ブルーベリージャム', need: { blueberry: 5 },           make: 2, color: '#6a6fd0' },
  { id: 'loveparfait', name: 'ラブパフェ',         need: { blueberry: 3, cherry: 3 }, make: 1, color: '#c99ae6' },
  { id: 'cherryjam',  name: 'さくらんぼジャム',   need: { cherry: 5 },              make: 2, color: '#e8476f' },
  { id: 'honey',      name: 'はちみつ',           need: { lavender: 2 },            make: 2, color: '#ffc63a' },
];
const HK_ROOMS = {
  yukina: { name: 'ゆきなの へや', cost: 90 },
  mofu:   { name: 'モフの へや',   cost: 100 },
  futari: { name: 'ふたりの へや', cost: 130 },
};

function hkState() {
  if (!S.himitsu) {
    // はじめは すぐ とれる 木を 3つ よういしておく
    const old = Date.now() - 999999;
    S.himitsu = { inv: {}, trees: [{ c: 'cherry', at: old }, { c: 'blueberry', at: old }, { c: 'lavender', at: old }, null, null, null], rooms: {}, best: 0, visits: 0 };
  }
  return S.himitsu;
}
const hkHave = (k) => hkState().inv[k] || 0;
function hkAdd(k, n) { const v = hkState().inv; v[k] = Math.max(0, (v[k] || 0) + n); save(); }

/* ---------- え（SVG） ---------- */
// ゆきな（あおい みみの しろねこ）と モフ（ふわふわの しろい こ）。viewBox 0 0 120 124
// ふわふわ ぬいぐるみ ふうの ふち: てんを なめらかに つないで、ふちを すこし もこもこ させる
function hkWobble(pts, amp = 1.3, seed = 1) {
  const n = pts.length, out = [];
  const P = (i) => pts[(i + n) % n];
  for (let i = 0; i < n; i++) {
    const p0 = P(i - 1), p1 = P(i), p2 = P(i + 1), p3 = P(i + 2);
    for (let k = 0; k < 8; k++) {
      const t = k / 8, t2 = t * t, t3 = t2 * t;
      const f = (a, b, c, d) => 0.5 * (2 * b + (-a + c) * t + (2 * a - 5 * b + 4 * c - d) * t2 + (-a + 3 * b - 3 * c + d) * t3);
      out.push([f(p0[0], p1[0], p2[0], p3[0]), f(p0[1], p1[1], p2[1], p3[1])]);
    }
  }
  const m = out.length;
  const j = out.map((q, i) => {
    const a = out[(i - 1 + m) % m], b = out[(i + 1) % m];
    let nx = b[1] - a[1], ny = a[0] - b[0];
    const l = Math.hypot(nx, ny) || 1;
    const w = amp * Math.sin(i * 2.4 + seed);
    return [q[0] + nx / l * w, q[1] + ny / l * w];
  });
  let d = `M${((j[0][0] + j[1][0]) / 2).toFixed(1)} ${((j[0][1] + j[1][1]) / 2).toFixed(1)}`;
  for (let i = 1; i <= m; i++) {
    const c = j[i % m], nx = j[(i + 1) % m];
    d += ` Q${c[0].toFixed(1)} ${c[1].toFixed(1)} ${((c[0] + nx[0]) / 2).toFixed(1)} ${((c[1] + nx[1]) / 2).toFixed(1)}`;
  }
  return d + 'Z';
}
const HK_SHAPE = {
  // ゆきな: ねこみみが りんかくに つながった ましゅまろ がた
  yukina: [[26, 46], [24, 32], [27, 22], [34, 22], [44, 31], [60, 29], [76, 31], [86, 22], [93, 22], [96, 32], [94, 46], [100, 58], [101, 72], [98, 82], [104, 88], [100, 95], [94, 94], [94, 104], [88, 112], [76, 115], [60, 115], [44, 115], [32, 112], [26, 104], [26, 94], [20, 95], [16, 88], [22, 82], [19, 72], [20, 58]],
  yukinaEarL: [[28, 42], [27, 30], [30, 25], [36, 26], [41, 32], [34, 38]],
  yukinaEarR: [[92, 42], [93, 30], [90, 25], [84, 26], [79, 32], [86, 38]],
  // モフ: よこに ひらいた みみ と たてみみ・したぶくれ
  mofu: [[32, 56], [20, 51], [11, 44], [11, 36], [19, 34], [30, 37], [42, 40], [52, 35], [62, 34], [72, 35], [79, 26], [86, 17], [94, 16], [96, 26], [92, 42], [96, 52], [102, 64], [104, 78], [102, 88], [108, 92], [105, 100], [99, 99], [97, 107], [91, 112], [92, 119], [83, 118], [76, 115], [60, 115], [44, 115], [37, 118], [28, 119], [29, 112], [23, 107], [21, 99], [15, 100], [12, 92], [18, 88], [16, 78], [18, 64], [25, 58]],
};
function hkCharSVG(id, mood = 'normal') {
  const happy = mood === 'happy';
  const LN = 'stroke="#8b736b" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"';
  const eye = (x, y) => `<ellipse cx="${x}" cy="${y}" rx="3.3" ry="4.3" fill="#3b56a8"/><circle cx="${x + 1}" cy="${y - 1.6}" r="1.2" fill="#fff"/>`;
  const smile = (x, y) => `<path d="M${x - 3.5} ${y + 1} q3.5 -5 7 0" stroke="#3b56a8" stroke-width="2.2" fill="none" stroke-linecap="round"/>`;
  const mouth = (x, y) => `<path d="M${x - 5} ${y} q2.5 3.4 5 0 q2.5 3.4 5 0" stroke="#8b5a5a" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  const blush = (x, y) => `<ellipse cx="${x}" cy="${y}" rx="8.5" ry="5.4" fill="#ffb3c7" opacity=".55"/>`;
  const shadow = `<ellipse cx="60" cy="120" rx="34" ry="4.5" fill="rgba(120,100,140,.12)"/>`;
  if (id === 'yukina') {
    const body = hkWobble(HK_SHAPE.yukina, .5, 1);
    return `<svg class="charsvg" viewBox="0 0 120 124">${shadow}
      <defs><clipPath id="hkcy"><path d="${body}"/></clipPath><radialGradient id="hkgy" cx=".4" cy=".35" r=".75"><stop offset=".6" stop-color="#fff"/><stop offset="1" stop-color="#eef3fb"/></radialGradient></defs>
      <path d="${body}" fill="url(#hkgy)"/>
      <g clip-path="url(#hkcy)" fill="#a9d3f8"><path d="${hkWobble(HK_SHAPE.yukinaEarL, .9, 2)}"/><path d="${hkWobble(HK_SHAPE.yukinaEarR, .9, 3)}"/>
        <ellipse cx="22" cy="80" rx="10" ry="8" opacity=".85"/><ellipse cx="98" cy="72" rx="9" ry="7" opacity=".85"/><ellipse cx="60" cy="96" rx="13" ry="9" opacity=".8"/></g>
      <path d="${body}" fill="none" ${LN}/>
      ${happy ? smile(46, 67) + smile(74, 67) : eye(46, 67) + eye(74, 67)}
      ${blush(35, 77)}${blush(85, 77)}${mouth(60, 74)}
    </svg>`;
  }
  const body = hkWobble(HK_SHAPE.mofu, .5, 4);
  return `<svg class="charsvg" viewBox="0 0 120 124">${shadow}
    <defs><radialGradient id="hkgm" cx=".45" cy=".4" r=".75"><stop offset=".6" stop-color="#fffdfa"/><stop offset="1" stop-color="#f6eef0"/></radialGradient></defs>
    <path d="${body}" fill="url(#hkgm)"/>
    <path d="M19 40 q7 1 13 4" stroke="#ffc2d4" stroke-width="4.5" fill="none" stroke-linecap="round"/>
    <path d="M90 22 q-1 7 -4 14" stroke="#ffc2d4" stroke-width="4.5" fill="none" stroke-linecap="round"/>
    <path d="${body}" fill="none" ${LN}/>
    ${happy ? smile(46, 69) + smile(76, 69) : `<path d="M43 65 l6 3.4 l-6 3.4" stroke="#3b56a8" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>` + eye(76, 68)}
    ${blush(35, 79)}${blush(87, 79)}${mouth(61, 76)}
  </svg>`;
}
// もこもこの ふち（だえんの まわりに ちいさな まるい でっぱり）
function hkFluff(cx, cy, rx, ry, n, b) {
  const pt = (a, k) => [cx + Math.cos(a) * (rx + k), cy + Math.sin(a) * (ry + k)];
  let d = '';
  for (let i = 0; i < n; i++) {
    const a0 = (i / n) * Math.PI * 2, a1 = ((i + 1) / n) * Math.PI * 2, am = (a0 + a1) / 2;
    const p0 = pt(a0, 0), p1 = pt(a1, 0), c = pt(am, b * 2.2);
    d += (i ? '' : `M${p0[0].toFixed(1)} ${p0[1].toFixed(1)} `) + `Q${c[0].toFixed(1)} ${c[1].toFixed(1)} ${p1[0].toFixed(1)} ${p1[1].toFixed(1)} `;
  }
  return d + 'Z';
}
const hkG = (svg, x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})">${hkInner(svg)}</g>`;

function hkGoodSVG(k) {
  return `<svg viewBox="0 0 48 48">${{
    cherry: ICONS.cherry,
    blueberry: ICONS.blueberry,
    lavender: `<path d="M24 44 V14" stroke="#6cb85a" stroke-width="3" stroke-linecap="round"/><path d="M24 34 q-8 -2 -10 -8 M24 30 q8 -2 10 -8" stroke="#6cb85a" stroke-width="2.4" fill="none" stroke-linecap="round"/>
      ${[[24, 6], [20, 11], [28, 11], [21, 17], [27, 17], [22, 23], [26, 23]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="3.6" ry="4.4" fill="#b48ef0" stroke="#5b4040" stroke-width="1.5"/>`).join('')}${ihi(20, 10, 1.4, 1.2)}`,
  }[k]}</svg>`;
}
const hkGoodIc = (k) => `<span class="ic">${hkGoodSVG(k)}</span>`;

// できる もの（おうちで パートナーが たべられる）
const hkJar = (body, lid, label, extra = '') => `<path d="M12 18 h24 q4 0 4 5 v15 q0 6 -6 6 H14 q-6 0 -6 -6 V23 q0 -5 4 -5z" fill="${body}" ${IL}/>
  <rect x="10" y="9" width="28" height="10" rx="3" fill="${lid}" ${IL}/><path d="M14 9 v10 M20 9 v10 M26 9 v10 M32 9 v10" stroke="#fff" stroke-width="2" opacity=".7"/>
  <rect x="13" y="26" width="22" height="12" rx="3" fill="#fff" ${IL}/><text x="24" y="35" font-size="7" font-weight="bold" text-anchor="middle" fill="#5b4040">${label}</text>${extra}${ihi(13, 24, 1.6, 3)}`;
ICONS.bluejam = hkJar('#6a6fd0', '#9ad0ff', 'ジャム');
ICONS.cherryjam = hkJar('#e8476f', '#ffc0d6', 'ジャム', `<path d="M24 8 c-4 -5 -10 -1 -6 3 l6 5 l6 -5 c4 -4 -2 -8 -6 -3z" fill="#ff7aa5" ${IL}/>`);
ICONS.honey = hkJar('#ffc63a', '#e89a3a', 'はちみつ');
ICONS.loveparfait = `<path d="M10 12 h28 l-6 22 h-16 z" fill="#fff" ${IL}/><path d="M12 18 h24 l-2 6 H14 z" fill="#ffc0d6"/><path d="M14 24 h20 l-2 6 H16 z" fill="#b6b9f2"/>
  <path d="M24 34 v6 M16 42 h16" ${IL}/>
  <path d="M8 13 q4 -8 10 -4 q4 -6 10 -2 q6 -4 10 2 q4 0 2 4z" fill="#fff" ${IL}/>
  <circle cx="18" cy="8" r="3.4" fill="#5d63c9" stroke="#5b4040" stroke-width="1.4"/><circle cx="30" cy="9" r="3.6" fill="#e8476f" stroke="#5b4040" stroke-width="1.4"/><path d="M30 6 q2 -5 6 -6" stroke="#4f9e3a" stroke-width="1.6" fill="none"/>
  <path d="M38 4 v8" stroke="#5b4040" stroke-width="1.6"/><path d="M38 4 c-3 -4 -8 0 -4 3 l4 3 l4 -3 c4 -3 -1 -7 -4 -3z" fill="#ff7aa5" stroke="#5b4040" stroke-width="1.4"/>`;
ICONS.hkheart = `<path d="M24 41 C8 30 5 20 9 13 c4 -7 13 -6 15 1 c2 -7 11 -8 15 -1 c4 7 1 17 -15 28z" fill="#8ec5f2" ${IL}/><path d="M24 41 C30 37 35 33 37 28" stroke="#b48ef0" stroke-width="5" fill="none" stroke-linecap="round"/>${ihi(15, 17, 3, 2.4)}`;
const hkIc = (name) => `<span class="ic">${iconSVG(name)}</span>`;
HK_RECIPES.forEach(r => {
  if (!ITEMS.find(i => i.id === r.id)) ITEMS.push({ id: r.id, cat: 'food', name: r.name, icon: hkIc(r.id), price: 0, hidden: true });
});
Object.assign(FOOD_POWER, { bluejam: 20, cherryjam: 20, honey: 20, loveparfait: 40 });

// タウンの いりぐち（くもの かんばんに ゆきなと モフ、ビーズの かざり）
function himitsuGateSVG() {
  const beads = (x, n, c1, c2) => Array.from({ length: n }, (_, i) => `<ellipse cx="${x + Math.sin(i * .9) * 2}" cy="${86 + i * 9}" rx="3.4" ry="4.2" fill="${i % 2 ? c1 : c2}" stroke="#7b5a4f" stroke-width="1.2"/>`).join('');
  return `<svg viewBox="0 0 200 170">
    <ellipse cx="100" cy="162" rx="84" ry="7" fill="rgba(60,110,60,.16)"/>
    <path d="M70 162 L84 122 H116 L130 162 Z" fill="#f4e2c0" stroke="#7b5a4f" stroke-width="2.2" stroke-linejoin="round"/>
    <path d="M30 84 Q24 120 34 156 M170 84 Q176 120 166 156" stroke="#c99a6b" stroke-width="5" fill="none" stroke-linecap="round"/>
    ${beads(30, 8, '#8ec5f2', '#b48ef0')}${beads(170, 8, '#b48ef0', '#8ec5f2')}
    ${hkG(hkCharSVG('yukina'), 46, 6, .44)}${hkG(hkCharSVG('mofu', 'happy'), 102, 4, .44)}
    <g transform="translate(92 0)"><path d="M8 17 C-2 10 -3 4 0 1 c3 -3 7 -2 8 2 c1 -4 5 -5 8 -2 c3 3 2 9 -8 16z" fill="#7d86e0" stroke="#7b5a4f" stroke-width="1.6"/></g>
    <path d="M24 66 q-14 -2 -12 14 q-8 12 8 18 q4 10 20 6 q14 10 30 2 q16 8 30 0 q16 8 30 -2 q16 4 20 -6 q16 -6 8 -18 q2 -16 -12 -14 q-4 -14 -22 -10 q-14 -10 -30 -2 q-16 -8 -30 2 q-18 -4 -22 10z" fill="#fff" stroke="#7b5a4f" stroke-width="2.4" stroke-linejoin="round"/>
    <text x="100" y="80" font-size="13" font-weight="bold" text-anchor="middle" fill="#5d63c9">ゆきなと モフの</text>
    <text x="100" y="98" font-size="15" font-weight="bold" text-anchor="middle" fill="#9a5fd6">ひみつきち</text>
  </svg>`;
}

/* ---------- がめん: ひみつきち（マップ） ---------- */
const HK_SPOTS = {
  farm:  { name: 'さくらんぼ＆ブルーベリーの のうえん', short: 'のうえん', land: [19, 50], port: [27, 31] },
  cook:  { name: 'ハートの クッキング',  land: [50, 42], port: [73, 31] },
  sun:   { name: 'おひさま キャッチ',    land: [81, 50], port: [27, 62] },
  house: { name: 'ふたりの おうち',      land: [50, 95], port: [73, 62] },
};

function hkSpotSVG(id) {
  const L = HL;
  switch (id) {
    case 'farm': return `<svg viewBox="0 0 120 90">
      <path d="M6 66 Q60 54 114 66 L110 88 H10 Z" fill="#b6e3a0" ${L}/>
      <rect x="26" y="44" width="7" height="30" rx="2" fill="#a8784e" ${L}/><circle cx="30" cy="34" r="20" fill="#7cc46a" ${L}/><circle cx="22" cy="28" r="6" fill="#a2dc8e"/>
      ${[[22, 40], [34, 44], [38, 30], [24, 50]].map(([x, y]) => `<path d="M${x} ${y} q3 -8 7 -10 M${x + 8} ${y + 1} q-1 -8 -1 -11" stroke="#4f7a2f" stroke-width="1.4" fill="none"/><circle cx="${x}" cy="${y}" r="3.6" fill="#e8476f" stroke="#5b4040" stroke-width="1.3"/><circle cx="${x + 8}" cy="${y + 1}" r="3.6" fill="#e8476f" stroke="#5b4040" stroke-width="1.3"/>`).join('')}
      <rect x="83" y="50" width="6" height="24" rx="2" fill="#a8784e" ${L}/><circle cx="86" cy="40" r="18" fill="#6cb85a" ${L}/><circle cx="80" cy="34" r="5" fill="#8fd47c"/>
      ${[[78, 42], [86, 36], [94, 44], [84, 50], [92, 32], [76, 32]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.2" fill="#5d63c9" stroke="#5b4040" stroke-width="1.2"/><circle cx="${x - 1}" cy="${y - 1}" r="1" fill="#b6b9f2"/>`).join('')}
      ${[48, 56, 64].map((x, i) => `<path d="M${x} 80 V${66 - i % 2 * 4}" stroke="#6cb85a" stroke-width="2"/>${[0, 1, 2].map(j => `<ellipse cx="${x}" cy="${62 - i % 2 * 4 + j * 4}" rx="2.4" ry="3" fill="#b48ef0"/>`).join('')}`).join('')}
      <rect x="40" y="8" width="44" height="16" rx="5" fill="#fff" ${L}/><text x="62" y="20" font-size="10" font-weight="bold" text-anchor="middle" fill="#5d63c9">のうえん</text>
    </svg>`;
    case 'cook': return `<svg viewBox="0 0 120 90">
      <rect x="20" y="30" width="80" height="56" rx="4" fill="#fffaf0" ${L}/>
      <path d="M14 14 h92 v18 H14 Z" fill="#8ec5f2" ${L}/>
      ${[0, 1, 2, 3, 4, 5].map(i => `<rect x="${14 + i * 15.3 + 7.6}" y="14" width="7.6" height="18" fill="#f58fb3"/>`).join('')}
      <path d="M14 14 h92 v18 H14 Z" fill="none" ${L}/>
      <rect x="26" y="16" width="68" height="14" rx="7" fill="#fff" ${L}/><text x="64" y="27" font-size="9" font-weight="bold" text-anchor="middle" fill="#d4558a">クッキング</text>
      <path d="M36 23 c-2 -3 -6 -1 -4 1.5 l4 3.5 l4 -3.5 c2 -2.5 -2 -4.5 -4 -1.5z" fill="#ff7aa5"/>
      <rect x="48" y="50" width="24" height="36" rx="3" fill="#fff" ${L}/><circle cx="67" cy="69" r="1.8" fill="#5b4040"/>
      <path d="M44 86 h32 M46 82 h28" stroke="#5b4040" stroke-width="2"/>
      <g transform="translate(25 42) scale(.42)">${ICONS.loveparfait}</g><g transform="translate(77 46) scale(.38)">${ICONS.bluejam}</g>
    </svg>`;
    case 'sun': return `<svg viewBox="0 0 120 90">
      <path d="M4 70 Q60 56 116 70 L112 88 H8 Z" fill="#b6e3a0" ${L}/>
      <g class="hk-sunspin" style="transform-origin:60px 34px">${Array.from({ length: 10 }, (_, i) => `<path d="M60 34 L${60 + Math.cos(i * Math.PI / 5) * 34} ${34 + Math.sin(i * Math.PI / 5) * 34}" stroke="#ffd45c" stroke-width="5" stroke-linecap="round"/>`).join('')}</g>
      <circle cx="60" cy="34" r="20" fill="#ffe27a" ${L}/>
      <circle cx="53" cy="32" r="2.4" fill="#5b4040"/><circle cx="67" cy="32" r="2.4" fill="#5b4040"/><path d="M55 39 q5 5 10 0" stroke="#5b4040" stroke-width="2.2" fill="none" stroke-linecap="round"/>
      <ellipse cx="48" cy="38" rx="3.4" ry="2" fill="#ffaac6"/><ellipse cx="72" cy="38" rx="3.4" ry="2" fill="#ffaac6"/>
      <path d="M34 78 q4 -14 26 -14 q22 0 26 14 z" fill="#e2b483" ${L}/><path d="M38 72 h44 M36 76 h48" stroke="#b98a5a" stroke-width="1.6"/>
      <path d="M40 66 q20 -20 40 0" stroke="#b98a5a" stroke-width="3" fill="none"/>
    </svg>`;
    case 'house': return `<svg viewBox="0 0 120 90">
      <defs><pattern id="hkstripe" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><rect width="8" height="8" fill="#8f86e0"/><rect width="4" height="8" fill="#b6b9f2"/></pattern>
        <pattern id="hkvstripe" width="9" height="9" patternUnits="userSpaceOnUse"><rect width="9" height="9" fill="#cfe7fb"/><rect width="4" height="9" fill="#8ec5f2"/></pattern></defs>
      <path d="M60 2 L104 40 H16 Z" fill="url(#hkstripe)" ${L}/>
      <path d="M60 30 c-6 -9 -18 -3 -12 5 l12 10 l12 -10 c6 -8 -6 -14 -12 -5z" fill="#fff" ${L}/>
      <rect x="22" y="40" width="76" height="20" fill="#fff" ${L}/>${[0, 1, 2].map(i => `<path d="M22 ${45 + i * 6} h76" stroke="#9a7fe0" stroke-width="2.4"/>`).join('')}
      <path d="M60 46 c-4 -6 -12 -2 -8 3 l8 7 l8 -7 c4 -5 -4 -9 -8 -3z" fill="#fff" stroke="#5b4040" stroke-width="1.8"/>
      <rect x="22" y="60" width="76" height="28" fill="url(#hkvstripe)" ${L}/>
      <rect x="44" y="64" width="32" height="16" rx="2" fill="#fff" ${L}/><path d="M60 64 v16 M44 72 h32" stroke="#5b4040" stroke-width="1.8"/>
    </svg>`;
  }
  return '';
}

function hkMapBG(m) {
  const W = m === 'land' ? 160 : 100, H = m === 'land' ? 100 : 150;
  // あじさい（あお・むらさき）と ラベンダーの くさむら
  const ajisai = (x, y, r, c) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>${[0, 1, 2, 3, 4].map(i => `<circle cx="${x + Math.cos(i * 1.3) * r * .5}" cy="${y + Math.sin(i * 1.3) * r * .5}" r="${r * .28}" fill="#fff" opacity=".55"/>`).join('')}`;
  const bush = (m === 'land' ? [[6, 36], [40, 30], [72, 30], [112, 30], [154, 36], [10, 92], [150, 92], [34, 74], [126, 74]] : [[8, 22], [50, 20], [92, 22], [6, 92], [94, 92], [50, 46], [50, 76], [10, 128], [90, 130]]);
  return `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" class="sato-bg">
    <defs><linearGradient id="hksky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#dcefff"/><stop offset="1" stop-color="#f3ecff"/></linearGradient>
      <linearGradient id="hkgr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cdeec0"/><stop offset="1" stop-color="#b3e0a2"/></linearGradient></defs>
    <rect width="${W}" height="${H}" fill="url(#hksky)"/>
    <path d="M0 ${H * .2} Q${W * .25} ${H * .12} ${W * .5} ${H * .18} T${W} ${H * .15} V${H} H0Z" fill="#e2f1da"/>
    <path d="M0 ${H * .25} Q${W * .35} ${H * .19} ${W * .6} ${H * .24} T${W} ${H * .22} V${H} H0Z" fill="url(#hkgr)"/>
    <path d="M${W * .5} ${H} C${W * .5} ${H * .8} ${W * .3} ${H * .7} ${W * .5} ${H * .6} S${W * .7} ${H * .45} ${W * .5} ${H * .32}" fill="none" stroke="#f6e7c8" stroke-width="${m === 'land' ? 6 : 7}" stroke-linecap="round"/>
    <path d="M${W * .5} ${H} C${W * .5} ${H * .8} ${W * .3} ${H * .7} ${W * .5} ${H * .6} S${W * .7} ${H * .45} ${W * .5} ${H * .32}" fill="none" stroke="#fffaf0" stroke-width="1" stroke-dasharray="2 4" stroke-linecap="round"/>
    ${bush.map(([x, y], i) => `<ellipse cx="${x}" cy="${y + 3}" rx="7" ry="3.4" fill="#8fcf7c"/>${ajisai(x - 3, y, 3.2, i % 2 ? '#8ec5f2' : '#b48ef0')}${ajisai(x + 3, y + .5, 3, i % 2 ? '#b48ef0' : '#7d86e0')}`).join('')}
    ${Array.from({ length: 22 }, (_, i) => { const x = (i * 41 + 7) % W, y = H * .3 + ((i * 59) % (H * .66)); return `<path d="M${x} ${y} v-3" stroke="#6cb85a" stroke-width=".6"/><ellipse cx="${x}" cy="${y - 3.4}" rx=".9" ry="1.6" fill="#b48ef0"/>`; }).join('')}
  </svg>`;
}

function hkSay(el, t) { const b = el.querySelector('.wbubble'); b.textContent = t; b.classList.add('show'); clearTimeout(b._tm); b._tm = setTimeout(() => b.classList.remove('show'), 2600); }

// プロフィール カード（むすめさんの えの とおり）
function hkProfile(id) {
  sfx('tap');
  const c = HK_CHARS[id];
  const ov = document.createElement('div');
  ov.className = 'hk-ov';
  ov.innerHTML = `<div class="hk-prof ${id}"><div class="hk-pic">${hkCharSVG(id, 'happy')}</div>
    <div class="hk-ptxt"><small>プロフィール</small><h3>${c.name}</h3><p>${c.likes}</p></div>
    <button class="btn ok" id="hkpclose">とじる</button></div>`;
  document.body.appendChild(ov);
  speak(`${c.name}。${c.likes.replace('♡', '')}`);
  const close = () => ov.remove();
  ov.onclick = (e) => { if (e.target === ov) close(); };
  $('#hkpclose').onclick = close;
}

function screenHimitsu(msg) {
  setArea('himitsu');
  const st = hkState();
  st.visits = (st.visits || 0) + 1;
  save();
  const goods = Object.keys(HK_GOODS).filter(k => hkHave(k) > 0);
  $('#app').innerHTML = `
    <div class="screen himitsu">
      <header class="bar">
        <button class="iconbtn" id="back" aria-label="まちへ">🗺️</button>
        <h2><span class="hk-long">ゆきなと モフの </span>ひみつきち</h2>
        ${walletHTML()}
      </header>
      <div class="st-bag">${goods.length ? goods.map(k => `<span class="st-good">${hkGoodIc(k)}<small>${HK_GOODS[k].name}</small><b>${hkHave(k)}</b></span>`).join('') : '<span class="muted">のうえんで くだものを あつめよう</span>'}</div>
      <div class="sato-map hk-map" id="hmap">
        <div id="sbg"></div>
        <div class="hk-garland"></div>
        <div id="sspots"></div>
        <div class="st-cat" id="hk-yukina">${hkCharSVG('yukina')}<div class="wbubble"></div></div>
        <div class="st-cat" id="hk-mofu">${hkCharSVG('mofu')}<div class="wbubble"></div></div>
        <div class="st-me bounce">${charSVG(S.partner, petMood(), S.wear)}</div>
      </div>
      <p class="muted center hk-tip">ゆきなと モフを タップすると プロフィールが みられるよ</p>
    </div>`;
  const map = $('#hmap');
  function layout() {
    const m = matchMedia('(orientation: portrait)').matches || innerWidth < 640 ? 'port' : 'land';
    map.dataset.m = m;
    $('#sbg').innerHTML = hkMapBG(m);
    $('#sspots').innerHTML = Object.entries(HK_SPOTS).map(([id, p]) => `
      <button class="st-spot hk-spot s-${id}" data-spot="${id}" style="left:${p[m][0]}%;top:${p[m][1]}%">${hkSpotSVG(id)}<span class="st-name">${m === 'port' && p.short ? p.short : p.name}</span></button>`).join('');
    $$('.hk-spot').forEach(b => b.onclick = () => openSpot(b.dataset.spot, b));
    const cs = { land: { yukina: [27, 84], mofu: [73, 84], me: [36, 66] }, port: { yukina: [4, 79], mofu: [26, 79], me: [76, 80] } }[m];
    const put = (el, [x, y]) => { el.style.left = x + '%'; el.style.top = y + '%'; };
    put($('#hk-yukina'), cs.yukina); put($('#hk-mofu'), cs.mofu); put($('.st-me'), cs.me);
  }
  function openSpot(id, b) {
    sfx('ok');
    b.classList.add('enter');
    setTimeout(() => ({ farm: screenOrchard, cook: screenHkCooking, sun: startSunCatch, house: screenHkHouse })[id](), 300);
  }
  layout();
  const onR = () => { if (!document.body.contains(map)) { removeEventListener('resize', onR); return; } layout(); };
  addEventListener('resize', onR);
  $('#back').onclick = () => screenField();
  $('#hk-yukina').onclick = () => hkProfile('yukina');
  $('#hk-mofu').onclick = () => hkProfile('mofu');
  hkSay($('#hk-yukina'), msg || (st.visits === 1 ? 'ひみつきちへ ようこそ!' : pick(['きょうは なにする?', 'ブルーベリー とりに いこう!', 'いらっしゃい♡'])));
  setTimeout(() => { if (document.body.contains(map)) hkSay($('#hk-mofu'), pick(['ゆきなと いっしょ だいすき♡', 'さくらんぼ たべたいな', 'ラベンダー いいにおい〜'])); }, 1300);
}

function hkHeader(title) {
  setArea('himitsu');
  return `<header class="bar"><button class="iconbtn" id="back" aria-label="ひみつきちへ">↩️</button><h2>${title}</h2>${walletHTML()}</header>`;
}

/* ---------- のうえん（うえる・とる・うる） ---------- */
function treeStage(t) {
  if (!t) return -1;
  const f = (Date.now() - t.at) / (HK_TREES[t.c].secs * 1000);
  return f >= 1 ? 2 : f >= 0.4 ? 1 : 0;
}
function treeLeft(t) { return Math.max(0, Math.ceil(HK_TREES[t.c].secs - (Date.now() - t.at) / 1000)); }
function hkTreeSVG(c, stage) {
  const soil = `<ellipse cx="50" cy="88" rx="38" ry="9" fill="#a8784e"/>`;
  const ripe = stage === 2;
  if (c === 'lavender') {
    return `<svg viewBox="0 0 100 100">${soil}${[30, 40, 50, 60, 70].map((x, i) => `<path d="M${x} 88 Q${x + (i - 2) * 3} 66 ${x + (i - 2) * 6} ${ripe ? 34 + i % 2 * 6 : 60}" stroke="#6cb85a" stroke-width="3" fill="none"/>
      ${ripe ? [0, 1, 2, 3].map(j => `<ellipse cx="${x + (i - 2) * 6}" cy="${34 + i % 2 * 6 + j * 5}" rx="3.6" ry="4" fill="#b48ef0" stroke="#5b4040" stroke-width="1.2"/>`).join('') : stage === 1 ? `<ellipse cx="${x + (i - 2) * 6}" cy="60" rx="2.6" ry="3.4" fill="#d9c7ff"/>` : ''}`).join('')}</svg>`;
  }
  const fruit = c === 'cherry'
    ? (x, y) => `<path d="M${x} ${y} q3 -8 7 -10 M${x + 8} ${y + 1} q-1 -8 -1 -11" stroke="#4f7a2f" stroke-width="1.6" fill="none"/><circle cx="${x}" cy="${y}" r="4.6" fill="#e8476f" stroke="#5b4040" stroke-width="1.4"/><circle cx="${x + 8}" cy="${y + 1}" r="4.6" fill="#e8476f" stroke="#5b4040" stroke-width="1.4"/><circle cx="${x - 1.5}" cy="${y - 1.5}" r="1.3" fill="#fff"/>`
    : (x, y) => `<circle cx="${x}" cy="${y}" r="4.4" fill="#5d63c9" stroke="#5b4040" stroke-width="1.4"/><circle cx="${x + 7}" cy="${y + 3}" r="4" fill="#4a50b5" stroke="#5b4040" stroke-width="1.4"/><circle cx="${x - 1.4}" cy="${y - 1.4}" r="1.2" fill="#c9ccff"/>`;
  const spots = c === 'cherry' ? [[30, 40], [54, 30], [62, 52], [36, 56]] : [[30, 38], [48, 28], [64, 42], [40, 54], [60, 58]];
  const leaf = c === 'cherry' ? '#7cc46a' : '#6cb85a';
  return `<svg viewBox="0 0 100 100">${soil}<rect x="45" y="56" width="10" height="32" rx="3" fill="#a8784e" ${HL}/>
    <circle cx="50" cy="42" r="32" fill="${leaf}" ${HL}/><circle cx="38" cy="30" r="9" fill="#a2dc8e"/>
    ${stage === 0 ? '' : stage === 1 ? spots.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.4" fill="#fff" stroke="#5b4040" stroke-width="1.2"/>`).join('') : spots.map(([x, y]) => fruit(x, y)).join('')}</svg>`;
}
let hkPlant = 'cherry';
function screenOrchard(msg) {
  const st = hkState();
  $('#app').innerHTML = `
    <div class="screen himitsu farm">
      ${hkHeader('さくらんぼ＆ブルーベリーの のうえん')}
      <div class="layout">
        <section class="interior fm-field hk-field"><div class="fm-plots" id="plots"></div>
          <div class="fm-cat">${hkCharSVG('yukina', 'happy')}</div><div class="bubble fm-bubble" id="fmb">${msg || 'みが なったら タップで とってね!'}</div></section>
        <section class="menu">
          <div class="qcard"><h3 class="fm-h">とれた もの</h3><div class="st-bag in" id="fmbag"></div>
            <div class="row"><button class="btn pink" id="sell">うる</button><button class="btn sub" id="toCook">クッキングへ</button></div></div>
          <div class="qcard"><h3 class="fm-h">木を うえる</h3>
            <div class="fm-seeds">${Object.entries(HK_TREES).map(([k, c]) => `<button class="fm-seed ${k === hkPlant ? 'on' : ''}" data-seed="${k}"><span>${hkTreeSVG(k, 2)}</span><b>${c.name}</b><small>${c.cost}円・${c.yield}${HK_GOODS[c.good].unit}ずつ</small></button>`).join('')}</div>
            <p class="muted">あいている ところを タップすると うえられるよ。いちど うえると なんども とれる!</p></div>
        </section>
      </div>
    </div>`;
  const bubble = (t) => { $('#fmb').textContent = t; };
  function drawBag() { $('#fmbag').innerHTML = Object.keys(HK_GOODS).map(k => `<span class="st-good">${hkGoodIc(k)}<small>${HK_GOODS[k].name}</small><b>${hkHave(k)}</b></span>`).join(''); }
  function draw() {
    $('#plots').innerHTML = st.trees.map((t, i) => {
      const s = treeStage(t);
      return `<button class="fm-plot ${s === 2 ? 'ready' : ''} ${s < 0 ? 'empty' : ''}" data-i="${i}">
        ${s < 0 ? '<svg viewBox="0 0 100 100"><ellipse cx="50" cy="88" rx="38" ry="9" fill="#a8784e"/></svg><span class="fm-plus">＋</span>' : hkTreeSVG(t.c, s)}
        <span class="fm-tag">${s < 0 ? `${HK_TREES[hkPlant].cost}円で うえる` : s === 2 ? 'とれるよ!' : `あと ${treeLeft(t)}びょう`}</span></button>`;
    }).join('');
    $$('.fm-plot').forEach(b => b.onclick = () => tapTree(+b.dataset.i, b));
  }
  function tapTree(i, b) {
    const t = st.trees[i], s = treeStage(t);
    if (s < 0) {
      const tr = HK_TREES[hkPlant];
      if (S.money < tr.cost) { sfx('ng'); bubble(`${tr.cost}円 たりないよ。うって ためよう`); return; }
      S.money -= tr.cost;
      st.trees[i] = { c: hkPlant, at: Date.now() };
      save(); sfx('coin'); bumpWallet();
      bubble(`${tr.name}を うえたよ!`);
    } else if (s === 2) {
      const tr = HK_TREES[t.c];
      hkAdd(tr.good, tr.yield);
      t.at = Date.now();
      save(); sfx('coin'); sparkle(b, 10);
      bubble(`${HK_GOODS[tr.good].name}が ${tr.yield}${HK_GOODS[tr.good].unit} とれた!`);
      addXP(1);
      drawBag();
    } else {
      sfx('tap');
      bubble(`まだ だよ。あと ${treeLeft(t)}びょう まってね`);
    }
    draw();
  }
  $$('.fm-seed').forEach(b => b.onclick = () => { hkPlant = b.dataset.seed; $$('.fm-seed').forEach(x => x.classList.toggle('on', x === b)); sfx('tap'); bubble(`${HK_TREES[hkPlant].name}に したよ`); draw(); });
  $('#back').onclick = () => screenHimitsu();
  $('#toCook').onclick = () => screenHkCooking();
  $('#sell').onclick = () => screenHkSell();
  draw(); drawBag();
  const plots = $('#plots');
  const tm = setInterval(() => { if (!document.body.contains(plots)) { clearInterval(tm); return; } draw(); }, 1000);
}

// うる: さくらんぼ 1こ 10円・ブルーベリー 1こ 5円。いくつ うるか えらんで、ぜんぶで いくらか けいさん
function screenHkSell() {
  const n = { cherry: 0, blueberry: 0 };
  $('#app').innerHTML = `
    <div class="screen himitsu sell">
      ${hkHeader('くだものを うる')}
      <div class="layout">
        <section class="interior hk-stand"><div class="hk-board"><b>うります</b>${['cherry', 'blueberry'].map(k => `<span>${hkGoodIc(k)}${HK_GOODS[k].name}<em>1こ ${HK_GOODS[k].price}円</em></span>`).join('')}</div>
          <div class="hk-standcat">${hkCharSVG('mofu', 'happy')}</div></section>
        <section class="panel" id="q"></section>
      </div>
    </div>`;
  $('#back').onclick = () => screenOrchard();
  function pickN() {
    $('#q').innerHTML = `<div class="qcard"><p class="qtext">いくつ うる?</p>
      ${['cherry', 'blueberry'].map(k => `<div class="hk-sellrow"><span class="hk-si">${hkGoodIc(k)}</span><span class="hk-sn"><b>${HK_GOODS[k].name}</b><small>もっている: ${hkHave(k)}こ</small></span>
        <button class="btn sub" data-m="${k}">−</button><b class="hk-cnt" id="n-${k}">${n[k]}</b><button class="btn sub" data-p="${k}">＋</button></div>`).join('')}
      <button class="btn pink big" id="go">これで うる</button></div>`;
    $$('[data-p]').forEach(b => b.onclick = () => { const k = b.dataset.p; if (n[k] < Math.min(hkHave(k), 9)) { n[k]++; sfx('tap'); } else sfx('ng'); $(`#n-${k}`).textContent = n[k]; });
    $$('[data-m]').forEach(b => b.onclick = () => { const k = b.dataset.m; if (n[k] > 0) { n[k]--; sfx('tap'); } $(`#n-${k}`).textContent = n[k]; });
    $('#go').onclick = () => {
      if (!n.cherry && !n.blueberry) { sfx('ng'); toast(hkHave('cherry') + hkHave('blueberry') ? '＋で うる かずを えらんでね' : 'のうえんで くだものを とってこよう'); return; }
      ask();
    };
  }
  function ask() {
    const parts = ['cherry', 'blueberry'].filter(k => n[k]).map(k => ({ k, n: n[k], p: HK_GOODS[k].price, sub: n[k] * HK_GOODS[k].price }));
    const total = parts.reduce((s, p) => s + p.sub, 0);
    askQuestion($('#q'), {
      kind: 'keypad', cat: 'kuku', title: 'おかいけい',
      text: parts.map(p => `${HK_GOODS[p.k].name}（1こ ${p.p}円）を ${p.n}こ`).join('と ') + '。ぜんぶで いくら?',
      visual: `<div class="hk-sellvis">${parts.map(p => Array.from({ length: p.n }, () => hkGoodIc(p.k)).join('')).join('<i></i>')}</div>`,
      answer: total, suffix: '円',
      hints: [parts.map(p => `${p.p} × ${p.n} ＝ ?`).join('、'), parts.length > 1 ? `${parts.map(p => p.sub).join(' ＋ ')} を けいさん しよう` : `${p0(parts)}の だんで かんがえよう`],
      reveal: `${total}円（${parts.map(p => `${p.p}×${p.n}＝${p.sub}`).join('、')}）`,
    }, (first) => {
      parts.forEach(p => hkAdd(p.k, -p.n));
      const bonus = first ? 5 : 0;
      S.money += total + bonus;
      save(); addXP(2);
      sfx('fanfare');
      $('#q').innerHTML = `<div class="qcard done"><div class="reveal bounce">${hkCharSVG('mofu', 'happy')}</div><h3>うれたよ!</h3>
        <p class="pay"><b>${total}円</b> もらった${bonus ? `（1かいで せいかい ボーナス ＋${bonus}円）` : ''}</p>
        <div class="row"><button class="btn ok" id="more">もっと うる</button><button class="btn sub" id="toFarm">のうえんへ</button></div></div>`;
      sparkle($('.reveal'), 18);
      bumpWallet();
      n.cherry = 0; n.blueberry = 0;
      $('#more').onclick = pickN;
      $('#toFarm').onclick = () => screenOrchard('うれて よかったね!');
    });
  }
  const p0 = (parts) => parts[0].p;
  pickN();
}

/* ---------- ハートの クッキング ---------- */
function screenHkCooking(msg) {
  hkState();
  const can = (r) => Object.entries(r.need).every(([k, n]) => hkHave(k) >= n);
  $('#app').innerHTML = `
    <div class="screen himitsu cook">
      ${hkHeader('ハートの クッキング')}
      <div class="layout">
        <section class="interior ck-kitchen hk-kitchen">
          <div class="ck-oven">${hkSpotSVG('cook')}</div>
          <div class="ck-cat">${hkCharSVG('yukina', 'happy')}</div>
          <div class="ck-me">${hkCharSVG('mofu', 'happy')}</div>
          <div class="bubble ck-bubble">${msg || 'なにを つくる?'}</div>
        </section>
        <section class="menu">
          <div class="qcard ck-menu"><h3 class="fm-h">メニュー</h3>
            ${HK_RECIPES.map(r => `<div class="ck-rec ${can(r) ? '' : 'no'}">
              <span class="ck-ic">${iconSVG(r.id)}</span>
              <span class="ck-txt"><b>${r.name}</b><span class="ck-need">${Object.entries(r.need).map(([k, n]) => `<span class="${hkHave(k) >= n ? 'ok' : 'ng'}">${hkGoodIc(k)}${HK_GOODS[k].name} ${n}<small>（${hkHave(k)}）</small></span>`).join('')}</span></span>
              <button class="btn ${can(r) ? 'pink' : 'sub'}" data-r="${r.id}">つくる</button></div>`).join('')}
            <p class="muted">できた ものは おうちで ${nameOf(S.partner)}に あげられるよ</p>
            <button class="btn sub" id="toFarm">のうえんへ ざいりょうを とりに いく</button>
          </div>
        </section>
      </div>
    </div>`;
  $('#back').onclick = () => screenHimitsu();
  $('#toFarm').onclick = () => screenOrchard();
  $$('[data-r]').forEach(b => b.onclick = () => {
    const r = HK_RECIPES.find(x => x.id === b.dataset.r);
    if (!can(r)) { sfx('ng'); toast('ざいりょうが たりないよ。のうえんで とってこよう'); return; }
    sfx('tap');
    hkCookSteps(r);
  });
}
function hkCookSteps(r) {
  setArea('himitsu');
  $('#app').innerHTML = `
    <div class="screen himitsu cook">
      ${hkHeader(`${r.name}を つくろう`)}
      <div class="layout"><section class="interior st-scene hk-scene" id="scene"></section><section class="panel" id="q"></section></div>
    </div>`;
  $('#back').onclick = () => screenHkCooking();
  const parfait = r.id === 'loveparfait';
  // 1. ざいりょうを ひとつずつ いれる（かぞえる）
  const want = Object.entries(r.need).map(([k, n]) => ({ k, n, got: 0 }));
  $('#scene').innerHTML = `<div class="ck-bowlwrap">
    ${parfait ? `<div class="hk-glass" id="bowl"><div class="hk-layers" id="layers"></div></div>` : `<div class="ck-bowl hk-pot" id="bowl"><div class="ck-mix" style="background:${r.color}"></div><div class="ck-ings" id="ings"></div></div>`}
    <div class="ck-cat2">${hkCharSVG(pick(['yukina', 'mofu']), 'happy')}</div></div>`;
  function drawPut() {
    const left = want.filter(w => w.got < w.n);
    $('#q').innerHTML = `<div class="qcard"><p class="qtext">${parfait ? 'グラスに' : 'おなべに'} ざいりょうを いれよう!</p>
      <div class="hk-puts">${want.map(w => `<button class="hk-put ${w.got >= w.n ? 'full' : ''}" data-k="${w.k}"><span>${hkGoodSVG(w.k)}</span><b>${HK_GOODS[w.k].name}</b><small>${w.got} / ${w.n}</small></button>`).join('')}</div>
      <p class="muted center">${left.length ? 'タップした かずだけ はいるよ' : 'ぜんぶ はいった!'}</p></div>`;
    $$('.hk-put').forEach(b => b.onclick = () => {
      const w = want.find(x => x.k === b.dataset.k);
      if (w.got >= w.n) { sfx('ng'); toast(`${HK_GOODS[w.k].name}は もう ${w.n}こ はいったよ`); return; }
      w.got++;
      sfx('tap');
      if (parfait) {
        const ly = document.createElement('i');
        ly.className = 'hk-ly ' + w.k;
        $('#layers').appendChild(ly);
      } else {
        const s = document.createElement('span');
        s.innerHTML = hkGoodSVG(w.k);
        $('#ings').appendChild(s);
      }
      drawPut();
      if (want.every(x => x.got >= x.n)) { sfx('ok'); setTimeout(parfait ? decorate : stir, 600); }
    });
  }
  // 2a. ジャム・はちみつ: まぜまぜ（ぐつぐつ）
  function stir() {
    let mix = 0;
    const N = 8;
    $('#q').innerHTML = `<div class="qcard"><p class="qtext">${r.id === 'honey' ? 'ぐるぐる まぜて はちみつに しよう!' : 'ぐつぐつ にこんで まぜまぜ しよう!'}</p>
      <div class="ck-meter"><i id="ckm"></i></div><button class="btn pink big" id="stir">まぜる!</button></div>`;
    const go = () => {
      if (mix >= N) return;
      mix++;
      sfx('tap');
      const bw = $('#bowl');
      bw.classList.remove('stir'); void bw.offsetWidth; bw.classList.add('stir');
      bw.style.setProperty('--mix', mix / N);
      $('#ckm').style.width = mix / N * 100 + '%';
      if (mix >= N) { sfx('ok'); setTimeout(finish, 600); }
    };
    $('#stir').onclick = go;
    $('#bowl').onclick = go;
  }
  // 2b. ラブパフェ: クリームと ハートを のせる
  function decorate() {
    const tops = [{ k: 'cream', t: 'クリーム' }, { k: 'heart', t: 'ハートの ピック' }];
    let i = 0;
    const next = () => {
      if (i >= tops.length) { setTimeout(finish, 500); return; }
      $('#q').innerHTML = `<div class="qcard"><p class="qtext">さいごに <b>${tops[i].t}</b>を のせよう!</p><button class="btn pink big" id="top">のせる!</button></div>`;
      $('#top').onclick = () => {
        sfx('ok');
        const d = document.createElement('i');
        d.className = 'hk-top ' + tops[i].k;
        $('#bowl').appendChild(d);
        i++;
        next();
      };
    };
    next();
  }
  function finish() {
    Object.entries(r.need).forEach(([k, n]) => hkAdd(k, -n));
    S.food[r.id] = (S.food[r.id] || 0) + r.make;
    save();
    addXP(3);
    sfx('fanfare');
    $('#scene').innerHTML = `<div class="ck-done"><div class="ck-plate">${Array.from({ length: r.make }, () => `<span>${iconSVG(r.id)}</span>`).join('')}</div><div class="ck-cat2">${hkCharSVG('mofu', 'happy')}</div></div>`;
    $('#q').innerHTML = `<div class="qcard done"><h3>${r.name} できあがり!</h3><p class="pay">${r.name}を ${r.make}こ つくったよ</p>
      <p>おうちで ${nameOf(S.partner)}に あげてね</p>
      <div class="row"><button class="btn ok" id="more">ほかも つくる</button><button class="btn sub" id="home">おうちへ</button></div></div>`;
    sparkle($('.ck-plate'), 18);
    $('#more').onclick = () => screenHkCooking('つぎは なにを つくる?');
    $('#home').onclick = () => screenHome(`${r.name} おいしそう!`);
  }
  drawPut();
}

/* ---------- おひさま キャッチ ---------- */
const SUN_SECS = 30;
const SUN_MAX_YEN = 40;
const SUN_ITEMS = [
  { kind: 'sun', val: 2, w: 40 },
  { kind: 'heart', val: 1, w: 22 },
  { kind: 'rainbow', val: 5, w: 5 },
  { kind: 'rain', val: 0, w: 14 },
];
function hkSunSVG() {
  return `<svg viewBox="0 0 48 48">${Array.from({ length: 8 }, (_, i) => `<path d="M24 24 L${24 + Math.cos(i * Math.PI / 4) * 22} ${24 + Math.sin(i * Math.PI / 4) * 22}" stroke="#ffc63a" stroke-width="4" stroke-linecap="round"/>`).join('')}
    <circle cx="24" cy="24" r="13" fill="#ffe27a" ${IL}/><circle cx="19.5" cy="22" r="1.8" fill="#5b4040"/><circle cx="28.5" cy="22" r="1.8" fill="#5b4040"/><path d="M20.5 27 q3.5 3.5 7 0" stroke="#5b4040" stroke-width="1.8" fill="none" stroke-linecap="round"/><ellipse cx="16" cy="26" rx="2.4" ry="1.4" fill="#ffaac6"/><ellipse cx="32" cy="26" rx="2.4" ry="1.4" fill="#ffaac6"/></svg>`;
}
function hkRainSVG() {
  return `<svg viewBox="0 0 48 48"><path d="M12 30 q-8 0 -7 -7 q1 -6 8 -5 q2 -9 11 -8 q8 0 10 7 q8 -1 9 6 q0 7 -8 7z" fill="#9aa6b8" ${IL}/><circle cx="18" cy="23" r="1.6" fill="#3d3d50"/><circle cx="29" cy="23" r="1.6" fill="#3d3d50"/><path d="M21 27 q2.5 -2 5 0" stroke="#3d3d50" stroke-width="1.6" fill="none" stroke-linecap="round"/>
    <path d="M14 36 l-2 6 M24 36 l-2 6 M34 36 l-2 6" stroke="#5fa8ff" stroke-width="3" stroke-linecap="round"/></svg>`;
}
function sunItemSVG(kind) {
  if (kind === 'sun') return hkSunSVG();
  if (kind === 'rain') return hkRainSVG();
  if (kind === 'heart') return `<svg viewBox="0 0 48 48">${ICONS.hkheart}</svg>`;
  return iconSVG(kind);
}
function startSunCatch() {
  setArea('himitsu');
  const st = hkState();
  $('#app').innerHTML = `
    <div class="screen himitsu catch">
      ${hkHeader('おひさま キャッチ')}
      <div class="ct-hud">
        <div class="ct-time"><span id="ctbar"></span></div>
        <div class="ct-score"><span class="ct-coin">${iconSVG('coin')}</span><b id="ctscore">0</b><small>円</small></div>
      </div>
      <section class="ct-field hk-sky" id="ctfield">
        <div class="ct-player hk-pair" id="ctplayer"><div class="hk-two"><span>${hkCharSVG('yukina', 'happy')}</span><span>${hkCharSVG('mofu', 'happy')}</span></div><div class="ct-basket">${iconSVG('basket')}</div></div>
        <div class="ct-start" id="ctstart">
          <div class="ct-card">
            <h3>おひさま キャッチ</h3>
            <p>ゆびで ゆきなと モフを うごかして、おちてくる おひさまを かごで うけとめよう!</p>
            <div class="ct-legend">
              <span>${hkSunSVG()}<b>+2円</b></span><span>${sunItemSVG('heart')}<b>+1円</b></span><span>${iconSVG('rainbow')}<b>+5円</b></span><span>${hkRainSVG()}<b>びしょびしょ</b></span>
            </div>
            <button class="btn ok big" id="ctgo">スタート!</button>
            ${st.best ? `<p class="muted">いままでの さいこう: ${st.best}円</p>` : ''}
          </div>
        </div>
      </section>
    </div>`;
  const field = $('#ctfield'), player = $('#ctplayer');
  const g = { score: 0, caught: 0, over: false, started: false, t: 0, x: .5, target: .5, items: [], spawnIn: 0, stunUntil: 0 };
  window.__sun = g;
  $('#back').onclick = () => { g.over = true; screenHimitsu(); };
  const setTarget = (clientX) => { const r = field.getBoundingClientRect(); g.target = Math.min(.92, Math.max(.08, (clientX - r.left) / r.width)); };
  field.addEventListener('pointerdown', (e) => { if (g.started) setTarget(e.clientX); });
  field.addEventListener('pointermove', (e) => { if (g.started && (e.buttons || e.pointerType !== 'mouse')) setTarget(e.clientX); });
  const onKey = (e) => {
    if (!document.body.contains(field)) return document.removeEventListener('keydown', onKey);
    if (e.key === 'ArrowLeft') g.target = Math.max(.08, g.target - .12);
    if (e.key === 'ArrowRight') g.target = Math.min(.92, g.target + .12);
  };
  document.addEventListener('keydown', onKey);
  const popText = (x, y, text, cls) => {
    const p = document.createElement('div');
    p.className = 'ct-pop ' + (cls || '');
    p.textContent = text;
    p.style.left = x + 'px'; p.style.top = y + 'px';
    field.appendChild(p);
    setTimeout(() => p.remove(), 800);
  };
  function pickItem() {
    const total = SUN_ITEMS.reduce((a, it) => a + it.w, 0);
    let r = Math.random() * total;
    for (const it of SUN_ITEMS) { if ((r -= it.w) < 0) return it; }
    return SUN_ITEMS[0];
  }
  function spawn(W) {
    const it = pickItem();
    const el = document.createElement('div');
    el.className = 'ct-item ' + (it.kind === 'rainbow' ? 'star' : it.kind);
    el.innerHTML = sunItemSVG(it.kind);
    const size = Math.max(42, Math.min(64, W * .09));
    el.style.width = el.style.height = size + 'px';
    field.appendChild(el);
    const H = field.clientHeight;
    const speed = H / (2.8 - Math.min(1, g.t / SUN_SECS) * 1.0);
    // おひさまは ゆらゆら おちる
    g.items.push({ ...it, el, size, x0: size / 2 + Math.random() * (W - size), x: 0, y: -size, vy: speed * (.85 + Math.random() * .3), ph: Math.random() * 6, rot: 0 });
  }
  let last = 0;
  function frame(now) {
    if (g.over || !document.body.contains(field)) return;
    const dt = Math.min(.05, (now - (last || now)) / 1000);
    last = now;
    g.t += dt;
    const W = field.clientWidth, H = field.clientHeight;
    $('#ctbar').style.width = Math.max(0, 100 - g.t / SUN_SECS * 100) + '%';
    if (g.t >= SUN_SECS) return finish();
    const stunned = now < g.stunUntil;
    if (!stunned) g.x += (g.target - g.x) * Math.min(1, dt * 12);
    player.style.left = (g.x * 100) + '%';
    player.classList.toggle('dizzy', stunned);
    g.spawnIn -= dt;
    if (g.spawnIn <= 0) { spawn(W); g.spawnIn = .75 - Math.min(1, g.t / SUN_SECS) * .35; }
    const pr = player.getBoundingClientRect(), fr = field.getBoundingClientRect();
    const bx = pr.left - fr.left + pr.width / 2, catchY = pr.top - fr.top + pr.height * .6, halfW = pr.width * .42;
    for (const it of g.items) {
      if (it.done) continue;
      it.y += it.vy * dt;
      it.x = Math.min(W - it.size / 2, Math.max(it.size / 2, it.x0 + Math.sin(g.t * 2 + it.ph) * (it.kind === 'sun' ? 18 : 8)));
      it.rot = it.kind === 'sun' ? it.rot + 60 * dt : Math.sin(g.t * 3 + it.ph) * 10;
      it.el.style.transform = `translate(${it.x - it.size / 2}px, ${it.y - it.size / 2}px) rotate(${it.rot}deg)`;
      if (it.y >= catchY - it.size * .3 && it.y <= catchY + it.size * .4 && Math.abs(it.x - bx) < halfW) {
        it.done = true;
        it.el.remove();
        if (it.kind === 'rain') {
          sfx('ng');
          g.stunUntil = now + 900;
          popText(bx, catchY - 60, 'びしょびしょ〜', 'bad');
        } else {
          g.score += it.val;
          g.caught++;
          sfx(it.kind === 'rainbow' ? 'fanfare' : it.kind === 'sun' ? 'coin' : 'tap');
          popText(it.x, catchY - 50, `+${it.val}`, it.kind === 'rainbow' ? 'star' : '');
          if (it.kind === 'rainbow') sparkle(player, 8);
          $('#ctscore').textContent = Math.min(g.score, SUN_MAX_YEN);
          const sc = $('.ct-score'); sc.classList.remove('pop'); void sc.offsetWidth; sc.classList.add('pop');
          player.classList.remove('gulp'); void player.offsetWidth; player.classList.add('gulp');
        }
      } else if (it.y > H + it.size) {
        it.done = true;
        it.el.remove();
      }
    }
    g.items = g.items.filter(it => !it.done);
    requestAnimationFrame(frame);
  }
  function finish() {
    g.over = true;
    g.items.forEach(it => it.el.remove());
    const yen = Math.min(g.score, SUN_MAX_YEN);
    const best = yen > (st.best || 0);
    if (best) st.best = yen;
    S.money += yen;
    save();
    addXP(2 + Math.floor(yen / 10));
    sfx('fanfare');
    const ov = document.createElement('div');
    ov.className = 'ct-start';
    ov.innerHTML = `<div class="ct-card done">
      <div class="hk-two big bounce">${hkCharSVG('yukina', 'happy')}${hkCharSVG('mofu', 'happy')}</div>
      <h3>おしまい!</h3>
      <p>おひさまを ${g.caught}こ キャッチ!</p>
      <p class="pay">おこづかい <b>${yen}円</b></p>
      ${g.score > SUN_MAX_YEN ? `<p class="muted">1かいで もらえるのは ${SUN_MAX_YEN}円 までだよ</p>` : ''}
      ${best ? '<p class="ct-best">さいこう きろく!</p>' : ''}
      <div class="row"><button class="btn ok" id="ctagain">もう いっかい</button><button class="btn sub" id="ctback">ひみつきちへ</button></div></div>`;
    field.appendChild(ov);
    sparkle($('.hk-two.big', ov), 20);
    bumpWallet();
    $('#ctagain').onclick = () => startSunCatch();
    $('#ctback').onclick = () => screenHimitsu('ぽかぽか だったね!');
  }
  $('#ctgo').onclick = () => {
    sfx('ok');
    $('#ctstart').remove();
    let n = 3;
    const cd = document.createElement('div');
    cd.className = 'ct-count';
    field.appendChild(cd);
    const tick = () => {
      if (!document.body.contains(field)) return;
      if (n === 0) { cd.remove(); g.started = true; requestAnimationFrame(frame); return; }
      cd.textContent = n; cd.classList.remove('go'); void cd.offsetWidth; cd.classList.add('go');
      sfx('tap'); n--; setTimeout(tick, 650);
    };
    tick();
  };
}

/* ---------- ふたりの おうち（へやを かう・カーテン） ---------- */
function screenHkHouse(msg) {
  const st = hkState();
  $('#app').innerHTML = `
    <div class="screen himitsu house">
      ${hkHeader('ふたりの おうち')}
      <div class="layout">
        <section class="interior hk-front"><div class="hk-bighouse">${hkSpotSVG('house')}</div>
          <div class="hk-fc y">${hkCharSVG('yukina', 'happy')}</div><div class="hk-fc m">${hkCharSVG('mofu', 'happy')}</div>
          <div class="bubble fm-bubble">${msg || 'へやを えらんでね'}</div></section>
        <section class="menu"><div class="qcard"><h3 class="fm-h">おへや</h3>
          ${Object.entries(HK_ROOMS).map(([id, r]) => `<div class="ck-rec hk-room ${st.rooms[id] ? '' : 'no'}">
            <span class="hk-rthumb">${hkRoomSVG(id, false, true)}</span>
            <span class="ck-txt"><b>${r.name}</b><small class="muted">${st.rooms[id] ? 'もう ひらいてるよ' : `${r.cost}円で ひらく`}</small></span>
            <button class="btn ${st.rooms[id] ? 'ok' : S.money >= r.cost ? 'pink' : 'sub'}" data-room="${id}">${st.rooms[id] ? 'はいる' : 'ひらく'}</button></div>`).join('')}
        </div></section>
      </div>
    </div>`;
  $('#back').onclick = () => screenHimitsu();
  $$('[data-room]').forEach(b => b.onclick = () => {
    const id = b.dataset.room, r = HK_ROOMS[id];
    if (st.rooms[id]) { sfx('ok'); screenHkRoom(id); return; }
    if (S.money < r.cost) { sfx('ng'); toast(`${r.cost}円 いるよ。おひさま キャッチや くだもので ためよう`); return; }
    S.money -= r.cost;
    st.rooms[id] = true;
    save(); addXP(5);
    sfx('fanfare');
    screenHkRoom(id, true);
  });
}
// へやの え。closed＝カーテンを しめた。thumb＝いちらんの ちいさい え
function hkRoomSVG(id, closed, thumb) {
  const wall = { yukina: ['#d9ecfb', '#bcdcf7'], mofu: ['#ece3ff', '#dccdfb'], futari: ['#e3ecff', '#c7d6fb'] }[id];
  const curtain = { yukina: '#8ec5f2', mofu: '#b48ef0', futari: '#7d86e0' }[id];
  const heartP = (x, y, s, c) => `<path d="M${x} ${y + 4 * s} c${-5 * s} ${-6 * s} ${-9 * s} ${-1 * s} ${-5 * s} ${3 * s} l${5 * s} ${4 * s} l${5 * s} ${-4 * s} c${4 * s} ${-4 * s} 0 ${-9 * s} ${-5 * s} ${-3 * s}z" fill="${c}"/>`;
  const win = closed
    ? `<rect x="64" y="14" width="72" height="54" rx="4" fill="${curtain}" ${HL}/>
       ${[[76, 26], [100, 24], [124, 26], [88, 42], [112, 42], [76, 56], [100, 58], [124, 56]].map(([x, y]) => heartP(x, y, 1.3, '#fff')).join('')}
       <path d="M100 14 v54" stroke="#5b4040" stroke-width="1.6"/>`
    : `<rect x="70" y="16" width="60" height="50" rx="4" fill="#bfe6ff" ${HL}/><path d="M100 16 v50 M70 41 h60" stroke="#5b4040" stroke-width="2"/>
       <circle cx="116" cy="28" r="6" fill="#ffe27a"/><path d="M76 58 q8 -6 14 0 q6 -6 12 0" fill="#fff" opacity=".8"/>
       <path d="M64 14 q8 26 2 54 h-6 v-54z M136 14 q-8 26 -2 54 h6 v-54z" fill="${curtain}" ${HL}/>`;
  let deco = '';
  if (id === 'yukina') {
    deco = `<rect x="14" y="70" width="44" height="24" rx="6" fill="#fff" ${HL}/><rect x="14" y="64" width="16" height="12" rx="5" fill="#8ec5f2" ${HL}/><path d="M14 82 h44" stroke="#8ec5f2" stroke-width="5"/>
      <rect x="150" y="66" width="20" height="22" rx="4" fill="#fff" ${HL}/>${[[154, 60], [162, 56], [168, 62], [158, 66]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="${x % 4 ? '#8ec5f2' : '#b48ef0'}" stroke="#5b4040" stroke-width="1.2"/>`).join('')}
      <g transform="translate(174 80) scale(.32)">${ICONS.blueberry}</g>`;
  } else if (id === 'mofu') {
    deco = `<rect x="14" y="70" width="44" height="24" rx="6" fill="#fff" ${HL}/><rect x="14" y="64" width="16" height="12" rx="5" fill="#ffc0d6" ${HL}/><path d="M14 82 h44" stroke="#b48ef0" stroke-width="5"/>
      <rect x="152" y="72" width="16" height="16" rx="3" fill="#e2b483" ${HL}/>${[150, 156, 162, 168].map((x, i) => `<path d="M${160} 72 L${x} ${52 + i % 2 * 4}" stroke="#6cb85a" stroke-width="1.6"/><ellipse cx="${x}" cy="${52 + i % 2 * 4}" rx="2.4" ry="4" fill="#b48ef0"/>`).join('')}
      <g transform="translate(20 34) scale(.4)">${ICONS.cherry}</g>`;
  } else {
    deco = `<path d="M30 30 c-10 -14 -30 -4 -20 8 l20 16 l20 -16 c10 -12 -10 -22 -20 -8z" fill="#fff" ${HL}/><path d="M30 34 c-6 -8 -16 -2 -11 4 l11 9 l11 -9 c5 -6 -5 -12 -11 -4z" fill="#8ec5f2"/>
      <rect x="140" y="62" width="50" height="22" rx="8" fill="#b48ef0" ${HL}/><rect x="136" y="72" width="58" height="18" rx="7" fill="#c9b0f7" ${HL}/><path d="M144 90 v4 M186 90 v4" stroke="#5b4040" stroke-width="3" stroke-linecap="round"/>`;
  }
  return `<svg viewBox="0 0 200 ${thumb ? 100 : 110}" class="hk-roomsvg" preserveAspectRatio="xMidYMax slice">
    <rect width="200" height="78" fill="${wall[0]}"/>${Array.from({ length: 12 }, (_, i) => `<rect x="${i * 17}" y="0" width="8" height="78" fill="${wall[1]}"/>`).join('')}
    <rect y="78" width="200" height="32" fill="#e8cfae"/><path d="M0 78 h200" stroke="#c9a57c" stroke-width="3"/>
    ${win}<rect x="60" y="66" width="80" height="6" rx="3" fill="#fff" ${HL}/>${deco}</svg>`;
}
function screenHkRoom(id, fresh) {
  const r = HK_ROOMS[id];
  let closed = false;
  const who = id === 'futari' ? ['yukina', 'mofu'] : [id];
  $('#app').innerHTML = `
    <div class="screen himitsu hkroom hk-r-${id}">
      ${hkHeader(r.name)}
      <div class="layout">
        <section class="interior hk-roomview" id="rv"><div id="rbg"></div>
          ${who.map((w, i) => `<div class="hk-in ${w}" data-w="${w}" style="left:${who.length > 1 ? 38 + i * 24 : 50}%"><div class="hk-sway">${hkCharSVG(w, 'happy')}</div><div class="wbubble"></div></div>`).join('')}
          <div class="hk-love" id="love"></div>
        </section>
        <section class="menu"><div class="qcard">
          <p class="qtext">${fresh ? `${r.name}が ひらいたよ!` : `${r.name}へ ようこそ`}</p>
          <button class="btn pink big" id="curtain">カーテンを しめる</button>
          <p class="muted">${who.map(w => HK_CHARS[w].name).join('と ')}を タップすると おしゃべりするよ</p>
          <button class="btn sub" id="toHouse">おうちの まえへ</button>
        </div></section>
      </div>
    </div>`;
  const draw = () => { $('#rbg').innerHTML = hkRoomSVG(id, closed); };
  draw();
  const lines = {
    yukina: ['ブルーベリー だいすき!', 'あじさい きれいでしょ?', 'モフと あそびたいな'],
    mofu: ['さくらんぼ たべたい〜', 'ラベンダー いいにおい', 'ゆきなと いっしょが いちばん♡'],
  };
  $$('.hk-in').forEach(el => el.onclick = () => { sfx('tap'); hkSay(el, pick(lines[el.dataset.w])); });
  $('#curtain').onclick = () => {
    closed = !closed;
    draw();
    $('#curtain').textContent = closed ? 'カーテンを あける' : 'カーテンを しめる';
    if (closed) {
      sfx('fanfare');
      const lv = $('#love');
      lv.innerHTML = `<b>かわいい!</b>${Array.from({ length: 8 }, (_, i) => `<i style="left:${8 + i * 11}%;animation-delay:${i * .12}s">${iconSVG('hkheart')}</i>`).join('')}`;
      lv.classList.remove('go'); void lv.offsetWidth; lv.classList.add('go');
      speak('かわいい!');
      const first = $('.hk-in');
      hkSay(first, 'ハートの カーテン かわいい♡');
    } else sfx('tap');
  };
  $('#back').onclick = () => screenHkHouse();
  $('#toHouse').onclick = () => screenHkHouse();
  if (fresh) sparkle($('#rv'), 20);
}
