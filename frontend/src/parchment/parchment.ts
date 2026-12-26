// Maison 3D – "Carte parchemin": the house drawn in ink on an old sheet of paper, for a dashboard of its own.
// A wax seal is broken to unfold it; the walls ink themselves in; lights are candles (flickering when on, a tap
// lights or snuffs them), open doors and windows are inked red, footsteps wander through rooms where someone moves,
// a cartouche tells who is home and who is away, another the weather, and stamped labels run scripts and scenes.
// Its own drawing for Maison 3D – an old estate map, not any book's or film's prop.

import { homeQibla } from "../m3d-qibla.ts";
import { css, html, LitElement, nothing, svg, type PropertyValues } from "lit";
import {
  entityName,
  isUnavailable,
  kindOf,
  lightGlow,
  openingEntities,
  openingOpen,
  openingState,
  roomClimateValue,
} from "../devices.ts";
import { generateWalls, openingHost } from "../geometry/walls.ts";
import { translate, type I18nKey } from "../i18n.ts";
import {
  isLamp,
  pointInPolygon,
  type Building,
  type Floor,
  type Room,
  type Vec2,
} from "../model.ts";
import type { HassEntity, HomeAssistant } from "../types.ts";

export interface ParchmentConfig {
  /** The floor shown first (its id or its name); the ground floor by default. */
  floor?: string;
  /** Scripts and scenes as stamped labels at the foot of the map. */
  actions?: string[];
  /** The wax seal to break first (default true); false opens the map at once. */
  seal?: boolean;
  /** People to list (person.*); all of Home Assistant's by default. */
  people?: string[];
  /** The title in the cartouche (default: the plan's name or "Maison"). */
  title?: string;
  /** An arrow on the compass rose towards the Kaaba (default: the plan's setting). */
  qibla?: boolean;
}

/** A step of the footprints: where, which way, left or right foot, when. */
interface Step {
  x: number;
  z: number;
  a: number;
  left: boolean;
  t: number;
}

/** A walker in a room: where it is, which way it goes. */
interface Walker {
  x: number;
  z: number;
  a: number;
  left: boolean;
}

const STEP_MS = 520;
/** How long the seal, the flaps and the ink take before the map is simply open. */
const OPEN_MS = 4300;

/** A sheet with torn, uneven edges (viewBox 400 × 300), the same every time. */
const TORN = (() => {
  let seed = 7;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647 - 0.5;
  const pts: string[] = [];
  const edge = (x0: number, y0: number, x1: number, y1: number, n: number) => {
    for (let i = 0; i < n; i++) {
      const t = i / n;
      const x = x0 + (x1 - x0) * t;
      const y = y0 + (y1 - y0) * t;
      const j = 2.2 * rnd() + (i % 7 === 3 ? 2.5 * rnd() : 0);
      pts.push(
        `${(x + (y0 === y1 ? 0 : j)).toFixed(1)},${(y + (y0 === y1 ? j : 0)).toFixed(1)}`,
      );
    }
  };
  edge(5, 5, 395, 5, 70);
  edge(395, 5, 395, 295, 54);
  edge(395, 295, 5, 295, 70);
  edge(5, 295, 5, 5, 54);
  return `M${pts.join(" L")} Z`;
})();
const STEP_LEN = 0.36;
const STEP_LIFE_MS = 5200;
const LONG_PRESS_MS = 500;
const FOOT =
  "M0,-0.11 C0.035,-0.11 0.045,-0.06 0.042,-0.02 C0.04,0.02 0.03,0.04 0.03,0.06 C0.03,0.1 0.012,0.12 0,0.12 C-0.012,0.12 -0.03,0.1 -0.03,0.06 C-0.03,0.04 -0.04,0.02 -0.042,-0.02 C-0.045,-0.06 -0.035,-0.11 0,-0.11 Z";

/** The ground floor: the one nearest to 0 m (above it before below it). */
export function groundFloor(b: Building): Floor | null {
  if (!b.floors.length) return null;
  return [...b.floors].sort(
    (p, q) =>
      Math.abs(p.elevation) - Math.abs(q.elevation) ||
      q.elevation - p.elevation,
  )[0];
}

/** Whether something moves in a room: a motion, occupancy or presence sensor of its area (or placed in it) is on. */
export function roomMoving(
  hass: HomeAssistant,
  floor: Floor,
  room: Room,
): boolean {
  const reg = hass.entities as
    | Record<string, { area_id?: string | null; device_id?: string | null }>
    | undefined;
  const devArea = (
    hass as unknown as { devices?: Record<string, { area_id?: string | null }> }
  ).devices;
  const moving = (st: HassEntity | undefined) =>
    !!st &&
    st.entity_id.startsWith("binary_sensor.") &&
    st.state === "on" &&
    /motion|occupancy|presence/.test(String(st.attributes.device_class ?? ""));
  for (const p of floor.placements)
    if (
      pointInPolygon([p.x, p.z], room.points) &&
      moving(hass.states[p.entity_id])
    )
      return true;
  if (!room.area_id || !reg) return false;
  for (const [id, e] of Object.entries(reg)) {
    if (!id.startsWith("binary_sensor.")) continue;
    const area =
      e.area_id ?? (e.device_id ? devArea?.[e.device_id]?.area_id : null);
    if (area === room.area_id && moving(hass.states[id])) return true;
  }
  return false;
}

/** The next step of a walker inside a polygon: a little turn, a step on; it turns back at the walls. */
export function nextStep(
  w: Walker,
  poly: readonly Vec2[],
  rnd: () => number = Math.random,
): Walker {
  for (let tries = 0; tries < 12; tries++) {
    const a = w.a + (rnd() - 0.5) * (tries ? 1.6 + tries * 0.5 : 0.7);
    const x = w.x + Math.cos(a) * STEP_LEN;
    const z = w.z + Math.sin(a) * STEP_LEN;
    // keep a little away from the walls
    const ok = [0, 1, 2, 3].every((k) =>
      pointInPolygon(
        [
          x + Math.cos((k * Math.PI) / 2) * 0.25,
          z + Math.sin((k * Math.PI) / 2) * 0.25,
        ],
        poly as Vec2[],
      ),
    );
    if (ok) return { x, z, a, left: !w.left };
  }
  return { x: w.x, z: w.z, a: w.a + Math.PI, left: !w.left };
}

