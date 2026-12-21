// Maison 3D: own 3D models (a GLB file, e.g. exported from SketchUp: File > Export > 3D Model > glTF Binary) as
// furniture. A model is loaded once per URL and turned into plain coloured triangles, so it is drawn, faded, picked
// and themed like every other piece of furniture. Until it is there a light placeholder box stands in its place.

import { Box3, Color, DoubleSide, Mesh, SRGBColorSpace, Vector3, type BufferGeometry, type Material, type Object3D, type Texture } from "three";

/** A model's triangles in its own metres: x and z centred, y from 0 up, front at +z (glTF's own axes). */
export interface ModelData {
  p: Float32Array;
  c: Float32Array;
  size: [number, number, number];
  tris: number;
  /** The model's mean brightness (0–1): "style" colours shade each triangle around it. */
  lum: number;
  /**
   * Per triangle: 1 where it is a lamp's lit part – a material named like one (light, lamp, glass, shade, bulb …,
   * also in French) or glowing of its own; without any, the brightest quarter of the model.
   */
  glow: Uint8Array;
  /** Per triangle: 1 where it belongs to a moving part (a group or material named door, porte, tiroir, drawer, lid …). */
  part: Uint8Array;
  /** Per triangle: 1 where it is a display or a pilot light (named écran, display, afficheur, voyant, led, hublot …). */
  screen: Uint8Array;
  /** Per triangle: 1 where it is a pane (a material named glass, verre, vitrage, translucent … or see-through). */
  pane?: Uint8Array;
  /** Per triangle: 1 where it is hardware – a handle, a hinge, a lock, metal (keeps its own colour on a tinted leaf). */
  metal?: Uint8Array;
}

/** Material names that mean a pane of glass. */
const PANE = /glass|verre|vitr|translucent|transparent|depoli|dépoli|frosted|pane|carreau/i;

/** Names that mean hardware: handles, hinges, locks, metal. */
const METAL = /metal|métal|chrome|inox|steel|acier|alu|brass|laiton|handle|poign|hinge|charni|gond|paumelle|serrure|lock|cylind|knob|bouton/i;

/** Names that mean a display or a pilot light, lit while the appliance runs. */
const SCREEN = /ecran|écran|display|afficheur|voyant|led|hublot|screen|indicator|temoin|témoin/i;

/** Maison 3D: which own models run now (furniture id → running), set by the view from Home Assistant. */
export const runningItems = new Map<string, boolean>();

/** Names that mean a moving part of a model. */
const MOVING = /door|porte|tiroir|drawer|lid|couvercle|abattant|flap|vantail|hatch/i;

/** Maison 3D: which models' moving parts stand open (furniture id → open), set by the view from Home Assistant. */
export const openParts = new Map<string, boolean>();

/** Maison 3D: Airton split units whose louvre stands open (furniture id → on); the builder reads it. */
export const acOpen = new Map<string, boolean>();

/** Material names that mean the part that lights up. */
const GLOWING = /light|lamp|lumi|glass|verre|vitre|abat|shade|bulb|ampoule|emiss|led|diffus|opal|globe|tissu/i;

/** At most this many triangles are kept (a heavy model is thinned evenly beyond it). */
const MAX_TRIS = 120_000;

const cache = new Map<string, ModelData | "loading" | "failed">();
/** Why a model failed, and when (a failed one is tried again after a while). */
const failures = new Map<string, { at: number; why: string }>();
const waiting = new Map<string, Promise<ModelData | null>>();
const listeners = new Set<() => void>();

