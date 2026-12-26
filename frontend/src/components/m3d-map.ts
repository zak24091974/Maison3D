// Maison 3D – the house map, in the manner of a voice assistant's "home map": each floor flat from above, its rooms as
// soft tiles (warm where a light is on, with their temperature), the devices as round buttons where they were
// placed. A tap switches a light, a plug, a blind or a lock; a long press (or any sensor) opens its details. Doors
// and windows standing open show red. Plain SVG – light on any screen (a phone, a car's head unit).

import { homeQibla } from "../m3d-qibla.ts";
import { css, html, LitElement, nothing, svg } from "lit";
import {
  entityName,
  lightGlow,
  openingEntities,
  openingOpen,
  openingState,
  roomClimateValue,
} from "../devices.ts";
import { translate } from "../i18n.ts";
import { stateText } from "../markers.ts";
import {
  isLamp,
  polygonArea,
  type Building,
  type Floor,
  type Vec2,
} from "../model.ts";
import type { HassEntity, HomeAssistant } from "../types.ts";

/** A device on the map: where, which entity, how it looks. */
interface MapDevice {
  id: string;
  x: number;
  z: number;
}

/** Domains a tap switches (the others open their details). */
const TAPPABLE =
  /^(light|switch|fan|input_boolean|cover|lock|scene|script|button|input_button|media_player|climate)\./;

/** A plain icon per domain (Material Design Icons, as Home Assistant draws them). */
function iconOf(st: HassEntity): string {
  if (typeof st.attributes.icon === "string") return st.attributes.icon;
  const d = st.entity_id.split(".")[0];
  const dc = String(st.attributes.device_class ?? "");
  const on = st.state === "on" || st.state === "open";
  switch (d) {
    case "light":
      return on ? "mdi:lightbulb-on" : "mdi:lightbulb-outline";
    case "switch":
      return dc === "outlet"
        ? "mdi:power-socket-eu"
        : "mdi:toggle-switch-variant";
    case "fan":
      return "mdi:fan";
    case "cover":
      return st.state === "closed"
        ? "mdi:window-shutter"
        : "mdi:window-shutter-open";
    case "lock":
      return st.state === "locked" ? "mdi:lock" : "mdi:lock-open-variant";
    case "climate":
      return "mdi:thermostat";
    case "camera":
      return "mdi:cctv";
    case "media_player":
      return "mdi:television";
    case "vacuum":
      return "mdi:robot-vacuum";
    case "binary_sensor":
      return /door|window|opening|garage/.test(dc)
        ? on
          ? "mdi:door-open"
          : "mdi:door-closed"
        : /motion|occupancy|presence/.test(dc)
          ? on
            ? "mdi:motion-sensor"
            : "mdi:motion-sensor-off"
          : /smoke|gas|carbon_monoxide/.test(dc)
            ? "mdi:smoke-detector"
            : /moisture/.test(dc)
              ? "mdi:water-alert"
              : "mdi:checkbox-blank-circle-outline";
    case "sensor":
      return dc === "temperature"
        ? "mdi:thermometer"
        : dc === "humidity"
          ? "mdi:water-percent"
          : dc === "power"
            ? "mdi:flash"
            : "mdi:gauge";
    case "scene":
      return "mdi:palette";
    case "script":
      return "mdi:script-text";
    default:
      return "mdi:circle-medium";
  }
}

/** Without Home Assistant's icons (a preview): a symbol per domain. */
function emojiOf(st: HassEntity): string {
  const d = st.entity_id.split(".")[0];
  return (
    {
      light: "💡",
      switch: "🔌",
      fan: "🌀",
      cover: "🪟",
      lock: "🔒",
      climate: "🌡",
      camera: "📷",
      media_player: "📺",
      vacuum: "🤖",
      sensor: "📟",
      binary_sensor: "◉",
      scene: "🎨",
      script: "▶",
    }[d] ?? "•"
  );
}

