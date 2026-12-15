// Moving and state-dependent parts of doors and windows: fixed frames, sashes with glass (open or
// tilted from contact sensors), window sills, door frames, blind boxes and blind slats. They are
// rebuilt as merged geometry whenever a state changes (and during the short open/close animation),
// so all windows of a floor stay three draw calls: frames, glass and blinds.

import { modelData, type ModelData } from "./models3d.ts";
import { Color, type BufferGeometry } from "three";
import {
  sidelightLayout,
  isFrontDoor,
  openingStyle,
  glazingBars,
} from "../model.ts";
import type { OpeningInfo } from "./build.ts";
import type { M3dCurtain, Opening } from "../model.ts";
import { ALWAYS, GeoBuffer, shade } from "./geo.ts";
import { palette, hexColor } from "./palette.ts";
import { stateTint, maisonColours } from "./maison.ts";

/** Colours of the parts: neon, or natural materials while a homely style is on. */
const OP = palette(
  {
    FRAME: 0x1f3052,
    FRAME_TOP: 0x2a4270,
    SASH: 0x22375f,
    SILL: 0x1c2a47,
    BLIND_BOX: 0x16223a,
    LEAF: 0x1c2c4d,
    LEAF_TOP: 0x27406b,
    LEAF_FRONT: 0x111a30,
    LEAF_FRONT_TOP: 0x1c2a47,
    HANDLE: 0x5b7cff,
    HANDLE_TOP: 0x8aa2ff,
    GLASS: shade(0x37e0ff, 0.08),
    FROSTED: shade(0x37e0ff, 0.45),
  },
  {
    FRAME: 0xf3f3f1,
    FRAME_TOP: 0xfbfbfa,
    SASH: 0xeeeeec,
    SILL: 0xe3dfd7,
    BLIND_BOX: 0xdedbd5,
    LEAF: 0xf3f1ec,
    LEAF_TOP: 0xfbfaf7,
    LEAF_FRONT: 0x464b53,
    LEAF_FRONT_TOP: 0x585e67,
    HANDLE: 0x9da3ab,
    HANDLE_TOP: 0xbcc2c9,
    GLASS: new Color(0xb9d6e6),
    FROSTED: new Color(0xdbe6ec),
  },
);

export interface OpeningState {
  /** Window sash or door leaf: 0 = closed, 1 = swung open. */
  open: number;
  /** Second leaf of a double door or window. */
  open2?: number;
  /** 0 = closed, 1 = tilted. */
  tilt: number;
  /** Second leaf tilted. */
  tilt2?: number;
  /** Closed fraction of the blind or garage door (0 = up, 1 = down); null = no blind. */
  cover: number | null;
  /** A venetian blind or Raffstore: how far its slats stand open (1 = level, 0 = shut); null or missing: a plain blind. */
  slats?: number | null;
  /** A sensor reports the state (contact, tilt sensor or cover); without one "closed" is a guess. */
  sensed?: boolean;
  /** The door's smart lock is unlocked: the leaf's free edge glows softly (#682). */
  unlocked?: boolean;
  /** Maison 3D: how far the curtains are drawn (1 = across the opening). */
  curtain?: number;
}

export const CLOSED: OpeningState = {
  open: 0,
  open2: 0,
  tilt: 0,
  tilt2: 0,
  cover: null,
};

const OPEN_WARM = 0xffb547;
/** The stock accent: the leaf edge of an unlocked door (takes the user's accent in the neon look). */
const UNLOCKED = 0x37e0ff;

const OPEN_ANGLE = 1.2;
const DOOR_ANGLE = 1.5;
/** How far a door without a sensor stands open (devices.ts DOOR_DEFAULT_OPEN): its own angle counts in full. */
const SENSORLESS_OPEN = 0.5;
const TILT_ANGLE = 0.2;
/** How far a top-hung window opens outwards (about 26°). */
const TOP_HUNG_ANGLE = 0.45;

type Tf = (x: number, n: number, y: number) => number[];

/** Maison 3D: glazing bars over a pane (x0 … x1, y0 … y1) in the plane n – v vertical and h horizontal, evenly spaced. */
function glazing(
  buf: GeoBuffer,
  tf: Tf,
  x0: number,
  x1: number,
  n: number,
  y0: number,
  y1: number,
  v: number,
  h: number,
  c: Color,
  top: Color,
  cut: number,
  bucket: number,
): void {
  if (!v && !h) return;
  const b = 0.012;
  for (let k = 1; k <= v; k++) {
    const x = x0 + ((x1 - x0) * k) / (v + 1);
    splitBox(buf, tf, x - b, x + b, n - b, n + b, y0, y1, c, top, cut, bucket);
  }
  for (let k = 1; k <= h; k++) {
    const y = y0 + ((y1 - y0) * k) / (h + 1);
    splitBox(buf, tf, x0, x1, n - b, n + b, y - b, y + b, c, top, cut, bucket);
  }
}

/** Box in local coordinates (x along the opening, n towards the room, y up), all six faces. */
function box(
  buf: GeoBuffer,
  tf: Tf,
  x0: number,
  x1: number,
  n0: number,
  n1: number,
  y0: number,
  y1: number,
  side: Color,
  top: Color,
  fold: number,
): void {
  const v = (x: number, n: number, y: number) => tf(x, n, y);
  const quads: [number[], number[], number[], number[], Color][] = [
    [v(x0, n0, y1), v(x1, n0, y1), v(x1, n1, y1), v(x0, n1, y1), top],
    [
      v(x0, n0, y0),
      v(x1, n0, y0),
      v(x1, n1, y0),
      v(x0, n1, y0),
      shade(side.getHex(), 0.6),
    ],
    [v(x0, n1, y0), v(x1, n1, y0), v(x1, n1, y1), v(x0, n1, y1), side],
    [
      v(x0, n0, y0),
      v(x1, n0, y0),
      v(x1, n0, y1),
      v(x0, n0, y1),
      shade(side.getHex(), 0.85),
    ],
    [
      v(x0, n0, y0),
      v(x0, n1, y0),
      v(x0, n1, y1),
      v(x0, n0, y1),
      shade(side.getHex(), 0.92),
    ],
    [
      v(x1, n0, y0),
      v(x1, n1, y0),
      v(x1, n1, y1),
      v(x1, n0, y1),
      shade(side.getHex(), 0.92),
    ],
  ];
  for (const [a, b, c, d, col] of quads) {
    buf.tri(a, b, c, col, col, col, undefined, fold);
    buf.tri(a, c, d, col, col, col, undefined, fold);
  }
}

/** Box split at the cut height: the part above folds away with its wall. */
function splitBox(
  buf: GeoBuffer,
  tf: Tf,
  x0: number,
  x1: number,
  n0: number,
  n1: number,
  y0: number,
  y1: number,
  side: Color,
  top: Color,
  cut: number,
  bucket: number,
): void {
  if (y1 <= cut + 1e-6)
    return box(buf, tf, x0, x1, n0, n1, y0, y1, side, top, ALWAYS);
  if (y0 >= cut - 1e-6)
    return box(buf, tf, x0, x1, n0, n1, y0, y1, side, top, bucket);
  box(buf, tf, x0, x1, n0, n1, y0, cut, side, top, ALWAYS);
  box(buf, tf, x0, x1, n0, n1, cut, y1, side, top, bucket);
}

