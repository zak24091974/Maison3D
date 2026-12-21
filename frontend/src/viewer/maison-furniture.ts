// Maison 3D: furniture of the house – IKEA KIVIK and BESTÅ, the kitchen column with oven and microwave, the
// hanging Aduro stove, De'Longhi San Marco radiators, the Airton split unit. Built like the stock furniture
// (furniture.ts) on its Builder, so finishes, mirroring, the neon looks and the 2D symbols work the same way.

/** The parts of furniture.ts's Builder these models use. */
export interface MBuilder {
  box(x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, side: number, top?: number, edges?: unknown): void;
  pad(x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, side: number, top?: number, r?: number, edges?: unknown): void;
  loft(b: [number, number, number, number], t: [number, number, number, number], y0: number, y1: number, side: number, top?: number, edges?: unknown): void;
  cyl(cx: number, cz: number, r: number, y0: number, y1: number, side: number, top?: number, n?: number, edges?: unknown): void;
  seg(xa: number, ya: number, za: number, xb: number, yb: number, zb: number, color?: unknown): void;
  slab(face: [number, number, number][], dir: [number, number, number], side: number, top?: number, edges?: unknown): void;
}

/** Colours and edge styles handed in by furniture.ts (palette roles, finishes). */
export interface MPalette {
  fabric: number;
  fabricTop: number;
  cushion: number;
  wood: number;
  white: number;
  whiteTop: number;
  front: number | null;
  metal: number;
  dark: number;
  edge: unknown;
  faint: unknown;
  glow: unknown;
}

// ---------------------------------------------------------------- KIVIK

/** KIVIK sizes (IKEA): depth 95, height 83, seat height 45, armrest 24, chaise longue 163 deep. */
export const KIVIK = { dep: 0.95, h: 0.83, seat: 0.45, arm: 0.24, back: 0.22, chaiseW: 1.12, chaiseD: 1.63 };

/**
 * IKEA KIVIK corner sofa with chaise longue (5 seats): the long side along the back (w; corner, 3-seat, chaise longue
 * with its arm at the right end, reaching forward), the return along the left side (d; 2-seat with its arm at the
 * front). Two seat cushions per section, one on the corner and on the chaise; big back cushions. Mirroring puts the
 * return on the right. Variant "no_chaise": a plain L (corner + 3-seat + arm).
 */