/** The roomiest spot of a polygon: of a grid of points inside it, the one farthest from its edges. */
function labelPoint(poly: Vec2[]): Vec2 {
  const xs = poly.map((p) => p[0]);
  const zs = poly.map((p) => p[1]);
  const [x0, x1, z0, z1] = [
    Math.min(...xs),
    Math.max(...xs),
    Math.min(...zs),
    Math.max(...zs),
  ];
  const inside = (p: Vec2) => {
    let c = false;
    for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
      const a = poly[i];
      const b = poly[j];
      if (
        a[1] > p[1] !== b[1] > p[1] &&
        p[0] < ((b[0] - a[0]) * (p[1] - a[1])) / (b[1] - a[1]) + a[0]
      )
        c = !c;
    }
    return c;
  };
  const edgeDist = (p: Vec2) => {
    let best = Infinity;
    for (let i = 0; i < poly.length; i++) {
      const a = poly[i];
      const b = poly[(i + 1) % poly.length];
      const dx = b[0] - a[0];
      const dz = b[1] - a[1];
      const t = Math.max(
        0,
        Math.min(
          1,
          ((p[0] - a[0]) * dx + (p[1] - a[1]) * dz) / (dx * dx + dz * dz || 1),
        ),
      );
      best = Math.min(
        best,
        Math.hypot(p[0] - a[0] - dx * t, p[1] - a[1] - dz * t),
      );
    }
    return best;
  };
  let best: Vec2 = [(x0 + x1) / 2, (z0 + z1) / 2];
  let score = -Infinity;
  const n = 14;
  for (let i = 0; i <= n; i++)
    for (let j = 0; j <= n; j++) {
      const p: Vec2 = [x0 + ((x1 - x0) * i) / n, z0 + ((z1 - z0) * j) / n];
      if (!inside(p)) continue;
      // nearly as roomy counts as a tie: then the spot nearer the middle wins (a long strip's label sits centred)
      const d =
        Math.round(edgeDist(p) * 10) / 10 -
        Math.hypot(p[0] - (x0 + x1) / 2, p[1] - (z0 + z1) / 2) * 0.01;
      if (d > score) {
        score = d;
        best = p;
      }
    }
  return best;
}

/** Whether a device stands "on" (drawn lit). */
function isOn(st: HassEntity): boolean {
  // a blind is told by its icon (open / closed), not lit: a house in daytime would be all yellow
  if (st.entity_id.startsWith("cover.")) return false;
  return [
    "on",
    "opening",
    "unlocked",
    "playing",
    "heat",
    "cool",
    "heat_cool",
    "cleaning",
    "home",
  ].includes(st.state);
}

export class M3dMap extends LitElement {
  static properties = {
    hass: { attribute: false },
    building: { attribute: false },
    floorId: { attribute: false },
    _floor: { state: true },
    _info: { state: true },
  };

  declare hass: HomeAssistant | null;
  declare building: Building | null;
  /** The floor shown first (null: the one nearest the ground). */
  declare floorId: string | null;
  declare private _floor: string | null;
  declare private _info: string | null;
  private pressTimer: ReturnType<typeof setTimeout> | undefined;
  private pressed = false;

  constructor() {
    super();
    this.hass = null;
    this.building = null;
    this.floorId = null;
    this._floor = null;
    this._info = null;
  }

  private floors(): Floor[] {
    return (this.building?.floors ?? []).filter((f) =>
      f.rooms.some((r) => r.points.length >= 3),
    );
  }

  private shown(): Floor | null {
    const floors = this.floors();
    const id = this._floor ?? this.floorId;
    return (
      floors.find((f) => f.id === id) ??
      [...floors].sort(
        (a, b) => Math.abs(a.elevation) - Math.abs(b.elevation),
      )[0] ??
      null
    );
  }

  /** The devices of a floor: its placed entities and the lamps / appliances linked to one. */
  private devices(floor: Floor): MapDevice[] {
    const hass = this.hass!;
    const out = new Map<string, MapDevice>();
    for (const p of floor.placements)
      if (hass.states[p.entity_id])
        out.set(p.entity_id, { id: p.entity_id, x: p.x, z: p.z });
    for (const f of floor.furniture) {
      const id = f.entity && f.entity !== "none" ? f.entity : null;
      if (!id || !hass.states[id] || out.has(id)) continue;
      if (
        isLamp(f.type) ||
        f.type === "model3d" ||
        /oven|hob|washer|dryer|dishwasher|fridge|tv|radiator|ac_unit|stove/.test(
          f.type,
        )
      )
        out.set(id, { id, x: f.x, z: f.z });
    }
    return [...out.values()];
  }

  private act(id: string): void {
    const hass = this.hass;
    const st = hass?.states[id];
    if (!hass || !st) return;
    const d = id.split(".")[0];
    if (!TAPPABLE.test(id)) return this.more(id);
    if (d === "cover")
      void hass.callService("cover", "toggle", { entity_id: id });
    else if (d === "lock")
      void hass.callService("lock", st.state === "locked" ? "unlock" : "lock", {
        entity_id: id,
      });
    else if (d === "scene" || d === "script")
      void hass.callService(d, "turn_on", { entity_id: id });
    else if (d === "button" || d === "input_button")
      void hass.callService(d, "press", { entity_id: id });
    else if (d === "climate") this.more(id);
    else void hass.callService("homeassistant", "toggle", { entity_id: id });
  }

