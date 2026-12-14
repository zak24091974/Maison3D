// Maison 3D – stairs made to measure: straight, L with a landing, quarter-turn with winders, U, spiral; closed
// risers or open treads; closed stringers, a central beam or treads fixed in the wall; railings of bars, glass or
// cables on either side; own colours. In local coordinates like the other stairs: w across (x), d deep (z), rising
// from the front (+z) towards the back (−z), h high; mirroring turns it the other way.

import type { M3dStair } from "../model.ts";
import type { MBuilder, MPalette } from "./maison-furniture.ts";

type P3 = [number, number, number];

/** One tread: its outline at the top (counter-clockwise from above, x/z) and its top height. */
interface Tread {
  pts: [number, number][];
  y: number;
}

/** Where a railing runs: a polyline of points on the treads' edge (x, top of tread, z). */
type RailLine = P3[];

export interface StairColours {
  tread: number;
  structure: number;
  rail: number;
  glass: number;
}

/** The number of risers: the one asked for, else one per ~18 cm. */
export function stairSteps(h: number, opt: M3dStair): number {
  return Math.max(3, Math.min(30, Math.round(opt.steps ?? h / 0.18)));
}

/** Flight width of an L, winder or U stair in a w × d box. */
function flightWidth(w: number, d: number, shape: M3dStair["shape"]): number {
  if (shape === "u") return Math.max(0.6, Math.min(1.1, w / 2 - 0.02));
  return Math.max(0.6, Math.min(1.0, Math.min(w, d) * 0.45));
}

const rect = (
  x0: number,
  x1: number,
  z0: number,
  z1: number,
): [number, number][] => [
  [x0, z0],
  [x0, z1],
  [x1, z1],
  [x1, z0],
];

