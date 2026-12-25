/* ============================================================================
   Bosqichlar generatori (faqat ishlab chiqish uchun) — tools/generate-levels.js

   Ishlatish:  node tools/generate-levels.js

   Har bir nomzod bosqich quyidagi shartlarga javob berishi kerak:
     1) Boshida S -> G yo'li BOR (o'yinchi darhol natijani ko'radi)
     2) 0 ta devor bilan yechilmaydi  (ya'ni bu haqiqiy jumboq)
     3) m ta devor bilan yechiladi, 1 <= m <= maxM
     4) m — topilgan eng kichik yechim (iterativ chuqurlashuv tufayli)
   ========================================================================== */

const path = require('path');
const fs = require('fs');
const E = require(path.join(__dirname, '..', 'engine.js'));

const { bfs, parseLevel, pathCollectsAll, solve, mulberry32, key } = E;

/* -------------------------------------------------------------------------- */
/* Yordamchilar                                                               */
/* -------------------------------------------------------------------------- */

function buildGrid(size, wallP, rng) {
  const g = [];
  for (let r = 0; r < size; r++) {
    const row = [];
    for (let c = 0; c < size; c++) row.push(rng() < wallP ? 'X' : '.');
    g.push(row);
  }
  return g;
}

function manhattan(a, b) {
  return Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]);
}

/* -------------------------------------------------------------------------- */
/* Bitta nomzod bosqich yasash                                                */
/* -------------------------------------------------------------------------- */

function makeCandidate(cfg, rng, attempt) {
  const size = cfg.size;
  const g = buildGrid(size, cfg.wallP, rng);

  /* Bo'sh kataklar ro'yxati */
  const empties = [];
  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) if (g[r][c] === '.') empties.push([r, c]);
  }
  if (empties.length < cfg.coins + 2) return null;

  /* S va G ni tanlaymiz — imkon qadar uzoq */
  let start = null;
  let goal = null;
  let bestD = -1;
  for (let t = 0; t < 40; t++) {
    const a = empties[Math.floor(rng() * empties.length)];
    const b = empties[Math.floor(rng() * empties.length)];
    const d = manhattan(a, b);
    if (d > bestD) { bestD = d; start = a; goal = b; }
  }
  if (bestD < size) return null;

  g[start[0]][start[1]] = 'S';
  g[goal[0]][goal[1]] = 'G';

  /* Olmoslarni bo'sh kataklarga qo'yamiz */
  const pool = empties.filter(
    ([r, c]) => g[r][c] === '.' &&
      !(r === start[0] && c === start[1]) &&
      !(r === goal[0] && c === goal[1])
  );
  E.shuffle(pool, rng);
  const coins = pool.slice(0, cfg.coins);
  if (coins.length < cfg.coins) return null;
  for (const [r, c] of coins) g[r][c] = 'C';

  const level = { grid: g.map((row) => row.join('')), budget: 0 };

  /* 1) Boshida yo'l bormi? */
  const p = parseLevel(level);
  const initial = bfs(p.base, p.start, p.goal, null);
  if (!initial.path) return null;

  /* 2) 0 devor bilan yechilmasin (aks holda jumboq emas) */
  if (pathCollectsAll(initial.path, p.coins)) return null;

  /* 3) Eng kichik yechimni qidiramiz */
  const res = solve(level, {
    timeLimit: cfg.solveMs || 700,
    maxBudget: cfg.maxM || 4,
    seed: (attempt * 7919 + size * 131 + cfg.coins * 17) >>> 0
  });
  if (!res) return null;

  const m = res.count;
  if (m < cfg.minM || m > cfg.maxM) return null;

  level.budget = m + 2;
  level.starWalls = [m, m + 1, m + 2];
  level.solution = Array.from(res.walls);
  return level;
}

/* -------------------------------------------------------------------------- */
/* Konfiguratsiya — qaysi turdagi bosqichlar kerak                            */
/* -------------------------------------------------------------------------- */

