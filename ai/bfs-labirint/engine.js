/* ============================================================================
   BFS LABIRINT — O'yin dvigateli (engine.js)
   ----------------------------------------------------------------------------
   Bu fayl BRAUZERDA ham, NODE.JS da ham ishlaydi (levels tekshirish uchun).

   Asosiy algoritm — BFS (Breadth-First Search / Kenglik bo'yicha qidiruv).
   Aynan sizning kodingizdagi mantiq, faqat kengaytirilgan:
     • bfs()      -> eng qisqa yo'l + BFS "to'lqin" tartibi (animatsiya uchun)
     • solve()    -> bosqichni yechadigan devorlar to'plamini topadi (maslahat)

   Katak belgilari:
     'S' - boshlanish     'G' - maqsad
     '.' - bo'sh katak     'X' - qattiq devor (o'zgarmaydi)
     'C' - olmos (coin)   - o'ynaladigan devorlar alohida Set'da saqlanadi
   ========================================================================== */

/* To'rt yo'nalish: yuqori, past, chap, o'ng (dr - qator, dc - ustun) */
var DIRS = [
  [-1, 0],
  [1, 0],
  [0, -1],
  [0, 1]
];

/* "qator,ustun" ko'rinishidagi kalit — sizning kodingizdagi kabi */
function key(r, c) {
  return r + ',' + c;
}

/* ---------------------------------------------------------------------------
   multiply-with-carry emas, oddiy va tez PRNG (takrorlanuvchi tasodif uchun)
   ------------------------------------------------------------------------- */
