// Maison 3D – our own weather outside, written for this fork: rain streaks, snow flakes, hail, low clouds and
// fog banks around the house, driven by a Home Assistant weather entity (condition, wind). It lives in the
// scene as one group and is stepped about 30 times a second while something falls or drifts.

import {
  AdditiveBlending,
  BufferAttribute,
  BufferGeometry,
  Color,
  Group,
  LineBasicMaterial,
  LineSegments,
  Mesh,
  MeshBasicMaterial,
  NormalBlending,
  Points,
  PointsMaterial,
  SphereGeometry,
  type Scene,
} from "three";
import type { WeatherKind } from "./m3d-weather-kind.ts";

export { weatherKind, type WeatherKind } from "./m3d-weather-kind.ts";

export interface WeatherState {
  kind: WeatherKind;
  /** Where the wind comes from (degrees, 0 = north = −z in the plan), and its speed in km/h. */
  bearing: number;
  wind: number;
  /** Night: clouds darker. */
  night: boolean;
}

/** The house's footprint and height, in scene metres: precipitation falls around it, not through the roof. */
export interface HouseBox {
  x0: number;
  x1: number;
  z0: number;
  z1: number;
  top: number;
}

const MARGIN = 5;
const SKY = 7;

export class MaisonWeather {
  readonly group = new Group();
  private drops: LineSegments | null = null;
  private flakes: Points | null = null;
  private clouds: Group | null = null;
  private dropPos: Float32Array | null = null;
  private flakePos: Float32Array | null = null;
  private flakeSeed: Float32Array | null = null;
  private last = 0;
  private time = 0;
  private state: WeatherState = { kind: "clear", bearing: 0, wind: 0, night: false };

  private readonly scene: Scene;
  private box: HouseBox;

  constructor(scene: Scene, box: HouseBox) {
    this.scene = scene;
    this.box = box;
    this.group.name = "maison3d-weather";
    this.group.renderOrder = 5;
    scene.add(this.group);
  }

  /** Something moves: frames are needed. */
  get active(): boolean {
    return !!(this.drops || this.flakes || this.clouds);
  }

  setBox(box: HouseBox): void {
    this.box = box;
  }

  set(state: WeatherState): void {
    const same = state.kind === this.state.kind && state.night === this.state.night;
    this.state = state;
    if (same && this.group.children.length) return;
    this.clear();
    const k = state.kind;
    const rainy = k === "rain" || k === "pouring" || k === "storm" || k === "sleet";
    if (rainy) this.makeRain(k === "pouring" || k === "storm" ? 2600 : 1300);
    if (k === "snow" || k === "sleet" || k === "hail") this.makeFlakes(k === "hail" ? 700 : k === "sleet" ? 600 : 1400, k === "hail");
    if (k !== "clear") this.makeClouds(k === "fog" ? 12 : rainy || k === "snow" ? 8 : 5, k === "fog");
  }

  /** A point outside the house's footprint (precipitation does not fall through the roof). */
  private spot(): [number, number] {
    const { x0, x1, z0, z1 } = this.box;
    for (let i = 0; i < 8; i++) {
      const x = x0 - MARGIN + Math.random() * (x1 - x0 + 2 * MARGIN);
      const z = z0 - MARGIN + Math.random() * (z1 - z0 + 2 * MARGIN);
      if (x < x0 - 0.3 || x > x1 + 0.3 || z < z0 - 0.3 || z > z1 + 0.3) return [x, z];
    }
    return [x0 - 1, z0 - 1];
  }

  private windVec(): [number, number] {
    // the wind blows towards bearing + 180°; north is −z
    const a = ((this.state.bearing + 180) * Math.PI) / 180;
    const s = Math.min(1, this.state.wind / 60);
    return [Math.sin(a) * s, -Math.cos(a) * s];
  }

  private makeRain(n: number): void {
    const pos = new Float32Array(n * 6);
    const top = this.box.top + SKY;
    for (let i = 0; i < n; i++) {
      const [x, z] = this.spot();
      const y = Math.random() * top;
      pos.set([x, y, z, x, y + 0.35, z], i * 6);
    }
    const geo = new BufferGeometry();
    geo.setAttribute("position", new BufferAttribute(pos, 3));
    const mat = new LineBasicMaterial({ color: new Color(0x9fc4e8), transparent: true, opacity: 0.55, depthWrite: false });
    this.drops = new LineSegments(geo, mat);
    this.drops.frustumCulled = false;
    this.dropPos = pos;
    this.group.add(this.drops);
  }

  private makeFlakes(n: number, hail: boolean): void {
    const pos = new Float32Array(n * 3);
    const seed = new Float32Array(n);
    const top = this.box.top + SKY;
    for (let i = 0; i < n; i++) {
      const [x, z] = this.spot();
      pos.set([x, Math.random() * top, z], i * 3);
      seed[i] = Math.random() * 100;
    }
    const geo = new BufferGeometry();
    geo.setAttribute("position", new BufferAttribute(pos, 3));
    const mat = new PointsMaterial({ color: hail ? 0xdde8f0 : 0xffffff, size: hail ? 0.07 : 0.09, transparent: true, opacity: 0.9, depthWrite: false, blending: hail ? NormalBlending : AdditiveBlending });
    this.flakes = new Points(geo, mat);
    this.flakes.frustumCulled = false;
    this.flakePos = pos;
    this.flakeSeed = seed;
    this.group.add(this.flakes);
  }