export function kivik(b: MBuilder, w: number, d: number, h: number, variant: string | null, c: MPalette): void {
  const x0 = -w / 2;
  const x1 = w / 2;
  const z0 = -d / 2;
  const z1 = d / 2;
  const k = Math.min(1, h / KIVIK.h);
  const dep = Math.min(KIVIK.dep, d * 0.42, w * 0.3);
  const arm = Math.min(KIVIK.arm, dep * 0.26);
  const back = Math.min(KIVIK.back, dep * 0.24);
  const seatH = KIVIK.seat * k;
  const frameTop = seatH - 0.13;
  const armH = 0.62 * k;
  const backH = 0.66 * k;
  const chaise = variant !== "no_chaise";
  const cw = chaise ? Math.min(KIVIK.chaiseW, w * 0.3) : arm;
  const cd = chaise ? Math.min(KIVIK.chaiseD, d * 0.66) : dep;
  // low feet under the outline
  for (const [x, z] of [
    [x0 + 0.05, z0 + 0.05],
    [x1 - 0.05, z0 + 0.05],
    [x1 - 0.05, z0 + cd - 0.05],
    [x0 + 0.05, z1 - 0.05],
    [x0 + dep - 0.05, z1 - 0.05],
    [x1 - cw + 0.05, z0 + cd - 0.05],
  ])
    b.box(x - 0.02, x + 0.02, 0, 0.05, z - 0.02, z + 0.02, c.dark);
  // frames: the long side, the return, the chaise longue
  b.pad(x0, x1, 0.05, frameTop, z0, z0 + dep, c.fabric, c.fabricTop, 0.04, c.edge);
  b.pad(x0, x0 + dep, 0.05, frameTop, z0 + dep - 0.04, z1, c.fabric, c.fabricTop, 0.04, c.edge);
  if (chaise) b.pad(x1 - cw, x1, 0.05, frameTop, z0 + dep - 0.04, z0 + cd, c.fabric, c.fabricTop, 0.04, c.edge);
  // backs along the rear and the left side
  b.pad(x0, x1 - (chaise ? 0 : 0), frameTop - 0.02, backH, z0, z0 + back, c.fabric, c.fabricTop, 0.05, c.edge);
  b.pad(x0, x0 + back, frameTop - 0.02, backH, z0, z1 - arm, c.fabric, c.fabricTop, 0.05, c.edge);
  // the wide, low arms: the return's at the front, the chaise's (or the L's) at the right end
  b.pad(x0, x0 + dep, frameTop - 0.02, armH, z1 - arm, z1, c.fabric, c.fabricTop, 0.07, c.edge);
  b.pad(x1 - arm, x1, frameTop - 0.02, armH, z0, z0 + cd, c.fabric, c.fabricTop, 0.07, c.edge);
  // seat cushions: corner 1, 3-seat 2, chaise 1, return 2
  const top = seatH + 0.02;
  const cush = (ax0: number, ax1: number, az0: number, az1: number) => b.pad(ax0 + 0.01, ax1 - 0.01, frameTop, top, az0 + 0.01, az1 - 0.01, c.cushion, c.cushion, 0.05);
  const sx0 = x0 + dep;
  const sx1 = x1 - (chaise ? cw : arm);
  cush(x0 + back, x0 + dep, z0 + back, z0 + dep);
  const mid = (sx0 + sx1) / 2;
  cush(sx0, mid, z0 + back, z0 + dep);
  cush(mid, sx1, z0 + back, z0 + dep);
  if (chaise) cush(x1 - cw, x1 - arm, z0 + back, z0 + cd);
  const rz0 = z0 + dep;
  const rz1 = z1 - arm;
  const rm = (rz0 + rz1) / 2;
  cush(x0 + back, x0 + dep, rz0, rm);
  cush(x0 + back, x0 + dep, rm, rz1);
  // back cushions, thick at the seat and leaning back
  const rear = (ax0: number, ax1: number) =>
    b.loft([ax0 + 0.02, ax1 - 0.02, z0 + back - 0.02, z0 + back + 0.2], [ax0 + 0.04, ax1 - 0.04, z0 + back * 0.3, z0 + back * 0.3 + 0.1], top - 0.02, h, c.cushion, c.cushion);
  const side = (az0: number, az1: number) =>
    b.loft([x0 + back - 0.02, x0 + back + 0.2, az0 + 0.02, az1 - 0.02], [x0 + back * 0.3, x0 + back * 0.3 + 0.1, az0 + 0.04, az1 - 0.04], top - 0.02, h, c.cushion, c.cushion);
  rear(x0 + back + 0.18, sx0);
  rear(sx0, mid);
  rear(mid, sx1);
  if (chaise) rear(x1 - cw, x1 - arm);
  side(z0 + back + 0.18, rm);
  side(rm, rz1);
}

// ---------------------------------------------------------------- BESTÅ

/** Beige of the KRUKMAKARE-like fronts, until a finish says otherwise. */
export const BESTA_FRONT = 0xd9ccb3;

/**
 * IKEA BESTÅ TV wall: low units on legs along the width (60 cm doors, 48 cm high with the legs) and a tall unit
 * (60 × 192) at one end – a door below, an open section with glass shelves, a door on top. Variant "tall_left" puts
 * the tall unit on the left (default right), "low" leaves it out. Depth 42.
 */
