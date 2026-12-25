// Maison 3D: the air an air conditioner blows – soft streaks leaving its outlet, drifting in the mode's colour.
// Warm air curls up again at the end of its throw, cold air sinks to the floor; the streaks move while it runs.

import { AdditiveBlending, BufferAttribute, BufferGeometry, DoubleSide, Mesh, ShaderMaterial, type Group } from "three";

export type AirMode = "heat" | "cool" | "dry" | "fan" | "auto";

export interface AirSpec {
  /** Point (floor-local x, y, z) and frame of the outlet: `fwd` is the direction the unit blows, `side` along it. */
  at: [number, number, number];
  fwd: [number, number];
  side: [number, number];
  /** Half the outlet's width (m). */
  half: number;
  color: [number, number, number];
  /** 0..1: how hard it works (a unit that only holds its set point blows softer). */
  level: number;
  mode: AirMode;
  /** A floor unit blows upwards first. */
  up?: boolean;
  /** Vertical swing: the louvre sweeps the stream up and down. */
  swing?: boolean;
  /** Fan speed (1 = normal; quiet ≈ 0.6, turbo ≈ 1.25): how far the air goes. */
  speed?: number;
}


export function airMode(hvac: string): AirMode {
  const m = hvac.toLowerCase();
  return m === "heat" ? "heat" : m === "cool" ? "cool" : m === "dry" ? "dry" : m === "fan_only" ? "fan" : "auto";
}

const SEGS = 18;

/** Path of one strand at t (0..1 along it), in the outlet's frame: [across, height, forward]. */
export function strandPoint(spec: AirSpec, x0: number, t: number): [number, number, number] {
  const reach = (0.9 + 0.9 * spec.level) * (spec.speed ?? 1);
  const z = reach * t;
  let y: number;
  if (spec.up) y = 0.5 * reach * Math.sin(t * Math.PI * 0.6) - (spec.mode === "cool" ? 0.5 * t * t : 0);
  else if (spec.mode === "heat")
    // blown down, then rising again as it warms the room
    y = -0.75 * reach * t + 0.6 * reach * t * t;
  else if (spec.mode === "cool")
    // cold air falls
    y = -0.35 * reach * t - 0.55 * reach * t * t;
  else y = -0.45 * reach * t;
  const x = x0 * (1 + 0.45 * t);
  return [x, y, z];
}

/** The streaks as ribbons (a flat and an upright one each, so they show from above and from the side). */
export function airGeometry(specs: AirSpec[]): { pos: Float32Array; u: Float32Array; seed: Float32Array; col: Float32Array; origin: Float32Array; dir: Float32Array } {
  const pos: number[] = [];
  const u: number[] = [];
  const seed: number[] = [];
  const col: number[] = [];
  const origin: number[] = [];
  const dir: number[] = [];
  for (const s of specs) {
    const n = Math.max(4, Math.round(s.half * 9));
    for (let k = 0; k < n; k++) {
      const x0 = -s.half * 0.9 + (1.8 * s.half * (k + 0.5)) / n;
      const sd = ((k * 0.618034 + s.at[0] * 3.1 + s.at[2] * 1.7) % 1 + 1) % 1;
      for (const upright of [false, true]) {
        for (let i = 0; i < SEGS; i++) {
          const ta = i / SEGS;
          const tb = (i + 1) / SEGS;
          const wa = 0.015 + 0.08 * ta;
          const wb = 0.015 + 0.08 * tb;
          const corner = (t: number, w: number, side: number): number[] => {
            const [lx, ly, lz] = strandPoint(s, x0, t);
            const ox = upright ? 0 : side * w;
            const oy = upright ? side * w * 0.8 : 0;
            const ax = lx + ox;
            return [s.at[0] + s.side[0] * ax + s.fwd[0] * lz, s.at[1] + ly + oy, s.at[2] + s.side[1] * ax + s.fwd[1] * lz];
          };
          const q = [corner(ta, wa, -1), corner(ta, wa, 1), corner(tb, wb, 1), corner(tb, wb, -1)];
          const qu = [ta, ta, tb, tb];
          for (const j of [0, 1, 2, 0, 2, 3]) {
            pos.push(...q[j]);
            u.push(qu[j]);
            seed.push(sd);
            col.push(...s.color.map((v) => v * (0.55 + 0.45 * s.level)));
            origin.push(...s.at);
            dir.push(s.fwd[0], s.fwd[1], s.swing ? 1 : 0);
          }
        }
      }
    }
  }
  return { pos: new Float32Array(pos), u: new Float32Array(u), seed: new Float32Array(seed), col: new Float32Array(col), origin: new Float32Array(origin), dir: new Float32Array(dir) };
}

