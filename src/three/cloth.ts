/**
 * Verlet cloth for a conical tensile canopy.
 *
 * The membrane is a subdivided cone: `rings + 1` rows from the high point ring
 * (row 0) down to the edge (last row), `segments` columns around. Row 0 is
 * pinned to the ring; the edge is pinned only at `anchors` evenly spaced posts,
 * so it sags between them. Rest lengths are slightly shorter than the built
 * shape (pre-stress), which pulls the free edge into scallops and keeps the
 * surface taut, as a real membrane is.
 */
export type ClothShape = {
  rings: number;
  segments: number; // must be a multiple of `anchors`
  anchors: number;
  ringRadius: number;
  ringHeight: number;
  edgeRadius: number;
  edgeHeight: number;
};

export type ClothForces = {
  time: number;
  /** 1 = normal self-weight; higher while it rains. */
  weight: number;
  /** 0..1 from the wind slider. */
  wind: number;
  /** Uplift on the +x side. */
  uplift: boolean;
};

const DAMPING = 0.975;
const ITERATIONS = 7;

export class ConeCloth {
  readonly shape: ClothShape;
  readonly count: number;
  readonly positions: Float32Array;
  readonly uvs: Float32Array;
  readonly indices: Uint16Array;
  private prev: Float32Array;
  private pinned: Uint8Array;
  private conA: Uint16Array;
  private conB: Uint16Array;
  private conRest: Float32Array;

  constructor(shape: ClothShape) {
    this.shape = shape;
    const { rings, segments, anchors } = shape;
    const rows = rings + 1;
    this.count = rows * segments;
    this.positions = new Float32Array(this.count * 3);
    this.uvs = new Float32Array(this.count * 2);
    this.pinned = new Uint8Array(this.count);

    const step = segments / anchors;
    for (let i = 0; i < rows; i++) {
      const t = i / rings;
      const r = shape.ringRadius + (shape.edgeRadius - shape.ringRadius) * t;
      const y = shape.edgeHeight + (shape.ringHeight - shape.edgeHeight) * Math.pow(1 - t, 1.6);
      for (let j = 0; j < segments; j++) {
        const a = (j / segments) * Math.PI * 2;
        const k = this.index(i, j);
        this.positions[k * 3] = Math.cos(a) * r;
        this.positions[k * 3 + 1] = y;
        this.positions[k * 3 + 2] = Math.sin(a) * r;
        this.uvs[k * 2] = (j / segments) * 6;
        this.uvs[k * 2 + 1] = t * 3;
        if (i === 0 || (i === rings && j % step === 0)) this.pinned[k] = 1;
      }
    }
    this.prev = this.positions.slice();

    // Triangles. The seam wraps, so the last column joins the first.
    const idx: number[] = [];
    for (let i = 0; i < rings; i++) {
      for (let j = 0; j < segments; j++) {
        const a = this.index(i, j);
        const b = this.index(i + 1, j);
        const c = this.index(i + 1, j + 1);
        const d = this.index(i, j + 1);
        idx.push(a, b, d, b, c, d);
      }
    }
    this.indices = new Uint16Array(idx);

    // Constraints: radial, hoop and shear, with pre-stress.
    const a: number[] = [];
    const b: number[] = [];
    const rest: number[] = [];
    const link = (p: number, q: number, factor: number) => {
      a.push(p);
      b.push(q);
      rest.push(this.distance(p, q) * factor);
    };
    for (let i = 0; i < rows; i++) {
      for (let j = 0; j < segments; j++) {
        const here = this.index(i, j);
        link(here, this.index(i, j + 1), i === rings ? 0.9 : 0.95);
        if (i < rings) {
          link(here, this.index(i + 1, j), 0.97);
          link(here, this.index(i + 1, j + 1), 0.97);
        }
      }
    }
    this.conA = new Uint16Array(a);
    this.conB = new Uint16Array(b);
    this.conRest = new Float32Array(rest);
  }

  index(i: number, j: number) {
    const s = this.shape.segments;
    return i * s + (((j % s) + s) % s);
  }

