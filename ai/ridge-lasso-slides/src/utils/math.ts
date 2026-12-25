/**
 * Authentic mathematical utilities for interactive demonstrations.
 * All regression weights use x, w, b notation.
 */

export interface Point2D {
  x: number;
  y: number;
}

/** Ordinary least squares closed-form for 1D: y_hat = w*x + b */
export function fitLinear1D(points: Point2D[]): { w: number; b: number } {
  const m = points.length;
  if (m === 0) return { w: 0, b: 0 };
  const meanX = points.reduce((s, p) => s + p.x, 0) / m;
  const meanY = points.reduce((s, p) => s + p.y, 0) / m;
  let num = 0;
  let den = 0;
  for (const p of points) {
    const dx = p.x - meanX;
    num += dx * (p.y - meanY);
    den += dx * dx;
  }
  const w = den === 0 ? 0 : num / den;
  const b = meanY - w * meanX;
  return { w, b };
}

/** Half-MSE cost: J(w, b) = 1/(2m) * sum((w*x_i + b - y_i)^2) */
export function computeHalfMSE(points: Point2D[], w: number, b: number): number {
  const m = points.length;
  if (m === 0) return 0;
  let sumSq = 0;
  for (const p of points) {
    const err = w * p.x + b - p.y;
    sumSq += err * err;
  }
  return sumSq / (2 * m);
}

/** Solve linear system A * x = b using Gaussian elimination with partial pivoting */
export function solveLinearSystem(A: number[][], b: number[]): number[] {
  const n = b.length;
  const M = A.map((row, i) => [...row, b[i]]);

  for (let col = 0; col < n; col++) {
    let maxRow = col;
    for (let r = col + 1; r < n; r++) {
      if (Math.abs(M[r][col]) > Math.abs(M[maxRow][col])) {
        maxRow = r;
      }
    }
    [M[col], M[maxRow]] = [M[maxRow], M[col]];
    const pivot = M[col][col];
    if (Math.abs(pivot) < 1e-12) {
      M[col][col] = 1e-12;
    }
    for (let r = col + 1; r < n; r++) {
      const factor = M[r][col] / M[col][col];
      for (let c = col; c <= n; c++) {
        M[r][c] -= factor * M[col][c];
      }
    }
  }

  const x = new Array(n).fill(0);
  for (let i = n - 1; i >= 0; i--) {
    let sum = M[i][n];
    for (let j = i + 1; j < n; j++) {
      sum -= M[i][j] * x[j];
    }
    x[i] = sum / M[i][i];
  }
  return x;
}

/** Fit polynomial of given degree (with tiny ridge 1e-8 for numerical stability) */
export function fitPolynomial(points: Point2D[], degree: number): number[] {
  const d = degree + 1;
  const X: number[][] = points.map((p) => {
    const row = new Array(d);
    let val = 1;
    for (let j = 0; j < d; j++) {
      row[j] = val;
      val *= p.x;
    }
    return row;
  });

  // Compute X^T X + 1e-8 * I
  const XtX: number[][] = Array.from({ length: d }, () => new Array(d).fill(0));
  const Xty: number[] = new Array(d).fill(0);

  for (let i = 0; i < points.length; i++) {
    for (let j = 0; j < d; j++) {
      Xty[j] += X[i][j] * points[i].y;
      for (let k = 0; k < d; k++) {
        XtX[j][k] += X[i][j] * X[i][k];
      }
    }
  }
  for (let j = 1; j < d; j++) {
    XtX[j][j] += 1e-7;
  }
  return solveLinearSystem(XtX, Xty);
}

export function evalPolynomial(weights: number[], x: number): number {
  let res = 0;
  let xp = 1;
  for (let j = 0; j < weights.length; j++) {
    res += weights[j] * xp;
    xp *= x;
  }
  return res;
}

/**
 * Exact projection of 2D point z = (z1, z2) onto L2 ball: w1^2 + w2^2 <= t^2
 * Here radius = t.
 */
export function projectL2Ball(z1: number, z2: number, radius: number): [number, number] {
  const norm = Math.hypot(z1, z2);
  if (norm <= radius || norm === 0) return [z1, z2];
  const scale = radius / norm;
  return [z1 * scale, z2 * scale];
}

/**
 * Exact projection of 2D point z = (z1, z2) onto L1 ball: |w1| + |w2| <= t
 * Using exact simplex projection on |z|.
 */
export function projectL1Ball(z1: number, z2: number, t: number): [number, number] {
  const a1 = Math.abs(z1);
  const a2 = Math.abs(z2);
  if (a1 + a2 <= t) return [z1, z2];

  // Project (a1, a2) onto simplex u1 + u2 = t, u1 >= 0, u2 >= 0
  // Sorted descending
  const s1 = a1 >= a2 ? a1 : a2;
  const s2 = a1 >= a2 ? a2 : a1;

  let theta = 0;
  if (s1 - s2 >= t) {
    theta = s1 - t;
  } else {
    theta = (s1 + s2 - t) / 2;
  }

  const w1 = Math.sign(z1) * Math.max(a1 - theta, 0);
  const w2 = Math.sign(z2) * Math.max(a2 - theta, 0);
  return [w1, w2];
}