/**
 * Maison 3D: an own door leaf (GLB, front +z, handle side at its +x end) laid along the leaf: its width over the
 * leaf's, its height over the opening's, its own thickness centred in the leaf's. Drawn from both sides (the leaf
 * turns either way); the part below the cut height stays when the wall folds away. A state colour tints it all but
 * its panes: frosted glass, milky and light, never the leaf's colour.
 */
function glbLeaf(
  buf: GeoBuffer,
  tf: Tf,
  m: ModelData,
  lw: number,
  thick: number,
  T: number,
  tint: Color | null,
  cut: number,
  bucket: number,
): void {
  const sx = lw / m.size[0];
  const sy = T / m.size[1];
  const depth = Math.min(m.size[2], 0.12);
  const sz = depth / m.size[2];
  const at = (i: number) =>
    tf(
      (m.p[i] + m.size[0] / 2) * sx,
      -thick / 2 + m.p[i + 2] * sz,
      m.p[i + 1] * sy,
    );
  const ca = new Color();
  const cb = new Color();
  const cc = new Color();
  for (let t = 0; t < m.tris; t++) {
    const i = t * 9;
    const A = at(i);
    const B = at(i + 3);
    const C = at(i + 6);
    if (m.pane?.[t]) {
      ca.copy(OP.FROSTED);
      cb.copy(OP.FROSTED);
      cc.copy(OP.FROSTED);
    } else if (tint) {
      ca.copy(tint);
      cb.copy(tint);
      cc.copy(tint);
    } else {
      ca.setRGB(m.c[i], m.c[i + 1], m.c[i + 2]);
      cb.setRGB(m.c[i + 3], m.c[i + 4], m.c[i + 5]);
      cc.setRGB(m.c[i + 6], m.c[i + 7], m.c[i + 8]);
    }
    const fold =
      ((m.p[i + 1] + m.p[i + 4] + m.p[i + 7]) / 3) * sy < cut ? ALWAYS : bucket;
    buf.tri(A, B, C, ca, cb, cc, undefined, fold);
    buf.tri(A, C, B, ca, cc, cb, undefined, fold);
  }
}

/** Flat quad in a local plane (for glass and slats), split at the cut height, with optional uvs. */
function panel(
  buf: GeoBuffer,
  tf: Tf,
  x0: number,
  x1: number,
  n: number,
  y0: number,
  y1: number,
  color: Color,
  cut: number,
  bucket: number,
  vScale = 0,
): void {
  const part = (ya: number, yb: number, fold: number) => {
    const uv = (y: number) => (vScale ? (y1 - y) / vScale : 0.5);
    const a = tf(x0, n, ya);
    const b = tf(x1, n, ya);
    const c = tf(x1, n, yb);
    const d = tf(x0, n, yb);
    buf.tri(
      a,
      b,
      c,
      color,
      color,
      color,
      [0, uv(ya), 1, uv(ya), 1, uv(yb)],
      fold,
    );
    buf.tri(
      a,
      c,
      d,
      color,
      color,
      color,
      [0, uv(ya), 1, uv(yb), 0, uv(yb)],
      fold,
    );
  };
  if (y1 <= cut + 1e-6) part(y0, y1, ALWAYS);
  else if (y0 >= cut - 1e-6) part(y0, y1, bucket);
  else {
    part(y0, cut, ALWAYS);
    part(cut, y1, bucket);
  }
}

/**
 * A flat quad leaning in the opening's plane across: from (n0, y0) to (n1, y1), along x0 … x1 – an up-and-over
 * garage door on its way up. The part above the cut height folds away with its wall.
 */
function tiltPanel(
  buf: GeoBuffer,
  tf: Tf,
  x0: number,
  x1: number,
  p0: [number, number],
  p1: [number, number],
  color: Color,
  cut: number,
  bucket: number,
): void {
  const part = (a: [number, number], b: [number, number], fold: number) => {
    const q = [
      tf(x0, a[0], a[1]),
      tf(x1, a[0], a[1]),
      tf(x1, b[0], b[1]),
      tf(x0, b[0], b[1]),
    ];
    buf.tri(
      q[0],
      q[1],
      q[2],
      color,
      color,
      color,
      [0, 0.5, 1, 0.5, 1, 0.5],
      fold,
    );
    buf.tri(
      q[0],
      q[2],
      q[3],
      color,
      color,
      color,
      [0, 0.5, 1, 0.5, 0, 0.5],
      fold,
    );
  };
  const [lo, hi] = p0[1] <= p1[1] ? [p0, p1] : [p1, p0];
  if (hi[1] <= cut + 1e-6) return part(lo, hi, ALWAYS);
  if (lo[1] >= cut - 1e-6) return part(lo, hi, bucket);
  const k = (cut - lo[1]) / (hi[1] - lo[1]);
  const m: [number, number] = [lo[0] + (hi[0] - lo[0]) * k, cut];
  part(lo, m, ALWAYS);
  part(m, hi, bucket);
}

/** How far an up-and-over door's leaf hangs out of the wall when it is open: a third of it (a canopy door). */
export const TILT_PIVOT = 2 / 3;

/**
 * An up-and-over garage door (idea: ProvUK): one stiff leaf whose top runs on the tracks under the ceiling into the
 * garage while its bottom swings out and up; open, it lies under the ceiling with a third out of the wall. Returns
 * the leaf's top and bottom edge (n, y) for `open` 0 … 1.
 */
export function tiltLeaf(
  plane: number,
  top: number,
  length: number,
  open: number,
): [[number, number], [number, number]] {
  const a = Math.min(1, Math.max(0, open)) * (Math.PI / 2);
  const t: [number, number] = [plane + TILT_PIVOT * length * Math.sin(a), top];
  return [t, [t[0] - length * Math.sin(a), top - length * Math.cos(a)]];
}

/** A blind hung inside the room (a roller shade) – windows and doors only, never a garage door. */
export function blindInside(o: Pick<Opening, "type" | "blind_side">): boolean {
  return o.blind_side === "inside" && o.type !== "garage";
}

/** Distance between the slats of a venetian blind, their depth, and how steep they stand when shut. */
const SLAT_PITCH = 0.07;
const SLAT_DEPTH = 0.075;
const SLAT_SHUT = 1.4;

/**
 * How much of the opening a blind covers for the light (0 = none, 1 = all): the lowered part of a venetian blind
 * lets light through as far as its slats stand open.
 */
export function lightCover(
  st: Pick<OpeningState, "cover" | "slats"> | null | undefined,
): number {
  const cover = Math.min(1, Math.max(0, st?.cover ?? 0));
  return typeof st?.slats === "number"
    ? cover * (1 - Math.min(1, Math.max(0, st.slats)))
    : cover;
}

/**
 * The slats of a venetian blind from `y1` down to `y0`, each a strip turned about its long axis: level when open
 * (1), steep with the outer edge down when shut (0). `n` is the plane the blind hangs in. Returns their number.
 */