export function besta(b: MBuilder, w: number, d: number, h: number, variant: string | null, c: MPalette): void {
  const front = c.front ?? BESTA_FRONT;
  const frontTop = front;
  const body = c.white;
  const tall = variant === "low" ? 0 : Math.min(0.6, w / 2);
  const left = variant === "tall_left";
  const lx0 = left ? -w / 2 + tall : -w / 2;
  const lx1 = left ? w / 2 : w / 2 - tall;
  const legH = 0.1;
  const lowH = Math.min(0.48, h);
  const z0 = -d / 2;
  const z1 = d / 2;
  // low units: legs, carcass, doors of about 60 cm
  for (const x of [lx0 + 0.05, lx1 - 0.05, (lx0 + lx1) / 2]) for (const z of [z0 + 0.05, z1 - 0.05]) b.box(x - 0.015, x + 0.015, 0, legH, z - 0.015, z + 0.015, c.metal);
  b.box(lx0, lx1, legH, lowH, z0, z1 - 0.02, body, c.whiteTop, c.edge);
  const n = Math.max(1, Math.round((lx1 - lx0) / 0.6));
  const dw = (lx1 - lx0) / n;
  for (let i = 0; i < n; i++) {
    const a = lx0 + i * dw + 0.003;
    b.box(a, a + dw - 0.006, legH + 0.005, lowH - 0.005, z1 - 0.02, z1, front, frontTop, c.faint);
  }
  if (!tall) return;
  // the tall unit: door, open section with two glass shelves, door
  const tx0 = left ? -w / 2 : w / 2 - tall;
  const tx1 = tx0 + tall;
  const th = Math.max(lowH + 0.6, h);
  b.box(tx0, tx1, 0, 0.02, z0 + 0.02, z1 - 0.02, body);
  b.box(tx0, tx1, 0.02, th, z0, z1 - 0.02, body, c.whiteTop, c.edge);
  const lowDoor = 0.02 + (th - 0.02) * 0.34;
  const highDoor = 0.02 + (th - 0.02) * 0.68;
  b.box(tx0 + 0.003, tx1 - 0.003, 0.025, lowDoor - 0.003, z1 - 0.02, z1, front, frontTop, c.faint);
  b.box(tx0 + 0.003, tx1 - 0.003, highDoor + 0.003, th - 0.005, z1 - 0.02, z1, front, frontTop, c.faint);
  // the open middle: a darker recess and the glass shelves
  b.box(tx0 + 0.02, tx1 - 0.02, lowDoor, highDoor, z1 - 0.02, z1 - 0.014, c.dark);
  for (let s = 1; s <= 2; s++) {
    const y = lowDoor + ((highDoor - lowDoor) * s) / 3;
    b.box(tx0 + 0.02, tx1 - 0.02, y - 0.004, y + 0.004, z1 - 0.3, z1 - 0.01, 0xbfd8e0, 0xd6e8ee, c.faint);
  }
}

/** The height of BESTÅ's low units (with legs) – things put on it stand there. */
export const BESTA_LOW = 0.48;

// ---------------------------------------------------------------- kitchen column: oven and microwave

const INOX = 0xb8bbbf;
const INOX_TOP = 0xc9ccd0;
const BLACK_GLASS = 0x15171a;

/** Where the oven sits in the column (its bottom, its height) – also the rect that glows while it bakes. */
export function ovenSpot(h: number, variant: string | null): { y0: number; y1: number } {
  if (variant === "under") return { y0: 0.12, y1: 0.12 + 0.595 };
  const y0 = Math.min(0.82, h - 1.0);
  return { y0, y1: y0 + 0.595 };
}

/**
 * A tall kitchen column (60 cm) with the built-in oven and the built-in microwave above it, both in stainless steel
 * with black glass doors (like Whirlpool's iXelium); a door below and one on top. Variant "under": the oven alone in a
 * base unit under the worktop (h 0.92); "micro": the column with the microwave only.
 */
export function ovenColumn(b: MBuilder, w: number, d: number, h: number, variant: string | null, c: MPalette): void {
  const front = c.front ?? c.white;
  const z0 = -d / 2;
  const z1 = d / 2;
  const under = variant === "under";
  b.box(-w / 2 + 0.02, w / 2 - 0.02, 0, 0.1, z0 + 0.02, z1 - 0.06, c.dark);
  b.box(-w / 2, w / 2, 0.1, h, z0, z1 - 0.02, c.white, c.whiteTop, c.edge);
  const o = ovenSpot(h, variant);
  const ow = Math.min(0.595, w - 0.005);
  const oven = variant !== "micro";
  if (oven) appliance(b, ow, o.y0, o.y1, z1, "oven", c);
  const my0 = under ? o.y1 : oven ? o.y1 + 0.02 : Math.min(1.35, h - 0.6);
  const my1 = my0 + 0.382;
  if (!under) appliance(b, ow, my0, my1, z1, "micro", c);
  // fronts: below the oven, above the microwave (or the worktop's edge for "under")
  const lowTop = oven ? o.y0 : my0;
  if (lowTop - 0.1 > 0.05) b.box(-w / 2 + 0.003, w / 2 - 0.003, 0.105, lowTop - 0.005, z1 - 0.02, z1, front, front, c.faint);
  if (under) {
    b.box(-w / 2 + 0.003, w / 2 - 0.003, o.y1 + 0.005, h - 0.04, z1 - 0.02, z1, front, front, c.faint);
    b.box(-w / 2, w / 2, h - 0.04, h, z0, z1, c.white, c.whiteTop, c.edge);
  } else if (h - my1 > 0.08) b.box(-w / 2 + 0.003, w / 2 - 0.003, my1 + 0.005, h - 0.005, z1 - 0.02, z1, front, front, c.faint);
}