/** A point well inside a room to start walking from. */
function startPoint(room: Room): Walker {
  const xs = room.points.map((p) => p[0]);
  const zs = room.points.map((p) => p[1]);
  for (let i = 0; i < 40; i++) {
    const x =
      Math.min(...xs) + Math.random() * (Math.max(...xs) - Math.min(...xs));
    const z =
      Math.min(...zs) + Math.random() * (Math.max(...zs) - Math.min(...zs));
    if (pointInPolygon([x, z], room.points))
      return { x, z, a: Math.random() * Math.PI * 2, left: false };
  }
  return { x: xs[0], z: zs[0], a: 0, left: false };
}

function ensureFont(): void {
  if (document.getElementById("m3d-parchment-font")) return;
  const l = document.createElement("link");
  l.id = "m3d-parchment-font";
  l.rel = "stylesheet";
  l.href =
    "https://fonts.googleapis.com/css2?family=IM+Fell+English:ital@0;1&display=swap";
  document.head.appendChild(l);
}

export class M3dParchment extends LitElement {
  static properties = {
    hass: { attribute: false },
    building: { attribute: false },
    config: { attribute: false },
    _floorId: { state: true },
    _open: { state: true },
    _steps: { state: true },
    _now: { state: true },
  };
  declare hass: HomeAssistant;
  declare building: Building | null;
  declare config: ParchmentConfig;
  declare private _floorId: string | null;
  /** "sealed" → "opening" (unfolding, inking) → "open". */
  declare private _open: "sealed" | "opening" | "open";
  declare private _steps: Step[];
  declare private _now: number;
  private walkers = new Map<string, Walker>();
  private timer?: ReturnType<typeof setInterval>;
  private press: {
    id: string;
    t?: ReturnType<typeof setTimeout>;
    long: boolean;
  } | null = null;
  private seal: { x: number; at: number } | null = null;

  constructor() {
    super();
    this.building = null;
    this.config = {};
    this._floorId = null;
    this._open = "sealed";
    this._steps = [];
    this._now = Date.now();
  }

  connectedCallback(): void {
    super.connectedCallback();
    ensureFont();
    if (this.config?.seal === false) this._open = "open";
    this.timer = setInterval(() => this.walk(), STEP_MS);
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    clearInterval(this.timer);
  }

  protected willUpdate(changed: PropertyValues): void {
    if (
      changed.has("config") &&
      this.config?.seal === false &&
      this._open === "sealed"
    )
      this._open = "open";
  }

  private t(key: I18nKey, vars?: Record<string, string | number>): string {
    return translate(this.hass, key, vars);
  }

  private get floor(): Floor | null {
    const b = this.building;
    if (!b) return null;
    const want = this._floorId ?? this.config?.floor ?? null;
    return (
      b.floors.find((f) => f.id === want || f.name === want) ?? groundFloor(b)
    );
  }

  /** One step for every room where someone moves; old steps fade away. */
  private walk(): void {
    if (document.hidden || this._open !== "open" || !this.hass) return;
    const floor = this.floor;
    const now = Date.now();
    const steps = this._steps.filter((s) => now - s.t < STEP_LIFE_MS);
    if (floor)
      for (const room of floor.rooms) {
        if (room.points.length < 3 || !roomMoving(this.hass, floor, room)) {
          this.walkers.delete(room.id);
          continue;
        }
        const w = nextStep(
          this.walkers.get(room.id) ?? startPoint(room),
          room.points,
        );
        this.walkers.set(room.id, w);
        // a foot a little to the side of the way walked
        const side = w.left ? -0.07 : 0.07;
        steps.push({
          x: w.x - Math.sin(w.a) * side,
          z: w.z + Math.cos(w.a) * side,
          a: w.a,
          left: w.left,
          t: now,
        });
      }
    this._steps = steps;
    this._now = now;
  }

  private fire(name: string, detail: unknown): void {
    this.dispatchEvent(
      new CustomEvent(name, { detail, bubbles: true, composed: true }),
    );
  }

  private act(id: string): void {
    const st = this.hass?.states[id];
    if (!st || isUnavailable(st)) return;
    const d = id.split(".")[0];
    if (d === "light" || d === "switch" || d === "fan" || d === "input_boolean")
      void this.hass.callService("homeassistant", "toggle", { entity_id: id });
    else if (d === "cover")
      void this.hass.callService("cover", "toggle", { entity_id: id });
    else if (d === "lock")
      void this.hass.callService(
        "lock",
        st.state === "locked" ? "unlock" : "lock",
        { entity_id: id },
      );
    else if (d === "scene" || d === "script")
      void this.hass.callService(d, "turn_on", { entity_id: id });
    else if (d === "media_player")
      void this.hass.callService("media_player", "media_play_pause", {
        entity_id: id,
      });
    else this.fire("hass-more-info", { entityId: id });
  }

  private down(e: PointerEvent, id: string): void {
    e.stopPropagation();
    const p = { id, long: false } as NonNullable<typeof this.press>;
    p.t = setTimeout(() => {
      p.long = true;
      this.fire("hass-more-info", { entityId: id });
    }, LONG_PRESS_MS);
    this.press = p;
  }

  private up(id: string): void {
    const p = this.press;
    this.press = null;
    if (!p || p.id !== id) return;
    clearTimeout(p.t);
    if (!p.long) this.act(id);
  }

  // ---------------------------------------------------------------- the seal

  private sealDown(e: PointerEvent): void {
    this.seal = { x: e.clientX, at: Date.now() };
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  }

  private sealUp(e: PointerEvent): void {
    const s = this.seal;
    this.seal = null;
    // a swipe across the seal or a tap breaks it
    if (s && (Math.abs(e.clientX - s.x) > 30 || Date.now() - s.at < 400))
      this.unfold();
  }

  private unfold(): void {
    if (this._open !== "sealed") return;
    this._open = "opening";
    // the seal breaks, the right flap opens, then the left, then the ink runs in
    setTimeout(() => (this._open = "open"), OPEN_MS);
  }