export function slatStrips(
  buf: GeoBuffer,
  tf: Tf,
  x0: number,
  x1: number,
  n: number,
  y0: number,
  y1: number,
  open: number,
  color: Color,
  cut: number,
  bucket: number,
  side = 1,
): number {
  const a = (1 - Math.min(1, Math.max(0, open))) * SLAT_SHUT;
  // inside the room (side −1) the low edge is the one towards the room
  const dn = ((Math.cos(a) * SLAT_DEPTH) / 2) * side;
  const dy = (Math.sin(a) * SLAT_DEPTH) / 2;
  let count = 0;
  for (let y = y1 - SLAT_PITCH / 2; y > y0 - 1e-6; y -= SLAT_PITCH) {
    const fold = y <= cut + 1e-6 ? ALWAYS : bucket;
    // outer edge (away from the room) lower, inner edge higher; the texture's bright line runs along the outer edge
    const p = tf(x0, n - dn, y - dy);
    const q = tf(x1, n - dn, y - dy);
    const r = tf(x1, n + dn, y + dy);
    const s = tf(x0, n + dn, y + dy);
    buf.tri(p, q, r, color, color, color, [0, 0.03, 1, 0.03, 1, 0.85], fold);
    buf.tri(p, r, s, color, color, color, [0, 0.03, 1, 0.85, 0, 0.85], fold);
    count++;
  }
  return count;
}

/** Horizontal quad in local coordinates (x along the opening, n towards the room) at height y. */
function flatPanel(
  buf: GeoBuffer,
  tf: Tf,
  x0: number,
  x1: number,
  n0: number,
  n1: number,
  y: number,
  color: Color,
  fold: number,
  vScale: number,
): void {
  const a = tf(x0, n0, y);
  const b = tf(x1, n0, y);
  const c = tf(x1, n1, y);
  const d = tf(x0, n1, y);
  const v0 = 0;
  const v1 = (n1 - n0) / vScale;
  buf.tri(a, b, c, color, color, color, [0, v0, 1, v0, 1, v1], fold);
  buf.tri(a, c, d, color, color, color, [0, v0, 1, v1, 0, v1], fold);
}

/**
 * True when another opening of the same wall sits directly below this one – its span along the wall
 * overlapping by at least half of the narrower one, and its top at (or up to 0.3 m under) this
 * window's sill: a transom light over a window or door, or a split floor-to-ceiling front. Such an
 * upper part has no sill of its own (#655).
 */
export function stackedOnOpening(
  info: OpeningInfo,
  infos: readonly OpeningInfo[],
): boolean {
  const [ax, az] = info.axis;
  for (const other of infos) {
    if (other === info || other.opening.id === info.opening.id) continue;
    // the same wall line: parallel axes, and its start on this opening's wall axis
    const dot = ax * other.axis[0] + az * other.axis[1];
    if (Math.abs(dot) < 0.999) continue;
    const dx = other.start[0] - info.start[0];
    const dz = other.start[1] - info.start[1];
    if (Math.abs(dx * az - dz * ax) > 0.03) continue;
    // its span in this opening's x
    const u = dx * ax + dz * az;
    const u0 = dot > 0 ? u : u - other.width;
    const u1 = u0 + other.width;
    const overlap = Math.min(info.width, u1) - Math.max(0, u0);
    if (overlap < Math.min(info.width, other.width) * 0.5) continue;
    const gap = info.sill - other.top;
    if (gap >= -0.05 && gap <= 0.3) return true;
  }
  return false;
}

/** Which of the window board (inside) and the sill (outside) a window gets, by its setting and position. */
export function sillBoards(
  info: OpeningInfo,
  infos: readonly OpeningInfo[],
): { inside: boolean; outside: boolean } {
  const mode = info.opening.sill_board ?? "auto";
  if (mode === "none") return { inside: false, outside: false };
  // chosen by hand it is drawn on any window, a floor-to-ceiling one too (at the floor, #702)
  if (mode === "inside" || mode === "outside")
    return { inside: mode === "inside", outside: mode === "outside" };
  // a glass wall has none unless chosen
  const auto =
    info.sill > 0.3 &&
    !stackedOnOpening(info, infos) &&
    openingStyle(info.opening, info.exterior) !== "glass_wall";
  return { inside: auto, outside: auto && info.exterior };
}

export interface OpeningParts {
  frames: BufferGeometry;
  glass: BufferGeometry;
  blinds: BufferGeometry;
  /** Triangle ranges per opening in frames, glass and blinds, for tapping them in 3D. */
  frameTris: { id: string; start: number; end: number }[];
  glassTris: { id: string; start: number; end: number }[];
  blindTris: { id: string; start: number; end: number }[];
}

/**
 * The window board inside and the sill outside, by the window's setting. On a window down to the floor they lie
 * on the floor's level (a board chosen there was not drawn at all, #702).
 */
function boardsOf(
  info: OpeningInfo,
  infos: readonly OpeningInfo[],
  frames: GeoBuffer,
  tf: Tf,
  mid: number,
  fd: number,
  top: Color,
  cut: number,
  bucket: number,
): void {
  const boards = sillBoards(info, infos);
  const W = info.width;
  const S = Math.max(info.sill, 0.03);
  if (boards.inside)
    splitBox(
      frames,
      tf,
      -0.04,
      W + 0.04,
      mid + fd,
      info.faceRoom + 0.07,
      S - 0.03,
      S,
      new Color(OP.SILL),
      top,
      cut,
      bucket,
    );
  if (boards.outside)
    splitBox(
      frames,
      tf,
      -0.03,
      W + 0.03,
      -info.faceOut - 0.06,
      mid - fd,
      S - 0.04,
      S - 0.02,
      new Color(OP.SILL),
      top,
      cut,
      bucket,
    );
}

