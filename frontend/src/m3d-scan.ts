// Maison 3D – a room scan into the plan. Phone apps built on Apple's RoomPlan (and others that export the same
// way) give a GLB whose parts are named by what they are: Wall0, Door0, Window0, Opening0, Floor0, Bed0, Sofa0,
// Storage0 … Each part is a box in the file (its POSITION min / max) under a chain of transforms. Walls become
// walls drawn one by one, doors and windows go into them, objects become furniture of the closest kind, and the
// closed spaces become rooms laid inside the walls. Read with no 3D library: only the glTF JSON and the accessors'
// bounds are needed.

import type { FreeWall, Furniture, Opening, Vec2 } from "./model.ts";

type Mat = number[]; // 4 x 4, column-major (glTF)

const IDENT: Mat = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1];

function mul(a: Mat, b: Mat): Mat {
  const o = new Array<number>(16).fill(0);
  for (let c = 0; c < 4; c++)
    for (let r = 0; r < 4; r++)
      for (let k = 0; k < 4; k++) o[c * 4 + r] += a[k * 4 + r] * b[c * 4 + k];
  return o;
}

function trs(t = [0, 0, 0], q = [0, 0, 0, 1], s = [1, 1, 1]): Mat {
  const [x, y, z, w] = q;
  const [sx, sy, sz] = s;
  return [
    (1 - 2 * (y * y + z * z)) * sx,
    2 * (x * y + z * w) * sx,
    2 * (x * z - y * w) * sx,
    0,
    2 * (x * y - z * w) * sy,
    (1 - 2 * (x * x + z * z)) * sy,
    2 * (y * z + x * w) * sy,
    0,
    2 * (x * z + y * w) * sz,
    2 * (y * z - x * w) * sz,
    (1 - 2 * (x * x + y * y)) * sz,
    0,
    t[0],
    t[1],
    t[2],
    1,
  ];
}

const apply = (m: Mat, p: number[]): number[] => [
  m[0] * p[0] + m[4] * p[1] + m[8] * p[2] + m[12],
  m[1] * p[0] + m[5] * p[1] + m[9] * p[2] + m[13],
  m[2] * p[0] + m[6] * p[1] + m[10] * p[2] + m[14],
];

interface GltfNode {
  name?: string;
  mesh?: number;
  children?: number[];
  matrix?: number[];
  translation?: number[];
  rotation?: number[];
  scale?: number[];
}
interface Gltf {
  nodes?: GltfNode[];
  scenes?: { nodes?: number[] }[];
  scene?: number;
  meshes?: { primitives: { attributes: { POSITION?: number } }[] }[];
  accessors?: { min?: number[]; max?: number[] }[];
}

/** A named part of the scan as a box in the house: its middle, its three axes (unit) and its sizes along them. */
export interface ScanPart {
  name: string;
  kind: string;
  centre: number[];
  axes: number[][];
  size: number[];
}

/** The glTF JSON of a .glb (or a .gltf's text). */
export function gltfJson(data: ArrayBuffer): Gltf {
  const v = new DataView(data);
  if (v.byteLength >= 20 && v.getUint32(0, true) === 0x46546c67) {
    const len = v.getUint32(12, true);
    return JSON.parse(
      new TextDecoder().decode(new Uint8Array(data, 20, len)),
    ) as Gltf;
  }
  return JSON.parse(new TextDecoder().decode(new Uint8Array(data))) as Gltf;
}

/** What a part is, from its name (and its parents' names): "Wall0" → wall, "Storage_3_grp" → storage. */
export function kindOfName(name: string): string {
  const n = name.toLowerCase().replace(/[^a-z]/g, "");
  const kinds = [
    "wall",
    "door",
    "window",
    "opening",
    "floor",
    "storage",
    "refrigerator",
    "stove",
    "oven",
    "bed",
    "sink",
    "washerdryer",
    "toilet",
    "bathtub",
    "dishwasher",
    "table",
    "sofa",
    "chair",
    "fireplace",
    "television",
    "stairs",
  ];
  return (
    kinds.find((k) => n.startsWith(k)) ?? kinds.find((k) => n.includes(k)) ?? ""
  );
}