const VERT = `
attribute float u;
attribute float seed;
attribute vec3 col;
attribute vec3 origin;
attribute vec3 dir;
uniform float time;
varying float vU;
varying float vSeed;
varying vec3 vCol;
void main() {
  vU = u; vSeed = seed; vCol = col;
  vec3 p = position;
  if (dir.z > 0.5) {
    // vertical swing: the stream turns about the outlet, up and down, one sweep in about seven seconds
    float ang = sin(time * 0.9) * 0.42 - 0.08;
    vec3 o = p - origin;
    vec2 f = dir.xy;
    float along = dot(o.xz, f);
    vec2 across = o.xz - f * along;
    float ca = cos(ang);
    float sa = sin(ang);
    float al2 = along * ca - o.y * sa;
    float y2 = along * sa + o.y * ca;
    p = origin + vec3(across.x + f.x * al2, y2, across.y + f.y * al2);
  }
  // the stream wavers a little, more the further it goes
  p.y += sin(u * 9.0 - time * 2.2 + seed * 6.28) * 0.03 * u;
  p.x += cos(u * 7.0 - time * 1.7 + seed * 6.28) * 0.025 * u;
  p.z += sin(u * 6.0 - time * 1.9 + seed * 3.14) * 0.025 * u;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
}`;

const FRAG = `
uniform float time;
uniform float strength;
varying float vU;
varying float vSeed;
varying vec3 vCol;
void main() {
  float fade = smoothstep(0.0, 0.06, vU) * pow(1.0 - vU, 1.4);
  float ph = fract(vU * 2.2 - time * 0.55 - vSeed);
  float puff = smoothstep(0.0, 0.25, ph) * (1.0 - smoothstep(0.45, 0.9, ph));
  float a = fade * (0.18 + 0.82 * puff) * strength;
  gl_FragColor = vec4(vCol * a, a);
}`;

/** The streams of all running air conditioners, one mesh per floor. */
export class MaisonAirflow {
  private meshes = new Map<string, Mesh>();
  private sigs = new Map<string, string>();
  private mat = new ShaderMaterial({
    uniforms: { time: { value: 0 }, strength: { value: 0.75 } },
    vertexShader: VERT,
    fragmentShader: FRAG,
    transparent: true,
    depthWrite: false,
    blending: AdditiveBlending,
    side: DoubleSide,
  });

  /** The streams of one floor (an empty list removes them). */
  set(floorId: string, group: Group, specs: AirSpec[]): void {
    const sig = JSON.stringify(specs);
    if (this.sigs.get(floorId) === sig && this.meshes.get(floorId)?.parent === group) return;
    this.sigs.set(floorId, sig);
    const old = this.meshes.get(floorId);
    if (old) {
      old.removeFromParent();
      old.geometry.dispose();
      this.meshes.delete(floorId);
    }
    if (!specs.length) return;
    const g = airGeometry(specs);
    const geo = new BufferGeometry();
    geo.setAttribute("position", new BufferAttribute(g.pos, 3));
    geo.setAttribute("u", new BufferAttribute(g.u, 1));
    geo.setAttribute("seed", new BufferAttribute(g.seed, 1));
    geo.setAttribute("col", new BufferAttribute(g.col, 3));
    geo.setAttribute("origin", new BufferAttribute(g.origin, 3));
    geo.setAttribute("dir", new BufferAttribute(g.dir, 3));
    const mesh = new Mesh(geo, this.mat);
    mesh.renderOrder = 6;
    mesh.frustumCulled = false;
    group.add(mesh);
    this.meshes.set(floorId, mesh);
  }

  /** Moves the streams; true while any is shown. */
  step(now: number): boolean {
    let any = false;
    for (const m of this.meshes.values()) if (m.parent && m.visible) any = true;
    if (any) this.mat.uniforms.time.value = now / 1000;
    return any;
  }

  dispose(): void {
    for (const m of this.meshes.values()) {
      m.removeFromParent();
      m.geometry.dispose();
    }
    this.meshes.clear();
    this.sigs.clear();
    this.mat.dispose();
  }
}
