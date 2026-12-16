// Maison 3D – "walls first": rooms found in walls drawn one by one. The walls' centre lines make a plan graph
// (ends that nearly meet joined, an end on another wall or two crossing walls split there); each closed space of
// the graph is a room, its outline the inner faces of the walls around it.

import { generateWalls, slopeTop } from "./geometry/walls.ts";
import {
  pointInPolygon,
  polygonArea,
  signedArea,
  type Floor,
  type FreeWall,
  type Room,
  type Vec2,
} from "./model.ts";

interface Graph {
  pts: Vec2[];
  /** Edges with the half thickness of the wall they belong to. */
  edges: { a: number; b: number; half: number }[];
}

const hyp = (p: Vec2, q: Vec2) => Math.hypot(p[0] - q[0], p[1] - q[1]);

/** The plan graph of free walls (loose ends pruned when `prune`). */
export function wallGraph(
  walls: readonly Pick<FreeWall, "a" | "b" | "thickness">[],
  interior: number,
  prune = true,
): Graph {
  const live = walls.filter((w) => hyp(w.a, w.b) > 0.05);
  const halfOf = (w: (typeof live)[number]) => (w.thickness ?? interior) / 2;
  const maxHalf = live.reduce((t, w) => Math.max(t, halfOf(w)), interior / 2);
  const snap = Math.max(0.05, maxHalf * 2.4);
  const pts: Vec2[] = [];
  const idx = (p: Vec2): number => {
    let best = -1;
    let d = snap;
    pts.forEach((q, i) => {
      const e = hyp(p, q);
      if (e <= d) {
        d = e;
        best = i;
      }
    });
    if (best >= 0) return best;
    pts.push([p[0], p[1]]);
    return pts.length - 1;
  };
  const ends = live.map((w) => [idx(w.a), idx(w.b)] as const);
  let segs = live
    .map((w, i) => ({ a: ends[i][0], b: ends[i][1], half: halfOf(w) }))
    .filter((s) => s.a !== s.b);
  // ends joined at a corner: the corner goes where the two walls' lines really meet (a wall drawn a little past
  // the other's end, or short of it, does not shift the room)
  const linesAt = new Map<number, { p: Vec2; d: Vec2 }[]>();
  live.forEach((w, i) => {
    const l = hyp(w.a, w.b);
    const line = {
      p: w.a,
      d: [(w.b[0] - w.a[0]) / l, (w.b[1] - w.a[1]) / l] as Vec2,
    };
    for (const v of ends[i]) linesAt.set(v, [...(linesAt.get(v) ?? []), line]);
  });
  for (const [v, lines] of linesAt) {
    for (let i = 0; i < lines.length; i++)
      for (let j = i + 1; j < lines.length; j++) {
        const A = lines[i];
        const B = lines[j];
        const den = A.d[0] * B.d[1] - A.d[1] * B.d[0];
        if (Math.abs(den) < 0.2) continue;
        const t =
          ((B.p[0] - A.p[0]) * B.d[1] - (B.p[1] - A.p[1]) * B.d[0]) / den;
        const x: Vec2 = [A.p[0] + A.d[0] * t, A.p[1] + A.d[1] * t];
        if (hyp(x, pts[v]) <= snap) pts[v] = x;
        i = j = lines.length;
      }
  }
  // two walls crossing in an X: a point of their own where they cross
  for (let i = 0; i < segs.length; i++)
    for (let j = i + 1; j < segs.length; j++) {
      const [p, q, r, s] = [
        pts[segs[i].a],
        pts[segs[i].b],
        pts[segs[j].a],
        pts[segs[j].b],
      ];
      const d1: Vec2 = [q[0] - p[0], q[1] - p[1]];
      const d2: Vec2 = [s[0] - r[0], s[1] - r[1]];
      const den = d1[0] * d2[1] - d1[1] * d2[0];
      if (Math.abs(den) < 1e-9) continue;
      const t = ((r[0] - p[0]) * d2[1] - (r[1] - p[1]) * d2[0]) / den;
      const u = ((r[0] - p[0]) * d1[1] - (r[1] - p[1]) * d1[0]) / den;
      const l1 = Math.hypot(...d1);
      const l2 = Math.hypot(...d2);
      // only a real crossing, well inside both walls (ends are handled by the T split below)
      if (
        t * l1 < snap ||
        (1 - t) * l1 < snap ||
        u * l2 < snap ||
        (1 - u) * l2 < snap ||
        t > 1 ||
        u > 1 ||
        t < 0 ||
        u < 0
      )
        continue;
      idx([p[0] + d1[0] * t, p[1] + d1[1] * t]);
    }
  // a point lying on another wall (a T, a corner drawn past the wall's end, a crossing) splits that wall
  for (let changed = true; changed;) {
    changed = false;
    for (let k = 0; k < segs.length && !changed; k++) {
      const { a: ia, b: ib, half } = segs[k];
      const a = pts[ia];
      const b = pts[ib];
      const dx = b[0] - a[0];
      const dz = b[1] - a[1];
      const len2 = dx * dx + dz * dz;
      for (let m = 0; m < pts.length; m++) {
        if (m === ia || m === ib) continue;
        const t = ((pts[m][0] - a[0]) * dx + (pts[m][1] - a[1]) * dz) / len2;
        if (t <= 0.001 || t >= 0.999) continue;
        if (
          Math.hypot(a[0] + dx * t - pts[m][0], a[1] + dz * t - pts[m][1]) >
          snap
        )
          continue;
        segs.splice(k, 1, { a: ia, b: m, half }, { a: m, b: ib, half });
        changed = true;
        break;
      }
    }
  }
  const keyOf = (a: number, b: number) => (a < b ? `${a}:${b}` : `${b}:${a}`);
  segs = [...new Map(segs.map((s) => [keyOf(s.a, s.b), s])).values()];
  // loose ends (a stub, a counter standing alone) cannot close a space
  for (let pruned = prune; pruned;) {
    pruned = false;
    const deg = new Map<number, number>();
    for (const { a, b } of segs)
      for (const v of [a, b]) deg.set(v, (deg.get(v) ?? 0) + 1);
    const kept = segs.filter(({ a, b }) => deg.get(a)! > 1 && deg.get(b)! > 1);
    if (kept.length !== segs.length) {
      segs = kept;
      pruned = true;
    }
  }
  return { pts, edges: segs };
}