  // ---------------------------------------------------------------- render

  protected render() {
    const b = this.building;
    if (!b || !this.hass)
      return html`<div class="sheet empty">
        <p>${this.t("m3d_parch_loading")}</p>
      </div>`;
    const floor = this.floor;
    const title = this.config?.title || this.t("m3d_parch_title");
    if (!floor)
      return html`<div class="sheet empty">
        <p>${this.t("m3d_parch_empty")}</p>
      </div>`;
    const state = this._open;
    const face = this.renderFace(floor, title, state === "opening");
    if (state === "open")
      return html`<div class="sheet st-open">
        <div class="flat">${face}</div>
      </div>`;
    // folded in three: the middle third lies flat, the right flap on top of the left one, their backs outward
    const back = this.paperBack();
    return html`<div class="sheet st-${state}">
      <div class="stage">
        <div class="panel mid"><div class="face">${face}</div></div>
        <div class="panel left">
          <div class="face">
            ${face}
            <div class="shade"></div>
          </div>
          <div class="back">${back}</div>
        </div>
        <div class="panel right">
          <div class="face">
            ${face}
            <div class="shade"></div>
          </div>
          <div class="back">${back}</div>
        </div>
      </div>
      <div class="cover">
        <div class="fold-title">${title}</div>
        <button
          class="seal"
          aria-label=${this.t("m3d_parch_open")}
          @pointerdown=${(e: PointerEvent) => this.sealDown(e)}
          @pointerup=${(e: PointerEvent) => this.sealUp(e)}
        >
          ${this.sealSvg(title, "l")} ${this.sealSvg(title, "r")}
        </button>
        <p class="hint">${this.t("m3d_parch_seal_hint")}</p>
      </div>
    </div>`;
  }