function appliance(b: MBuilder, w: number, y0: number, y1: number, z: number, kind: "oven" | "micro", c: MPalette): void {
  const hw = w / 2;
  // stainless frame
  b.box(-hw, hw, y0, y1, z - 0.02, z + 0.004, INOX, INOX_TOP, c.edge);
  if (kind === "oven") {
    // control strip on top: a display in the middle, two knobs
    const sy = y1 - 0.1;
    b.box(-0.07, 0.07, sy + 0.03, sy + 0.07, z + 0.004, z + 0.007, BLACK_GLASS);
    b.seg(-0.05, sy + 0.05, z + 0.008, 0.05, sy + 0.05, z + 0.008, c.glow);
    for (const x of [-hw + 0.08, hw - 0.08]) b.cyl(x, z + 0.015, 0.022, sy + 0.028, sy + 0.072, INOX, INOX_TOP, 12);
    // the black glass door with its window and the bar handle
    b.box(-hw + 0.01, hw - 0.01, y0 + 0.01, sy - 0.005, z + 0.004, z + 0.012, BLACK_GLASS, BLACK_GLASS, c.faint);
    b.box(-hw + 0.06, hw - 0.06, y0 + 0.06, sy - 0.08, z + 0.012, z + 0.013, 0x2a2e33);
    b.box(-hw + 0.06, hw - 0.06, sy - 0.05, sy - 0.03, z + 0.03, z + 0.045, INOX, INOX_TOP);
    for (const x of [-hw + 0.08, hw - 0.08]) b.box(x - 0.008, x + 0.008, sy - 0.05, sy - 0.03, z + 0.012, z + 0.03, INOX);
  } else {
    // microwave: a door with its window on the left, the control panel on the right
    const px = hw - 0.13;
    b.box(-hw + 0.01, px - 0.005, y0 + 0.01, y1 - 0.01, z + 0.004, z + 0.012, BLACK_GLASS, BLACK_GLASS, c.faint);
    b.box(-hw + 0.05, px - 0.06, y0 + 0.05, y1 - 0.05, z + 0.012, z + 0.013, 0x2a2e33);
    b.box(px, hw - 0.01, y0 + 0.01, y1 - 0.01, z + 0.004, z + 0.01, BLACK_GLASS);
    b.seg(px + 0.025, y1 - 0.06, z + 0.011, hw - 0.035, y1 - 0.06, z + 0.011, c.glow);
    b.cyl((px + hw) / 2, z + 0.015, 0.03, (y0 + y1) / 2 - 0.03, (y0 + y1) / 2 + 0.03, INOX, INOX_TOP, 14);
  }
}

// ---------------------------------------------------------------- hanging Aduro stove

/** The hanging Aduro 15: an elliptical body 78 × 84 cm, 37 deep, its bottom 45 cm above the floor. */
export const ADURO15 = { w: 0.78, d: 0.37, h: 0.84, y: 0.45 };

function ellipse(cx: number, cy: number, rx: number, ry: number, z: number, n = 40): [number, number, number][] {
  const out: [number, number, number][] = [];
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2;
    out.push([cx + Math.cos(a) * rx, cy + Math.sin(a) * ry, z]);
  }
  return out;
}

function aduroBody(w: number, d: number, h: number) {
  const rx = Math.min(w, ADURO15.w) / 2;
  const ry = Math.min(ADURO15.h, h - ADURO15.y) / 2;
  const bd = Math.min(d, ADURO15.d);
  return { rx, ry, cy: ADURO15.y + ry, bd };
}

/** The glass of the hanging Aduro – the rect inside its oval glass that glows with the fire. */
export function aduroGlass(w: number, d: number, h = 2.4): { x0: number; x1: number; y0: number; y1: number; z: number } {
  const { rx, ry, cy, bd } = aduroBody(w, d, h);
  const gx = (rx * 0.74) / Math.SQRT2;
  const gy = (ry * 0.66) / Math.SQRT2;
  return { x0: -gx, x1: gx, y0: cy + ry * 0.08 - gy, y1: cy + ry * 0.08 + gy, z: bd / 2 + 0.016 };
}