/** A face of the plan graph: its centre-line corners and, per edge (corner i to i + 1), the half wall thickness. */
export interface WallFace {
  points: Vec2[];
  halves: number[];
  /** Signed area of the centre-line polygon. */
  area: number;
}

/** Every face of the graph (from each directed edge, the sharpest turn at every corner). */
export function faces(g: Graph): WallFace[] {
  const out = new Map<number, { to: number; half: number }[]>();
  for (const e of g.edges) {
    out.set(e.a, [...(out.get(e.a) ?? []), { to: e.b, half: e.half }]);
    out.set(e.b, [...(out.get(e.b) ?? []), { to: e.a, half: e.half }]);
  }
  const ang = (from: number, to: number) =>
    Math.atan2(g.pts[to][1] - g.pts[from][1], g.pts[to][0] - g.pts[from][0]);
  const used = new Set<string>();
  const list: WallFace[] = [];
  for (const e of g.edges)
    for (const [u0, v0] of [
      [e.a, e.b],
      [e.b, e.a],
    ]) {
      if (used.has(`${u0}>${v0}`)) continue;
      const points: Vec2[] = [];
      const halves: number[] = [];
      let u = u0;
      let v = v0;
      let half = e.half;
      for (let guard = 0; guard < g.edges.length * 2 + 2; guard++) {
        used.add(`${u}>${v}`);
        points.push(g.pts[u]);
        halves.push(half);
        const back = ang(v, u);
        let pick: { to: number; half: number } | null = null;
        let bestTurn = Infinity;
        for (const w of out.get(v) ?? []) {
          let turn = ang(v, w.to) - back;
          while (turn <= 1e-9) turn += Math.PI * 2;
          if (turn < bestTurn) {
            bestTurn = turn;
            pick = w;
          }
        }
        if (!pick) break;
        u = v;
        v = pick.to;
        half = pick.half;
        if (u === u0 && v === v0) break;
      }
      if (points.length >= 3)
        list.push({ points, halves, area: signedArea(points) });
    }
  return list;
}

/** The closed spaces of the walls (the faces of the plan graph but the outer one of each group of walls). */
export function wallSpaces(
  walls: readonly Pick<FreeWall, "a" | "b" | "thickness">[],
  interior: number,
): WallFace[] {
  const all = faces(wallGraph(walls, interior));
  if (!all.length) return [];
  // the outer faces are walked the other way round than the spaces: the largest face tells which way that is
  const outerSign = Math.sign(
    all.reduce((m, f) => (Math.abs(f.area) > Math.abs(m.area) ? f : m)).area,
  );
  return all.filter(
    (f) => Math.sign(f.area) !== outerSign && Math.abs(f.area) > 0.05,
  );
}