  private makeClouds(n: number, fog: boolean): void {
    const g = new Group();
    const dark = this.state.night || this.state.kind === "storm" || this.state.kind === "pouring";
    const mat = new MeshBasicMaterial({ color: dark ? 0x5b6570 : 0xe9edf2, transparent: true, opacity: fog ? 0.18 : 0.3, depthWrite: false });
    const sphere = new SphereGeometry(1, 14, 10);
    const { x0, x1, z0, z1, top } = this.box;
    const cx = (x0 + x1) / 2;
    const cz = (z0 + z1) / 2;
    const span = Math.max(x1 - x0, z1 - z0) / 2 + MARGIN;
    for (let i = 0; i < n; i++) {
      const puff = new Group();
      const parts = 3 + Math.floor(Math.random() * 3);
      for (let p = 0; p < parts; p++) {
        const m = new Mesh(sphere, mat);
        const r = fog ? 1.6 + Math.random() * 1.4 : 0.9 + Math.random() * 0.9;
        m.scale.set(r * 1.6, r * (fog ? 0.35 : 0.55), r);
        m.position.set((p - parts / 2) * r * 1.1, Math.random() * 0.3, (Math.random() - 0.5) * r);
        puff.add(m);
      }
      // clouds stand around the house and high above it, fog banks low around it – none hides the house itself
      const a = Math.random() * Math.PI * 2;
      const inner = Math.max(x1 - x0, z1 - z0) / 2 + 1.5;
      const d = fog ? inner + Math.random() * MARGIN : Math.random() * span;
      puff.position.set(cx + Math.cos(a) * d, fog ? 0.4 + Math.random() * 1.2 : top + 4.5 + Math.random() * 3, cz + Math.sin(a) * d);
      puff.userData.drift = 0.3 + Math.random() * 0.4;
      g.add(puff);
    }
    this.clouds = g;
    this.group.add(g);
  }

  /** Moves everything on; true while something moves (the view keeps drawing). */
  step(now: number): boolean {
    const dt = this.last ? Math.min(0.1, (now - this.last) / 1000) : 0.016;
    this.last = now;
    this.time += dt;
    const [wx, wz] = this.windVec();
    const top = this.box.top + SKY;
    if (this.drops && this.dropPos) {
      const p = this.dropPos;
      const fall = (this.state.kind === "pouring" || this.state.kind === "storm" ? 11 : 8) * dt;
      for (let i = 0; i < p.length; i += 6) {
        p[i + 1] -= fall;
        p[i + 4] -= fall;
        p[i] += wx * fall * 0.6;
        p[i + 2] += wz * fall * 0.6;
        // the streak leans with the wind
        p[i + 3] = p[i] - wx * 0.25;
        p[i + 5] = p[i + 2] - wz * 0.25;
        if (p[i + 1] < 0) {
          const [x, z] = this.spot();
          p.set([x, top, z, x, top + 0.35, z], i);
        }
      }
      (this.drops.geometry.getAttribute("position") as BufferAttribute).needsUpdate = true;
    }
    if (this.flakes && this.flakePos && this.flakeSeed) {
      const p = this.flakePos;
      const hail = this.state.kind === "hail";
      const fall = (hail ? 6 : 0.9) * dt;
      for (let i = 0, j = 0; i < p.length; i += 3, j++) {
        const s = this.flakeSeed[j];
        p[i + 1] -= fall;
        p[i] += (wx * 1.2 + (hail ? 0 : Math.sin(this.time * 1.3 + s) * 0.25)) * dt;
        p[i + 2] += (wz * 1.2 + (hail ? 0 : Math.cos(this.time * 1.1 + s) * 0.25)) * dt;
        if (p[i + 1] < 0) {
          const [x, z] = this.spot();
          p.set([x, top, z], i);
        }
      }
      (this.flakes.geometry.getAttribute("position") as BufferAttribute).needsUpdate = true;
    }
    if (this.clouds) {
      const { x0, x1, z0, z1 } = this.box;
      const span = Math.max(x1 - x0, z1 - z0) / 2 + MARGIN;
      const cx = (x0 + x1) / 2;
      const cz = (z0 + z1) / 2;
      const speed = 0.15 + Math.min(1, this.state.wind / 40);
      for (const puff of this.clouds.children) {
        const d = (puff.userData.drift as number) * speed * dt;
        puff.position.x += (wx || 0.3) * d;
        puff.position.z += (wz || 0.1) * d;
        // drifted out on one side: comes back in on the other
        if (Math.hypot(puff.position.x - cx, puff.position.z - cz) > span + 2) {
          puff.position.x = cx - (puff.position.x - cx) * 0.95;
          puff.position.z = cz - (puff.position.z - cz) * 0.95;
        }
      }
    }
    return this.active;
  }

  private clear(): void {
    for (const o of [this.drops, this.flakes]) {
      if (!o) continue;
      o.geometry.dispose();
      (o.material as LineBasicMaterial | PointsMaterial).dispose();
      this.group.remove(o);
    }
    if (this.clouds) {
      const first = this.clouds.children[0]?.children[0] as Mesh | undefined;
      first?.geometry.dispose();
      (first?.material as MeshBasicMaterial | undefined)?.dispose();
      this.group.remove(this.clouds);
    }
    this.drops = this.flakes = null;
    this.clouds = null;
    this.dropPos = this.flakePos = this.flakeSeed = null;
  }

  dispose(): void {
    this.clear();
    this.scene.remove(this.group);
  }
}