/** Called whenever a model finished loading (the views rebuild). Returns the unsubscribe. */
export function onModelReady(fn: () => void): () => void {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

/** The model's triangles if it is loaded; starts loading it otherwise (null meanwhile and when it failed). */
export function modelData(url: string | null | undefined): ModelData | null {
  if (!url) return null;
  const v = cache.get(url);
  if (v === undefined || (v === "failed" && Date.now() - (failures.get(url)?.at ?? 0) > 20_000)) void loadModel(url);
  return typeof v === "object" ? v : null;
}

/** Why a model could not be loaded (null when it did or is still loading). */
export function modelError(url: string | null | undefined): string | null {
  return url && cache.get(url) === "failed" ? (failures.get(url)?.why ?? "?") : null;
}

/** Loads a model now (again, even after a failure) and tells whether it worked, with the reason when not. */
export async function checkModel(url: string): Promise<{ ok: boolean; why?: string; tris?: number; size?: [number, number, number] }> {
  if (cache.get(url) === "failed") cache.delete(url);
  const m = await loadModel(url);
  return m ? { ok: true, tris: m.tris, size: [m.size[0], m.size[2], m.size[1]] } : { ok: false, why: failures.get(url)?.why ?? "?" };
}

export function modelState(url: string | null | undefined): "none" | "loading" | "ready" | "failed" {
  if (!url) return "none";
  const v = cache.get(url);
  return v === undefined ? "none" : typeof v === "object" ? "ready" : v;
}

/** The model's own size (width, depth, height in metres), loading it if needed. */
export async function modelSize(url: string): Promise<[number, number, number] | null> {
  const m = await loadModel(url);
  return m ? [m.size[0], m.size[2], m.size[1]] : null;
}

function loadModel(url: string): Promise<ModelData | null> {
  const v = cache.get(url);
  if (typeof v === "object") return Promise.resolve(v);
  if (v === "failed" && Date.now() - (failures.get(url)?.at ?? 0) < 20_000) return Promise.resolve(null);
  const running = waiting.get(url);
  if (running) return running;
  cache.set(url, "loading");
  // the loader comes in its own chunk, only when a plan has a model
  const p = import("three/examples/jsm/loaders/GLTFLoader.js")
    .then(({ GLTFLoader }) => new GLTFLoader().loadAsync(url))
    .then((gltf) => {
      const data = flatten(gltf.scene);
      cache.set(url, data);
      return data;
    })
    .catch((err: unknown) => {
      console.warn("[Maison 3D] model could not be loaded:", url, err);
      cache.set(url, "failed");
      failures.set(url, { at: Date.now(), why: err instanceof Error ? err.message : String(err) });
      return null;
    })
    .finally(() => {
      waiting.delete(url);
      for (const fn of listeners) fn();
    });
  waiting.set(url, p);
  return p;
}

/** The average colour of a texture (its base colour multiplied in), sampled on a small canvas. */
function textureColour(map: Texture | null | undefined): Color | null {
  const img = map?.image as CanvasImageSource | undefined;
  if (!img || typeof document === "undefined") return null;
  try {
    const cv = document.createElement("canvas");
    cv.width = cv.height = 8;
    const ctx = cv.getContext("2d", { willReadFrequently: true });
    if (!ctx) return null;
    ctx.drawImage(img, 0, 0, 8, 8);
    const px = ctx.getImageData(0, 0, 8, 8).data;
    let r = 0;
    let g = 0;
    let b = 0;
    for (let i = 0; i < px.length; i += 4) {
      r += px[i];
      g += px[i + 1];
      b += px[i + 2];
    }
    const n = px.length / 4;
    return new Color().setRGB(r / n / 255, g / n / 255, b / n / 255, SRGBColorSpace);
  } catch {
    return null;
  }
}

function materialColour(m: Material | Material[] | undefined, group = 0): Color {
  const mat = (Array.isArray(m) ? m[group] ?? m[0] : m) as (Material & { color?: Color; map?: Texture | null }) | undefined;
  const base = mat?.color ? mat.color.clone() : new Color(0xcccccc);
  const tex = textureColour(mat?.map);
  return tex ? base.multiply(tex) : base;
}

/** All meshes of the scene as world-space coloured triangles, centred on x/z and standing on y = 0. */
function flatten(root: Object3D): ModelData {
  root.updateMatrixWorld(true);
  const pos: number[] = [];
  const col: number[] = [];
  const lit: number[] = [];
  const mov: number[] = [];
  const scr: number[] = [];
  const pan: number[] = [];
  const met: number[] = [];
  const v = new Vector3();
  root.traverse((o) => {
    const mesh = o as Mesh;
    if (!mesh.isMesh) return;
    const g = mesh.geometry as BufferGeometry;
    const p = g.getAttribute("position");
    if (!p) return;
    const vc = g.getAttribute("color");
    const index = g.getIndex();
    const groups = g.groups.length ? g.groups : [{ start: 0, count: index ? index.count : p.count, materialIndex: 0 }];
    // a mirrored node (negative scale) turns its triangles inside out
    const flipped = mesh.matrixWorld.determinant() < 0;
    for (const grp of groups) {
      const mc = materialColour(mesh.material, grp.materialIndex ?? 0);
      const raw = mesh.material as Material | Material[];
      const mat = Array.isArray(raw) ? (raw[grp.materialIndex ?? 0] ?? raw[0]) : raw;
      // SketchUp exports double-sided faces, many of them facing inwards: drawn one-sided they vanish (a sofa's
      // chaise without its seat) – such faces get their back as well
      const both = mat?.side === DoubleSide;
      let moving = MOVING.test(mat?.name ?? "");
      for (let o: Object3D | null = mesh; o && !moving; o = o.parent) moving = MOVING.test(o.name ?? "");
      let shows = SCREEN.test(mat?.name ?? "");
      for (let o: Object3D | null = mesh; o && !shows; o = o.parent) shows = SCREEN.test(o.name ?? "");
      const em = mat as (Material & { emissive?: Color }) | undefined;
      const pane = !!mat && (PANE.test(mat.name ?? "") || (mat.transparent && mat.opacity < 0.9));
      let metal = METAL.test(mat?.name ?? "");
      for (let o: Object3D | null = mesh; o && !metal; o = o.parent) metal = METAL.test(o.name ?? "");
      const glowing = !!mat && (GLOWING.test(mat.name ?? "") || (!!em?.emissive && em.emissive.r + em.emissive.g + em.emissive.b > 0.3));
      for (let k = grp.start; k + 2 < grp.start + grp.count; k += 3) {
        const tri: number[] = [];
        const tc: number[] = [];
        for (let j = 0; j < 3; j++) {
          const i = index ? index.getX(k + j) : k + j;
          v.fromBufferAttribute(p, i).applyMatrix4(mesh.matrixWorld);
          tri.push(v.x, v.y, v.z);
          if (vc) tc.push(mc.r * vc.getX(i), mc.g * vc.getY(i), mc.b * vc.getZ(i));
          else tc.push(mc.r, mc.g, mc.b);
        }
        const order = flipped ? [0, 2, 1] : [0, 1, 2];
        for (const j of order) {
          pos.push(tri[j * 3], tri[j * 3 + 1], tri[j * 3 + 2]);
          col.push(tc[j * 3], tc[j * 3 + 1], tc[j * 3 + 2]);
        }
        lit.push(glowing ? 1 : 0);
        mov.push(moving ? 1 : 0);
        scr.push(shows ? 1 : 0);
        pan.push(pane ? 1 : 0);
        met.push(metal ? 1 : 0);
        if (both) {
          for (const j of [order[0], order[2], order[1]]) {
            pos.push(tri[j * 3], tri[j * 3 + 1], tri[j * 3 + 2]);
            col.push(tc[j * 3], tc[j * 3 + 1], tc[j * 3 + 2]);
          }
          lit.push(glowing ? 1 : 0);
          mov.push(moving ? 1 : 0);
          scr.push(shows ? 1 : 0);
          pan.push(pane ? 1 : 0);
          met.push(metal ? 1 : 0);
        }
      }
    }
  });
  // thin out a heavy model evenly (whole triangles)
  let tris = pos.length / 9;
  let P = pos;
  let Cc = col;
  let G = lit;
  let M = mov;
  let S = scr;
  let W = pan;
  let X = met;
  if (tris > MAX_TRIS) {
    const step = tris / MAX_TRIS;
    P = [];
    Cc = [];
    G = [];
    M = [];
    S = [];
    W = [];
    X = [];
    for (let t = 0; t < MAX_TRIS; t++) {
      const k = Math.floor(t * step);
      const i = k * 9;
      P.push(...pos.slice(i, i + 9));
      Cc.push(...col.slice(i, i + 9));
      G.push(lit[k]);
      M.push(mov[k]);
      S.push(scr[k]);
      W.push(pan[k]);
      X.push(met[k]);
    }
    tris = MAX_TRIS;
  }
  // no part named like a light: the brightest quarter of the model lights up
  if (!G.some((g) => g)) {
    const lums = Array.from({ length: tris }, (_, t) => 0.2126 * Cc[t * 9] + 0.7152 * Cc[t * 9 + 1] + 0.0722 * Cc[t * 9 + 2]);
    const cut = [...lums].sort((a, b) => a - b)[Math.floor(lums.length * 0.75)] ?? 1;
    G = lums.map((l) => (l >= cut ? 1 : 0));
  }
  const box = new Box3();
  for (let i = 0; i < P.length; i += 3) box.expandByPoint(v.set(P[i], P[i + 1], P[i + 2]));
  const cx = (box.min.x + box.max.x) / 2;
  const cz = (box.min.z + box.max.z) / 2;
  const out = new Float32Array(P.length);
  for (let i = 0; i < P.length; i += 3) {
    out[i] = P[i] - cx;
    out[i + 1] = P[i + 1] - box.min.y;
    out[i + 2] = P[i + 2] - cz;
  }
  const size: [number, number, number] = [box.max.x - box.min.x || 0.01, box.max.y - box.min.y || 0.01, box.max.z - box.min.z || 0.01];
  let lum = 0;
  for (let i = 0; i < Cc.length; i += 3) lum += 0.2126 * Cc[i] + 0.7152 * Cc[i + 1] + 0.0722 * Cc[i + 2];
  lum = Cc.length ? lum / (Cc.length / 3) : 0.5;
  return { p: out, c: new Float32Array(Cc), size, tris, lum, glow: Uint8Array.from(G), part: Uint8Array.from(M), screen: Uint8Array.from(S), pane: Uint8Array.from(W), metal: Uint8Array.from(X) };
}