/** A hanging Aduro wood stove: an oval black body on the wall, an oval glass in front, the flue pipe up to h. */
export function aduroHanging(b: MBuilder, w: number, d: number, h: number, c: MPalette): void {
  const { rx, ry, cy, bd } = aduroBody(w, d, h);
  const steel = 0x26282b;
  const steelTop = 0x34373b;
  // wall bracket, then the oval body extruded from the wall forward
  b.box(-0.1, 0.1, cy - ry * 0.6, cy + ry * 0.6, -d / 2, -bd / 2, steel);
  b.slab(ellipse(0, cy, rx, ry, -bd / 2), [0, 0, bd], steel, steelTop);
  // the door: a dark oval rim and the glass, a little above the middle
  b.slab(ellipse(0, cy + ry * 0.08, rx * 0.8, ry * 0.72, bd / 2), [0, 0, 0.008], 0x1a1b1d, 0x1a1b1d);
  b.slab(ellipse(0, cy + ry * 0.08, rx * 0.74, ry * 0.66, bd / 2 + 0.008), [0, 0, 0.006], 0x08090a, 0x08090a, c.faint);
  // the handle on the right, the air control below the door
  b.box(rx * 0.82, rx * 0.86, cy - 0.05, cy + 0.07, bd / 2 - 0.02, bd / 2 + 0.03, c.metal);
  b.box(-0.05, 0.05, cy - ry * 0.82, cy - ry * 0.78, bd / 2 - 0.04, bd / 2 + 0.02, c.metal);
  // flue pipe from the top up to the item's height
  const top = cy + ry;
  if (h > top + 0.05) b.cyl(0, 0, 0.075, top - 0.02, h, steel, steelTop, 16, c.faint);
}

// ---------------------------------------------------------------- radiators and the Airton unit

/**
 * A De'Longhi San Marco–like fluid-filled radiator: an aluminium front of rounded vertical fins, a slot along the
 * top and the control box at the top right. Variant "panel": a flat smooth panel (the hall's radiator).
 */
export function radiatorModel(b: MBuilder, w: number, d: number, h: number, y0: number, variant: string, c: MPalette): void {
  b.box(-w / 2 + 0.06, -w / 2 + 0.09, 0, y0, -d / 2, -d / 2 + 0.03, c.metal);
  b.box(w / 2 - 0.09, w / 2 - 0.06, 0, y0, -d / 2, -d / 2 + 0.03, c.metal);
  if (variant === "panel") {
    b.pad(-w / 2, w / 2, y0, y0 + h, -d / 2 + 0.02, d / 2, c.white, c.whiteTop, 0.015, c.edge);
    b.box(w / 2 - 0.16, w / 2 - 0.04, y0 + h - 0.07, y0 + h - 0.03, d / 2, d / 2 + 0.004, c.dark);
    b.seg(w / 2 - 0.14, y0 + h - 0.05, d / 2 + 0.005, w / 2 - 0.08, y0 + h - 0.05, d / 2 + 0.005, c.glow);
    return;
  }
  // the back plate, then the fins with small gaps
  b.box(-w / 2, w / 2, y0, y0 + h, -d / 2 + 0.02, d / 2 - 0.03, c.white, c.whiteTop);
  const n = Math.max(4, Math.round(w / 0.08));
  const fw = w / n;
  for (let i = 0; i < n; i++) {
    const x = -w / 2 + i * fw;
    b.pad(x + 0.004, x + fw - 0.004, y0, y0 + h - 0.05, d / 2 - 0.035, d / 2, c.white, c.whiteTop, 0.012);
  }
  // the top grille and the control box with its display
  b.box(-w / 2, w / 2, y0 + h - 0.05, y0 + h, -d / 2 + 0.02, d / 2, c.white, c.whiteTop, c.edge);
  b.seg(-w / 2 + 0.03, y0 + h - 0.002, 0, w / 2 - 0.2, y0 + h - 0.002, 0, c.faint);
  b.box(w / 2 - 0.18, w / 2 - 0.03, y0 + h - 0.045, y0 + h - 0.005, d / 2, d / 2 + 0.006, c.dark);
  b.seg(w / 2 - 0.16, y0 + h - 0.025, d / 2 + 0.007, w / 2 - 0.1, y0 + h - 0.025, d / 2 + 0.007, c.glow);
}

/**
 * An Airton wall split unit (80 × 29 × 20 cm), as the real one: seen from the side a flat back, a rounded top edge,
 * a straight front panel down to the grey band at a quarter of its height, then the rounded underside that the long
 * louvre covers (framed by the body at both ends). Seen from the front: one large smooth white panel with the logo in
 * the middle, the band, the louvre. `on`: the louvre swings down and out and the dark outlet shows behind it. Its
 * display (top right) is the item's screen: the set point lights there through the panel while it runs.
 */