/** Every named part of a scan with a mesh under it, as a box in world space (metres, y up). */
export function scanParts(g: Gltf): ScanPart[] {
  const nodes = g.nodes ?? [];
  const roots =
    g.scenes?.[g.scene ?? 0]?.nodes ??
    nodes
      .map((_, i) => i)
      .filter((i) => !nodes.some((n) => n.children?.includes(i)));
  const out: ScanPart[] = [];
  const walk = (
    i: number,
    parent: Mat,
    kind: string,
    label: string,
    depth: number,
  ) => {
    const n = nodes[i];
    if (!n || depth > 64) return;
    const local =
      n.matrix && n.matrix.length === 16
        ? n.matrix
        : trs(n.translation, n.rotation, n.scale);
    const m = mul(parent, local);
    const own = kindOfName(n.name ?? "");
    const k = own || kind;
    const name = own ? (n.name ?? label) : label;
    if (n.mesh !== undefined && k) {
      // the mesh's bounds from its accessors (min / max are required for POSITION)
      const lo = [Infinity, Infinity, Infinity];
      const hi = [-Infinity, -Infinity, -Infinity];
      for (const p of g.meshes?.[n.mesh]?.primitives ?? []) {
        const a =
          p.attributes.POSITION !== undefined
            ? g.accessors?.[p.attributes.POSITION]
            : undefined;
        if (!a?.min || !a.max) continue;
        for (let j = 0; j < 3; j++) {
          lo[j] = Math.min(lo[j], a.min[j]);
          hi[j] = Math.max(hi[j], a.max[j]);
        }
      }
      if (Number.isFinite(lo[0])) {
        const centre = apply(m, [
          (lo[0] + hi[0]) / 2,
          (lo[1] + hi[1]) / 2,
          (lo[2] + hi[2]) / 2,
        ]);
        const axes: number[][] = [];
        const size: number[] = [];
        for (let j = 0; j < 3; j++) {
          const col = [m[j * 4], m[j * 4 + 1], m[j * 4 + 2]];
          const l = Math.hypot(...col) || 1;
          axes.push(col.map((c) => c / l));
          size.push((hi[j] - lo[j]) * l);
        }
        out.push({ name, kind: k, centre, axes, size });
      }
    }
    for (const c of n.children ?? []) walk(c, m, k, name, depth + 1);
  };
  for (const r of roots) walk(r, IDENT, "", "", 0);
  return out;
}

/** A box seen from above: its middle, its long side's direction and length, its short side, its bottom and height. */
export function footprint(p: ScanPart): {
  c: Vec2;
  dir: Vec2;
  len: number;
  depth: number;
  bottom: number;
  height: number;
} {
  // the axis most upright is the height; of the two others the longer one runs along
  const up = p.axes.map((a) => Math.abs(a[1]));
  const yi = up.indexOf(Math.max(...up));
  const others = [0, 1, 2].filter((i) => i !== yi);
  const [li, di] =
    p.size[others[0]] >= p.size[others[1]] ? others : [others[1], others[0]];
  const ax = p.axes[li];
  const l = Math.hypot(ax[0], ax[2]) || 1;
  const height = p.size[yi];
  return {
    c: [p.centre[0], p.centre[2]],
    dir: [ax[0] / l, ax[2] / l],
    len: p.size[li],
    depth: p.size[di],
    bottom: p.centre[1] - height / 2,
    height,
  };
}

const FURNITURE_OF: Record<string, string> = {
  storage: "shelf",
  refrigerator: "fridge",
  stove: "stove",
  oven: "oven_column",
  bed: "bed",
  sink: "sink",
  washerdryer: "washer",
  toilet: "wc",
  bathtub: "bathtub",
  dishwasher: "dishwasher",
  table: "table",
  sofa: "sofa",
  chair: "chair",
  fireplace: "wood_stove",
  television: "tv_board",
  stairs: "stairs",
};

/** Kinds whose depth is their long side. */
const DEEP = new Set(["bed", "wc", "stairs"]);

export interface ScanPlan {
  walls: FreeWall[];
  openings: Opening[];
  furniture: Furniture[];
  /** The walls' height (the highest wall), for the floor. */
  height: number | null;
}

const r3 = (v: number) => Math.round(v * 1000) / 1000 + 0;

/**
 * The scan as plan items: walls on their centre lines, doors and windows in the wall they sit in, objects as
 * furniture of the nearest kind. Moved so its middle lands on `at`. `uid` makes ids.
 */