  /** One half of the wax seal (it breaks in two along a jagged line). */
  private sealSvg(title: string, half: "l" | "r") {
    const letter = (title.trim().split(/\s+/).pop() ?? "M").slice(0, 1);
    return html`<svg
      class="half ${half}"
      viewBox="0 0 100 100"
      aria-hidden="true"
    >
      <defs>
        <clipPath id=${`seal-${half}`}>
          <path
            d=${half === "l" ? "M0 0 L52 0 L46 22 L55 38 L45 55 L54 72 L47 88 L50 100 L0 100 Z" : "M52 0 L100 0 L100 100 L50 100 L47 88 L54 72 L45 55 L55 38 L46 22 Z"}
          />
        </clipPath>
        <radialGradient id=${`wax-${half}`} cx="38%" cy="34%" r="70%">
          <stop offset="0" stop-color="#c2372c" />
          <stop offset="0.55" stop-color="#8e1b17" />
          <stop offset="1" stop-color="#5a0d0a" />
        </radialGradient>
      </defs>
      <g clip-path=${`url(#seal-${half})`}>
        <path
          d="M50 4 C62 6 66 2 74 10 C84 14 90 22 92 32 C98 42 96 52 94 60 C96 72 88 80 80 86 C72 94 62 96 50 96 C38 98 28 92 20 86 C10 80 4 70 6 58 C2 48 4 38 10 28 C14 18 24 10 34 8 C40 4 46 6 50 4 Z"
          fill=${`url(#wax-${half})`}
        />
        <circle
          cx="50"
          cy="50"
          r="29"
          fill="none"
          stroke="#4d0b09"
          stroke-width="3"
          opacity="0.8"
        />
        <circle
          cx="50"
          cy="50"
          r="23"
          fill="none"
          stroke="#d65a4c"
          stroke-width="1"
          opacity="0.5"
        />
        <text
          x="50"
          y="62"
          text-anchor="middle"
          font-size="34"
          fill="#4d0b09"
          font-family="'IM Fell English', Georgia, serif"
          font-style="italic"
        >
          ${letter}
        </text>
        <ellipse
          cx="36"
          cy="28"
          rx="12"
          ry="6"
          fill="#fff"
          opacity="0.12"
          transform="rotate(-30 36 28)"
        />
      </g>
    </svg>`;
  }

  /** The written side: paper, floors, the plan, the cartouches and the stamps. */
  private renderFace(floor: Floor, title: string, inking: boolean) {
    const b = this.building!;
    return html`<div class="page ${inking ? "inking" : ""}">
      ${this.paperFace()}
      ${
        b.floors.length > 1
          ? html`<nav class="ribbons">
              ${[...b.floors]
                .sort((p, q) => q.elevation - p.elevation)
                .map(
                  (f) =>
                    html`<button
                      aria-pressed=${f.id === floor.id}
                      @click=${() => (this._floorId = f.id)}
                    >
                      ${f.name}
                    </button>`,
                )}
            </nav>`
          : nothing
      }
      ${this.renderPlan(floor)}
      <aside class="cartouche title">
        <b>${title}</b><span>${floor.name}</span>
      </aside>
      ${this.renderPeople()} ${this.renderWeather()}
      ${
        (this.config?.actions ?? []).length
          ? html`<div class="stamps">
              ${(this.config.actions ?? []).filter((id) => this.hass.states[id]).map((id) => html`<button @click=${() => this.act(id)}>${entityName(this.hass, id)}</button>`)}
            </div>`
          : nothing
      }
    </div>`;
  }

  /** The paper's written side: torn edges, age, fibres, foxing, a ring, scorched rim and the creases of its folds. */
  private paperFace() {
    return html`<svg
      class="paper"
      viewBox="0 0 400 300"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <defs>
        <clipPath id="sheet"><path d=${TORN} /></clipPath>
        <radialGradient id="tone" cx="48%" cy="46%" r="75%">
          <stop offset="0" stop-color="#f2e2b9" />
          <stop offset="0.6" stop-color="#e6cd96" />
          <stop offset="1" stop-color="#caa266" />
        </radialGradient>
        <filter id="age" x="0" y="0" width="100%" height="100%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.012"
            numOctaves="4"
            seed="11"
          />
          <feColorMatrix
            values="0 0 0 0 0.42  0 0 0 0 0.27  0 0 0 0 0.08  0 0 0 1.1 -0.42"
          />
        </filter>
        <filter id="fibres" x="0" y="0" width="100%" height="100%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.006 0.18"
            numOctaves="2"
            seed="5"
          />
          <feColorMatrix
            values="0 0 0 0 0.3  0 0 0 0 0.2  0 0 0 0 0.08  0 0 0 0.9 -0.38"
          />
        </filter>
        <filter id="grain" x="0" y="0" width="100%" height="100%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="1.1"
            numOctaves="2"
            seed="4"
          />
          <feColorMatrix
            values="0 0 0 0 0.3  0 0 0 0 0.2  0 0 0 0 0.1  0 0 0 0.45 -0.05"
          />
        </filter>
        <filter id="foxing" x="0" y="0" width="100%" height="100%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.09"
            numOctaves="2"
            seed="23"
          />
          <feColorMatrix
            values="0 0 0 0 0.45  0 0 0 0 0.25  0 0 0 0 0.07  0 0 0 4 -2.55"
          />
          <feGaussianBlur stdDeviation="0.6" />
        </filter>
        <filter id="burn" x="-5%" y="-5%" width="110%" height="110%">
          <feGaussianBlur stdDeviation="7" />
        </filter>
        <filter id="soft"><feGaussianBlur stdDeviation="1.4" /></filter>
      </defs>
      <g clip-path="url(#sheet)">
        <rect width="400" height="300" fill="url(#tone)" />
        <rect width="400" height="300" filter="url(#age)" opacity="0.75" />
        <rect width="400" height="300" filter="url(#fibres)" opacity="0.28" />
        <rect width="400" height="300" filter="url(#foxing)" opacity="0.8" />
        <rect width="400" height="300" filter="url(#grain)" />
        <!-- a ring left by a cup, long ago -->
        <ellipse
          cx="318"
          cy="226"
          rx="27"
          ry="25"
          fill="none"
          stroke="#7a4a17"
          stroke-width="2.2"
          opacity="0.22"
          filter="url(#soft)"
        />
        <ellipse
          cx="318"
          cy="226"
          rx="24"
          ry="22"
          fill="#8a5a22"
          opacity="0.06"
        />
        <!-- the creases: a fold in three across, once down the middle -->
        ${[133.3, 266.7].map(
          (
            x,
          ) => svg`<rect x=${x - 7} y="0" width="7" height="300" fill="#3b2208" opacity="0.07" filter="url(#soft)" />
            <rect x=${x} y="0" width="5" height="300" fill="#fff8e6" opacity="0.18" filter="url(#soft)" />
            <line x1=${x} y1="0" x2=${x} y2="300" stroke="#5a3a14" stroke-width="0.6" opacity="0.35" />`,
        )}
        <rect
          x="0"
          y="146"
          width="400"
          height="5"
          fill="#3b2208"
          opacity="0.06"
          filter="url(#soft)"
        />
        <line
          x1="0"
          y1="150"
          x2="400"
          y2="150"
          stroke="#5a3a14"
          stroke-width="0.5"
          opacity="0.25"
        />
        <!-- the rim, darkened and scorched -->
        <path
          d=${TORN}
          fill="none"
          stroke="#4a2a08"
          stroke-width="26"
          opacity="0.5"
          filter="url(#burn)"
        />
        <path
          d=${TORN}
          fill="none"
          stroke="#2e1704"
          stroke-width="3"
          opacity="0.35"
          filter="url(#soft)"
        />
      </g>
    </svg>`;
  }

  /** The outside of the folded sheet: plain old paper. */
  private paperBack() {
    return html`<svg
      class="paper"
      viewBox="0 0 400 300"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <g clip-path="url(#sheet)">
        <rect width="400" height="300" fill="#dcc08a" />
        <rect width="400" height="300" filter="url(#age)" opacity="0.9" />
        <rect width="400" height="300" filter="url(#fibres)" opacity="0.32" />
        <rect width="400" height="300" filter="url(#grain)" />
        <path
          d=${TORN}
          fill="none"
          stroke="#4a2a08"
          stroke-width="26"
          opacity="0.45"
          filter="url(#burn)"
        />
      </g>
    </svg>`;
  }

  private renderPlan(floor: Floor) {
    const hass = this.hass;
    const s = this.building!.settings;
    const walls = generateWalls(
      floor.rooms,
      { exterior: s.wall_exterior, interior: s.wall_interior },
      floor.walls ?? [],
    ).walls;
    const pts = [
      ...floor.rooms.flatMap((r) => r.points),
      ...walls.flatMap((w) => w.footprint),
    ];
    if (!pts.length)
      return html`<p class="note">${this.t("m3d_parch_empty")}</p>`;
    const xs = pts.map((p) => p[0]);
    const zs = pts.map((p) => p[1]);
    const pad = 1.6;
    const [x0, z0] = [Math.min(...xs) - pad, Math.min(...zs) - pad];
    const [w, h] = [
      Math.max(...xs) - x0 + pad,
      Math.max(...zs) - z0 + pad * 1.6,
    ];
    const links = openingEntities(hass, [floor]);
    const P = (p: Vec2) => `${p[0].toFixed(3)},${p[1].toFixed(3)}`;
    const inking = this._open === "opening";
    // walls: filled with hatching, drawn round in ink
    const wallInk = walls.map(
      (wl, i) =>
        svg`<polygon class="wall ${wl.exterior ? "outer" : ""} ${inking ? "ink" : ""}" style=${inking ? `animation-delay:${(1.9 + i * 0.03).toFixed(2)}s` : ""} points=${wl.footprint.map(P).join(" ")}></polygon>`,
    );
    const roomNames = floor.rooms
      .filter((r) => r.points.length >= 3)
      .map((r) => {
        const cx = r.points.reduce((a, p) => a + p[0], 0) / r.points.length;
        const cz = r.points.reduce((a, p) => a + p[1], 0) / r.points.length;
        const rw =
          Math.max(...r.points.map((p) => p[0])) -
          Math.min(...r.points.map((p) => p[0]));
        const fs = Math.min(0.42, rw / Math.max(5, r.name.length * 0.55));
        const temp = roomClimateValue(hass, floor, r, "temperature");
        return svg`<text class="room-name" x=${cx} y=${cz - 0.1} font-size=${fs}>${r.name}</text>
          ${temp !== null ? svg`<text class="room-temp" x=${cx} y=${cz + fs * 0.9} font-size=${fs * 0.72}>${temp.toFixed(1)}°</text>` : nothing}`;
      });
    const furniture = floor.furniture
      .filter((f) => !isLamp(f.type) && f.w * f.d > 0.05 && f.type !== "stairs")
      .map((f) => {
        return svg`<rect class="furn" x=${f.x - f.w / 2} y=${f.z - f.d / 2} width=${f.w} height=${f.d} rx="0.04" transform=${`rotate(${f.rotation} ${f.x} ${f.z})`}></rect>`;
      });
    const stairs = floor.furniture
      .filter((f) => f.type === "stairs")
      .map((f) => {
        const n = Math.max(4, Math.round(f.d / 0.27));
        return svg`<g transform=${`rotate(${f.rotation} ${f.x} ${f.z})`}>
          <rect class="furn" x=${f.x - f.w / 2} y=${f.z - f.d / 2} width=${f.w} height=${f.d}></rect>
          ${Array.from({ length: n - 1 }, (_, i) => svg`<line class="tread" x1=${f.x - f.w / 2} x2=${f.x + f.w / 2} y1=${f.z - f.d / 2 + ((i + 1) * f.d) / n} y2=${f.z - f.d / 2 + ((i + 1) * f.d) / n}></line>`)}
        </g>`;
      });
    // doors and windows: a gap in the wall, a quarter circle for a door; inked red while open
    const openings = floor.openings.map((o) => {
      const host = openingHost(o, floor.rooms, floor.walls ?? []);
      if (!host) return nothing;
      const rp = host.room.points;
      const a = rp[host.edge % rp.length];
      const bb = rp[(host.edge + 1) % rp.length];
      const len = Math.hypot(bb[0] - a[0], bb[1] - a[1]) || 1;
      const ux = (bb[0] - a[0]) / len;
      const uz = (bb[1] - a[1]) / len;
      const cx = a[0] + ux * o.offset;
      const cz = a[1] + uz * o.offset;
      const e = links.get(o.id);
      const st = e ? openingState(hass, e, o.type) : null;
      const open = !!st?.sensed && (openingOpen(st, o.type) || st.tilt > 0.02);
      const h = o.width / 2;
      const p1: Vec2 = [cx - ux * h, cz - uz * h];
      const p2: Vec2 = [cx + ux * h, cz + uz * h];
      // the room side: the left of the edge
      const nx = -uz;
      const nz = ux;
      const gap = svg`<line class="gap" x1=${p1[0]} y1=${p1[1]} x2=${p2[0]} y2=${p2[1]}></line>`;
      if (o.type === "window")
        return svg`${gap}<line class="win ${open ? "open" : ""}" x1=${p1[0]} y1=${p1[1]} x2=${p2[0]} y2=${p2[1]}></line>`;
      const r = o.width * (o.leaves === 2 ? 0.5 : 1);
      const hinge = o.hinge === "right" ? p2 : p1;
      const sgn = o.swing === "out" ? -1 : 1;
      const tip: Vec2 = [hinge[0] + nx * r * sgn, hinge[1] + nz * r * sgn];
      const far =
        o.hinge === "right"
          ? [hinge[0] - ux * r, hinge[1] - uz * r]
          : [hinge[0] + ux * r, hinge[1] + uz * r];
      return svg`${gap}<path class="door ${open ? "open" : ""}" d=${`M${P(hinge)} L${P(tip)} A${r} ${r} 0 0 ${(o.hinge === "right") === sgn > 0 ? 0 : 1} ${far[0]},${far[1]}`}></path>`;
    });
    // the steps of who walks about
    const steps = this._steps.map((s) => {
      const age = (this._now - s.t) / STEP_LIFE_MS;
      return svg`<path class="foot" d=${FOOT} opacity=${Math.max(0, 0.85 * (1 - age)).toFixed(2)}
        transform=${`translate(${s.x.toFixed(3)} ${s.z.toFixed(3)}) rotate(${((s.a * 180) / Math.PI + 90).toFixed(1)}) scale(${s.left ? -1 : 1} 1)`}></path>`;
    });
    // candles for the lights, little marks for the rest
    const things = this.things(floor).map((d) => {
      const st = hass.states[d.id]!;
      const k = kindOf(d.id);
      const on =
        st.state === "on" ||
        st.state === "open" ||
        st.state === "playing" ||
        st.state === "unlocked";
      const glow = k === "light" ? lightGlow(st) : null;
      const tap = (e: PointerEvent) => this.down(e, d.id);
      const lift = () => this.up(d.id);
      if (k === "light")
        return svg`<g class="candle ${on ? "lit" : ""}" transform=${`translate(${d.x} ${d.z})`} @pointerdown=${tap} @pointerup=${lift} role="button" aria-label=${entityName(hass, d.id)}>
          <circle r="0.42" class="hit"></circle>
          ${on ? svg`<circle r=${0.35 + 0.35 * (glow?.level ?? 1)} class="halo"></circle>` : nothing}
          <rect x="-0.07" y="-0.05" width="0.14" height="0.3" rx="0.02" class="wax"></rect>
          <line x1="0" y1="-0.05" x2="0" y2="-0.1" class="wick"></line>
          ${on ? svg`<path class="flame" d="M0,-0.32 C0.06,-0.22 0.07,-0.15 0,-0.09 C-0.07,-0.15 -0.06,-0.22 0,-0.32 Z"></path>` : svg`<path class="smoke" d="M0,-0.12 c0.05,-0.05 -0.05,-0.1 0,-0.16"></path>`}
        </g>`;
      const glyph =
        k === "lock"
          ? st.state === "locked"
            ? "⚿"
            : "⚷"
          : k === "media"
            ? "♫"
            : k === "climate"
              ? "☼"
              : k === "cover"
                ? "☰"
                : k === "camera"
                  ? "◉"
                  : k === "switch" || k === "fan"
                    ? "✣"
                    : "✦";
      return svg`<g class="mark ${on ? "on" : ""}" transform=${`translate(${d.x} ${d.z})`} @pointerdown=${tap} @pointerup=${lift} role="button" aria-label=${entityName(hass, d.id)}>
        <circle r="0.34" class="hit"></circle>
        <text class="glyph" y="0.13" font-size="0.42">${glyph}</text>
      </g>`;
    });
    return html`<svg
      class="plan"
      viewBox=${`${x0} ${z0} ${w} ${h}`}
      preserveAspectRatio="xMidYMid meet"
    >
      <defs>
        <pattern
          id="hatch"
          width="0.12"
          height="0.12"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(45)"
        >
          <line
            x1="0"
            y1="0"
            x2="0"
            y2="0.12"
            stroke="#4b2e12"
            stroke-width="0.035"
          />
        </pattern>
        <filter id="wobble" x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="2.2"
            numOctaves="2"
            seed="3"
            result="n"
          />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="0.05" />
        </filter>
      </defs>
      <g filter="url(#wobble)">
        ${floor.rooms.map((r) => svg`<polygon class="floor-ink" points=${r.points.map(P).join(" ")}></polygon>`)}
        ${furniture} ${stairs} ${wallInk} ${openings}
      </g>
      ${steps} ${roomNames} ${things}
      ${this.compass(x0 + w - 1.3, z0 + h - 1.5)}
    </svg>`;
  }

  /** A compass rose in a corner, north where the plan says it is (degrees clockwise from up), maybe the qibla. */
  private compass(x: number, z: number) {
    const north = ((this.building?.settings as { north?: number } | undefined)
      ?.north ?? 0) as number;
    const showQibla = this.config.qibla ?? this.building?.settings.m3d_qibla === true;
    const qibla = showQibla ? homeQibla(this.hass) : null;
    // with the qibla the rose is a little smaller and may reach past the plan's frame onto the margin of the sheet
    const at = qibla === null ? [x, z, 1] : [x - 0.1, z - 0.35, 0.9];
    return svg`<g class="rose" transform=${`translate(${at[0]} ${at[1]}) scale(${at[2]})`}>
      <g transform=${`rotate(${north})`}>
        <circle r="0.75"></circle>
        <path d="M0,-0.95 L0.16,0 L0,0.95 L-0.16,0 Z"></path>
        <path d="M-0.95,0 L0,0.16 L0.95,0 L0,-0.16 Z" class="soft"></path>
        <text y="-1.05" font-size="0.36" transform=${`rotate(${-north} 0 -1.17)`}>N</text>
        ${
          qibla === null
            ? nothing
            : svg`<g class="qibla" transform=${`rotate(${qibla})`}>
                <title>Qibla ${Math.round(qibla)}°</title>
                <line x1="0" y1="0" x2="0" y2="-1.3"></line>
                <path d="M0,-1.5 L0.13,-1.27 L-0.13,-1.27 Z"></path>
                <rect x="-0.12" y="-1.8" width="0.24" height="0.24"></rect>
                <line class="band" x1="-0.12" y1="-1.73" x2="0.12" y2="-1.73"></line>
              </g>`
        }
      </g>
      ${qibla === null ? nothing : svg`<text class="qlabel" y="1.62" font-size="0.3">Qibla ${Math.round(qibla)}°</text>`}
    </g>`;
  }

  /** What is drawn on the map: placed entities, and lamps or appliances linked to an entity. */
  private things(floor: Floor): { id: string; x: number; z: number }[] {
    const hass = this.hass;
    const out = new Map<string, { id: string; x: number; z: number }>();
    const shown = new Set([
      "light",
      "lock",
      "media",
      "climate",
      "cover",
      "camera",
      "switch",
      "fan",
    ]);
    for (const p of floor.placements)
      if (hass.states[p.entity_id] && shown.has(kindOf(p.entity_id) ?? ""))
        out.set(p.entity_id, { id: p.entity_id, x: p.x, z: p.z });
    for (const f of floor.furniture) {
      const id = f.entity && f.entity !== "none" ? f.entity : null;
      if (
        id &&
        hass.states[id] &&
        !out.has(id) &&
        (isLamp(f.type) || shown.has(kindOf(id) ?? ""))
      )
        out.set(id, { id, x: f.x, z: f.z });
    }
    return [...out.values()];
  }

  /** Who is home, who is away (and where). */
  private renderPeople() {
    const hass = this.hass;
    const ids =
      this.config?.people ??
      Object.keys(hass.states).filter((id) => id.startsWith("person."));
    if (!ids.length) return nothing;
    const zone = (st: HassEntity) => {
      const z = Object.values(hass.states).find(
        (s) =>
          s.entity_id.startsWith("zone.") &&
          s.attributes.friendly_name &&
          String(s.attributes.friendly_name).toLowerCase() ===
            st.state.toLowerCase(),
      );
      return st.state === "not_home"
        ? this.t("m3d_parch_far")
        : String(z?.attributes.friendly_name ?? st.state);
    };
    const people = ids
      .map((id) => hass.states[id])
      .filter((st): st is HassEntity => !!st);
    const home = people.filter((p) => p.state === "home");
    const away = people.filter((p) => p.state !== "home");
    const name = (p: HassEntity) =>
      String(p.attributes.friendly_name ?? p.entity_id.slice(7));
    return html`<aside class="cartouche people">
      <b>${this.t("m3d_parch_home")}</b>
      ${home.length ? home.map((p) => html`<span>${name(p)}</span>`) : html`<span class="soft">${this.t("m3d_parch_nobody")}</span>`}
      ${
        away.length
          ? html`<b>${this.t("m3d_parch_away")}</b>
              ${away.map((p) => html`<span>${name(p)} <i>· ${zone(p)}</i></span>`)}`
          : nothing
      }
    </aside>`;
  }

  /** The weather in a cartouche: what the sky does and the temperature. */
  private renderWeather() {
    const st = Object.values(this.hass.states).find((s) =>
      s.entity_id.startsWith("weather."),
    );
    if (!st) return nothing;
    const temp = st.attributes.temperature;
    const unit = String(st.attributes.temperature_unit ?? "°");
    const sky: Record<string, string> = {
      sunny: "☀",
      "clear-night": "☾",
      cloudy: "☁",
      partlycloudy: "⛅",
      rainy: "☂",
      pouring: "☔",
      snowy: "❄",
      "snowy-rainy": "❄",
      fog: "≋",
      windy: "༄",
      "windy-variant": "༄",
      lightning: "ϟ",
      "lightning-rainy": "ϟ",
      hail: "❄",
    };
    return html`<aside
      class="cartouche weather"
      @click=${() => this.fire("hass-more-info", { entityId: st.entity_id })}
    >
      <span class="sky">${sky[st.state] ?? "☁"}</span>
      <span
        >${typeof temp === "number" ? `${Math.round(temp)} ${unit}` : ""}</span
      >
    </aside>`;
  }

  static styles = css`
    :host {
      display: block;
      --ink: #3b240c;
      --ink-soft: rgba(59, 36, 12, 0.55);
      --red: #9b1c13;
      font-family:
        "IM Fell English", "Palatino Linotype", Palatino, Georgia, serif;
      color: var(--ink);
    }

    .sheet {
      position: relative;
      width: 100%;
      aspect-ratio: var(--m3d-parch-ratio, 4 / 3);
      min-height: 320px;
      user-select: none;
      perspective: 1600px;
    }
    .flat,
    .stage,
    .page,
    .face,
    .back {
      position: absolute;
      inset: 0;
    }
    .paper {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      filter: drop-shadow(0 14px 18px rgba(40, 20, 0, 0.35));
    }
    .plan {
      position: absolute;
      inset: 4% 3% 9% 3%;
      width: 94%;
      height: 87%;
      overflow: visible;
    }
    /* folded in three: the flaps turn about the creases at a third and two thirds */
    .stage {
      transform-style: preserve-3d;
    }
    .panel {
      position: absolute;
      inset: 0;
      transform-style: preserve-3d;
    }
    .panel .face,
    .panel .back {
      backface-visibility: hidden;
    }
    .mid .face {
      clip-path: inset(0 33.333% 0 33.333%);
    }
    .left {
      transform-origin: 33.333% 50%;
      transform: rotateY(178deg);
    }
    .left .face {
      clip-path: inset(0 66.667% 0 0);
    }
    .left .back {
      transform: rotateY(180deg);
      clip-path: inset(0 0 0 66.667%);
    }
    .right {
      transform-origin: 66.667% 50%;
      transform: rotateY(-176deg) translateZ(-1px);
    }
    .right .face {
      clip-path: inset(0 0 0 66.667%);
    }
    .right .back {
      transform: rotateY(180deg);
      clip-path: inset(0 66.667% 0 0);
    }
    .shade {
      position: absolute;
      inset: 0;
      background: linear-gradient(
        90deg,
        rgba(40, 20, 0, 0.45),
        rgba(40, 20, 0, 0.1)
      );
      opacity: 0;
      pointer-events: none;
    }
    .st-opening .right {
      animation: flap-r 1.15s cubic-bezier(0.45, 0.05, 0.25, 1) 0.55s both;
    }
    .st-opening .left {
      animation: flap-l 1.15s cubic-bezier(0.45, 0.05, 0.25, 1) 1.2s both;
    }
    .st-opening .right .shade {
      animation: shade 1.15s ease-out 0.55s both;
    }
    .st-opening .left .shade {
      animation: shade 1.15s ease-out 1.2s both;
    }
    @keyframes flap-r {
      from {
        transform: rotateY(-176deg) translateZ(-1px);
      }
      to {
        transform: rotateY(0deg);
      }
    }
    @keyframes flap-l {
      from {
        transform: rotateY(178deg);
      }
      to {
        transform: rotateY(0deg);
      }
    }
    @keyframes shade {
      0% {
        opacity: 0.9;
      }
      100% {
        opacity: 0;
      }
    }
    /* the outside: a title in ink and the wax seal */
    .cover {
      position: absolute;
      left: 33.333%;
      width: 33.333%;
      top: 0;
      bottom: 0;
      display: grid;
      place-items: center;
      align-content: center;
      gap: 14px;
      pointer-events: none;
      transform: translateZ(4px);
    }
    .fold-title {
      font-size: clamp(20px, 3.2vw, 34px);
      font-style: italic;
      color: var(--ink);
      opacity: 0.85;
    }
    .seal {
      position: relative;
      width: 110px;
      height: 110px;
      border: 0;
      background: none;
      padding: 0;
      cursor: pointer;
      touch-action: none;
      pointer-events: auto;
      filter: drop-shadow(0 5px 6px rgba(60, 10, 5, 0.5));
    }
    .st-sealed .seal {
      animation: breathe 2.8s ease-in-out infinite;
    }
    .half {
      position: absolute;
      inset: 0;
    }
    .st-opening .half.l {
      animation: break-l 0.9s cubic-bezier(0.3, 0.1, 0.6, 1) both;
    }
    .st-opening .half.r {
      animation: break-r 0.9s cubic-bezier(0.3, 0.1, 0.6, 1) both;
    }
    .st-opening .fold-title,
    .st-opening .hint {
      animation: away 0.5s ease-in both;
    }
    @keyframes break-l {
      20% {
        transform: translate(-4px, 0) rotate(-6deg);
        opacity: 1;
      }
      100% {
        transform: translate(-70px, 140px) rotate(-70deg);
        opacity: 0;
      }
    }
    @keyframes break-r {
      20% {
        transform: translate(4px, 0) rotate(6deg);
        opacity: 1;
      }
      100% {
        transform: translate(70px, 150px) rotate(80deg);
        opacity: 0;
      }
    }
    @keyframes away {
      to {
        opacity: 0;
      }
    }
    @keyframes breathe {
      50% {
        transform: scale(1.05) rotate(-2deg);
      }
    }
    .hint {
      font-style: italic;
      color: var(--ink-soft);
      margin: 0;
      font-size: 13px;
      text-align: center;
      padding: 0 8px;
    }
    /* once open, the ink: walls first, then names, candles and marks */
    .inking .room-name,
    .inking .room-temp,
    .inking .candle,
    .inking .mark,
    .inking .cartouche,
    .inking .stamps,
    .inking .ribbons,
    .inking .rose {
      animation: ink-in 1.2s ease-out 2.9s both;
    }
    @keyframes ink-in {
      from {
        opacity: 0;
      }
    }
    .floor-ink {
      fill: rgba(120, 80, 30, 0.06);
      stroke: var(--ink-soft);
      stroke-width: 0.02;
    }
    .wall {
      fill: url(#hatch);
      stroke: var(--ink);
      stroke-width: 0.035;
      stroke-linejoin: round;
    }
    .wall.outer {
      stroke-width: 0.055;
    }
    .wall.ink {
      stroke-dasharray: 40;
      stroke-dashoffset: 40;
      fill-opacity: 0;
      animation: ink 2.2s ease-out forwards;
    }
    @keyframes ink {
      70% {
        fill-opacity: 0;
      }
      100% {
        stroke-dashoffset: 0;
        fill-opacity: 1;
      }
    }
    .gap {
      stroke: #e6cf9c;
      stroke-width: 0.3;
    }
    .win {
      stroke: var(--ink);
      stroke-width: 0.05;
      stroke-dasharray: 0.08 0.05;
    }
    .door {
      fill: none;
      stroke: var(--ink);
      stroke-width: 0.03;
    }
    .door.open,
    .win.open {
      stroke: var(--red) !important;
      stroke-width: 0.06;
    }
    .furn {
      fill: rgba(80, 50, 15, 0.05);
      stroke: var(--ink-soft);
      stroke-width: 0.02;
    }
    .tread {
      stroke: var(--ink-soft);
      stroke-width: 0.015;
    }
    .room-name {
      text-anchor: middle;
      font-style: italic;
      fill: var(--ink);
      letter-spacing: 0.01em;
    }
    .room-temp {
      text-anchor: middle;
      fill: var(--ink-soft);
    }
    .foot {
      fill: var(--ink);
      transition: opacity 0.5s;
    }
    .candle {
      cursor: pointer;
    }
    .hit {
      fill: transparent;
    }
    .wax {
      fill: #f4ead2;
      stroke: var(--ink);
      stroke-width: 0.02;
    }
    .wick {
      stroke: var(--ink);
      stroke-width: 0.02;
    }
    .halo {
      fill: rgba(255, 190, 70, 0.28);
      animation: halo 2.4s ease-in-out infinite alternate;
    }
    .flame {
      fill: #f2a23a;
      stroke: #9b4a10;
      stroke-width: 0.012;
      transform-box: fill-box;
      transform-origin: 50% 100%;
      animation: flicker 0.9s ease-in-out infinite alternate;
    }
    .smoke {
      fill: none;
      stroke: var(--ink-soft);
      stroke-width: 0.015;
    }
    @keyframes flicker {
      0% {
        transform: scale(1, 1) rotate(-3deg);
      }
      50% {
        transform: scale(0.9, 1.12) rotate(2deg);
      }
      100% {
        transform: scale(1.05, 0.94) rotate(-1deg);
      }
    }
    @keyframes halo {
      to {
        opacity: 0.55;
      }
    }
    .mark {
      cursor: pointer;
    }
    .glyph {
      text-anchor: middle;
      fill: var(--ink-soft);
    }
    .mark.on .glyph {
      fill: var(--red);
    }
    .rose circle {
      fill: none;
      stroke: var(--ink-soft);
      stroke-width: 0.03;
    }
    .rose path {
      fill: var(--ink);
    }
    .rose .soft {
      fill: var(--ink-soft);
    }
    .rose text {
      text-anchor: middle;
      fill: var(--ink);
    }
    .rose .qibla line {
      stroke: var(--red);
      stroke-width: 0.05;
      stroke-dasharray: 0.12 0.07;
    }
    .rose .qibla path,
    .rose .qibla rect {
      fill: var(--red);
    }
    .rose .qibla line.band {
      stroke: #c9a24a;
      stroke-width: 0.035;
      stroke-dasharray: none;
    }
    .rose .qlabel {
      fill: var(--red);
      font-style: italic;
    }
    .cartouche {
      position: absolute;
      background: rgba(244, 228, 190, 0.82);
      border: 1.5px solid var(--ink);
      outline: 1px solid var(--ink-soft);
      outline-offset: 3px;
      padding: 6px 12px;
      display: flex;
      flex-direction: column;
      gap: 1px;
      font-size: 14px;
    }
    .cartouche b {
      font-weight: normal;
      font-style: italic;
      font-size: 15px;
      border-bottom: 1px solid var(--ink-soft);
      margin-top: 2px;
    }
    .cartouche i,
    .cartouche .soft {
      color: var(--ink-soft);
    }
    .title {
      left: 4%;
      top: 4%;
      align-items: center;
    }
    .title b {
      font-size: 22px;
      border: 0;
    }
    .people {
      right: 4%;
      top: 4%;
      max-width: 34%;
    }
    .weather {
      left: 4%;
      bottom: 4%;
      flex-direction: row;
      align-items: center;
      gap: 8px;
      font-size: 16px;
      cursor: pointer;
    }
    .sky {
      font-size: 24px;
    }
    .ribbons {
      position: absolute;
      left: 50%;
      top: 3%;
      transform: translateX(-50%);
      display: flex;
      gap: 6px;
    }
    .ribbons button,
    .stamps button {
      font: inherit;
      color: var(--ink);
      background: rgba(244, 228, 190, 0.7);
      border: 1px solid var(--ink);
      padding: 3px 12px;
      cursor: pointer;
      font-style: italic;
    }
    .ribbons button[aria-pressed="true"] {
      background: var(--ink);
      color: #f4e4be;
    }
    .stamps {
      position: absolute;
      right: 4%;
      bottom: 3.5%;
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      justify-content: flex-end;
      max-width: 60%;
    }
    .stamps button {
      color: var(--red);
      border: 2px solid var(--red);
      border-radius: 4px;
      transform: rotate(-3deg);
      background: rgba(244, 228, 190, 0.5);
    }

    .empty {
      display: grid;
      place-items: center;
    }
    .empty p,
    .note {
      position: relative;
      font-style: italic;
    }
  `;
}

if (!customElements.get("m3d-parchment"))
  customElements.define("m3d-parchment", M3dParchment);