const CONFIG = [
  { size: 5, wallP: 0.08, coins: 1, minM: 1, maxM: 3 },
  { size: 5, wallP: 0.10, coins: 2, minM: 1, maxM: 3 },
  { size: 6, wallP: 0.10, coins: 2, minM: 2, maxM: 4 },
  { size: 6, wallP: 0.12, coins: 2, minM: 2, maxM: 4 },
  { size: 6, wallP: 0.12, coins: 3, minM: 2, maxM: 4 },
  { size: 7, wallP: 0.10, coins: 3, minM: 2, maxM: 5 },
  { size: 7, wallP: 0.12, coins: 3, minM: 3, maxM: 5 },
  { size: 7, wallP: 0.12, coins: 4, minM: 3, maxM: 5 },
  { size: 7, wallP: 0.15, coins: 4, minM: 3, maxM: 5 },
  { size: 8, wallP: 0.12, coins: 4, minM: 3, maxM: 5 }
];

const NAMES = [
  'Birinchi qadam',
  'Ikki olmos',
  'Tor yo\'lak',
  'Aylanma yo\'l',
  'Uch olmos',
  'Katta labirint',
  'Chuqur burilish',
  'To\'rt olmos',
  'Tuzoq',
  'Yakuniy sinov'
];

/* -------------------------------------------------------------------------- */
/* Asosiy tsikl                                                               */
/* -------------------------------------------------------------------------- */

const rng = mulberry32(20261013);
const levels = [];

for (let i = 0; i < CONFIG.length; i++) {
  const cfg = CONFIG[i];
  let found = null;
  const t0 = Date.now();

  for (let attempt = 1; attempt <= 400 && Date.now() - t0 < 25000; attempt++) {
    const cand = makeCandidate(cfg, rng, i * 1000 + attempt);
    if (cand) { found = cand; break; }
  }

  if (!found) {
    console.error(`!! ${i + 1}-bosqich topilmadi (size=${cfg.size}, coins=${cfg.coins})`);
    continue;
  }

  found.name = NAMES[i] || `Bosqich ${i + 1}`;
  levels.push(found);
  console.log(
    `${String(i + 1).padStart(2)}. ${found.name.padEnd(18)} ` +
    `${cfg.size}x${cfg.size}  olmos=${cfg.coins}  min devor=${found.starWalls[0]}  ` +
    `byudjet=${found.budget}  (${Date.now() - t0}ms)`
  );
}

/* -------------------------------------------------------------------------- */
/* levels.js faylini yozamiz                                                  */
/* -------------------------------------------------------------------------- */

let out = '';
out += '/* ============================================================================\n';
out += '   BOSQICHLAR — levels.js\n';
out += '   ----------------------------------------------------------------------------\n';
out += '   Bu fayl tools/generate-levels.js tomonidan yaratilgan va TEKSHIRILGAN.\n';
out += '   Har bir bosqich: 0 devor bilan yechilmaydi, lekin starWalls[0] ta devor\n';
out += '   bilan yechiladi. Ya\'ni har birini yechish MUMKIN.\n';
out += '\n';
out += '   grid      : kataklar. "S" boshlanish, "G" maqsad, "X" qattiq devor,\n';
out += '               "C" olmos, "." bo\'sh katak\n';
out += '   budget    : o\'yinchi qo\'ya oladigan devorlar soni\n';
out += '   starWalls : [3 yulduz, 2 yulduz, 1 yulduz] uchun devor chegaralari\n';
out += '   solution  : namuna yechim (maslahat tugmasi va tekshiruv uchun)\n';
out += '   ========================================================================== */\n\n';
out += 'var LEVELS = [\n';

for (const lv of levels) {
  out += '  {\n';
  out += `    name: ${JSON.stringify(lv.name)},\n`;
  out += '    grid: [\n';
  for (const row of lv.grid) out += `      ${JSON.stringify(row)},\n`;
  out += '    ],\n';
  out += `    budget: ${lv.budget},\n`;
  out += `    starWalls: [${lv.starWalls.join(', ')}],\n`;
  out += `    solution: [${lv.solution.map((s) => JSON.stringify(s)).join(', ')}]\n`;
  out += '  },\n';
}

out += '];\n\n';
out += 'if (typeof module !== \'undefined\' && module.exports) {\n';
out += '  module.exports = { LEVELS: LEVELS };\n';
out += '}\n';

fs.writeFileSync(path.join(__dirname, '..', 'levels.js'), out, 'utf8');
console.log(`\nlevels.js yozildi: ${levels.length} ta bosqich.`);