export function buildOpeningParts(
  infos: readonly OpeningInfo[],
  states: ReadonlyMap<string, OpeningState>,
  cut: number,
): OpeningParts {
  const frames = new GeoBuffer();
  const glass = new GeoBuffer();
  const blinds = new GeoBuffer(true);
  const baseFrameC = new Color(OP.FRAME);
  const baseFrameTop = new Color(OP.FRAME_TOP);
  const frameTris: OpeningParts["frameTris"] = [];
  const glassTris: OpeningParts["glassTris"] = [];
  const blindTris: OpeningParts["blindTris"] = [];
  for (const info of infos) {
    const fStart = frames.count;
    const gStart = glass.count;
    const bStart = blinds.count;
    const st = states.get(info.opening.id) ?? CLOSED;
    // Maison 3D: an own colour of the frame and sashes (black steel of a workshop glass wall …), glazing bars
    const ownFrame = hexColor(info.opening.frame_color);
    const frameC = ownFrame !== null ? new Color(ownFrame) : baseFrameC;
    const frameTop = ownFrame !== null ? shade(ownFrame, 1.25) : baseFrameTop;
    const sashOwn =
      ownFrame !== null ? new Color(ownFrame) : new Color(OP.SASH);
    const gbars = glazingBars(info.opening);
    const W = info.width;
    const { sill: S, top: T, bucket } = info;
    // local frame: x from the opening start along the wall, n from the wall axis towards the room
    const tf: Tf = (x, n, y) => [
      info.start[0] + info.axis[0] * x + info.toRoom[0] * n,
      y,
      info.start[1] + info.axis[1] * x + info.toRoom[1] * n,
    ];
    const mid = (info.faceRoom - info.faceOut) / 2;
    // highlighted while open, or while closed when the opening asks for it (and a sensor knows)
    const markClosed = info.opening.mark === "closed";
    // a passage (wall opening without a door) shows nothing but the gap in the wall
    const passage =
      info.opening.type === "door" &&
      openingStyle(info.opening, info.exterior) === "passage";
    if (
      (info.opening.type === "door" && !passage) ||
      info.opening.type === "garage"
    ) {
      // door frame (Zarge) around the opening, covering the reveal on both faces; an open garage door glows warm
      const n0 = -info.faceOut - 0.012;
      const n1 = info.faceRoom + 0.012;
      const garageTint =
        info.opening.type === "garage"
          ? stateTint(
              (st.cover ?? 1) < 0.95,
              !!st.sensed,
              markClosed,
              OPEN_WARM,
            )
          : null;
      const frameC =
        garageTint !== null
          ? shade(garageTint, 0.8)
          : ownFrame !== null
            ? new Color(ownFrame)
            : new Color(OP.FRAME);
      const frameTop =
        garageTint !== null
          ? shade(garageTint, 1)
          : ownFrame !== null
            ? shade(ownFrame, 1.25)
            : new Color(OP.FRAME_TOP);
      splitBox(
        frames,
        tf,
        -0.045,
        0.02,
        n0,
        n1,
        0,
        T + 0.045,
        frameC,
        frameTop,
        cut,
        bucket,
      );
      splitBox(
        frames,
        tf,
        W - 0.02,
        W + 0.045,
        n0,
        n1,
        0,
        T + 0.045,
        frameC,
        frameTop,
        cut,
        bucket,
      );
      splitBox(
        frames,
        tf,
        0.02,
        W - 0.02,
        n0,
        n1,
        T - 0.02,
        T + 0.045,
        frameC,
        frameTop,
        cut,
        bucket,
      );
    }
    if (info.opening.type === "door") {
      // leaves flush with the face they swing towards (the room, or the other side), turning around
      // their hinges; a double door has a leaf at each end meeting in the middle
      const style = openingStyle(info.opening, info.exterior);
      const front = isFrontDoor(style);
      const s = info.opening.swing === "out" ? -1 : 1;
      const face = s > 0 ? info.faceRoom : -info.faceOut;
      const two = info.opening.leaves === 2;
      // fixed glass beside the leaf (one sidelight opposite the hinge, or one on each side)
      let x0 = 0.02;
      let x1 = W - 0.02;
      const lights = sidelightLayout(W, style, info.hingeAtStart, info.opening);
      if (lights) {
        // the sidelight's frame fills the whole depth of the door frame, with a real mullion beside the leaf, and
        // its glass sits in the leaf's plane – not a thin pane in the middle of a deep wall (#519)
        const n0 = -info.faceOut - 0.012;
        const n1 = info.faceRoom + 0.012;
        const glassN = face - (s * (front ? 0.06 : 0.04)) / 2;
        const fw = 0.06;
        for (const [a, b] of lights.panels) {
          splitBox(
            frames,
            tf,
            a,
            a + fw,
            n0,
            n1,
            0.02,
            T - 0.02,
            frameC,
            frameTop,
            cut,
            bucket,
          );
          splitBox(
            frames,
            tf,
            b - fw,
            b,
            n0,
            n1,
            0.02,
            T - 0.02,
            frameC,
            frameTop,
            cut,
            bucket,
          );
          splitBox(
            frames,
            tf,
            a + fw,
            b - fw,
            n0,
            n1,
            0.02,
            0.12,
            frameC,
            frameTop,
            cut,
            bucket,
          );
          panel(
            glass,
            tf,
            a + fw,
            b - fw,
            glassN,
            0.12,
            T - 0.02,
            OP.GLASS,
            cut,
            bucket,
          );
        }
        x0 = lights.x0;
        x1 = lights.x1;
      }
      const lw = two ? (x1 - x0) / 2 - 0.004 : x1 - x0;
      const thick = front ? 0.06 : 0.04;
      if (front) {
        // threshold across the wall, and a small light over the door outside
        splitBox(
          frames,
          tf,
          0.02,
          W - 0.02,
          -info.faceOut - 0.02,
          info.faceRoom,
          0,
          0.02,
          new Color(OP.SILL),
          frameTop,
          cut,
          bucket,
        );
        if (info.exterior)
          splitBox(
            frames,
            tf,
            W / 2 - 0.08,
            W / 2 + 0.08,
            -info.faceOut - 0.1,
            -info.faceOut,
            T + 0.1,
            T + 0.17,
            shade(OPEN_WARM, 0.55),
            shade(OPEN_WARM, 0.85),
            cut,
            ALWAYS,
          );
      }
      const leaves: [boolean, number][] = passage
        ? []
        : [[info.hingeAtStart, st.open]];
      if (two && !passage) leaves.push([!info.hingeAtStart, st.open2 ?? 0]);
      // a door's own opening angle: the leaf stands that far open (without a sensor) or opens that far (with one)
      const ownAngle = info.opening.open_angle;
      for (const [atStart, openness] of leaves) {
        const open = Math.min(1, Math.max(0, openness));
        // Maison 3D: a pocket door ("à galandage") slides into the wall itself, in its middle
        const pocket = style === "pocket";
        const theta =
          style === "sliding" || pocket
            ? 0
            : ownAngle != null && ownAngle > 0
              ? (st.sensed ? open : Math.min(1, open / SENSORLESS_OPEN)) *
                Math.min(170, ownAngle) *
                (Math.PI / 180)
              : open * DOOR_ANGLE;
        // a sliding leaf runs along the wall face past the hinge side instead of turning
        const slide = style === "sliding" || pocket ? open * lw : 0;
        const leafTf: Tf = (u, n, y) => {
          const along = u * Math.cos(theta) - n * Math.sin(theta) - slide;
          const nn = pocket
            ? mid + s * (n + thick / 2)
            : face +
              s *
                (n * Math.cos(theta) +
                  u * Math.sin(theta) +
                  (slide ? 0.05 : 0));
          return tf(atStart ? x0 + along : x1 - along, nn, y);
        };
        // an open leaf leaves its wall: keep it visible when the wall folds away
        const leafBucket = open > 0.05 && !pocket ? ALWAYS : bucket;
        // Maison 3D: green while a sensor says shut, red while open; an own leaf colour otherwise
        const ajar = maisonColours().on
          ? !!st.sensed && open > 0.05
          : markClosed
            ? open >= 0.05
            : open > 0.9;
        const tint = stateTint(ajar, !!st.sensed, markClosed, OPEN_WARM);
        const ownLeaf = hexColor(info.opening.leaf_color);
        const leafC =
          tint !== null
            ? shade(tint, 0.7)
            : ownLeaf !== null
              ? new Color(ownLeaf)
              : new Color(front ? OP.LEAF_FRONT : OP.LEAF);
        const leafTop =
          tint !== null
            ? shade(tint, 0.9)
            : ownLeaf !== null
              ? shade(ownLeaf, 1.15)
              : new Color(front ? OP.LEAF_FRONT_TOP : OP.LEAF_TOP);
        const own = info.opening.m3d_model
          ? modelData(info.opening.m3d_model)
          : null;
        if (own) {
          // Maison 3D: an own leaf (GLB) – stretched to the leaf, its own thickness, the handle side away from the hinge
          glbLeaf(
            frames,
            leafTf,
            own,
            lw,
            thick,
            T,
            tint !== null ? leafC : null,
            cut,
            leafBucket,
          );
        } else if (style === "glass") {
          // a glass door: slim stiles and rails around a pane
          splitBox(
            frames,
            leafTf,
            0,
            0.05,
            -thick,
            0,
            0.01,
            T - 0.01,
            leafC,
            leafTop,
            cut,
            leafBucket,
          );
          splitBox(
            frames,
            leafTf,
            lw - 0.05,
            lw,
            -thick,
            0,
            0.01,
            T - 0.01,
            leafC,
            leafTop,
            cut,
            leafBucket,
          );
          splitBox(
            frames,
            leafTf,
            0.05,
            lw - 0.05,
            -thick,
            0,
            0.01,
            0.12,
            leafC,
            leafTop,
            cut,
            leafBucket,
          );
          splitBox(
            frames,
            leafTf,
            0.05,
            lw - 0.05,
            -thick,
            0,
            T - 0.08,
            T - 0.01,
            leafC,
            leafTop,
            cut,
            leafBucket,
          );
          panel(
            glass,
            leafTf,
            0.05,
            lw - 0.05,
            -thick / 2,
            0.12,
            T - 0.08,
            OP.GLASS,
            cut,
            leafBucket,
          );
          glazing(
            frames,
            leafTf,
            0.05,
            lw - 0.05,
            -thick / 2,
            0.12,
            T - 0.08,
            gbars.v,
            gbars.h,
            leafC,
            leafTop,
            cut,
            leafBucket,
          );
        } else {
          doorFace(
            frames,
            glass,
            leafTf,
            lw,
            thick,
            T,
            info.opening.door_face ?? null,
            gbars,
            leafC,
            leafTop,
            cut,
            leafBucket,
          );
        }
        // the pane on both faces of the solid leaf: from outside the leaf hid it (#712)
        for (const n of own ? [] : [0.001, -thick - 0.001]) {
          if (style === "front_glass")
            panel(
              glass,
              leafTf,
              0.12,
              lw - 0.12,
              n,
              T * 0.55,
              T - 0.18,
              OP.GLASS,
              cut,
              leafBucket,
            );
          else if (front)
            panel(
              glass,
              leafTf,
              0.1,
              0.18,
              n,
              0.3,
              T - 0.3,
              OP.GLASS,
              cut,
              leafBucket,
            );
        }
        // handle on both sides: a knob on a room door, a bar on a front door
        const hy = Math.min(1.05, T * 0.5);
        const hh = front ? 0.3 : 0.012;
        const hx0 = front ? lw - 0.11 : lw - 0.16;
        const hx1 = front ? lw - 0.08 : lw - 0.05;
        if (!own) {
          splitBox(
            frames,
            leafTf,
            hx0,
            hx1,
            0.004,
            0.05,
            hy - hh,
            hy + hh,
            new Color(OP.HANDLE),
            new Color(OP.HANDLE_TOP),
            cut,
            leafBucket,
          );
          splitBox(
            frames,
            leafTf,
            hx0,
            hx1,
            -thick - 0.05,
            -thick - 0.004,
            hy - hh,
            hy + hh,
            new Color(OP.HANDLE),
            new Color(OP.HANDLE_TOP),
            cut,
            leafBucket,
          );
        }
        // an unlocked smart lock: a soft accent strip along the leaf's free edge, on both faces (#682)
        if (st.unlocked && atStart === info.hingeAtStart)
          splitBox(
            frames,
            leafTf,
            lw - 0.022,
            lw + 0.004,
            -thick - 0.006,
            0.006,
            0.03,
            T - 0.03,
            shade(UNLOCKED, 0.85),
            shade(UNLOCKED, 1),
            cut,
            leafBucket,
          );
      }
    } else if (info.opening.type === "garage") {
      // sectional door: the closed part hangs in the opening, the open part lies under the ceiling
      const closed = Math.min(1, Math.max(0, st.cover ?? 1));
      const panelC = new Color(0xd4e0ff);
      const plane = info.faceRoom - 0.03;
      if (info.opening.garage_kind === "tilt") {
        // up-and-over: one stiff leaf swinging out and up
        const [t, b] = tiltLeaf(plane, T - 0.01, T - 0.02, 1 - closed);
        tiltPanel(blinds, tf, 0.02, W - 0.02, b, t, panelC, cut, bucket);
        // a handle in the middle near its bottom edge, on the outside
        const hy = b[1] + (t[1] - b[1]) * 0.12;
        const hn = b[0] + (t[0] - b[0]) * 0.12;
        if (closed > 0.98)
          splitBox(
            frames,
            tf,
            W / 2 - 0.08,
            W / 2 + 0.08,
            hn - 0.04,
            hn - 0.005,
            hy - 0.02,
            hy + 0.02,
            new Color(OP.HANDLE),
            new Color(OP.HANDLE_TOP),
            cut,
            bucket,
          );
      } else {
        const bottom = T * (1 - closed);
        if (closed > 0.01)
          panel(
            blinds,
            tf,
            0.02,
            W - 0.02,
            plane,
            bottom,
            T,
            panelC,
            cut,
            bucket,
            0.5,
          );
        const up = (1 - closed) * T;
        if (up > 0.01)
          flatPanel(
            blinds,
            tf,
            0.02,
            W - 0.02,
            plane,
            plane + up,
            T + 0.03,
            panelC,
            bucket,
            0.5,
          );
      }
    } else if (openingStyle(info.opening, info.exterior) === "slide") {
      // lift-and-slide door or sliding window (#397, #361): the pane on the hinge side stands, the other runs on the
      // inner track in front of it as far as it is open
      const fw = 0.06;
      const fd = 0.05;
      splitBox(
        frames,
        tf,
        0,
        fw,
        mid - fd,
        mid + fd,
        S,
        T,
        frameC,
        frameTop,
        cut,
        bucket,
      );
      splitBox(
        frames,
        tf,
        W - fw,
        W,
        mid - fd,
        mid + fd,
        S,
        T,
        frameC,
        frameTop,
        cut,
        bucket,
      );
      splitBox(
        frames,
        tf,
        fw,
        W - fw,
        mid - fd,
        mid + fd,
        S,
        S + (S > 0.05 ? fw : 0.03),
        frameC,
        frameTop,
        cut,
        bucket,
      );
      splitBox(
        frames,
        tf,
        fw,
        W - fw,
        mid - fd,
        mid + fd,
        T - fw,
        T,
        frameC,
        frameTop,
        cut,
        bucket,
      );
      boardsOf(info, infos, frames, tf, mid, fd, frameTop, cut, bucket);
      const sy0 = S + (S > 0.05 ? fw : 0.03);
      const sy1 = T - fw;
      const halfW = (W - 2 * fw) / 2 + 0.03;
      const open = Math.min(1, Math.max(st.open, st.tilt * 0.12));
      const tintS = stateTint(open > 0.02, !!st.sensed, markClosed, OPEN_WARM);
      const alert = tintS !== null && (open > 0.02 || !maisonColours().on);
      const sashC = tintS !== null ? shade(tintS, 0.75) : sashOwn;
      const sashTop = tintS !== null ? shade(tintS, 0.95) : frameTop;
      const sw = 0.06;
      const pane = (
        x0: number,
        n0: number,
        shift: number,
        c: Color,
        top: Color,
        glassC: Color,
      ) => {
        const ptf: Tf = (x, n, y) => tf(x + shift, n, y);
        const x1 = x0 + halfW;
        const b = shift ? ALWAYS : bucket;
        splitBox(
          frames,
          ptf,
          x0,
          x0 + sw,
          n0,
          n0 + 0.04,
          sy0,
          sy1,
          c,
          top,
          cut,
          b,
        );
        splitBox(
          frames,
          ptf,
          x1 - sw,
          x1,
          n0,
          n0 + 0.04,
          sy0,
          sy1,
          c,
          top,
          cut,
          b,
        );
        splitBox(
          frames,
          ptf,
          x0 + sw,
          x1 - sw,
          n0,
          n0 + 0.04,
          sy0,
          sy0 + sw,
          c,
          top,
          cut,
          b,
        );
        splitBox(
          frames,
          ptf,
          x0 + sw,
          x1 - sw,
          n0,
          n0 + 0.04,
          sy1 - sw,
          sy1,
          c,
          top,
          cut,
          b,
        );
        panel(
          glass,
          ptf,
          x0 + sw,
          x1 - sw,
          n0 + 0.02,
          sy0 + sw,
          sy1 - sw,
          glassC,
          cut,
          b,
        );
        glazing(
          frames,
          ptf,
          x0 + sw,
          x1 - sw,
          n0 + 0.02,
          sy0 + sw,
          sy1 - sw,
          gbars.v,
          gbars.h,
          c,
          top,
          cut,
          b,
        );
      };
      const fixedAt = info.hingeAtStart ? fw : W - fw - halfW;
      const movingAt = info.hingeAtStart ? W - fw - halfW : fw;
      const run = open * (halfW - 0.08) * (info.hingeAtStart ? -1 : 1);
      // the fixed pane on the outer track, the sliding one on the inner track (towards the room)
      pane(fixedAt, mid - fd + 0.005, 0, sashOwn, frameTop, OP.GLASS);
      pane(
        movingAt,
        mid + 0.005,
        run,
        sashC,
        sashTop,
        alert && tintS !== null ? shade(tintS, 0.16) : OP.GLASS,
      );
      // a pull handle on the sliding pane's free edge
      const hx = info.hingeAtStart
        ? movingAt + 0.025
        : movingAt + halfW - 0.035;
      const hy = Math.min(1.05, (S + T) / 2);
      splitBox(
        frames,
        (x, n, y) => tf(x + run, n, y),
        hx,
        hx + 0.012,
        mid + 0.045,
        mid + 0.07,
        hy - 0.15,
        hy + 0.15,
        new Color(OP.HANDLE),
        new Color(OP.HANDLE_TOP),
        cut,
        ALWAYS,
      );
    } else if (openingStyle(info.opening, info.exterior) === "glass_wall") {
      // an indoor glass wall: a slim frame, mullions about every 0.9 m, glass from the floor up, no sashes
      const fw = 0.04;
      const fd = 0.025;
      splitBox(
        frames,
        tf,
        0,
        fw,
        mid - fd,
        mid + fd,
        S,
        T,
        frameC,
        frameTop,
        cut,
        bucket,
      );
      splitBox(
        frames,
        tf,
        W - fw,
        W,
        mid - fd,
        mid + fd,
        S,
        T,
        frameC,
        frameTop,
        cut,
        bucket,
      );
      splitBox(
        frames,
        tf,
        fw,
        W - fw,
        mid - fd,
        mid + fd,
        S,
        S + 0.03,
        frameC,
        frameTop,
        cut,
        bucket,
      );
      splitBox(
        frames,
        tf,
        fw,
        W - fw,
        mid - fd,
        mid + fd,
        T - fw,
        T,
        frameC,
        frameTop,
        cut,
        bucket,
      );
      boardsOf(info, infos, frames, tf, mid, fd, frameTop, cut, bucket);
      // Maison 3D: the panes' width can be set (about 0.9 m otherwise)
      const paneW = Math.max(0.15, Math.min(3, info.opening.pane_width ?? 0.9));
      const n = Math.max(1, Math.round((W - 2 * fw) / paneW));
      const pane = (W - 2 * fw) / n;
      for (let k = 1; k < n; k++) {
        const x = fw + k * pane;
        splitBox(
          frames,
          tf,
          x - 0.02,
          x + 0.02,
          mid - fd,
          mid + fd,
          S + 0.03,
          T - fw,
          frameC,
          frameTop,
          cut,
          bucket,
        );
      }
      for (let k = 0; k < n; k++) {
        const x0 = fw + k * pane + (k ? 0.02 : 0);
        const x1 = fw + (k + 1) * pane - (k < n - 1 ? 0.02 : 0);
        panel(glass, tf, x0, x1, mid, S + 0.03, T - fw, OP.GLASS, cut, bucket);
        glazing(
          frames,
          tf,
          x0,
          x1,
          mid,
          S + 0.03,
          T - fw,
          gbars.v,
          gbars.h,
          frameC,
          frameTop,
          cut,
          bucket,
        );
      }
    } else {
      const fw = 0.06;
      const fd = 0.035;
      // fixed frame in the middle of the wall
      splitBox(
        frames,
        tf,
        0,
        fw,
        mid - fd,
        mid + fd,
        S,
        T,
        frameC,
        frameTop,
        cut,
        bucket,
      );
      splitBox(
        frames,
        tf,
        W - fw,
        W,
        mid - fd,
        mid + fd,
        S,
        T,
        frameC,
        frameTop,
        cut,
        bucket,
      );
      splitBox(
        frames,
        tf,
        fw,
        W - fw,
        mid - fd,
        mid + fd,
        S,
        S + (S > 0.05 ? fw : 0.03),
        frameC,
        frameTop,
        cut,
        bucket,
      );
      splitBox(
        frames,
        tf,
        fw,
        W - fw,
        mid - fd,
        mid + fd,
        T - fw,
        T,
        frameC,
        frameTop,
        cut,
        bucket,
      );
      // window board inside and sill outside (by the window's setting; none on a transom light, #655)
      boardsOf(info, infos, frames, tf, mid, fd, frameTop, cut, bucket);
      // sashes: each rotates into the room around its hinge, or tilts around its bottom edge; a
      // double window (or French door) has two sashes meeting in the middle, each tilting on its own
      const sw = 0.055;
      const sy0 = S + (S > 0.05 ? fw : 0.03);
      const sy1 = T - fw;
      const n0 = mid + fd;
      const n1 = mid + fd + 0.06;
      const two = info.opening.leaves === 2;
      const sashes: {
        atStart: boolean;
        x0: number;
        x1: number;
        open: number;
        tilt: number;
      }[] = two
        ? [
            {
              atStart: info.hingeAtStart,
              x0: info.hingeAtStart ? fw : W / 2,
              x1: info.hingeAtStart ? W / 2 : W - fw,
              open: st.open,
              tilt: st.tilt,
            },
            {
              atStart: !info.hingeAtStart,
              x0: info.hingeAtStart ? W / 2 : fw,
              x1: info.hingeAtStart ? W - fw : W / 2,
              open: st.open2 ?? 0,
              tilt: st.tilt2 ?? 0,
            },
          ]
        : [
            {
              atStart: info.hingeAtStart,
              x0: fw,
              x1: W - fw,
              open: st.open,
              tilt: st.tilt,
            },
          ];
      for (const sash of sashes) {
        const ajar = sash.open > 0.02 || sash.tilt > 0.02;
        const tintW = stateTint(ajar, !!st.sensed, markClosed, OPEN_WARM);
        const alert = tintW !== null && (ajar || !maisonColours().on);
        const sashC = tintW !== null ? shade(tintW, 0.75) : sashOwn;
        const sashTop = tintW !== null ? shade(tintW, 0.95) : frameTop;
        const sx0 = sash.x0;
        const sx1 = sash.x1;
        const sashW = sx1 - sx0;
        // a terrace door may open outwards (swing "out"); tilting stays inwards
        const topHung = !!info.opening.top_hung;
        const theta = topHung
          ? 0
          : sash.open * OPEN_ANGLE * (info.opening.swing === "out" ? -1 : 1);
        const phi = topHung ? 0 : sash.tilt * TILT_ANGLE;
        // a top-hung window (#327) turns about its top edge, the bottom outwards – opened or tilted alike
        const psi = topHung
          ? Math.max(sash.open, sash.tilt) * TOP_HUNG_ANGLE
          : 0;
        // sash coordinates: u from the hinge across the sash, n, y
        const sashTf: Tf = (u, n, y) => {
          if (psi) {
            const dn = n - n0;
            const dt = y - sy1;
            const x = sash.atStart ? sx0 + u : sx1 - u;
            return tf(
              x,
              n0 + dn * Math.cos(psi) + dt * Math.sin(psi),
              sy1 - dn * Math.sin(psi) + dt * Math.cos(psi),
            );
          }
          const dy = y - sy0;
          let nn = n + dy * Math.sin(phi);
          const yy = sy0 + dy * Math.cos(phi);
          const along = u * Math.cos(theta) - (nn - n0) * Math.sin(theta);
          nn = n0 + (nn - n0) * Math.cos(theta) + u * Math.sin(theta);
          const x = sash.atStart ? sx0 + along : sx1 - along;
          return tf(x, nn, yy);
        };
        // a sash that has swung into the room belongs to no wall: keep it visible
        const sashBucket =
          Math.abs(theta) > 0.05 || psi > 0.05 ? ALWAYS : bucket;
        splitBox(
          frames,
          sashTf,
          0,
          sw,
          n0,
          n1,
          sy0,
          sy1,
          sashC,
          sashTop,
          cut,
          sashBucket,
        );
        splitBox(
          frames,
          sashTf,
          sashW - sw,
          sashW,
          n0,
          n1,
          sy0,
          sy1,
          sashC,
          sashTop,
          cut,
          sashBucket,
        );
        splitBox(
          frames,
          sashTf,
          sw,
          sashW - sw,
          n0,
          n1,
          sy0,
          sy0 + sw,
          sashC,
          sashTop,
          cut,
          sashBucket,
        );
        splitBox(
          frames,
          sashTf,
          sw,
          sashW - sw,
          n0,
          n1,
          sy1 - sw,
          sy1,
          sashC,
          sashTop,
          cut,
          sashBucket,
        );
        panel(
          glass,
          sashTf,
          sw,
          sashW - sw,
          (n0 + n1) / 2,
          sy0 + sw,
          sy1 - sw,
          alert && tintW !== null ? shade(tintW, 0.16) : OP.GLASS,
          cut,
          sashBucket,
        );
        // a terrace door with an unlocked smart lock: the main sash's free edge glows like a door leaf's (#682)
        if (st.unlocked && sash.atStart === info.hingeAtStart)
          splitBox(
            frames,
            sashTf,
            sashW - 0.022,
            sashW + 0.004,
            n0 - 0.006,
            n1 + 0.006,
            sy0 + 0.02,
            sy1 - 0.02,
            shade(UNLOCKED, 0.85),
            shade(UNLOCKED, 1),
            cut,
            sashBucket,
          );
        // glazing bars ("petits bois"): a cross for the "bars" style, or the counts set (Maison 3D)
        glazing(
          frames,
          sashTf,
          sw,
          sashW - sw,
          (n0 + n1) / 2,
          sy0 + sw,
          sy1 - sw,
          gbars.v,
          gbars.h,
          sashC,
          sashTop,
          cut,
          sashBucket,
        );
      }
    }
    // blind on the outside: box above the opening, slats down to the closed fraction. A garage door's closed
    // fraction is the door itself (drawn above): it never gets a roller shutter in front of it (#1094)
    if (info.opening.type === "garage") {
      // nothing more
    } else if (st.cover !== null && blindInside(info.opening)) {
      // a roller shade inside the room: a slim cassette on the wall above the window, the cloth runs down in
      // front of the reveal and ends on the window board, a bar along its lower edge
      const face = info.faceRoom;
      splitBox(
        frames,
        tf,
        -0.04,
        W + 0.04,
        face,
        face + 0.07,
        T,
        T + 0.09,
        new Color(OP.BLIND_BOX),
        frameTop,
        cut,
        bucket,
      );
      const closed = Math.min(1, Math.max(0, st.cover));
      const cloth = blindColour(closed, !!st.sensed);
      if (closed > 0.01) {
        const bottom = T - closed * (T - S);
        if (typeof st.slats === "number" && st.slats > 0.04)
          slatStrips(
            blinds,
            tf,
            0,
            W,
            face + 0.04,
            bottom,
            T,
            st.slats,
            cloth,
            cut,
            bucket,
            -1,
          );
        else
          panel(
            blinds,
            tf,
            -0.02,
            W + 0.02,
            face + 0.03,
            bottom,
            T,
            cloth,
            cut,
            bucket,
          );
        splitBox(
          frames,
          tf,
          -0.02,
          W + 0.02,
          face + 0.02,
          face + 0.045,
          bottom,
          bottom + 0.025,
          new Color(OP.BLIND_BOX),
          frameTop,
          cut,
          bucket,
        );
      }
    } else if (st.cover !== null) {
      const out = -info.faceOut;
      const boxTop = T + 0.2;
      const closed = Math.min(1, Math.max(0, st.cover));
      // Maison 3D: the box of a shutter that is up shows red, a shut one green (blindColour)
      const boxTint =
        maisonColours().on && st.sensed && closed < 0.95
          ? shade(maisonColours().open, 0.85)
          : new Color(OP.BLIND_BOX);
      splitBox(
        frames,
        tf,
        -0.05,
        W + 0.05,
        out - 0.15,
        out,
        T,
        boxTop,
        boxTint,
        frameTop,
        cut,
        bucket,
      );
      const cloth = blindColour(closed, !!st.sensed);
      if (closed > 0.01) {
        const bottom = T - closed * (T - S);
        // a venetian blind shows its slats while they stand open; shut it looks like the roller shutter
        if (typeof st.slats === "number" && st.slats > 0.04)
          slatStrips(
            blinds,
            tf,
            0,
            W,
            out - 0.07,
            bottom,
            T,
            st.slats,
            cloth,
            cut,
            bucket,
          );
        else
          panel(
            blinds,
            tf,
            0,
            W,
            out - 0.07,
            bottom,
            T,
            cloth,
            cut,
            bucket,
            0.045,
          );
      }
    }
    // Maison 3D: curtains on the room side, gathered at the sides while open, drawn across as far as their entity says
    const curtain = info.opening.m3d_curtain;
    if (curtain && info.opening.type !== "garage")
      curtains(
        frames,
        tf,
        info.faceRoom,
        W,
        S,
        T,
        curtain,
        st.curtain ?? 0,
        info.hingeAtStart,
        cut,
        bucket,
      );
    frameTris.push({ id: info.opening.id, start: fStart, end: frames.count });
    glassTris.push({ id: info.opening.id, start: gStart, end: glass.count });
    blindTris.push({ id: info.opening.id, start: bStart, end: blinds.count });
  }
  return {
    frames: frames.geometry(),
    glass: glass.geometry(),
    blinds: blinds.geometry(),
    frameTris,
    glassTris,
    blindTris,
  };
}

