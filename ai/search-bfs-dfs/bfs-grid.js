// Griddagi BFS (Breadth-First Search - Kenglik bo'yicha qidiruv) algoritmi

// Gridni aniqlaymiz: '.' - bo'sh katak, 'X' - to'siq (devor)
// 'S' - boshlanish nuqtasi, 'G' - maqsad
const matrix = [
  ['S', '.', '.', 'X', '.'],
  ['X', 'X', '.', 'X', '.'],
  ['.', '.', '.', '.', '.'],
  ['.', 'X', 'X', 'X', '.'],
  ['.', 'G', '.', '.', '.']
];

// BFS funksiyasi: grid, boshlanish va maqsad koordinatalarini qabul qiladi
function bfs(matrix, start, goal) {
  const queue = [start];
  const visited = new Set();
  visited.add(`${start[0]},${start[1]}`);
  const parent = {};

  const rows = matrix.length;
  const cols = matrix[0].length;
  const directions = [[-1, 0], [1, 0], [0, -1], [0, 1]];

  while (queue.length > 0) {
    const [r, c] = queue.shift();

    if (r === goal[0] && c === goal[1]) {
      return reconstructPath(parent, start, goal);
    }

    for (const [dr, dc] of directions) {
      const nr = r + dr;
      const nc = c + dc;

      if (nr < 0 || nr >= rows || nc < 0 || nc >= cols) continue;
      if (matrix[nr][nc] === 'X') continue;

      const key = `${nr},${nc}`;
      if (visited.has(key)) continue;

      visited.add(key);
      parent[key] = `${r},${c}`;
      queue.push([nr, nc]);
    }
  }

  return null;
}

// Topilgan yo'lni boshlanishdan maqsadgacha tiklash funksiyasi
function reconstructPath(parent, start, goal) {
  const path = [];
  let current = `${goal[0]},${goal[1]}`;
  const startKey = `${start[0]},${start[1]}`;

  while (current !== startKey) {
    const [r, c] = current.split(',').map(Number);
    path.push([r, c]);
    current = parent[current];
  }

  path.push(start);
  return path.reverse();
}

// Boshlanish va maqsad nuqtalarini topamiz
let start = null;
let goal = null;

for (let r = 0; r < matrix.length; r++) {
  for (let c = 0; c < matrix[0].length; c++) {
    if (matrix[r][c] === 'S') start = [r, c];
    if (matrix[r][c] === 'G') goal = [r, c];
  }
}

const path = bfs(matrix, start, goal);

if (path) {
  console.log("Yo'l topildi! Qadamlar soni:", path.length - 1);
  visualizePath(matrix, path);
} else {
  console.log("Yo'l topilmadi!");
}

// Yo'lni gridda '*' belgisi bilan ko'rsatuvchi funksiya
function visualizePath(grid, path) {
  const copy = grid.map(row => [...row]);

  for (const [r, c] of path) {
    if (copy[r][c] !== 'S' && copy[r][c] !== 'G') {
      copy[r][c] = '*';
    }
  }

  console.log("\nYo'l vizual ko'rinishi:");
  for (const row of copy) {
    console.log(row.join(' '));
  }
}
