/* ============================================================================
   Bosqichlarni mustaqil tekshirish:  node tools/verify-levels.js
   Har bir bosqich uchun:
     1) S va G mavjud
     2) Boshida S -> G yo'li bor
     3) 0 devor bilan YECHILMAYDI (jumboq ekanligi)
     4) solution[] yozuvi haqiqatan yechadimi
     5) starWalls to'g'ri tartibda va budget >= starWalls[2]
   ========================================================================== */
const path = require('path');
const E = require(path.join(__dirname, '..', 'engine.js'));
const { bfs, parseLevel, pathCollectsAll, key } = E;
const { LEVELS } = require(path.join(__dirname, '..', 'levels.js'));

let ok = 0;
let fail = 0;

LEVELS.forEach((lv, i) => {
  const p = parseLevel(lv);
  const problems = [];

  if (!p.start) problems.push('S topilmadi');
  if (!p.goal) problems.push('G topilmadi');
  if (p.coins.length === 0) problems.push('olmos yo\'q');

  const init = bfs(p.base, p.start, p.goal, null);
  if (!init.path) problems.push('boshida yo\'l yo\'q');
  if (pathCollectsAll(init.path, p.coins)) problems.push('0 devor bilan yechiladi (jumboq emas)');

  const solWalls = new Set(lv.solution || []);
  const solRes = bfs(p.base, p.start, p.goal, solWalls);
  const solOk = pathCollectsAll(solRes.path, p.coins);
  if (!solOk) problems.push('solution[] yechmaydi');

  if (!(lv.starWalls[0] <= lv.starWalls[1] && lv.starWalls[1] <= lv.starWalls[2])) {
    problems.push('starWalls tartibi buzuq');
  }
  if (lv.budget < lv.starWalls[2]) problems.push('budget starWalls[2] dan kichik');

  const label = `${String(i + 1).padStart(2)}. ${lv.name}`;
  if (problems.length) {
    fail++;
    console.log(`X  ${label} -> ${problems.join('; ')}`);
  } else {
    ok++;
    console.log(
      `OK ${label}  ${p.rows}x${p.cols}  olmos=${p.coins.length}  ` +
      `yechim=${solWalls.size} devor  yo'l=${solRes.path.length - 1} qadam  ` +
      `byudjet=${lv.budget}  yulduz=${lv.starWalls.join('/')}`
    );
  }
});

console.log(`\nJami: ${ok} ta yaroqli, ${fail} ta muammoli.`);
process.exit(fail ? 1 : 0);