export function airtonUnit(b: MBuilder, w: number, d: number, h: number, y0: number, c: MPalette, on = false): void {
  const x0 = -w / 2;
  const x1 = w / 2;
  const zb = -d / 2;
  const zf = d / 2;
  const yS = h * 0.25; // the grey band
  const a = d * 0.42; // how far the rounded underside reaches back
  const rT = Math.min(d * 0.16, h * 0.12); // the rounded top front edge
  // the side profile (z, y), convex: back, top, rounded edge, front, rounded underside, bottom
  const prof = (inset: number): [number, number][] => {
    const p: [number, number][] = [[zb, y0 + h * 0.04 + inset], [zb, y0 + h - inset]];
    for (let i = 0; i <= 4; i++) {
      const t = (i / 4) * (Math.PI / 2);
      p.push([zf - inset - rT + rT * Math.sin(t), y0 + h - inset - rT + rT * Math.cos(t)]);
    }
    for (let i = 0; i <= 6; i++) {
      const t = (i / 6) * (Math.PI / 2);
      p.push([zf - inset - a + (a - inset) * Math.cos(t), y0 + yS - (yS - inset) * Math.sin(t)]);
    }
    p.push([zb + d * 0.06, y0 + inset]);
    return p;
  };
  const extrude = (pts: [number, number][], xa: number, xb: number, side: number, top = side): void =>
    b.slab(pts.map(([z, y]): [number, number, number] => [xa, y, z]), [xb - xa, 0, 0], side, top);
  // the body: the ends a touch smaller, so that it looks rounded from the front too
  const e = 0.008;
  extrude(prof(0), x0 + e, x1 - e, c.white, c.whiteTop);
  extrude(prof(0.004), x0, x0 + e, c.white, c.white);
  extrude(prof(0.004), x1 - e, x1, c.white, c.white);
  // the grey band across the front, round the front edge of both ends
  b.box(x0 + 0.003, x1 - 0.003, y0 + yS - 0.004, y0 + yS + 0.006, zf - 0.01, zf + 0.002, c.metal, c.metal);
  // the logo, in the middle of the panel
  b.box(-0.04, 0.04, y0 + h * 0.4, y0 + h * 0.4 + 0.011, zf, zf + 0.002, c.dark);
  // the louvre (or the outlet behind it): the long middle part of the rounded underside
  const lx0 = x0 + w * 0.055;
  const lx1 = x1 - w * 0.055;
  const arc = (r: number, t: number): [number, number] => [zf - a + r * Math.cos(t), y0 + yS - (yS * r) / a * Math.sin(t)];
  const t0 = 0.12;
  const t1 = Math.PI / 2 - 0.05;
  if (!on) {
    // closed: it follows the curve, a few millimetres proud, framed by a fine line
    const band: [number, number][] = [];
    for (let i = 0; i <= 6; i++) band.push(arc(a + 0.003, t0 + ((t1 - t0) * i) / 6));
    for (let i = 6; i >= 0; i--) band.push(arc(a - 0.004, t0 + ((t1 - t0) * i) / 6));
    extrude(band, lx0, lx1, c.white, c.white);
    const [za, ya] = arc(a + 0.004, t0);
    const [zz, yz] = arc(a + 0.004, t1);
    b.seg(lx0, ya, za, lx1, ya, za, c.edge);
    b.seg(lx0, yz, zz, lx1, yz, zz, c.edge);
    b.seg(lx0, ya, za, lx0, yz, zz, c.edge);
    b.seg(lx1, ya, za, lx1, yz, zz, c.edge);
  } else {
    // open: the dark outlet in the curve, the blade swung down and forward from its lower edge
    const hole: [number, number][] = [];
    for (let i = 0; i <= 6; i++) hole.push(arc(a + 0.001, t0 + ((t1 - t0) * i) / 6));
    for (let i = 6; i >= 0; i--) hole.push(arc(a - 0.03, t0 + ((t1 - t0) * i) / 6));
    extrude(hole, lx0 + 0.004, lx1 - 0.004, c.dark, c.dark);
    const [hz, hy] = arc(a + 0.002, t1);
    const len = Math.hypot(a, yS) * 0.8;
    const an = (35 * Math.PI) / 180; // below level
    const ez = hz + len * Math.cos(an);
    const ey = hy - len * Math.sin(an);
    b.slab([[lx0, hy, hz], [lx1, hy, hz], [lx1, ey, ez], [lx0, ey, ez]], [0, 0.005, 0], c.white, c.white, c.edge);
  }
}
