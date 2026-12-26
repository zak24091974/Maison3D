// Maison 3D: a compass rose lying on the ground beside the house (with the way to the Kaaba, if wished), and the
// moon's way across the sky like the sun's: a dotted silver strand from moonrise to moonset, the moon in its phase.

import {
  CanvasTexture,
  Group,
  Mesh,
  MeshBasicMaterial,
  NormalBlending,
  PlaneGeometry,
  Points,
  PointsMaterial,
  Sprite,
  SpriteMaterial,
  BufferGeometry,
  Float32BufferAttribute,
  SRGBColorSpace,
  AdditiveBlending,
} from "three";

type V3 = [number, number, number];

export interface RoseSpec {
  /** Middle of the rose on the ground and its radius (m). */
  at: V3;
  r: number;
  /** The plan's north, radians clockwise from up. */
  north: number;
  /** N E S W in the user's language. */
  letters: [string, string, string, string];
  /** Bearing of the Kaaba (degrees clockwise from north), null: no arrow. */
  qibla: number | null;
  light: boolean;
}

export interface MoonSpec {
  /** The way, rise to set; `past` marks where the moon has already been. */
  points: { at: V3; past: boolean }[];
  moon: V3;
  fraction: number;
  phase: number;
  /** South of the equator the lit side is the other one. */
  south: boolean;
  /** Moonrise, moonset and the phase's name. */
  labels: { text: string; at: V3 }[];
  size: number;
  light: boolean;
}

function canvas(w: number, h: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  return [c, c.getContext("2d")!];
}