/** A polygon moved in by its own distance on each edge (the inner faces of the walls around a space). */
export function insetPolygon(
  points: readonly Vec2[],
  halves: readonly number[],
): Vec2[] {
  const n = points.length;
  const sign = signedArea(points as Vec2[]) >= 0 ? 1 : -1;
  // the inward normal of a counter-clockwise edge is its left one (z runs down the plan, so "left" flips with the sign)
  const lines = points.map((p, i) => {
    const q = points[(i + 1) % n];
    const l = hyp(p, q) || 1;
    const d: Vec2 = [(q[0] - p[0]) / l, (q[1] - p[1]) / l];
    const nrm: Vec2 = [-d[1] * sign, d[0] * sign];
    const h = halves[i] ?? 0;
    return { p: [p[0] + nrm[0] * h, p[1] + nrm[1] * h] as Vec2, d };
  });
  const out: Vec2[] = [];
  for (let i = 0; i < n; i++) {
    const A = lines[(i + n - 1) % n];
    const B = lines[i];
    const den = A.d[0] * B.d[1] - A.d[1] * B.d[0];
    if (Math.abs(den) < 1e-6) {
      // in line: a step where the two walls differ in thickness
      const c = points[i];
      const proj = (L: typeof A): Vec2 => {
        const t = (c[0] - L.p[0]) * L.d[0] + (c[1] - L.p[1]) * L.d[1];
        return [L.p[0] + L.d[0] * t, L.p[1] + L.d[1] * t];
      };
      const a = proj(A);
      const b = proj(B);
      out.push(a);
      if (hyp(a, b) > 1e-4) out.push(b);
      continue;
    }
    const t = ((B.p[0] - A.p[0]) * B.d[1] - (B.p[1] - A.p[1]) * B.d[0]) / den;
    out.push([A.p[0] + A.d[0] * t, A.p[1] + A.d[1] * t]);
  }
  const r = (v: number) => Math.round(v * 1000) / 1000 + 0;
  return out.map(([x, z]) => [r(x), r(z)] as Vec2);
}

/** The outline of the space around a point (the smallest one holding it), at the walls' inner faces; null outside. */
export function roomInWalls(
  walls: readonly Pick<FreeWall, "a" | "b" | "thickness">[],
  interior: number,
  at: Vec2,
): Vec2[] | null {
  const hit = wallSpaces(walls, interior)
    .filter((f) => pointInPolygon(at, f.points))
    .sort((a, b) => Math.abs(a.area) - Math.abs(b.area))[0];
  if (!hit) return null;
  const pts = insetPolygon(hit.points, hit.halves);
  return pts.length >= 3 && Math.abs(polygonArea(pts)) > 0.05 ? pts : null;
}

/** A point well inside a polygon (its middle, or the middle of its widest stretch when the middle lies outside). */
export function insidePoint(poly: readonly Vec2[]): Vec2 {
  const c: Vec2 = [
    poly.reduce((s, p) => s + p[0], 0) / poly.length,
    poly.reduce((s, p) => s + p[1], 0) / poly.length,
  ];
  if (pointInPolygon(c, poly as Vec2[])) return c;
  const z = c[1];
  const xs: number[] = [];
  for (let i = 0; i < poly.length; i++) {
    const a = poly[i];
    const b = poly[(i + 1) % poly.length];
    if (a[1] > z !== b[1] > z)
      xs.push(a[0] + ((z - a[1]) * (b[0] - a[0])) / (b[1] - a[1]));
  }
  xs.sort((a, b) => a - b);
  let best: Vec2 = poly[0];
  let w = -1;
  for (let i = 0; i + 1 < xs.length; i += 2)
    if (xs[i + 1] - xs[i] > w) {
      w = xs[i + 1] - xs[i];
      best = [(xs[i] + xs[i + 1]) / 2, z];
    }
  return best;
}

/** The outlines of every closed space no room covers yet. */
export function freeSpaces(
  walls: readonly Pick<FreeWall, "a" | "b" | "thickness">[],
  interior: number,
  rooms: readonly Pick<Room, "points">[],
): Vec2[][] {
  return wallSpaces(walls, interior)
    .map((f) => insetPolygon(f.points, f.halves))
    .filter((pts) => pts.length >= 3 && Math.abs(polygonArea(pts)) > 0.3)
    .filter((pts) => {
      const p = insidePoint(pts);
      return !rooms.some(
        (r) => r.points.length >= 3 && pointInPolygon(p, r.points),
      );
    });
}