/**
 * Maison 3D: curtains – a rail over the opening, wider by 20 cm each side, and the cloth hanging in soft folds (a zigzag
 * along the wall) to the floor or the sill; `drawn` 0 = gathered at the sides, 1 = across the whole opening.
 */
function curtains(
  buf: GeoBuffer,
  tf: Tf,
  face: number,
  W: number,
  S: number,
  T: number,
  c: M3dCurtain,
  drawn: number,
  hingeAtStart: boolean,
  cut: number,
  bucket: number,
): void {
  const x0 = -0.2;
  const x1 = W + 0.2;
  const yTop = T + 0.12;
  const yBottom =
    c.length === "sill" && S > 0.2 ? Math.max(0.02, S - 0.05) : 0.02;
  const n = face + 0.1;
  const rail = new Color(0x8a8a8a);
  splitBox(
    buf,
    tf,
    x0 - 0.03,
    x1 + 0.03,
    n - 0.012,
    n + 0.012,
    yTop,
    yTop + 0.025,
    rail,
    rail,
    cut,
    bucket,
  );
  const cloth = new Color(hexColor(c.color) ?? 0xe9e1d3);
  const dark = cloth.clone().multiplyScalar(0.8);
  const span = x1 - x0;
  const pair = c.pair !== false;
  const gathered = 0.16;
  // the stretches the cloth covers: [from, to] along the opening, each pleated over its own width
  const k = Math.min(1, Math.max(0, drawn));
  const panels: [number, number][] = pair
    ? [
        [x0, x0 + gathered + (span / 2 - gathered) * k],
        [x1 - gathered - (span / 2 - gathered) * k, x1],
      ]
    : hingeAtStart
      ? [[x0, x0 + gathered + (span - gathered) * k]]
      : [[x1 - gathered - (span - gathered) * k, x1]];
  for (const [a, b] of panels) {
    const w = b - a;
    // folds: more and deeper while gathered
    const folds = Math.max(3, Math.round(w / 0.09));
    const depth = 0.03 + 0.05 * (1 - Math.min(1, w / (span / 2)));
    for (let i = 0; i < folds; i++) {
      const xa = a + (w * i) / folds;
      const xb = a + (w * (i + 1)) / folds;
      const na = n - 0.02 + (i % 2 ? depth : 0);
      const nb = n - 0.02 + (i % 2 ? 0 : depth);
      const col = i % 2 ? dark : cloth;
      const p = (x: number, nn: number, y: number) => tf(x, nn, y);
      const fold = (y: number) => (y < cut ? ALWAYS : bucket);
      for (const [y0, y1] of yBottom < cut && yTop > cut
        ? [
            [yBottom, cut],
            [cut, yTop],
          ]
        : [[yBottom, yTop]]) {
        const A = p(xa, na, y0);
        const B = p(xb, nb, y0);
        const C = p(xb, nb, y1);
        const D = p(xa, na, y1);
        const f = fold((y0 + y1) / 2);
        buf.tri(A, B, C, col, col, col, undefined, f);
        buf.tri(A, C, D, col, col, col, undefined, f);
        buf.tri(A, C, B, col, col, col, undefined, f);
        buf.tri(A, D, C, col, col, col, undefined, f);
      }
    }
  }
}

