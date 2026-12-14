// Maison 3D – a laid floor: every tile or plank of a room as its own polygon (clipped to the room), with the image's
// coordinates on it and a little brightness of its own. Straight, offset by a half or a third, diagonal,
// herringbone ("bâton rompu") and chevron ("point de Hongrie").

import type { M3dFloor, Vec2 } from "../model.ts";
import { triangulate } from "./geo.ts";

/** A laid piece: its outline in the plan (convex, counter-clockwise), the image's u/v at each corner, its shade. */
export interface LaidTile {
  pts: Vec2[];
  uv: Vec2[];
  shade: number;
}

/** At most this many pieces per room (a hall in 2 cm mosaic would be millions). */
export const MAX_PIECES = 6000;

/** A piece before clipping: a corner, its long axis (unit) and length, its cross axis (unit) and width. */
interface Piece {
  o: Vec2;
  u: Vec2;
  l: number;
  v: Vec2;
  w: number;
  /** For a chevron: the two corners of the far end are shifted along the length (the 45° cut). */
  skew?: number;
}

const rot = (p: Vec2, c: number, s: number): Vec2 => [
  p[0] * c - p[1] * s,
  p[0] * s + p[1] * c,
];
const add = (a: Vec2, b: Vec2, k = 1): Vec2 => [
  a[0] + b[0] * k,
  a[1] + b[1] * k,
];

/** A steady pseudo-random number in [0, 1) for a piece (same floor, same look every time). */
function hash(i: number, j: number): number {
  // two rounds of an integer mix (lowbias32), so neighbouring pieces differ as much as far ones
  const mix = (x: number) => {
    x ^= x >>> 16;
    x = Math.imul(x, 0x7feb352d);
    x ^= x >>> 15;
    x = Math.imul(x, 0x846ca68b);
    return (x ^ (x >>> 16)) >>> 0;
  };
  return mix(mix(i | 0) ^ Math.imul(j | 0, 0x9e3779b1)) / 4294967296;
}

/** The pieces of a pattern over an area of the plan (x0..x1, z0..z1, in the pattern's own turned frame). */
function pieces(
  f: M3dFloor,
  box: [number, number, number, number],
): { piece: Piece; key: [number, number] }[] {
  const W = Math.max(0.02, f.tile_w);
  const L = Math.max(W, f.tile_l);
  const [x0, x1, z0, z1] = box;
  const out: { piece: Piece; key: [number, number] }[] = [];
  const ux: Vec2 = [1, 0];
  const uz: Vec2 = [0, 1];
  const push = (piece: Piece, i: number, j: number) => {
    if (out.length < MAX_PIECES * 4) out.push({ piece, key: [i, j] });
  };
  switch (f.pattern) {
    case "herringbone": {
      // a staircase of planks lying (L along x) and standing (L along z), repeated by (W, W) and (L, -L)
      const span = (x1 - x0 + z1 - z0) / Math.min(W, L) + 4;
      const n0 = Math.floor((x0 - z1) / (2 * L)) - 2;
      const n1 = Math.ceil((x1 - z0) / (2 * L)) + 2;
      for (let n = n0; n <= n1; n++) {
        const bx = n * L;
        const bz = -n * L;
        const k0 = Math.floor((z0 - bz) / W - span / 2) - 2;
        const k1 = Math.ceil((z1 - bz) / W + span / 2) + 2;
        for (let k = k0; k <= k1; k++) {
          const ox = bx + k * W;
          const oz = bz + k * W;
          if (
            ox + 2 * L < x0 ||
            ox - L > x1 ||
            oz + 2 * L < z0 ||
            oz - 2 * L > z1
          )
            continue;
          push({ o: [ox, oz], u: ux, l: L, v: uz, w: W }, n, 2 * k);
          push(
            { o: [ox + L, oz + W - L], u: uz, l: L, v: ux, w: W },
            n,
            2 * k + 1,
          );
        }
      }
      break;
    }
    case "chevron": {
      // columns of planks cut at 45°: one column rising to the right, the next to the left
      const a = Math.PI / 4;
      const cw = L * Math.cos(a);
      const h = W / Math.cos(a);
      const rise = L * Math.sin(a);
      const c0 = Math.floor(x0 / (2 * cw)) - 1;
      const c1 = Math.ceil(x1 / (2 * cw)) + 1;
      const j0 = Math.floor((z0 - rise) / h) - 2;
      const j1 = Math.ceil(z1 / h) + 2;
      for (let c = c0; c <= c1; c++) {
        for (let j = j0; j <= j1; j++) {
          const bx = c * 2 * cw;
          // as parallelograms: base edge vertical (h), long edges along ±45°
          push(
            {
              o: [bx, j * h],
              u: [Math.cos(a), Math.sin(a)],
              l: L,
              v: [0, 1],
              w: h,
            },
            2 * c,
            j,
          );
          push(
            {
              o: [bx + 2 * cw, j * h],
              u: [-Math.cos(a), Math.sin(a)],
              l: L,
              v: [0, 1],
              w: h,
            },
            2 * c + 1,
            j,
          );
        }
      }
      break;
    }
    default: {
      // rows of tiles; "offset" shifts every other row by half a tile, "offset_third" each row by a third
      const shift =
        f.pattern === "offset" ? 0.5 : f.pattern === "offset_third" ? 1 / 3 : 0;
      const r0 = Math.floor(z0 / W) - 1;
      const r1 = Math.ceil(z1 / W) + 1;
      for (let r = r0; r <= r1; r++) {
        const off = shift ? (((shift * r) % 1) + 1) % 1 : 0;
        const c0 = Math.floor(x0 / L - off) - 1;
        const c1 = Math.ceil(x1 / L - off) + 1;
        for (let c = c0; c <= c1; c++)
          push({ o: [(c + off) * L, r * W], u: ux, l: L, v: uz, w: W }, c, r);
      }
    }
  }
  return out;
}