/** The centre line around the largest group of walls, with each edge's half thickness (collinear corners gone). */
export function wallRing(
  walls: readonly Pick<FreeWall, "a" | "b" | "thickness">[],
  interior: number,
): { points: Vec2[]; halves: number[] } | null {
  const all = faces(wallGraph(walls, interior));
  if (!all.length) return null;
  const outer = all.reduce((m, f) =>
    Math.abs(f.area) > Math.abs(m.area) ? f : m,
  );
  // a corner where one wall is split by another's end goes, unless the thickness changes there
  const points: Vec2[] = [];
  const halves: number[] = [];
  const n = outer.points.length;
  for (let i = 0; i < n; i++) {
    const p = outer.points[(i + n - 1) % n];
    const q = outer.points[i];
    const r = outer.points[(i + 1) % n];
    const cross = (q[0] - p[0]) * (r[1] - q[1]) - (q[1] - p[1]) * (r[0] - q[0]);
    if (
      Math.abs(cross) > 1e-6 ||
      Math.abs(outer.halves[i] - outer.halves[(i + n - 1) % n]) > 1e-6
    ) {
      points.push(q);
      halves.push(outer.halves[i]);
    }
  }
  return points.length >= 3 ? { points, halves } : null;
}

/**
 * The outline of walls drawn one by one, at the walls' inner faces ("inner", as rooms are drawn) or their outer
 * faces ("outer", the house's footprint for a roof).
 */
export function wallOutline(
  walls: readonly Pick<FreeWall, "a" | "b" | "thickness">[],
  interior: number,
  side: "inner" | "outer" = "inner",
): Vec2[] | null {
  const ring = wallRing(walls, interior);
  if (!ring) return null;
  const out = insetPolygon(
    ring.points,
    side === "inner" ? ring.halves : ring.halves.map((h) => -h),
  );
  return out.length >= 3 ? out : null;
}

/** Whether a floor is drawn "walls first": walls drawn one by one, its rooms (if any) laid inside them. */
export function wallsFirst(floor: {
  rooms: readonly Pick<Room, "m3d_zone">[];
  walls?: readonly unknown[] | null;
}): boolean {
  return (
    (floor.walls ?? []).length >= 3 && floor.rooms.every((r) => r.m3d_zone)
  );
}

/**
 * A floor drawn the usual way (rooms making their walls) turned "walls first": every wall becomes a wall of its own
 * on its centre line (ends meeting at the centre lines' corners), doors and windows move into them where they were,
 * and the rooms are laid inside, fitted to the walls' inner faces. Works on the floor in place.
 */