  private distance(p: number, q: number) {
    const P = this.positions;
    const dx = P[q * 3] - P[p * 3];
    const dy = P[q * 3 + 1] - P[p * 3 + 1];
    const dz = P[q * 3 + 2] - P[p * 3 + 2];
    return Math.sqrt(dx * dx + dy * dy + dz * dz);
  }

  /** Advance by one fixed step of `dt` seconds. */
  step(dt: number, f: ClothForces) {
    const P = this.positions;
    const prev = this.prev;
    const { rings, segments, edgeRadius } = this.shape;
    const dt2 = dt * dt;
    const gravity = -9.8 * f.weight * 0.35;
    const wind = 0.6 + f.wind * 9;

    for (let k = 0; k < this.count; k++) {
      if (this.pinned[k]) continue;
      const x = P[k * 3];
      const y = P[k * 3 + 1];
      const z = P[k * 3 + 2];
      const i = Math.floor(k / segments);
      const t = i / rings;
      const belly = 4 * t * (1 - t) + 0.35 * t; // most movement mid-panel and at the free edge

      // Breathing: always on, slow.
      let ay = Math.sin(f.time * 1.1 + x * 0.9 + z * 0.7) * 1.2 * belly;
      let ax = 0;
      let az = 0;

      // Wind: gusts travel across the canopy along +x, with ripples.
      const gust = 0.55 + 0.45 * Math.sin(f.time * 1.9 - x * 1.3 + z * 0.4);
      const ripple = Math.sin(f.time * 6.5 + x * 3.1 + z * 2.3 + i * 0.7);
      ax += wind * gust * 0.5 * belly;
      ay += wind * (0.35 * gust + 0.45 * ripple) * belly;
      az += wind * 0.15 * ripple * belly;

      // Uplift: suction lifts the +x side.
      if (f.uplift) {
        const side = Math.max(0, x / edgeRadius);
        ay += (14 + f.wind * 16) * side * belly;
      }

      ay += gravity;

      const vx = (x - prev[k * 3]) * DAMPING;
      const vy = (y - prev[k * 3 + 1]) * DAMPING;
      const vz = (z - prev[k * 3 + 2]) * DAMPING;
      prev[k * 3] = x;
      prev[k * 3 + 1] = y;
      prev[k * 3 + 2] = z;
      P[k * 3] = x + vx + ax * dt2;
      P[k * 3 + 1] = y + vy + ay * dt2;
      P[k * 3 + 2] = z + vz + az * dt2;
    }

    const A = this.conA;
    const B = this.conB;
    const R = this.conRest;
    const pin = this.pinned;
    for (let it = 0; it < ITERATIONS; it++) {
      for (let c = 0; c < R.length; c++) {
        const p = A[c];
        const q = B[c];
        const pp = pin[p];
        const pq = pin[q];
        if (pp && pq) continue;
        const dx = P[q * 3] - P[p * 3];
        const dy = P[q * 3 + 1] - P[p * 3 + 1];
        const dz = P[q * 3 + 2] - P[p * 3 + 2];
        const len = Math.sqrt(dx * dx + dy * dy + dz * dz) || 1e-6;
        const diff = (len - R[c]) / len;
        const wp = pp ? 0 : pq ? 1 : 0.5;
        const wq = pq ? 0 : pp ? 1 : 0.5;
        P[p * 3] += dx * diff * wp;
        P[p * 3 + 1] += dy * diff * wp;
        P[p * 3 + 2] += dz * diff * wp;
        P[q * 3] -= dx * diff * wq;
        P[q * 3 + 1] -= dy * diff * wq;
        P[q * 3 + 2] -= dz * diff * wq;
      }
    }
  }

  /** Runs the solver at rest so the pre-stress settles before the first frame. */
  settle(steps = 120) {
    for (let k = 0; k < steps; k++)
      this.step(1 / 60, { time: k / 60, weight: 1, wind: 0, uplift: false });
    return this;
  }

  /** Position of vertex (i, j), written into `out`. */
  vertex(i: number, j: number, out: [number, number, number]) {
    const k = this.index(i, j);
    out[0] = this.positions[k * 3];
    out[1] = this.positions[k * 3 + 1];
    out[2] = this.positions[k * 3 + 2];
    return out;
  }
}