export function scanToPlan(
  parts: readonly ScanPart[],
  at: Vec2,
  uid: (prefix: string) => string,
): ScanPlan {
  const feet = parts.map((p) => ({ p, f: footprint(p) }));
  const wallsIn = feet.filter((x) => x.p.kind === "wall" && x.f.len > 0.2);
  if (!wallsIn.length && !feet.length)
    return { walls: [], openings: [], furniture: [], height: null };
  const xs = (wallsIn.length ? wallsIn : feet).flatMap(({ f }) => [
    f.c[0] - (f.dir[0] * f.len) / 2,
    f.c[0] + (f.dir[0] * f.len) / 2,
  ]);
  const zs = (wallsIn.length ? wallsIn : feet).flatMap(({ f }) => [
    f.c[1] - (f.dir[1] * f.len) / 2,
    f.c[1] + (f.dir[1] * f.len) / 2,
  ]);
  const dx = at[0] - (Math.min(...xs) + Math.max(...xs)) / 2;
  const dz = at[1] - (Math.min(...zs) + Math.max(...zs)) / 2;
  const walls: (FreeWall & { dir: Vec2; len: number })[] = wallsIn.map(
    ({ f }) => {
      const a: Vec2 = [
        r3(f.c[0] - (f.dir[0] * f.len) / 2 + dx),
        r3(f.c[1] - (f.dir[1] * f.len) / 2 + dz),
      ];
      const b: Vec2 = [
        r3(f.c[0] + (f.dir[0] * f.len) / 2 + dx),
        r3(f.c[1] + (f.dir[1] * f.len) / 2 + dz),
      ];
      return {
        id: uid("wall"),
        a,
        b,
        thickness: r3(Math.min(0.5, Math.max(0.08, f.depth))),
        dir: f.dir,
        len: f.len,
      };
    },
  );
  const openings: Opening[] = [];
  for (const { p, f } of feet) {
    if (p.kind !== "door" && p.kind !== "window" && p.kind !== "opening")
      continue;
    const c: Vec2 = [f.c[0] + dx, f.c[1] + dz];
    // the wall it sits in: in line with it (close to its centre line) and within its length
    let best: { w: (typeof walls)[number]; off: number; dist: number } | null =
      null;
    for (const w of walls) {
      const off = (c[0] - w.a[0]) * w.dir[0] + (c[1] - w.a[1]) * w.dir[1];
      const dist = Math.abs(
        (c[0] - w.a[0]) * w.dir[1] - (c[1] - w.a[1]) * w.dir[0],
      );
      if (off < -0.05 || off > w.len + 0.05 || dist > 0.4) continue;
      if (!best || dist < best.dist) best = { w, off, dist };
    }
    if (!best) continue;
    const window = p.kind === "window";
    openings.push({
      id: uid("opening"),
      room_id: "",
      edge: 0,
      wall: best.w.id,
      offset: r3(
        Math.min(best.w.len - f.len / 2, Math.max(f.len / 2, best.off)),
      ),
      width: r3(Math.max(0.4, f.len)),
      type: window ? "window" : "door",
      sill: window ? r3(Math.max(0, f.bottom)) : 0,
      height: r3(Math.max(0.4, f.height)),
      hinge: "left",
      leaves: f.len > 1.3 ? 2 : 1,
      swing: "in",
      ...(p.kind === "opening" ? { style: "passage" as const } : {}),
      contact: null,
      contact2: null,
      cover: null,
      tilt: null,
    } as Opening);
  }
  const furniture: Furniture[] = [];
  for (const { p, f } of feet) {
    const type = FURNITURE_OF[p.kind];
    if (!type) continue;
    // turned 0, a piece's width runs along x; a bed, a WC or a stair is longer in its depth
    const deep = DEEP.has(type);
    const rot =
      ((Math.atan2(f.dir[1], f.dir[0]) * 180) / Math.PI +
        (deep ? 90 : 0) +
        360) %
      360;
    furniture.push({
      id: uid("furn"),
      type,
      x: r3(f.c[0] + dx),
      z: r3(f.c[1] + dz),
      rotation: Math.round(rot),
      w: r3(Math.max(0.2, deep ? f.depth : f.len)),
      d: r3(Math.max(0.2, deep ? f.len : f.depth)),
      h: r3(Math.max(0.1, f.height + Math.max(0, f.bottom))),
      variant: null,
      name: p.name || null,
    } as Furniture);
  }
  const height = wallsIn.length
    ? Math.max(...wallsIn.map(({ f }) => f.height + Math.max(0, f.bottom)))
    : null;
  return {
    walls: walls.map(({ dir: _d, len: _l, ...w }) => w),
    openings,
    furniture,
    height: height ? r3(height) : null,
  };
}