/** Maison 3D: a blind's cloth – green once shut (with a sensor), white otherwise (its box shows red while it is not shut). */
function blindColour(closed: number, sensed: boolean): Color {
  const m = maisonColours();
  if (!m.on || !sensed) return new Color(0xffffff);
  return closed >= 0.95 ? shade(m.closed, 1.15) : new Color(0xffffff);
}

/**
 * Maison 3D: a door leaf with its face – flat, raised panels (2 or 4), horizontal grooves, a glazed upper half or a
 * glazed strip. The leaf spans u 0 … lw, n -thick … 0, y 0.01 … T - 0.01 in its own frame; details stand proud on both faces.
 */
function doorFace(
  frames: GeoBuffer,
  glass: GeoBuffer,
  tf: Tf,
  lw: number,
  thick: number,
  T: number,
  face: string | null,
  bars: { v: number; h: number },
  c: Color,
  top: Color,
  cut: number,
  bucket: number,
): void {
  const y0 = 0.01;
  const y1 = T - 0.01;
  const proud = 0.008;
  const relief = (u0: number, u1: number, a: number, b: number, k = 0.88) => {
    const rc = new Color(c).multiplyScalar(k);
    splitBox(frames, tf, u0, u1, 0, proud, a, b, rc, top, cut, bucket);
    splitBox(
      frames,
      tf,
      u0,
      u1,
      -thick - proud,
      -thick,
      a,
      b,
      rc,
      top,
      cut,
      bucket,
    );
  };
  const glazed = (u0: number, u1: number, a: number, b: number) => {
    // stiles and rails around the opening, the pane in the middle of the leaf, bars over it
    splitBox(frames, tf, 0, u0, -thick, 0, y0, y1, c, top, cut, bucket);
    splitBox(frames, tf, u1, lw, -thick, 0, y0, y1, c, top, cut, bucket);
    splitBox(frames, tf, u0, u1, -thick, 0, y0, a, c, top, cut, bucket);
    splitBox(frames, tf, u0, u1, -thick, 0, b, y1, c, top, cut, bucket);
    panel(
      glass,
      tf,
      u0,
      u1,
      -thick / 2,
      a,
      b,
      new Color(OP.GLASS),
      cut,
      bucket,
    );
    glazing(
      frames,
      tf,
      u0,
      u1,
      -thick / 2,
      a,
      b,
      bars.v,
      bars.h,
      c,
      top,
      cut,
      bucket,
    );
  };
  const m = Math.min(0.12, lw * 0.15);
  switch (face) {
    case "half_glass":
      glazed(m, lw - m, T * 0.5, y1 - m);
      relief(m + 0.04, lw - m - 0.04, 0.2, T * 0.5 - 0.12);
      return;
    case "glass_strip": {
      const u0 = lw * 0.62;
      glazed(u0, Math.min(lw - 0.08, u0 + 0.14), 0.25, y1 - 0.25);
      return;
    }
    default:
      splitBox(frames, tf, 0, lw, -thick, 0, y0, y1, c, top, cut, bucket);
  }
  if (face === "panels") {
    relief(m, lw - m, T * 0.52, y1 - m);
    relief(m, lw - m, m + 0.05, T * 0.52 - 0.1);
  } else if (face === "panels4") {
    const um = lw / 2;
    for (const [u0, u1] of [
      [m, um - 0.04],
      [um + 0.04, lw - m],
    ]) {
      relief(u0, u1, T * 0.52, y1 - m);
      relief(u0, u1, m + 0.05, T * 0.52 - 0.1);
    }
  } else if (face === "grooves") {
    const dark = new Color(c).multiplyScalar(0.6);
    for (let y = 0.3; y < y1 - 0.15; y += 0.3) {
      splitBox(
        frames,
        tf,
        0.06,
        lw - 0.06,
        0,
        0.003,
        y - 0.006,
        y + 0.006,
        dark,
        dark,
        cut,
        bucket,
      );
      splitBox(
        frames,
        tf,
        0.06,
        lw - 0.06,
        -thick - 0.003,
        -thick,
        y - 0.006,
        y + 0.006,
        dark,
        dark,
        cut,
        bucket,
      );
    }
  }
}
