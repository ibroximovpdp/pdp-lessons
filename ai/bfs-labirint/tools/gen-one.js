/* Bitta qo'shimcha bosqich yasash:  node tools/gen-one.js <size> <wallP> <coins> <maxM> <seed> */
const path = require('path');
const E = require(path.join(__dirname, '..', 'engine.js'));
const { bfs, parseLevel, pathCollectsAll, solve, mulberry32, shuffle } = E;

const size = Number(process.argv[2] || 8);
const wallP = Number(process.argv[3] || 0.14);
const nCoins = Number(process.argv[4] || 3);
const maxM = Number(process.argv[5] || 5);
const seed = Number(process.argv[6] || 777);

function manhattan(a, b) { return Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]); }

const rng = mulberry32(seed);
const t0 = Date.now();
let out = null;

for (let attempt = 1; attempt <= 3000 && Date.now() - t0 < 90000; attempt++) {
  const g = [];
  for (let r = 0; r < size; r++) {
    const row = [];
    for (let c = 0; c < size; c++) row.push(rng() < wallP ? 'X' : '.');
    g.push(row);
  }
  const empties = [];
  for (let r = 0; r < size; r++) for (let c = 0; c < size; c++) if (g[r][c] === '.') empties.push([r, c]);
  if (empties.length < nCoins + 2) continue;

  let start = null, goal = null, bestD = -1;
  for (let t = 0; t < 40; t++) {
    const a = empties[Math.floor(rng() * empties.length)];
    const b = empties[Math.floor(rng() * empties.length)];
    const d = manhattan(a, b);
    if (d > bestD) { bestD = d; start = a; goal = b; }
  }
  if (bestD < size) continue;

  g[start[0]][start[1]] = 'S';
  g[goal[0]][goal[1]] = 'G';

  const pool = empties.filter(([r, c]) => g[r][c] === '.');
  shuffle(pool, rng);
  const coins = pool.slice(0, nCoins);
  if (coins.length < nCoins) continue;
  for (const [r, c] of coins) g[r][c] = 'C';

  const level = { grid: g.map((row) => row.join('')), budget: 0 };
  const p = parseLevel(level);
  const init = bfs(p.base, p.start, p.goal, null);
  if (!init.path) continue;
  if (pathCollectsAll(init.path, p.coins)) continue;

  const res = solve(level, { timeLimit: 2500, maxBudget: maxM, seed: attempt });
  if (!res || res.count < 3) continue;

  out = {
    grid: level.grid,
    budget: res.count + 2,
    starWalls: [res.count, res.count + 1, res.count + 2],
    solution: Array.from(res.walls)
  };
  break;
}

if (!out) { console.error('topilmadi'); process.exit(1); }
console.log('  {');
console.log('    name: "Yakuniy sinov",');
console.log('    grid: [');
for (const row of out.grid) console.log('      ' + JSON.stringify(row) + ',');
console.log('    ],');
console.log('    budget: ' + out.budget + ',');
console.log('    starWalls: [' + out.starWalls.join(', ') + '],');
console.log('    solution: [' + out.solution.map((s) => JSON.stringify(s)).join(', ') + ']');
console.log('  },');