export function toWallsFirst(
  floor: Floor,
  exterior: number,
  interior: number,
  uid: () => string,
): number {
  const generated = generateWalls(
    floor.rooms,
    { exterior, interior },
    floor.walls ?? [],
  ).walls.filter((w) => !w.free);
  if (!generated.length) return 0;
  const key = (p: Vec2) =>
    `${Math.round(p[0] * 1000)}:${Math.round(p[1] * 1000)}`;
  // the centre line of each wall: the room edge moved by half the difference of its two faces
  const lines = generated.map((w) => {
    const l = hyp(w.a, w.b) || 1;
    const d: Vec2 = [(w.b[0] - w.a[0]) / l, (w.b[1] - w.a[1]) / l];
    const k = (w.right - w.left) / 2;
    const n: Vec2 = [d[1] * k, -d[0] * k]; // towards the right face
    return {
      w,
      d,
      a: [w.a[0] + n[0], w.a[1] + n[1]] as Vec2,
      b: [w.b[0] + n[0], w.b[1] + n[1]] as Vec2,
    };
  });
  const at = new Map<string, number[]>();
  lines.forEach((l, i) => {
    for (const p of [l.w.a, l.w.b])
      at.set(key(p), [...(at.get(key(p)) ?? []), i]);
  });
  const meet = (i: number, end: "a" | "b"): Vec2 => {
    const L = lines[i];
    const p = L[end];
    for (const j of at.get(key(L.w[end])) ?? []) {
      if (j === i) continue;
      const M = lines[j];
      const den = L.d[0] * M.d[1] - L.d[1] * M.d[0];
      if (Math.abs(den) < 0.2) continue;
      const t = ((M.a[0] - L.a[0]) * M.d[1] - (M.a[1] - L.a[1]) * M.d[0]) / den;
      return [L.a[0] + L.d[0] * t, L.a[1] + L.d[1] * t];
    }
    return p;
  };
  const r = (v: number) => Math.round(v * 1000) / 1000 + 0;
  const made: { wall: FreeWall; L: (typeof lines)[number] }[] = lines.map(
    (L, i) => {
      const a = meet(i, "a");
      const b = meet(i, "b");
      const wall: FreeWall = {
        id: uid(),
        a: [r(a[0]), r(a[1])],
        b: [r(b[0]), r(b[1])],
        thickness: r(L.w.left + L.w.right),
      };
      if (L.w.slope)
        wall.slope = [
          r(slopeTop(L.w.slope, a[0], a[1])),
          r(slopeTop(L.w.slope, b[0], b[1])),
        ];
      else if (L.w.height !== undefined) wall.height = L.w.height;
      return { wall, L };
    },
  );
  // doors and windows: into the wall that holds them, at the same place; seen from the other side when their room
  // is on the right of the wall (a free wall's room side is its left)
  for (const o of floor.openings) {
    if (o.wall) continue;
    const room = floor.rooms.find((x) => x.id === o.room_id);
    if (!room || o.edge >= room.points.length) continue;
    const p0 = room.points[o.edge];
    const p1 = room.points[(o.edge + 1) % room.points.length];
    const l = hyp(p0, p1) || 1;
    const c: Vec2 = [
      p0[0] + ((p1[0] - p0[0]) * o.offset) / l,
      p0[1] + ((p1[1] - p0[1]) * o.offset) / l,
    ];
    const hit = made.find(({ L }) => {
      const s = (c[0] - L.w.a[0]) * L.d[0] + (c[1] - L.w.a[1]) * L.d[1];
      const off = Math.abs(
        (c[0] - L.w.a[0]) * L.d[1] - (c[1] - L.w.a[1]) * L.d[0],
      );
      return off < 0.02 && s > -0.02 && s < hyp(L.w.a, L.w.b) + 0.02;
    });
    if (!hit) continue;
    const { wall, L } = hit;
    o.wall = wall.id;
    o.edge = 0;
    o.offset = r((c[0] - wall.a[0]) * L.d[0] + (c[1] - wall.a[1]) * L.d[1]);
    if (!L.w.exterior && L.w.roomRight === o.room_id) {
      o.hinge = o.hinge === "left" ? "right" : "left";
      o.swing = o.swing === "in" ? "out" : "in";
    }
  }
  floor.walls = [...(floor.walls ?? []), ...made.map((m) => m.wall)];
  // the rooms: laid inside the walls, fitted to their inner faces where the space is the room's own
  for (const room of floor.rooms) {
    const pts = roomInWalls(floor.walls, interior, insidePoint(room.points));
    const ratio = pts
      ? Math.abs(signedArea(pts)) / (Math.abs(signedArea(room.points)) || 1)
      : 0;
    if (pts && ratio > 0.75 && ratio < 1.1) room.points = pts;
    room.m3d_zone = true;
  }
  return made.length;
}

/**
 * A wall moved from `before` to `after`: the walls whose ends met its ends (within 3 cm) keep meeting them.
 */
export function moveJoints(walls: FreeWall[], id: string, before: Pick<FreeWall, "a" | "b">, after: Pick<FreeWall, "a" | "b">): void {
  const near = (p: Vec2, q: Vec2) => hyp(p, q) < 0.03;
  for (const w of walls) {
    if (w.id === id) continue;
    for (const end of ["a", "b"] as const) {
      if (near(w[end], before.a) && !near(before.a, after.a)) w[end] = [after.a[0], after.a[1]];
      else if (near(w[end], before.b) && !near(before.b, after.b)) w[end] = [after.b[0], after.b[1]];
    }
  }
}

/** The rooms laid inside walls (m3d_zone) fitted again to the walls around them, when the space is still theirs. */
export function refitZones(floor: Floor, interior: number): void {
  const walls = floor.walls ?? [];
  if (walls.length < 3) return;
  const spaces = wallSpaces(walls, interior);
  for (const room of floor.rooms) {
    if (!room.m3d_zone || room.points.length < 3) continue;
    const at = insidePoint(room.points);
    const hit = spaces.filter((f) => pointInPolygon(at, f.points)).sort((a, b) => Math.abs(a.area) - Math.abs(b.area))[0];
    if (!hit) continue;
    const pts = insetPolygon(hit.points, hit.halves);
    const ratio = Math.abs(signedArea(pts)) / (Math.abs(signedArea(room.points)) || 1);
    if (pts.length >= 3 && ratio > 0.4 && ratio < 2.5) room.points = pts;
  }
}