/** The outline of a piece, shrunk by half a joint on every side (counter-clockwise in x/z as the plan draws). */
function outline(p: Piece, joint: number): { pts: Vec2[]; uv: Vec2[] } {
  const g = joint / 2;
  const l = Math.max(0.001, p.l - 2 * g);
  const w = Math.max(0.001, p.w - 2 * g);
  const o = add(add(p.o, p.u, g), p.v, g);
  const pts: Vec2[] = [
    o,
    add(o, p.u, l),
    add(add(o, p.u, l), p.v, w),
    add(o, p.v, w),
  ];
  const uv: Vec2[] = [
    [0, 0],
    [1, 0],
    [1, 1],
    [0, 1],
  ];
  return { pts, uv };
}

/** Clips a convex polygon by another convex one (Sutherland–Hodgman), keeping u/v along. */
function clip(
  pts: Vec2[],
  uv: Vec2[],
  by: Vec2[],
): { pts: Vec2[]; uv: Vec2[] } {
  let P = pts;
  let U = uv;
  const sgn = area(by) > 0 ? 1 : -1;
  for (let i = 0; i < by.length && P.length; i++) {
    const a = by[i];
    const b = by[(i + 1) % by.length];
    const side = (p: Vec2) =>
      sgn * ((b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0]));
    const nP: Vec2[] = [];
    const nU: Vec2[] = [];
    for (let j = 0; j < P.length; j++) {
      const p = P[j];
      const q = P[(j + 1) % P.length];
      const sp = side(p);
      const sq = side(q);
      if (sp >= 0) {
        nP.push(p);
        nU.push(U[j]);
      }
      if (sp >= 0 !== sq >= 0) {
        const t = sp / (sp - sq);
        const uq = U[(j + 1) % P.length];
        nP.push([p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]);
        nU.push([
          U[j][0] + (uq[0] - U[j][0]) * t,
          U[j][1] + (uq[1] - U[j][1]) * t,
        ]);
      }
    }
    P = nP;
    U = nU;
  }
  return { pts: P, uv: U };
}

function area(p: Vec2[]): number {
  let a = 0;
  for (let i = 0; i < p.length; i++) {
    const q = p[(i + 1) % p.length];
    a += p[i][0] * q[1] - q[0] * p[i][1];
  }
  return a / 2;
}

/** Default angle of a pattern (°): herringbone and chevron lie diagonally, the rest square to the room. */
export function defaultAngle(f: M3dFloor): number {
  return (
    f.angle ??
    (f.pattern === "diagonal" || f.pattern === "herringbone" ? 45 : 0)
  );
}

/** Every piece of the laid floor inside the room (holes left out by the caller's floor), at most MAX_PIECES. */
export function layFloor(room: Vec2[], f: M3dFloor): LaidTile[] {
  if (room.length < 3) return [];
  const ang = (defaultAngle(f) * Math.PI) / 180;
  const c = Math.cos(ang);
  const s = Math.sin(ang);
  // the room in the pattern's frame (turned back), laid there and turned forward again
  const local = room.map((p) => rot(p, c, -s));
  const xs = local.map((p) => p[0]);
  const zs = local.map((p) => p[1]);
  const box: [number, number, number, number] = [
    Math.min(...xs),
    Math.max(...xs),
    Math.min(...zs),
    Math.max(...zs),
  ];
  const tris = triangulate(local).map((t) => t.map((i) => local[i]));
  const joint = Math.max(0, f.joint ?? 0.003);
  const vary = Math.min(0.3, Math.max(0, f.vary ?? 0.06));
  const out: LaidTile[] = [];
  for (const { piece, key } of pieces(f, box)) {
    const { pts, uv } = outline(piece, joint);
    const xs2 = pts.map((p) => p[0]);
    const zs2 = pts.map((p) => p[1]);
    if (
      Math.max(...xs2) < box[0] ||
      Math.min(...xs2) > box[1] ||
      Math.max(...zs2) < box[2] ||
      Math.min(...zs2) > box[3]
    )
      continue;
    const shade = 1 + (hash(key[0], key[1]) * 2 - 1) * vary;
    for (const t of tris) {
      const part = clip(pts, uv, t);
      const a = area(part.pts);
      if (part.pts.length < 3 || Math.abs(a) < 1e-6) continue;
      // one winding for all (pieces laid along z, or leaning left, come out the other way round: seen from below)
      if (a < 0) {
        part.pts.reverse();
        part.uv.reverse();
      }
      out.push({ pts: part.pts.map((p) => rot(p, c, s)), uv: part.uv, shade });
      if (out.length >= MAX_PIECES) return out;
    }
  }
  return out;
}