/** The treads of a stair (lowest first) and the lines its railings may follow (outer, inner). */
export function stairTreads(
  w: number,
  d: number,
  h: number,
  opt: M3dStair,
): { treads: Tread[]; outer: RailLine; inner: RailLine } {
  const n = stairSteps(h, opt);
  const rise = h / n;
  const treads: Tread[] = [];
  const outer: RailLine = [];
  const inner: RailLine = [];
  const shape = opt.shape;
  if (shape === "spiral") {
    // wedges round a post in the middle, a quarter turn every ~4 steps, starting at the front
    const r = Math.min(w, d) / 2;
    const step = Math.min(Math.PI / 6, (2 * Math.PI * 0.85) / n);
    for (let i = 0; i < n; i++) {
      const a0 = Math.PI / 2 + i * step;
      const a1 = a0 + step * 1.08;
      const pts: [number, number][] = [[0, 0]];
      for (let k = 0; k <= 4; k++) {
        const a = a0 + ((a1 - a0) * k) / 4;
        pts.push([Math.cos(a) * r, Math.sin(a) * r]);
      }
      treads.push({ pts: pts.reverse(), y: rise * (i + 1) });
      const am = (a0 + a1) / 2;
      outer.push([
        Math.cos(am) * (r - 0.04),
        rise * (i + 1),
        Math.sin(am) * (r - 0.04),
      ]);
    }
    return { treads, outer, inner };
  }
  if (shape === "straight" || !shape) {
    const run = d / n;
    for (let i = 0; i < n; i++) {
      const z1 = d / 2 - run * i;
      treads.push({
        pts: rect(-w / 2, w / 2, z1 - run, z1),
        y: rise * (i + 1),
      });
      outer.push([w / 2 - 0.03, rise * (i + 1), z1 - run / 2]);
      inner.push([-w / 2 + 0.03, rise * (i + 1), z1 - run / 2]);
    }
    return { treads, outer, inner };
  }
  const fw = flightWidth(w, d, shape);
  if (shape === "u") {
    // first flight up the left half, a landing across the back, the second flight back down the right half
    const L1 = d - fw;
    const k = Math.max(1, Math.round((n - 1) / 2));
    const n2 = n - 1 - k;
    const run1 = L1 / k;
    const run2 = L1 / Math.max(1, n2);
    for (let i = 0; i < k; i++) {
      const z1 = d / 2 - run1 * i;
      treads.push({
        pts: rect(-w / 2, -w / 2 + fw, z1 - run1, z1),
        y: rise * (i + 1),
      });
      outer.push([-w / 2 + 0.03, rise * (i + 1), z1 - run1 / 2]);
      inner.push([-w / 2 + fw - 0.03, rise * (i + 1), z1 - run1 / 2]);
    }
    const yl = rise * (k + 1);
    treads.push({ pts: rect(-w / 2, w / 2, -d / 2, -d / 2 + fw), y: yl });
    outer.push(
      [-w / 2 + 0.03, yl, -d / 2 + 0.03],
      [w / 2 - 0.03, yl, -d / 2 + 0.03],
    );
    for (let j = 0; j < n2; j++) {
      const z0 = -d / 2 + fw + run2 * j;
      treads.push({
        pts: rect(w / 2 - fw, w / 2, z0, z0 + run2),
        y: rise * (k + 2 + j),
      });
      outer.push([w / 2 - 0.03, rise * (k + 2 + j), z0 + run2 / 2]);
      inner.push([w / 2 - fw + 0.03, rise * (k + 2 + j), z0 + run2 / 2]);
    }
    return { treads, outer, inner };
  }
  // L or quarter turn: up the left strip from the front, turning right along the back strip
  const L1 = d - fw;
  const L2 = w - fw;
  const winders = shape === "winder" ? 3 : 0;
  const flights = n - (shape === "winder" ? winders : 1);
  const k1 = Math.max(1, Math.round((flights * L1) / (L1 + L2)));
  const k2 = Math.max(1, flights - k1);
  const run1 = L1 / k1;
  const run2 = L2 / k2;
  let y = 0;
  for (let i = 0; i < k1; i++) {
    const z1 = d / 2 - run1 * i;
    y += rise;
    treads.push({ pts: rect(-w / 2, -w / 2 + fw, z1 - run1, z1), y });
    outer.push([-w / 2 + 0.03, y, z1 - run1 / 2]);
    inner.push([-w / 2 + fw - 0.03, y, z1 - run1 / 2]);
  }
  // the corner square: one landing, or three winders fanning round its inner corner
  const cx = -w / 2 + fw;
  const cz = -d / 2 + fw;
  const corner: [number, number][] = [
    [-w / 2, cz],
    [-w / 2, -d / 2],
    [cx, -d / 2],
  ];
  if (!winders) {
    y += rise;
    treads.push({ pts: rect(-w / 2, cx, -d / 2, cz), y });
    outer.push(
      [-w / 2 + 0.03, y, cz],
      [-w / 2 + 0.03, y, -d / 2 + 0.03],
      [cx, y, -d / 2 + 0.03],
    );
  } else {
    // fan points: front-left edge, the far corner split in two, back edge
    const fan: [number, number][] = [
      [-w / 2, cz],
      [-w / 2, -d / 2 + fw * 0.35],
      [-w / 2 + fw * 0.35, -d / 2],
      [cx, -d / 2],
    ];
    for (let i = 0; i < 3; i++) {
      y += rise;
      treads.push({
        pts: [[cx, cz], fan[i], fan[i + 1]].reverse() as [number, number][],
        y,
      });
      const m = [
        (fan[i][0] + fan[i + 1][0]) / 2,
        (fan[i][1] + fan[i + 1][1]) / 2,
      ];
      outer.push([m[0] + 0.03, y, m[1] + 0.03]);
    }
    void corner;
  }
  for (let j = 0; j < k2; j++) {
    const x0 = cx + run2 * j;
    y += rise;
    treads.push({ pts: rect(x0, x0 + run2, -d / 2, cz), y });
    outer.push([x0 + run2 / 2, y, -d / 2 + 0.03]);
    inner.push([x0 + run2 / 2, y, cz - 0.03]);
  }
  return { treads, outer, inner };
}

/** Draws a stair made to measure. */
export function m3dStair(
  b: MBuilder,
  w: number,
  d: number,
  h: number,
  opt: M3dStair,
  col: StairColours,
  P: MPalette,
): void {
  const { treads, outer, inner } = stairTreads(w, d, h, opt);
  const n = treads.length;
  const rise = h / stairSteps(h, opt);
  const open = opt.open ?? false;
  const thick = open ? 0.05 : Math.min(0.06, rise);
  const holder = opt.stringer ?? "closed";
  for (const t of treads) {
    // a tread: a slab; closed risers fill down to the floor (or to the tread below on an open structure)
    const face: P3[] = t.pts.map(([x, z]) => [x, t.y - thick, z]);
    b.slab(face, [0, thick, 0], col.tread, col.tread, P.edge);
    if (!open && holder === "closed") {
      const below: P3[] = t.pts.map(([x, z]) => [x, 0, z]);
      b.slab(
        below,
        [0, Math.max(0.01, t.y - thick), 0],
        col.structure,
        col.structure,
      );
    }
  }
  if (opt.shape === "spiral") {
    const r = Math.min(w, d) / 2;
    b.cyl(0, 0, 0.06, 0, h + 0.9, col.structure, col.structure, 12);
    railAlong(b, outer, opt, col, 0.9);
    void r;
    return;
  }
  // structure under open or floating treads: two stringers along the flights, or a central beam
  if (open || holder !== "closed") {
    const lines =
      holder === "central"
        ? [centreLine(outer, inner)]
        : holder === "wall"
          ? []
          : [outer, inner];
    for (const line of lines)
      stringer(
        b,
        line,
        holder === "central" ? 0.12 : 0.05,
        holder === "central" ? 0.16 : 0.25,
        col.structure,
      );
  }
  railAlong(b, sideOf(opt, "outer") ? outer : [], opt, col, 0.9);
  railAlong(b, sideOf(opt, "inner") ? inner : [], opt, col, 0.9);
  void n;
}