function texture(c: HTMLCanvasElement): CanvasTexture {
  const t = new CanvasTexture(c);
  t.colorSpace = SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

/** The rose: a toothed ring, sixteen fine points, four half points and four great two-toned ones, the letters. */
export function drawRose(ctx: CanvasRenderingContext2D, size: number, spec: Pick<RoseSpec, "letters" | "qibla" | "light">): void {
  const c = size / 2;
  const R = size * 0.37;
  const ink = spec.light ? "rgba(70,46,18,0.95)" : "rgba(255,206,130,0.95)";
  const dark = spec.light ? "rgba(70,46,18,0.92)" : "rgba(214,150,62,0.92)";
  const pale = spec.light ? "rgba(246,234,206,0.95)" : "rgba(255,240,214,0.95)";
  const soft = spec.light ? "rgba(70,46,18,0.35)" : "rgba(255,196,107,0.35)";
  ctx.save();
  ctx.translate(c, c);
  ctx.lineJoin = "round";
  // a soft disc under it all, so it reads on grass and on tiles
  const under = ctx.createRadialGradient(0, 0, R * 0.2, 0, 0, R * 1.32);
  under.addColorStop(0, spec.light ? "rgba(250,242,222,0.55)" : "rgba(20,14,6,0.55)");
  under.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = under;
  ctx.beginPath();
  ctx.arc(0, 0, R * 1.32, 0, Math.PI * 2);
  ctx.fill();
  // the ring: two circles and teeth between them
  ctx.strokeStyle = ink;
  ctx.lineWidth = size * 0.004;
  for (const rr of [0.74, 0.66]) {
    ctx.beginPath();
    ctx.arc(0, 0, R * rr, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.fillStyle = ink;
  const teeth = 56;
  for (let i = 0; i < teeth; i++) {
    const a = (i / teeth) * Math.PI * 2;
    const b = ((i + 0.5) / teeth) * Math.PI * 2;
    const e = ((i + 1) / teeth) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(Math.sin(a) * R * 0.74, -Math.cos(a) * R * 0.74);
    ctx.lineTo(Math.sin(b) * R * 0.82, -Math.cos(b) * R * 0.82);
    ctx.lineTo(Math.sin(e) * R * 0.74, -Math.cos(e) * R * 0.74);
    ctx.fill();
  }
  // degree ticks inside the ring
  ctx.lineWidth = size * 0.0022;
  for (let d = 0; d < 360; d += 10) {
    const a = (d * Math.PI) / 180;
    const r0 = R * (d % 90 === 0 ? 0.56 : 0.61);
    ctx.beginPath();
    ctx.moveTo(Math.sin(a) * r0, -Math.cos(a) * r0);
    ctx.lineTo(Math.sin(a) * R * 0.66, -Math.cos(a) * R * 0.66);
    ctx.stroke();
  }
  // a point: a long thin diamond, its left half dark and its right half pale
  const point = (deg: number, len: number, half: number) => {
    ctx.save();
    ctx.rotate((deg * Math.PI) / 180);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(-half, -half);
    ctx.lineTo(0, -len);
    ctx.closePath();
    ctx.fillStyle = dark;
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(half, -half);
    ctx.lineTo(0, -len);
    ctx.closePath();
    ctx.fillStyle = pale;
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(-half, -half);
    ctx.lineTo(0, -len);
    ctx.lineTo(half, -half);
    ctx.lineTo(0, 0);
    ctx.closePath();
    ctx.strokeStyle = ink;
    ctx.lineWidth = size * 0.003;
    ctx.stroke();
    ctx.restore();
  };
  for (let i = 0; i < 16; i++) if (i % 2) point(i * 22.5, R * 0.52, R * 0.04);
  for (let i = 0; i < 4; i++) point(45 + i * 90, R * 0.7, R * 0.075);
  for (let i = 0; i < 4; i++) point(i * 90, R * 1.08, R * 0.11);
  // the middle
  ctx.beginPath();
  ctx.arc(0, 0, R * 0.05, 0, Math.PI * 2);
  ctx.fillStyle = pale;
  ctx.fill();
  ctx.stroke();
  // the letters beyond the great points, north a little bolder (a serif, like on old charts)
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  spec.letters.forEach((text, i) => {
    const a = (i * Math.PI) / 2;
    ctx.save();
    ctx.translate(Math.sin(a) * R * 1.24, -Math.cos(a) * R * 1.24);
    ctx.rotate(a);
    ctx.font = `${i === 0 ? 700 : 500} ${Math.round(size * 0.085)}px Georgia, "Times New Roman", serif`;
    ctx.fillStyle = i === 0 && !spec.light ? "rgba(255,120,90,0.98)" : i === 0 ? "rgba(160,40,20,0.98)" : ink;
    ctx.fillText(text, 0, 0);
    ctx.restore();
  });
  // the way to the Kaaba: a dashed green line from the middle, a little cube with its golden band at the end
  if (spec.qibla !== null) {
    const a = (spec.qibla * Math.PI) / 180;
    const green = spec.light ? "rgba(20,120,70,0.95)" : "rgba(70,230,150,0.98)";
    ctx.save();
    ctx.rotate(a);
    ctx.strokeStyle = green;
    ctx.lineWidth = size * 0.007;
    ctx.setLineDash([size * 0.018, size * 0.011]);
    ctx.beginPath();
    ctx.moveTo(0, -R * 0.08);
    ctx.lineTo(0, -R * 1.02);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = green;
    ctx.beginPath();
    ctx.moveTo(0, -R * 1.12);
    ctx.lineTo(R * 0.05, -R * 1.0);
    ctx.lineTo(-R * 0.05, -R * 1.0);
    ctx.closePath();
    ctx.fill();
    const k = R * 0.09;
    ctx.translate(0, -R * 1.2);
    ctx.rotate(-a);
    ctx.fillStyle = "#151515";
    ctx.strokeStyle = green;
    ctx.lineWidth = size * 0.003;
    ctx.fillRect(-k / 2, -k / 2, k, k);
    ctx.strokeRect(-k / 2, -k / 2, k, k);
    ctx.fillStyle = "#d9b45a";
    ctx.fillRect(-k / 2, -k / 2 + k * 0.22, k, k * 0.14);
    ctx.font = `600 ${Math.round(size * 0.034)}px system-ui, sans-serif`;
    ctx.fillStyle = green;
    ctx.fillText(`Qibla ${Math.round(spec.qibla)}°`, 0, k * 1.15);
    ctx.restore();
  }
  ctx.restore();
  void soft;
}

/** A qibla arrow lying on a room's floor: pointing up the picture, the little Kaaba at its tip, the bearing by it. */
export function drawQiblaArrow(ctx: CanvasRenderingContext2D, size: number, light: boolean): void {
  const c = size / 2;
  const green = light ? "rgba(16,120,70,0.95)" : "rgba(70,230,150,0.98)";
  ctx.save();
  ctx.translate(c, c);
  // a fine shaft, a slim head, the little Kaaba beyond it
  ctx.fillStyle = green;
  ctx.beginPath();
  ctx.moveTo(-size * 0.012, size * 0.34);
  ctx.lineTo(size * 0.012, size * 0.34);
  ctx.lineTo(size * 0.012, -size * 0.2);
  ctx.lineTo(size * 0.05, -size * 0.2);
  ctx.lineTo(0, -size * 0.32);
  ctx.lineTo(-size * 0.05, -size * 0.2);
  ctx.lineTo(-size * 0.012, -size * 0.2);
  ctx.closePath();
  ctx.fill();
  // a small ring at the tail
  ctx.strokeStyle = green;
  ctx.lineWidth = size * 0.01;
  ctx.beginPath();
  ctx.arc(0, size * 0.36, size * 0.025, 0, Math.PI * 2);
  ctx.stroke();
  const k = size * 0.07;
  ctx.fillStyle = "#151515";
  ctx.fillRect(-k / 2, -size * 0.4 - k / 2, k, k);
  ctx.lineWidth = size * 0.005;
  ctx.strokeRect(-k / 2, -size * 0.4 - k / 2, k, k);
  ctx.fillStyle = "#d9b45a";
  ctx.fillRect(-k / 2, -size * 0.4 - k / 2 + k * 0.22, k, k * 0.15);
  ctx.restore();
}

/** The arrow's label: green on a dark pill, as wide as its text, always facing the viewer. */
function qiblaTag(text: string, light: boolean): [CanvasTexture, number] {
  const font = "700 44px system-ui, sans-serif";
  const [, probe] = canvas(8, 8);
  probe.font = font;
  const W = Math.ceil(probe.measureText(text).width + 64);
  const [c, ctx] = canvas(W, 96);
  ctx.font = font;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.beginPath();
  if (typeof ctx.roundRect === "function") ctx.roundRect(6, 10, W - 12, 76, 38);
  else ctx.rect(6, 10, W - 12, 76);
  ctx.fillStyle = light ? "rgba(240,252,246,0.94)" : "rgba(6,22,14,0.82)";
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = light ? "rgba(16,120,70,0.9)" : "rgba(70,230,150,0.9)";
  ctx.stroke();
  ctx.fillStyle = light ? "#0e5a36" : "#9ff5c8";
  ctx.fillText(text, W / 2, 50);
  return [texture(c), W / 96];
}

/** The moon in its phase: the lit part bright, the rest faint (earthshine), a few darker seas, a halo. */
export function drawMoon(ctx: CanvasRenderingContext2D, size: number, fraction: number, phase: number, south: boolean, light: boolean): void {
  const c = size / 2;
  const r = size * 0.3;
  ctx.save();
  ctx.translate(c, c);
  const halo = ctx.createRadialGradient(0, 0, r * 0.9, 0, 0, size / 2);
  halo.addColorStop(0, `rgba(200,215,255,${(0.1 + 0.35 * fraction).toFixed(2)})`);
  halo.addColorStop(1, "rgba(200,215,255,0)");
  ctx.fillStyle = halo;
  ctx.fillRect(-c, -c, size, size);
  // the unlit disc
  ctx.fillStyle = light ? "rgba(70,80,105,0.55)" : "rgba(60,72,100,0.6)";
  ctx.beginPath();
  ctx.arc(0, 0, r, 0, Math.PI * 2);
  ctx.fill();
  // the lit part: a half disc on the lit side, and an ellipse that takes from it (crescent) or adds to it (gibbous)
  const waxing = phase < 0.5;
  const right = waxing !== south;
  const lit = light ? "#f4f1e6" : "#f3f5ff";
  ctx.save();
  ctx.beginPath();
  ctx.arc(0, 0, r, 0, Math.PI * 2);
  ctx.clip();
  ctx.fillStyle = lit;
  ctx.beginPath();
  ctx.arc(0, 0, r, -Math.PI / 2, Math.PI / 2, !right);
  ctx.closePath();
  ctx.fill();
  const ex = r * Math.abs(1 - 2 * fraction);
  ctx.beginPath();
  ctx.ellipse(0, 0, Math.max(0.01, ex), r, 0, 0, Math.PI * 2);
  if (fraction < 0.5) {
    ctx.fillStyle = light ? "rgb(70,80,105)" : "rgb(60,72,100)";
    ctx.globalAlpha = 1;
    ctx.fill();
    // keep the unlit side as faint as the rest
  } else {
    ctx.fillStyle = lit;
    ctx.fill();
  }
  // seas, faint on the lit part
  ctx.globalCompositeOperation = "source-atop";
  ctx.fillStyle = "rgba(120,130,150,0.28)";
  for (const [x, y, s] of [
    [-0.25, -0.3, 0.22],
    [0.15, -0.15, 0.17],
    [0.3, 0.25, 0.14],
    [-0.1, 0.35, 0.12],
    [-0.4, 0.1, 0.1],
  ])
    ctx.beginPath(), ctx.arc(x * r, y * r, s * r, 0, Math.PI * 2), ctx.fill();
  ctx.restore();
  ctx.restore();
}

/** A rounded tag (moonrise, moonset, the phase), silver, as wide as its text. */
function tagTexture(text: string, light: boolean): [CanvasTexture, number] {
  const font = "600 46px system-ui, sans-serif";
  const [, probe] = canvas(8, 8);
  probe.font = font;
  const W = Math.ceil(probe.measureText(text).width + 70);
  const [c, ctx] = canvas(W, 104);
  ctx.font = font;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.beginPath();
  if (typeof ctx.roundRect === "function") ctx.roundRect(8, 12, W - 16, 80, 40);
  else ctx.rect(8, 12, W - 16, 80);
  ctx.fillStyle = light ? "rgba(244,246,252,0.92)" : "rgba(10,14,26,0.74)";
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = light ? "rgba(90,105,140,0.9)" : "rgba(190,205,240,0.85)";
  ctx.stroke();
  ctx.fillStyle = light ? "#34405c" : "#e4ebff";
  ctx.fillText(text, W / 2, 54);
  return [texture(c), W / 104];
}

function glowTexture(): CanvasTexture {
  const [c, ctx] = canvas(64, 64);
  const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  g.addColorStop(0, "rgba(255,255,255,1)");
  g.addColorStop(0.3, "rgba(255,255,255,0.7)");
  g.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 64, 64);
  return new CanvasTexture(c);
}

export class MaisonSky {
  readonly group = new Group();
  private rose = new Group();
  private moon = new Group();
  private roseSig = "";
  private moonSig = "";
  private glow = glowTexture();

  constructor() {
    this.group.add(this.rose, this.moon);
  }

  setRose(spec: RoseSpec | null): void {
    const sig = spec ? JSON.stringify(spec) : "";
    if (sig === this.roseSig) return;
    this.roseSig = sig;
    clear(this.rose);
    if (!spec) return;
    const [cv, ctx] = canvas(1024, 1024);
    drawRose(ctx, 1024, spec);
    const mat = new MeshBasicMaterial({ map: texture(cv), transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 });
    const plane = new Mesh(new PlaneGeometry(spec.r * 2.7, spec.r * 2.7), mat);
    plane.rotation.x = -Math.PI / 2;
    plane.renderOrder = 5;
    const turn = new Group();
    turn.rotation.y = -spec.north;
    turn.position.set(...spec.at);
    turn.add(plane);
    this.rose.add(turn);
  }

  setMoon(spec: MoonSpec | null): void {
    const sig = spec ? JSON.stringify(spec) : "";
    if (sig === this.moonSig) return;
    this.moonSig = sig;
    clear(this.moon);
    if (!spec) return;
    const blending = spec.light ? NormalBlending : AdditiveBlending;
    for (const past of [true, false]) {
      const pts = spec.points.filter((p) => p.past === past).flatMap((p) => p.at);
      if (!pts.length) continue;
      const g = new BufferGeometry();
      g.setAttribute("position", new Float32BufferAttribute(pts, 3));
      const beads = new Points(
        g,
        new PointsMaterial({ color: spec.light ? 0x5a6a90 : 0xcfdcff, map: this.glow, size: spec.size * (past ? 1.1 : 0.75), transparent: true, opacity: past ? 0.95 : 0.55, blending, depthWrite: false }),
      );
      beads.renderOrder = 6;
      this.moon.add(beads);
    }
    const [cv, ctx] = canvas(256, 256);
    drawMoon(ctx, 256, spec.fraction, spec.phase, spec.south, spec.light);
    // in front of the walls, like a moon seen past the house
    const orb = this.sprite(texture(cv), spec.size * 8, spec.size * 8, true);
    orb.position.set(...spec.moon);
    this.moon.add(orb);
    for (const l of spec.labels) {
      const [tex, ratio] = tagTexture(l.text, spec.light);
      const tag = this.sprite(tex, spec.size * 2.35 * ratio, spec.size * 2.35, true);
      tag.position.set(...l.at);
      this.moon.add(tag);
    }
  }

  private arrows: Mesh[] = [];
  private arrowSig = "";

  /** Arrows on the floors of rooms, pointing to the Kaaba (`qibla` degrees clockwise from north), with a label. */
  setRoomArrows(list: { group: Group; at: V3; size: number }[], qibla: number, north: number, light: boolean, label = ""): void {
    const sig = `${list.map((l) => `${l.group.uuid}:${l.at.join(",")}:${l.size.toFixed(2)}`).join(";")}|${qibla.toFixed(1)}|${north.toFixed(3)}|${light}|${label}`;
    if (sig === this.arrowSig && this.arrows.every((m) => m.parent)) return;
    this.arrowSig = sig;
    for (const m of this.arrows) {
      m.removeFromParent();
      m.geometry?.dispose();
      const mat = m.material as MeshBasicMaterial | SpriteMaterial;
      if (mat !== this.arrowMat) {
        mat.map?.dispose();
        mat.dispose();
      }
    }
    this.arrows = [];
    this.arrowMat?.map?.dispose();
    this.arrowMat?.dispose();
    this.arrowMat = null;
    if (!list.length) return;
    const [cv, ctx] = canvas(512, 512);
    drawQiblaArrow(ctx, 512, light);
    // drawn over the rugs and tables of the room, so the way shows whatever stands there
    this.arrowMat = new MeshBasicMaterial({ map: texture(cv), transparent: true, depthWrite: false, depthTest: false });
    for (const l of list) {
      const m = new Mesh(new PlaneGeometry(l.size, l.size), this.arrowMat);
      m.rotation.order = "YXZ";
      m.rotation.set(-Math.PI / 2, -(north + (qibla * Math.PI) / 180), 0);
      m.position.set(...l.at);
      m.renderOrder = 7;
      l.group.add(m);
      this.arrows.push(m);
      if (label) {
        const [tex, ratio] = qiblaTag(label, light);
        const h = Math.max(0.3, l.size * 0.26);
        const tag = new Sprite(new SpriteMaterial({ map: tex, transparent: true, depthWrite: false, depthTest: false }));
        tag.scale.set(h * ratio, h, 1);
        tag.position.set(l.at[0], l.at[1] + 0.35, l.at[2]);
        tag.renderOrder = 7;
        l.group.add(tag);
        this.arrows.push(tag as unknown as Mesh);
      }
    }
  }

  private arrowMat: MeshBasicMaterial | null = null;

  private sprite(tex: CanvasTexture, w: number, h: number, front: boolean): Sprite {
    const s = new Sprite(new SpriteMaterial({ map: tex, transparent: true, depthWrite: false, depthTest: !front }));
    s.scale.set(w, h, 1);
    s.renderOrder = 6;
    return s;
  }

  dispose(): void {
    this.setRoomArrows([], 0, 0, false);
    clear(this.rose);
    clear(this.moon);
    this.glow.dispose();
  }
}

function clear(g: Group): void {
  g.traverse((o) => {
    const m = o as Mesh;
    if (m.geometry) m.geometry.dispose();
    const mat = m.material as MeshBasicMaterial | undefined;
    if (mat) {
      mat.map?.dispose();
      mat.dispose();
    }
  });
  g.clear();
}
