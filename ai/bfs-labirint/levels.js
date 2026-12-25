/* ============================================================================
   BOSQICHLAR — levels.js
   ----------------------------------------------------------------------------
   Bu fayl tools/generate-levels.js tomonidan yaratilgan va TEKSHIRILGAN.
   Har bir bosqich: 0 devor bilan yechilmaydi, lekin starWalls[0] ta devor
   bilan yechiladi. Ya'ni har birini yechish MUMKIN.

   grid      : kataklar. "S" boshlanish, "G" maqsad, "X" qattiq devor,
               "C" olmos, "." bo'sh katak
   budget    : o'yinchi qo'ya oladigan devorlar soni
   starWalls : [3 yulduz, 2 yulduz, 1 yulduz] uchun devor chegaralari
   solution  : namuna yechim (maslahat tugmasi va tekshiruv uchun)
   ========================================================================== */

var LEVELS = [
  {
    name: "Birinchi qadam",
    grid: [
      "X...X",
      "..XXG",
      ".....",
      "S...C",
      ".....",
    ],
    budget: 3,
    starWalls: [1, 2, 3],
    solution: ["2,3"]
  },
  {
    name: "Ikki olmos",
    grid: [
      ".X...",
      "C...S",
      "C..X.",
      "....X",
      "G....",
    ],
    budget: 4,
    starWalls: [2, 3, 4],
    solution: ["3,2", "2,1"]
  },
  {
    name: "Tor yo'lak",
    grid: [
      "....S.",
      "......",
      ".....C",
      "...C..",
      "......",
      ".G....",
    ],
    budget: 6,
    starWalls: [4, 5, 6],
    solution: ["5,5", "0,3", "1,4", "4,4"]
  },
  {
    name: "Aylanma yo'l",
    grid: [
      "....C.",
      "X...GX",
      "......",
      ".CX...",
      ".X....",
      "S.....",
    ],
    budget: 5,
    starWalls: [3, 4, 5],
    solution: ["1,3", "2,4", "2,0"]
  },
  {
    name: "Uch olmos",
    grid: [
      "......",
      "..C.CS",
      "......",
      "X.C...",
      "...X.X",
      "G...X.",
    ],
    budget: 4,
    starWalls: [2, 3, 4],
    solution: ["2,3", "3,4"]
  },
  {
    name: "Katta labirint",
    grid: [
      ".X..CG.",
      "X.....X",
      "X......",
      "...X...",
      ".C..C..",
      ".S.....",
      "......X",
    ],
    budget: 4,
    starWalls: [2, 3, 4],
    solution: ["3,1", "3,2"]
  },
  {
    name: "Chuqur burilish",
    grid: [
      ".G.....",
      ".....X.",
      "C......",
      ".CX....",
      ".......",
      ".X...CS",
      ".X.X...",
    ],
    budget: 6,
    starWalls: [4, 5, 6],
    solution: ["0,2", "4,6", "2,1", "1,2"]
  },
  {
    name: "To'rt olmos",
    grid: [
      "S....X.",
      "....C..",
      "..C.X..",
      ".....CX",
      "X.X..C.",
      ".....G.",
      ".......",
    ],
    budget: 6,
    starWalls: [4, 5, 6],
    solution: ["3,1", "1,1", "3,3", "0,2"]
  },
  {
    name: "Tuzoq",
    grid: [
      "......G",
      "XX.CC..",
      "X.....X",
      "...XX..",
      "X....X.",
      "...C...",
      "..SC...",
    ],
    budget: 5,
    starWalls: [3, 4, 5],
    solution: ["6,1", "0,5", "5,2"]
  },
  {
    name: "Yakuniy sinov",
    grid: [
      ".....X..",
      "..X.....",
      ".......G",
      "......X.",
      "X.XCC...",
      "....CX..",
      "...X..C.",
      "S..XX...",
    ],
    budget: 6,
    starWalls: [4, 5, 6],
    solution: ["2,5", "5,3", "1,5", "4,5"]
  },
];

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { LEVELS: LEVELS };
}