/** Which side a railing runs on ("right" is the outer side of a stair turning right; mirroring swaps them). */
function sideOf(opt: M3dStair, side: "outer" | "inner"): boolean {
  const r = opt.rail ?? "right";
  if (r === "none") return false;
  if (r === "both") return true;
  return (r === "right") === (side === "outer");
}

function centreLine(a: RailLine, b: RailLine): RailLine {
  if (!b.length) return a;
  const n = Math.min(a.length, b.length);
  return a
    .slice(0, n)
    .map((p, i) => [(p[0] + b[i][0]) / 2, p[1], (p[2] + b[i][2]) / 2] as P3);
}

/** A beam under the treads along a line: thick across, deep down, a box per step. */
function stringer(
  b: MBuilder,
  line: RailLine,
  width: number,
  depth: number,
  colour: number,
): void {
  for (let i = 0; i + 1 < line.length; i++) {
    const [x0, y0, z0] = line[i];
    const [x1, y1, z1] = line[i + 1];
    const dx = x1 - x0;
    const dz = z1 - z0;
    const len = Math.hypot(dx, dz) || 1;
    const nx = (-dz / len) * (width / 2);
    const nz = (dx / len) * (width / 2);
    const face: P3[] = [
      [x0 - nx, y0 - 0.06 - depth, z0 - nz],
      [x1 - nx, y1 - 0.06 - depth, z1 - nz],
      [x1 - nx, y1 - 0.06, z1 - nz],
      [x0 - nx, y0 - 0.06, z0 - nz],
    ];
    b.slab(face, [nx * 2, 0, nz * 2], colour, colour);
  }
  // down to the floor at the bottom
  if (line.length) {
    const [x, y, z] = line[0];
    b.box(
      x - width / 2,
      x + width / 2,
      0,
      Math.max(0.02, y - 0.06),
      z - width / 2,
      z + width / 2,
      colour,
    );
  }
}

/** A railing along a line: a handrail, and bars, glass panes or cables under it. */
function railAlong(
  b: MBuilder,
  line: RailLine,
  opt: M3dStair,
  col: StairColours,
  height: number,
): void {
  if (line.length < 2) return;
  const style = opt.rail_style ?? "bars";
  for (let i = 0; i + 1 < line.length; i++) {
    const [x0, y0, z0] = line[i];
    const [x1, y1, z1] = line[i + 1];
    // the handrail
    const dx = x1 - x0;
    const dz = z1 - z0;
    const len = Math.hypot(dx, dz) || 1;
    const nx = (-dz / len) * 0.025;
    const nz = (dx / len) * 0.025;
    b.slab(
      [
        [x0 - nx, y0 + height - 0.04, z0 - nz],
        [x1 - nx, y1 + height - 0.04, z1 - nz],
        [x1 - nx, y1 + height, z1 - nz],
        [x0 - nx, y0 + height, z0 - nz],
      ],
      [nx * 2, 0, nz * 2],
      col.rail,
      col.rail,
    );
    if (style === "glass") {
      const gx = nx * 0.3;
      const gz = nz * 0.3;
      b.slab(
        [
          [x0 - gx, y0 + 0.05, z0 - gz],
          [x1 - gx, y1 + 0.05, z1 - gz],
          [x1 - gx, y1 + height - 0.06, z1 - gz],
          [x0 - gx, y0 + height - 0.06, z0 - gz],
        ],
        [gx * 2, 0, gz * 2],
        col.glass,
        col.glass,
      );
    } else if (style === "cable") {
      for (const k of [0.25, 0.45, 0.65])
        b.seg(x0, y0 + height * k, z0, x1, y1 + height * k, z1);
    } else {
      b.box(
        x0 - 0.012,
        x0 + 0.012,
        y0,
        y0 + height,
        z0 - 0.012,
        z0 + 0.012,
        col.rail,
      );
      const mx = (x0 + x1) / 2;
      const mz = (z0 + z1) / 2;
      const my = (y0 + y1) / 2;
      b.box(
        mx - 0.012,
        mx + 0.012,
        my,
        my + height,
        mz - 0.012,
        mz + 0.012,
        col.rail,
      );
    }
  }
  const [xe, ye, ze] = line[line.length - 1];
  b.box(xe - 0.02, xe + 0.02, ye, ye + height, ze - 0.02, ze + 0.02, col.rail);
}