function mulberry32(seed) {
  var a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    var t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffle(arr, rng) {
  for (var i = arr.length - 1; i > 0; i--) {
    var j = Math.floor(rng() * (i + 1));
    var tmp = arr[i];
    arr[i] = arr[j];
    arr[j] = tmp;
  }
  return arr;
}

/* ---------------------------------------------------------------------------
   BFS — Kenglik bo'yicha qidiruv
   ---------------------------------------------------------------------------
   base   : 2 o'lchamli massiv (matrix)
   start  : [qator, ustun]
   goal   : [qator, ustun]
   walls  : Set("qator,ustun") — o'yinchi qo'ygan devorlar (ixtiyoriy)

   Qaytaradi:
   {
     path  : [[r,c], ...] | null   -> eng qisqa yo'l (boshidan oxirigacha)
     order : [{r,c,d}, ...]        -> BFS kataklarni qanday tartibda ko'rdi
     dist  : { "r,c": masofa }     -> har bir katakgacha bo'lgan qadamlar
   }
   ------------------------------------------------------------------------- */
function bfs(base, start, goal, walls) {
  var rows = base.length;
  var cols = base[0].length;

  function isWall(r, c) {
    return base[r][c] === 'X' || (walls && walls.has(key(r, c)));
  }

  /* Navbat (queue) — BFS uchun asosiy ma'lumot strukturasi (FIFO) */
  var queue = [start];

  /* Ko'rilgan kataklar */
  var visited = new Set();
  visited.add(key(start[0], start[1]));

  /* Ota-onalar — yo'lni tiklash uchun */
  var parent = {};
  var dist = {};
  dist[key(start[0], start[1])] = 0;

  /* BFS to'lqinining tartibi — animatsiya uchun */
  var order = [{ r: start[0], c: start[1], d: 0 }];

  while (queue.length > 0) {
    /* Navbatning boshidan joriy katakni olamiz (FIFO) */
    var cur = queue.shift();
    var r = cur[0];
    var c = cur[1];

    /* Maqsadga yetdikmi? */
    if (r === goal[0] && c === goal[1]) {
      return { path: reconstructPath(parent, start, goal), order: order, dist: dist };
    }

    /* Har bir yo'nalishni tekshiramiz */
    for (var i = 0; i < DIRS.length; i++) {
      var nr = r + DIRS[i][0];
      var nc = c + DIRS[i][1];

      /* Grid chegarasida ekanligini tekshiramiz */
      if (nr < 0 || nr >= rows || nc < 0 || nc >= cols) continue;

      /* To'siqmi? */
      if (isWall(nr, nc)) continue;

      /* Avval ko'rilganmi? */
      var k = key(nr, nc);
      if (visited.has(k)) continue;

      /* Ko'rilgan deb belgilaymiz */
      visited.add(k);

      /* Ota-onasini saqlaymiz */
      parent[k] = key(r, c);
      dist[k] = dist[key(r, c)] + 1;
      order.push({ r: nr, c: nc, d: dist[k] });

      /* Navbatning oxiriga qo'shamiz */
      queue.push([nr, nc]);
    }
  }

  /* Navbat tugadi, maqsad topilmadi */
  return { path: null, order: order, dist: dist };
}

/* Topilgan yo'lni boshidan oxirigacha tiklash */
function reconstructPath(parent, start, goal) {
  var path = [];
  var current = key(goal[0], goal[1]);
  var startKey = key(start[0], start[1]);

  while (current !== startKey) {
    var parts = current.split(',');
    path.push([Number(parts[0]), Number(parts[1])]);
    current = parent[current];
    if (current === undefined) return null; /* xavfsizlik uchun */
  }

  path.push([start[0], start[1]]);
  return path.reverse();
}

/* ---------------------------------------------------------------------------
   Bosqichni tahlil qilish
   ------------------------------------------------------------------------- */
function parseLevel(level) {
  var base = level.grid.map(function (row) { return row.split(''); });
  var start = null;
  var goal = null;
  var coins = [];

  for (var r = 0; r < base.length; r++) {
    for (var c = 0; c < base[r].length; c++) {
      var ch = base[r][c];
      if (ch === 'S') start = [r, c];
      else if (ch === 'G') goal = [r, c];
      else if (ch === 'C') coins.push(key(r, c));
    }
  }

  return {
    base: base,
    rows: base.length,
    cols: base[0].length,
    start: start,
    goal: goal,
    coins: coins
  };
}

/* Yo'l barcha olmoslarni yig'ib o'tadimi? */
function pathCollectsAll(path, coins) {
  if (!path) return false;
  var on = new Set();
  for (var i = 0; i < path.length; i++) on.add(key(path[i][0], path[i][1]));
  for (var j = 0; j < coins.length; j++) {
    if (!on.has(coins[j])) return false;
  }
  return true;
}

/* ---------------------------------------------------------------------------
   SOLVE — bosqichni yecha oladigan devorlar to'plamini qidiradi.
   Bu "Maslahat / Yechim" tugmasi uchun ishlatiladi.

   Usul: iterativ chuqurlashuvchi tasodifiy DFS.
   Muhim evristika: eng qisqa yo'lni o'zgartirish uchun faqat
   SHU YO'LDA (yoki unga qo'shni) kataklarga devor qo'yish mantiqan.
   Bu qidiruv maydonini keskin kichraytiradi.
   ------------------------------------------------------------------------- */
function solve(level, opts) {
  opts = opts || {};
  var timeLimit = opts.timeLimit || 1500;
  var maxBudget = opts.maxBudget == null ? 12 : opts.maxBudget;
  var rng = mulberry32(opts.seed == null ? 20261013 : opts.seed);

  var p = parseLevel(level);
  var deadline = Date.now() + timeLimit;
  var timedOut = false;

  function solves(walls) {
    var res = bfs(p.base, p.start, p.goal, walls);
    return pathCollectsAll(res.path, p.coins);
  }

  function candidates(walls) {
    var res = bfs(p.base, p.start, p.goal, walls);
    var out = [];
    var seen = new Set();

    function add(r, c) {
      if (r < 0 || r >= p.rows || c < 0 || c >= p.cols) return;
      var k = key(r, c);
      if (seen.has(k)) return;
      var ch = p.base[r][c];
      if (ch === 'S' || ch === 'G' || ch === 'X') return;
      if (walls.has(k)) return;
      seen.add(k);
      out.push(k);
    }

    if (res.path) {
      for (var i = 0; i < res.path.length; i++) {
        var r = res.path[i][0];
        var c = res.path[i][1];
        add(r, c);
        for (var d = 0; d < DIRS.length; d++) add(r + DIRS[d][0], c + DIRS[d][1]);
      }
    } else {
      for (var rr = 0; rr < p.rows; rr++) {
        for (var cc = 0; cc < p.cols; cc++) add(rr, cc);
      }
    }

    return shuffle(out, rng);
  }

  function dfs(walls, budget) {
    if (Date.now() > deadline) { timedOut = true; return null; }
    if (solves(walls)) return new Set(walls);
    if (walls.size >= budget) return null;

    var cands = candidates(walls);
    for (var i = 0; i < cands.length; i++) {
      walls.add(cands[i]);
      var res = dfs(walls, budget);
      walls.delete(cands[i]);
      if (res) return res;
      if (timedOut) return null;
    }
    return null;
  }

  for (var budget = 0; budget <= maxBudget; budget++) {
    var found = dfs(new Set(), budget);
    if (found) return { walls: found, count: found.size };
    if (timedOut) return null;
  }
  return null;
}

/* ---------------------------------------------------------------------------
   Node.js uchun eksport (brauzerda shunchaki e'tiborsiz qoldiriladi)
   ------------------------------------------------------------------------- */
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    DIRS: DIRS,
    key: key,
    mulberry32: mulberry32,
    shuffle: shuffle,
    bfs: bfs,
    reconstructPath: reconstructPath,
    parseLevel: parseLevel,
    pathCollectsAll: pathCollectsAll,
    solve: solve
  };
}