  private more(id: string): void {
    this.dispatchEvent(
      new CustomEvent("hass-more-info", {
        detail: { entityId: id },
        bubbles: true,
        composed: true,
      }),
    );
  }

  /** A press: short = act, long (½ s) = details. */
  private down(id: string): void {
    this.pressed = false;
    clearTimeout(this.pressTimer);
    this.pressTimer = setTimeout(() => {
      this.pressed = true;
      this.more(id);
    }, 500);
  }

  private up(id: string): void {
    clearTimeout(this.pressTimer);
    if (!this.pressed) this.act(id);
    this.pressed = false;
  }

  protected render() {
    const hass = this.hass;
    const floor = this.shown();
    if (!hass || !floor)
      return html`<div class="empty">
        ${translate(hass ?? undefined, "m3d_map_empty")}
      </div>`;
    const pts = floor.rooms.flatMap((r) => r.points);
    const xs = pts.map((p) => p[0]);
    const zs = pts.map((p) => p[1]);
    const pad = 0.6;
    const x0 = Math.min(...xs) - pad;
    const z0 = Math.min(...zs) - pad;
    const w = Math.max(...xs) - Math.min(...xs) + 2 * pad;
    const h = Math.max(...zs) - Math.min(...zs) + 2 * pad;
    const unit = Math.max(w, h);
    const r = Math.max(0.16, Math.min(0.3, unit / 34));
    const devices = this.devices(floor);
    // a room is warm where a light in it is on (the brightest one's colour)
    const inside = (p: Vec2, poly: Vec2[]) => {
      let c = false;
      for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
        const a = poly[i];
        const b = poly[j];
        if (
          a[1] > p[1] !== b[1] > p[1] &&
          p[0] < ((b[0] - a[0]) * (p[1] - a[1])) / (b[1] - a[1]) + a[0]
        )
          c = !c;
      }
      return c;
    };
    const links = openingEntities(hass, [floor]);
    const roomTiles = floor.rooms
      .filter((room) => room.points.length >= 3)
      .map((room) => {
        const lit = devices
          .filter(
            (d) => d.id.startsWith("light.") && inside([d.x, d.z], room.points),
          )
          .map((d) => lightGlow(hass.states[d.id]))
          .filter((g): g is NonNullable<typeof g> => !!g)
          .sort((a, b) => b.level - a.level)[0];
        const fill = lit
          ? `rgba(${lit.color.map((c) => Math.round(c * 255)).join(",")},${(0.25 + 0.35 * lit.level).toFixed(2)})`
          : "var(--m3d-map-room)";
        const d =
          room.points
            .map((p, i) => `${i ? "L" : "M"}${p[0]},${p[1]}`)
            .join(" ") + "Z";
        return svg`<path d=${d} class="room ${lit ? "lit" : ""}" style="fill:${fill}"></path>`;
      });
    // the names on top of every tile, each at the roomiest spot of its room (an L-shaped room's middle is elsewhere)
    const labels = floor.rooms
      .filter((room) => room.points.length >= 3)
      .map((room) => {
        const c = labelPoint(room.points);
        const t = roomClimateValue(hass, floor, room, "temperature");
        const rw =
          Math.max(...room.points.map((p) => p[0])) -
          Math.min(...room.points.map((p) => p[0]));
        const small = Math.abs(polygonArea(room.points)) < 4;
        const rh =
          Math.max(...room.points.map((p) => p[1])) -
          Math.min(...room.points.map((p) => p[1]));
        const fs = Math.min(
          small ? r * 0.75 : r * 1.05,
          rw / Math.max(4, room.name.length * 0.62),
          rh * 0.3,
        );
        return svg`<text x=${c[0]} y=${c[1] - (small ? 0 : r * 0.9)} class="name" font-size=${fs}>${room.name}</text>
          ${t !== null && !small ? svg`<text x=${c[0]} y=${c[1] + r * 0.4} class="temp" font-size=${r * 0.95}>${t.toFixed(1)}°</text>` : nothing}`;
      });
    // doors and windows: a gap in the wall, red while open
    const openings = floor.openings.map((o) => {
      const room = floor.rooms.find((x) => x.id === o.room_id);
      if (!room || room.points.length < 3) return nothing;
      const a = room.points[o.edge % room.points.length];
      const b = room.points[(o.edge + 1) % room.points.length];
      const len = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
      const ux = (b[0] - a[0]) / len;
      const uz = (b[1] - a[1]) / len;
      const cx = a[0] + ux * o.offset;
      const cz = a[1] + uz * o.offset;
      const e = links.get(o.id);
      const s = e ? openingState(hass, e, o.type) : null;
      const open = !!s?.sensed && (openingOpen(s, o.type) || s.tilt > 0.02);
      return svg`<line x1=${cx - (ux * o.width) / 2} y1=${cz - (uz * o.width) / 2} x2=${cx + (ux * o.width) / 2} y2=${cz + (uz * o.width) / 2}
        class="opening ${o.type} ${open ? "open" : ""}"></line>`;
    });
    const buttons = devices.map((d) => {
      const st = hass.states[d.id]!;
      const on = isOn(st);
      const glow = d.id.startsWith("light.") ? lightGlow(st) : null;
      const col = glow
        ? `rgb(${glow.color.map((c) => Math.round(c * 255)).join(",")})`
        : on
          ? "#ffd36b"
          : "var(--m3d-map-off)";
      const unavailable = st.state === "unavailable";
      return svg`<g class="dev ${on ? "on" : ""} ${unavailable ? "na" : ""}" transform="translate(${d.x} ${d.z})"
          @pointerdown=${(e: Event) => {
            e.stopPropagation();
            this.down(d.id);
          }}
          @pointerup=${(e: Event) => {
            e.stopPropagation();
            this.up(d.id);
          }}
          @pointerleave=${() => clearTimeout(this.pressTimer)}
          @mouseenter=${() => (this._info = d.id)}
          @mouseleave=${() => (this._info = null)}>
        <circle r=${r} style="fill:${on ? col : "var(--m3d-map-dev)"}"></circle>
        ${
          customElements.get("ha-icon")
            ? svg`<foreignObject x=${-r} y=${-r} width=${r * 2} height=${r * 2}>
                <div class="ico" style="--s:${r * 1.25}px"><ha-icon .icon=${iconOf(st)}></ha-icon></div>
              </foreignObject>`
            : svg`<text class="emo" font-size=${r * 1.05} dy=${r * 0.36}>${emojiOf(st)}</text>`
        }
      </g>`;
    });
    const info = this._info ? hass.states[this._info] : undefined;
    // a compass rose beside the plan, north where the plan says it is, and maybe the way to the Kaaba
    const north = this.building?.settings.north ?? 0;
    const qibla = this.building?.settings.m3d_qibla === true ? homeQibla(hass) : null;
    const R = Math.max(0.7, unit * 0.06);
    const rx = x0 + w + R * 2;
    const rz = z0 + h - R * 2.6;
    const rose = svg`<g class="rose" transform=${`translate(${rx} ${rz}) scale(${R})`}>
      <g transform=${`rotate(${north})`}>
        <circle r="0.78"></circle>
        <path d="M0,-1 L0.17,0 L0,1 L-0.17,0 Z" class="ns"></path>
        <path d="M0,-1 L0.17,0 L-0.17,0 Z" class="n"></path>
        <path d="M-1,0 L0,0.17 L1,0 L0,-0.17 Z" class="ew"></path>
        <text y="-1.12" font-size="0.36" transform=${`rotate(${-north} 0 -1.24)`}>N</text>
        ${
          qibla === null
            ? nothing
            : svg`<g class="qibla" transform=${`rotate(${qibla})`}>
                <title>Qibla ${Math.round(qibla)}°</title>
                <line x1="0" y1="0" x2="0" y2="-1.3"></line>
                <path d="M0,-1.52 L0.15,-1.27 L-0.15,-1.27 Z"></path>
                <rect x="-0.13" y="-1.86" width="0.26" height="0.26" rx="0.02"></rect>
                <line class="band" x1="-0.13" y1="-1.78" x2="0.13" y2="-1.78"></line>
              </g>`
        }
      </g>
      ${qibla === null ? nothing : svg`<text class="qlabel" y="2.25" font-size="0.32">Qibla ${Math.round(qibla)}°</text>`}
    </g>`;
    return html`<div class="wrap">
      <div class="floors">
        ${this.floors().map((f) => html`<button class=${f.id === floor.id ? "on" : ""} @click=${() => (this._floor = f.id)}>${f.name}</button>`)}
      </div>
      <svg viewBox="${x0} ${z0} ${w + R * 4} ${h}" preserveAspectRatio="xMidYMid meet">
        <g class="rooms">${roomTiles}</g>
        <g>${openings}</g>
        <g>${labels}</g>
        <g style="--r:${r}">${buttons}</g>
        ${rose}
      </svg>
      ${info ? html`<div class="info"><b>${entityName(hass, info.entity_id)}</b> · ${stateText(hass, info)}</div>` : nothing}
    </div>`;
  }

  static styles = css`
    :host {
      display: block;
      height: 100%;
      --m3d-map-bg: #10161f;
      --m3d-map-room: #273242;
      --m3d-map-wall: #4d5b70;
      --m3d-map-dev: #3a4658;
      --m3d-map-off: #8894a6;
      color: #e8edf3;
      font-family: system-ui, sans-serif;
    }
    .rose {
      pointer-events: none;
    }
    .rose circle {
      fill: none;
      stroke: #6b7a90;
      stroke-width: 0.04;
    }
    .rose .ns,
    .rose .ew {
      fill: #6b7a90;
    }
    .rose .n {
      fill: #e8edf3;
    }
    .rose text {
      fill: #e8edf3;
      text-anchor: middle;
      font-weight: 600;
    }
    .rose .qibla line {
      stroke: #3ddc97;
      stroke-width: 0.06;
    }
    .rose .qibla path {
      fill: #3ddc97;
    }
    .rose .qibla rect {
      fill: #111;
      stroke: #3ddc97;
      stroke-width: 0.03;
    }
    .rose .qibla line.band {
      stroke: #d9b45a;
      stroke-width: 0.045;
    }
    .rose .qlabel {
      fill: #3ddc97;
      font-weight: 600;
    }
    .wrap {
      position: relative;
      height: 100%;
      display: flex;
      flex-direction: column;
      background: var(--m3d-map-bg);
      border-radius: 16px;
      overflow: hidden;
    }
    .floors {
      display: flex;
      gap: 6px;
      padding: 10px;
      overflow-x: auto;
    }
    .floors button {
      border: 0;
      border-radius: 999px;
      padding: 8px 16px;
      background: #1e2733;
      color: inherit;
      font: inherit;
      font-weight: 600;
      cursor: pointer;
      white-space: nowrap;
    }
    .floors button.on {
      background: #36d6ff;
      color: #00222c;
    }
    svg {
      flex: 1;
      padding-bottom: var(--m3d-map-bottom, 56px);
      box-sizing: border-box;
      min-height: 0;
      width: 100%;
      touch-action: manipulation;
    }
    .room {
      stroke: var(--m3d-map-wall);
      stroke-width: 0.08;
      stroke-linejoin: round;
      transition: fill 0.4s;
    }
    .name {
      fill: #c9d3df;
      text-anchor: middle;
      font-weight: 600;
      pointer-events: none;
    }
    .temp {
      fill: #8fd6ff;
      text-anchor: middle;
      font-weight: 700;
      pointer-events: none;
    }
    .opening {
      stroke: var(--m3d-map-bg);
      stroke-width: 0.14;
    }
    .opening.window {
      stroke: #5fb7e6;
      stroke-width: 0.08;
    }
    .opening.open {
      stroke: #ff4d4d;
      stroke-width: 0.16;
    }
    .dev {
      cursor: pointer;
    }
    .dev circle {
      stroke: rgba(255, 255, 255, 0.35);
      stroke-width: 0.03;
      transition: fill 0.3s;
    }
    .dev.on circle {
      filter: drop-shadow(0 0 0.12px rgba(255, 210, 120, 0.9));
    }
    .dev.na {
      opacity: 0.4;
    }
    .emo {
      text-anchor: middle;
      pointer-events: none;
    }
    .ico {
      width: 100%;
      height: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
      color: #e8edf3;
    }
    .dev.on .ico {
      color: #1a1200;
    }
    .ico ha-icon {
      --mdc-icon-size: var(--s);
    }
    .info {
      position: absolute;
      left: 50%;
      bottom: 12px;
      transform: translateX(-50%);
      padding: 6px 14px;
      border-radius: 12px;
      background: rgba(0, 0, 0, 0.7);
      white-space: nowrap;
    }
    .empty {
      padding: 24px;
      opacity: 0.7;
    }
  `;
}

if (!customElements.get("m3d-map")) customElements.define("m3d-map", M3dMap);
