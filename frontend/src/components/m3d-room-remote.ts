// Maison 3D – the room "remote": a dark card with the room's little plan, what changed last, and big tiles for
// what is in it (music, all lights at once, heating, blinds, cameras, plugs) above a row of light pills that turn
// on with a tap and dim with a slide. An alternative look to the room panel's list.

import { css, html, LitElement, nothing, svg, type TemplateResult } from "lit";
import {
  entityName,
  isUnavailable,
  kindOf,
  lightGlow,
  roomClimateValue,
  roomPanelEntities,
  fromCelsius,
  tempUnit,
} from "../devices.ts";
import { formatNumber, translate, type I18nKey } from "../i18n.ts";
import { openMoreInfo, stateText } from "../markers.ts";
import type { Building, Floor, Room, Vec2 } from "../model.ts";
import { roofWindowsOver } from "../solar.ts";
import type { HassEntity, HomeAssistant } from "../types.ts";

const CAMERA_REFRESH_MS = 3000;
const LONG_PRESS_MS = 500;
/** Kinds whose last change is told in the header (sensors change all the time). */
const TOLD = new Set([
  "light",
  "switch",
  "fan",
  "lock",
  "cover",
  "media",
  "climate",
]);

/** How long ago, short: "à l'instant", "il y a 18 min", "il y a 3 h", "il y a 2 j". */
export function agoKey(ms: number): { key: I18nKey; n: number } {
  const min = Math.floor(ms / 60000);
  if (min < 1) return { key: "m3d_rr_ago_now", n: 0 };
  if (min < 60) return { key: "m3d_rr_ago_min", n: min };
  const h = Math.floor(min / 60);
  if (h < 24) return { key: "m3d_rr_ago_h", n: h };
  return { key: "m3d_rr_ago_d", n: Math.floor(h / 24) };
}

/** The entity that changed last among `ids` (by last_changed), or null. */
export function lastChanged(
  states: Record<string, HassEntity | undefined>,
  ids: readonly string[],
): HassEntity | null {
  let best: HassEntity | null = null;
  let at = -Infinity;
  for (const id of ids) {
    const st = states[id];
    if (!st || isUnavailable(st)) continue;
    const t = Date.parse(st.last_changed ?? "");
    if (Number.isFinite(t) && t > at) {
      at = t;
      best = st;
    }
  }
  return best;
}

const ICONS: Record<string, string> = {
  power: "M12 3v8M6.3 7.3a8 8 0 1 0 11.4 0",
  bulb: "M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2V16h5v-.1c0-.8.4-1.5 1-2A6 6 0 0 0 12 3z",
  list: "M8 6h13M8 12h13M8 18h13M3.5 6h.01M3.5 12h.01M3.5 18h.01",
  walk: "M13 4.5a1.8 1.8 0 1 0 0 .01M9 20l2.5-6 2.5 2.5V21M7.5 11l3-3.5 3.5 1.5 2 3.5M11.5 14l1-5",
  close: "M6 6l12 12M18 6L6 18",
  up: "M6 15l6-6 6 6",
  down: "M6 9l6 6 6-6",
  stop: "M8 8h8v8H8z",
  prev: "M6 6h2v12H6zM20 6v12l-10-6z",
  play: "M8 5v14l11-7z",
  pause: "M7 5h4v14H7zM13 5h4v14h-4z",
  next: "M16 6h2v12h-2zM4 6v12l10-6z",
  vol: "M4 9h4l5-4v14l-5-4H4zM16 9a4 4 0 0 1 0 6",
  flame:
    "M12 3c1 4 5 5 5 10a5 5 0 0 1-10 0c0-3 2-4 2-7 2 1 3 3 3 5 1-2 1-5 0-8z",
  minus: "M6 12h12",
  plus: "M12 6v12M6 12h12",
};
/** A light's colour as CSS rgb() (lightGlow gives 0…1 channels). */
const rgb = (c: readonly number[]) =>
  `${c.map((v) => Math.round(v * 255)).join(",")}`;

const ico = (name: keyof typeof ICONS, size = 18, filled = false) =>
  html`<svg
    viewBox="0 0 24 24"
    width=${size}
    height=${size}
    fill=${filled ? "currentColor" : "none"}
    stroke=${filled ? "none" : "currentColor"}
    stroke-width="2"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <path d=${ICONS[name]} />
  </svg>`;

export class M3dRoomRemote extends LitElement {
  static properties = {
    hass: { attribute: false },
    room: { attribute: false },
    floor: { attribute: false },
    building: { attribute: false },
    readOnly: { type: Boolean },
    walk: { type: Boolean },
    confirmEntities: { attribute: false },
    _tick: { state: true },
    _drag: { state: true },
  };
  declare hass: HomeAssistant;
  declare room: Room | null;
  declare floor: Floor | null;
  declare building: Building | null;
  declare readOnly: boolean;
  declare walk: boolean;
  declare confirmEntities: Set<string> | null;
  declare private _tick: number;
  /** A slide in progress: which entity and the level shown (0…1). */
  declare private _drag: { id: string; level: number } | null;
  private timer?: ReturnType<typeof setInterval>;
  private hasCameras = false;
  private press: {
    id: string;
    x: number;
    t: number;
    moved: boolean;
    long?: ReturnType<typeof setTimeout>;
    rect: DOMRect;
  } | null = null;

  constructor() {
    super();
    this.room = null;
    this.floor = null;
    this.building = null;
    this.readOnly = false;
    this.walk = false;
    this.confirmEntities = null;
    this._tick = 0;
    this._drag = null;
  }

  connectedCallback(): void {
    super.connectedCallback();
    this.timer = setInterval(() => {
      if (this.hasCameras && !document.hidden) this._tick++;
    }, CAMERA_REFRESH_MS);
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    clearInterval(this.timer);
  }

  private t(key: I18nKey, vars?: Record<string, string | number>): string {
    return translate(this.hass, key, vars);
  }

  private fire(name: string, detail?: unknown): void {
    this.dispatchEvent(
      new CustomEvent(name, { detail, bubbles: true, composed: true }),
    );
  }

  private call(
    domain: string,
    service: string,
    data: Record<string, unknown>,
  ): void {
    if (this.readOnly) return;
    void this.hass.callService(domain, service, data);
  }

  private name(id: string): string {
    const area = this.room?.area_id
      ? this.hass.areas?.[this.room.area_id]?.name
      : undefined;
    return entityName(this.hass, id, area, true);
  }

  private allowed(id: string): boolean {
    return (
      !this.confirmEntities?.has(id) ||
      confirm(this.t("confirm_switch", { name: this.name(id) }))
    );
  }

  private toggle(st: HassEntity): void {
    if (this.readOnly || isUnavailable(st) || !this.allowed(st.entity_id))
      return;
    const domain = st.entity_id.split(".")[0];
    if (domain === "lock")
      this.call("lock", st.state === "locked" ? "unlock" : "lock", {
        entity_id: st.entity_id,
      });
    else this.call("homeassistant", "toggle", { entity_id: st.entity_id });
  }

  // ---------------------------------------------------------------- press: tap, long press, slide

  /** Tap toggles, a long press opens the details, a slide (when `slide`) sets a level 0…1. */
  private down(
    e: PointerEvent,
    st: HassEntity,
    slide: ((level: number) => void) | null,
  ): void {
    if (e.button !== 0) return;
    const el = e.currentTarget as HTMLElement;
    el.setPointerCapture(e.pointerId);
    const press = {
      id: st.entity_id,
      x: e.clientX,
      t: Date.now(),
      moved: false,
      rect: el.getBoundingClientRect(),
    } as NonNullable<typeof this.press>;
    press.long = setTimeout(() => {
      if (this.press === press && !press.moved) {
        this.press = null;
        openMoreInfo(this, st.entity_id);
      }
    }, LONG_PRESS_MS);
    this.press = press;
    const move = (ev: PointerEvent) => {
      if (this.press !== press || !slide) return;
      if (!press.moved && Math.abs(ev.clientX - press.x) < 8) return;
      press.moved = true;
      clearTimeout(press.long);
      this._drag = {
        id: st.entity_id,
        level: Math.min(
          1,
          Math.max(0, (ev.clientX - press.rect.left) / press.rect.width),
        ),
      };
    };
    const up = () => {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerup", up);
      el.removeEventListener("pointercancel", up);
      clearTimeout(press.long);
      if (this.press !== press) return;
      this.press = null;
      if (press.moved && slide && this._drag) slide(this._drag.level);
      else if (!press.moved) this.toggle(st);
      this._drag = null;
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerup", up);
    el.addEventListener("pointercancel", up);
  }

  // ---------------------------------------------------------------- render

  protected render() {
    const room = this.room;
    if (!room || !this.hass) return nothing;
    const { shown } = this.floor
      ? roomPanelEntities(
          this.hass,
          this.floor,
          room,
          this.building ? roofWindowsOver(this.building, room.id) : [],
        )
      : { shown: [] as string[] };
    const by = (kinds: string[]) =>
      shown
        .filter((id) => kinds.includes(kindOf(id) ?? ""))
        .map((id) => this.hass.states[id])
        .filter((st): st is HassEntity => !!st);
    const lights = by(["light"]);
    const media = by(["media"]);
    const climates = by(["climate"]);
    const covers = by(["cover"]);
    const cameras = by(["camera"]);
    const switches = by(["switch", "fan", "lock"]);
    const sensors = by(["sensor", "binary"]);
    const scenes = by(["scene", "script"]);
    this.hasCameras = cameras.length > 0;
    const last = lastChanged(
      this.hass.states,
      shown.filter((id) => TOLD.has(kindOf(id) ?? "")),
    );
    const ago = last
      ? agoKey(Date.now() - Date.parse(last.last_changed ?? ""))
      : null;
    const temp = roomClimateValue(this.hass, this.floor, room, "temperature");
    return html`<section
      class="rr ${this.readOnly ? "ro" : ""}"
      aria-label=${room.name}
    >
      <header>
        ${this.renderPlan(room, lights)}
        <div class="who">
          <h2>${room.name}</h2>
          ${temp !== null ? html`<p class="temp">${formatNumber(this.hass, fromCelsius(this.hass, temp), 1)} ${tempUnit(this.hass)}</p>` : nothing}
          ${last && ago ? html`<p class="last">${this.name(last.entity_id)} · ${stateText(this.hass, last).toLowerCase()} · ${this.t(ago.key, { n: ago.n })}</p>` : nothing}
          ${this.readOnly ? html`<p class="last">⏪ ${this.t("tt_readonly")}</p>` : nothing}
        </div>
        <div class="tools">
          <button
            class="round"
            title=${this.t("m3d_rr_list")}
            aria-label=${this.t("m3d_rr_list")}
            @click=${() => this.fire("m3d-room-look", "list")}
          >
            ${ico("list")}
          </button>
          ${this.walk && !this.readOnly ? html`<button class="round" title=${this.t("walk_start")} aria-label=${this.t("walk_start")} @click=${() => this.fire("walk-here")}>${ico("walk")}</button>` : nothing}
          <button
            class="round"
            aria-label=${this.t("close")}
            @click=${() => this.fire("close")}
          >
            ${ico("close")}
          </button>
        </div>
      </header>
      ${
        !room.area_id && !shown.length
          ? html`<p class="note">${this.t("panel_no_area")}</p>`
          : !shown.length
            ? html`<p class="note">${this.t("panel_empty")}</p>`
            : nothing
      }
      <div class="tiles">
        ${media.map((st) => this.mediaTile(st))}
        ${lights.length ? this.allLightsTile(lights) : nothing}
        ${climates.map((st) => this.climateTile(st))}
        ${covers.length ? this.coversTile(covers) : nothing}
        ${cameras.map((st) => this.cameraTile(st))}
        ${switches.map((st) => this.switchTile(st))}
      </div>
      ${
        sensors.length || scenes.length
          ? html`<div class="chips">
              ${sensors.map(
                (st) =>
                  html`<button
                    class="chip"
                    @click=${() => openMoreInfo(this, st.entity_id)}
                  >
                    <span>${this.name(st.entity_id)}</span
                    ><b>${stateText(this.hass, st)}</b>
                  </button>`,
              )}
              ${scenes.map(
                (st) =>
                  html`<button
                    class="chip scene"
                    ?disabled=${this.readOnly || isUnavailable(st)}
                    @click=${() => this.call(kindOf(st.entity_id) === "scene" ? "scene" : "script", "turn_on", { entity_id: st.entity_id })}
                  >
                    ▶ ${this.name(st.entity_id)}
                  </button>`,
              )}
            </div>`
          : nothing
      }
      ${lights.length ? html`<div class="pills">${lights.map((st) => this.lightPill(st))}</div>` : nothing}
    </section>`;
  }

  /** The room seen from above in a disc: its outline, its furniture, lit in the colour of its lights. */
  private renderPlan(room: Room, lights: HassEntity[]) {
    const pts = room.points;
    if (pts.length < 3) return nothing;
    const xs = pts.map((p) => p[0]);
    const zs = pts.map((p) => p[1]);
    const [x0, x1, z0, z1] = [
      Math.min(...xs),
      Math.max(...xs),
      Math.min(...zs),
      Math.max(...zs),
    ];
    const span = Math.max(x1 - x0, z1 - z0) || 1;
    const k = 64 / span;
    const cx = (x0 + x1) / 2;
    const cz = (z0 + z1) / 2;
    const P = (p: Vec2) =>
      `${(50 + (p[0] - cx) * k).toFixed(1)},${(50 + (p[1] - cz) * k).toFixed(1)}`;
    const glows = lights
      .map((l) => lightGlow(l))
      .filter((g): g is NonNullable<typeof g> => !!g);
    const lit = glows.length
      ? `rgba(${rgb(glows[0].color)},${(0.25 + 0.4 * Math.max(...glows.map((g) => g.level))).toFixed(2)})`
      : "rgba(255,255,255,0.92)";
    const inside = (x: number, z: number) => {
      let c = false;
      for (let i = 0, j = pts.length - 1; i < pts.length; j = i++)
        if (
          pts[i][1] > z !== pts[j][1] > z &&
          x <
            ((pts[j][0] - pts[i][0]) * (z - pts[i][1])) /
              (pts[j][1] - pts[i][1]) +
              pts[i][0]
        )
          c = !c;
      return c;
    };
    const items = (this.floor?.furniture ?? []).filter(
      (f) => inside(f.x, f.z) && f.w * f.d < span * span * 0.6,
    );
    return html`<svg class="plan" viewBox="0 0 100 100" aria-hidden="true">
      <circle cx="50" cy="50" r="49" fill="#f2f4f7"></circle>
      <polygon
        points=${pts.map(P).join(" ")}
        fill=${lit}
        stroke="#9aa3ae"
        stroke-width="2.2"
        stroke-linejoin="round"
      ></polygon>
      ${items.map((f) => {
        const [x, z] = P([f.x, f.z]).split(",").map(Number);
        return svg`<rect x=${x - (f.w * k) / 2} y=${z - (f.d * k) / 2} width=${f.w * k} height=${f.d * k} rx="1.2" fill="#fff" stroke="#b7bec8" stroke-width="0.8" transform="rotate(${(-f.rotation * 180) / Math.PI} ${x} ${z})"></rect>`;
      })}
    </svg>`;
  }

  private tile(cls: string, body: TemplateResult, wide = false) {
    return html`<div class="tile ${cls} ${wide ? "wide" : ""}">${body}</div>`;
  }

  private mediaTile(st: HassEntity) {
    const a = st.attributes;
    const id = st.entity_id;
    const playing = st.state === "playing";
    const off = isUnavailable(st) || st.state === "off";
    const vol =
      this._drag?.id === id
        ? this._drag.level
        : typeof a.volume_level === "number"
          ? a.volume_level
          : 0;
    const title = [a.media_title, a.media_artist]
      .filter((x) => typeof x === "string" && x)
      .join(" · ");
    return this.tile(
      "media",
      html`<div class="t-head">
          <span class="t-name">${this.name(id)}</span
          >${title ? html`<span class="t-sub">${title}</span>` : nothing}
        </div>
        <div class="transport">
          <button
            aria-label="⏮"
            ?disabled=${off || this.readOnly}
            @click=${() => this.call("media_player", "media_previous_track", { entity_id: id })}
          >
            ${ico("prev", 16, true)}
          </button>
          <button
            class="big"
            aria-label=${playing ? "⏸" : "▶"}
            ?disabled=${isUnavailable(st) || this.readOnly}
            @click=${() => this.call("media_player", "media_play_pause", { entity_id: id })}
          >
            ${ico(playing ? "pause" : "play", 22, true)}
          </button>
          <button
            aria-label="⏭"
            ?disabled=${off || this.readOnly}
            @click=${() => this.call("media_player", "media_next_track", { entity_id: id })}
          >
            ${ico("next", 16, true)}
          </button>
        </div>
        <div
          class="bar blue"
          @pointerdown=${(e: PointerEvent) => this.down(e, st, (v) => this.call("media_player", "volume_set", { entity_id: id, volume_level: Math.round(v * 100) / 100 }))}
        >
          <span class="fill" style="width:${Math.round(vol * 100)}%"></span
          ><span class="bar-ico">${ico("vol", 16)}</span>
        </div>`,
    );
  }

  private allLightsTile(lights: HassEntity[]) {
    const on = lights.filter((l) => l.state === "on");
    const live = lights.filter((l) => !isUnavailable(l));
    const flip = () => {
      if (this.readOnly) return;
      if (on.length)
        this.call("light", "turn_off", {
          entity_id: on.map((l) => l.entity_id),
        });
      else
        this.call("light", "turn_on", {
          entity_id: live.map((l) => l.entity_id),
        });
    };
    return this.tile(
      "lights",
      html`<div class="t-head">
          <span class="t-name">${this.t("m3d_rr_all_lights")}</span>
          <span class="t-sub ${on.length ? "amber" : ""}"
            >${on.length ? this.t("m3d_rr_on", { n: on.length }) : this.t("m3d_rr_all_off")}</span
          >
        </div>
        <div class="power-row">
          <button
            class="power ${on.length ? "on" : ""}"
            aria-pressed=${on.length > 0}
            aria-label=${this.t("m3d_rr_all_lights")}
            ?disabled=${this.readOnly || !live.length}
            @click=${flip}
          >
            ${ico("power", 22)}
          </button>
        </div>`,
    );
  }

  private climateTile(st: HassEntity) {
    const a = st.attributes;
    const id = st.entity_id;
    const cur =
      typeof a.current_temperature === "number" ? a.current_temperature : null;
    const target = typeof a.temperature === "number" ? a.temperature : null;
    const step = (a.target_temp_step as number | undefined) ?? 0.5;
    const min = (a.min_temp as number | undefined) ?? 5;
    const max = (a.max_temp as number | undefined) ?? 30;
    const action = a.hvac_action as string | undefined;
    const heating = action === "heating" || (!action && st.state === "heat");
    const cooling = action === "cooling";
    const status = heating
      ? this.t("m3d_rr_heating")
      : cooling
        ? this.t("m3d_rr_cooling")
        : stateText(this.hass, st);
    const set = (v: number) =>
      this.call("climate", "set_temperature", {
        entity_id: id,
        temperature: Math.min(max, Math.max(min, Math.round(v / step) * step)),
      });
    const level = target === null ? 0 : (target - min) / (max - min || 1);
    return this.tile(
      `climate ${heating ? "heat" : cooling ? "cool" : ""}`,
      html`<div class="t-head row">
          <span
            ><span class="t-name">${this.name(id)}</span
            ><span class="t-sub state">${status}</span></span
          >
          ${cur !== null ? html`<b class="t-big">${formatNumber(this.hass, cur, 1)}°</b>` : nothing}
        </div>
        ${
          target !== null
            ? html`<div class="setpoint">
                <button
                  aria-label="−"
                  ?disabled=${this.readOnly}
                  @click=${() => set(target - step)}
                >
                  ${ico("minus", 16)}
                </button>
                <div class="bar ${cooling ? "blue" : "red"}">
                  <span
                    class="fill"
                    style="width:${Math.round(level * 100)}%"
                  ></span
                  ><span class="bar-ico"
                    >${ico("flame", 16)}
                    ${formatNumber(this.hass, target, 1)}°</span
                  >
                </div>
                <button
                  aria-label="+"
                  ?disabled=${this.readOnly}
                  @click=${() => set(target + step)}
                >
                  ${ico("plus", 16)}
                </button>
              </div>`
            : nothing
        }`,
    );
  }

  private coversTile(covers: HassEntity[]) {
    const open = covers.filter(
      (c) =>
        c.state === "open" ||
        c.state === "opening" ||
        (typeof c.attributes.current_position === "number" &&
          c.attributes.current_position > 0),
    );
    const ids = covers.filter((c) => !isUnavailable(c)).map((c) => c.entity_id);
    const go = (service: string) => {
      if (this.readOnly || !ids.every((id) => this.allowed(id))) return;
      this.call("cover", service, { entity_id: ids });
    };
    const label =
      covers.length === 1
        ? this.name(covers[0].entity_id)
        : this.t("m3d_rr_covers");
    return this.tile(
      "covers",
      html`<div class="t-head">
          <span class="t-name">${label}</span
          ><span class="t-sub"
            >${this.t("m3d_rr_open", { n: open.length, total: covers.length })}</span
          >
        </div>
        <div class="trio">
          <button
            aria-label="▲"
            ?disabled=${this.readOnly}
            @click=${() => go("open_cover")}
          >
            ${ico("up")}
          </button>
          <button
            aria-label="■"
            ?disabled=${this.readOnly}
            @click=${() => go("stop_cover")}
          >
            ${ico("stop", 14, true)}
          </button>
          <button
            aria-label="▼"
            ?disabled=${this.readOnly}
            @click=${() => go("close_cover")}
          >
            ${ico("down")}
          </button>
        </div>`,
    );
  }

  private cameraTile(st: HassEntity) {
    const picture = st.attributes.entity_picture as string | undefined;
    const src =
      picture && !isUnavailable(st)
        ? picture.startsWith("data:")
          ? picture
          : `${picture}${picture.includes("?") ? "&" : "?"}m3d=${this._tick}`
        : null;
    return html`<button
      class="tile camera"
      @click=${() => !this.readOnly && this.fire("camera-look", { entity: st.entity_id })}
      title=${this.t("camera_live")}
    >
      <span class="t-name">${this.name(st.entity_id)}</span>
      ${src ? html`<img src=${src} alt="" loading="lazy" />` : html`<span class="cam-off">${stateText(this.hass, st)}</span>`}
    </button>`;
  }

  private switchTile(st: HassEntity) {
    const on =
      st.state === "on" || st.state === "unlocked" || st.state === "open";
    return html`<button
      class="tile small ${on ? "on" : ""}"
      ?disabled=${isUnavailable(st)}
      aria-pressed=${on}
      @pointerdown=${(e: PointerEvent) => this.down(e, st, null)}
    >
      <span class="t-name">${this.name(st.entity_id)}</span
      ><span class="t-sub">${stateText(this.hass, st)}</span>
    </button>`;
  }

  private lightPill(st: HassEntity) {
    const id = st.entity_id;
    const a = st.attributes;
    const on = st.state === "on";
    const modes = (a.supported_color_modes as string[] | undefined) ?? [];
    const dimmable = modes.some((m) => m !== "onoff");
    const level =
      this._drag?.id === id
        ? this._drag.level
        : on
          ? typeof a.brightness === "number"
            ? a.brightness / 255
            : 1
          : 0;
    const glow = lightGlow(st);
    const colour = glow ? `rgb(${rgb(glow.color)})` : "#f5a524";
    return html`<div class="pill-wrap">
      <span class="pill-name">${this.name(id)}</span>
      <div
        class="pill ${on ? "on" : ""} ${isUnavailable(st) ? "na" : ""}"
        role="slider"
        aria-label=${this.name(id)}
        aria-valuenow=${Math.round(level * 100)}
        style="--c:${colour}"
        @pointerdown=${(e: PointerEvent) =>
          !isUnavailable(st) &&
          this.down(
            e,
            st,
            dimmable && !this.readOnly
              ? (v) =>
                  v < 0.02
                    ? this.call("light", "turn_off", { entity_id: id })
                    : this.call("light", "turn_on", {
                        entity_id: id,
                        brightness_pct: Math.max(1, Math.round(v * 100)),
                      })
              : null,
          )}
      >
        <span
          class="fill"
          style="width:${dimmable || !on ? Math.round(level * 100) : 100}%"
        ></span>
        <span class="knob">${ico(on ? "bulb" : "bulb", 18)}</span>
      </div>
    </div>`;
  }

  static styles = css`
    :host {
      display: block;
      color: #f2f4f7;
      font: 14px/1.3 var(--m3d-font, system-ui, sans-serif);
    }
    .rr {
      pointer-events: auto;
      background: linear-gradient(160deg, #3b3f45, #2a2d31 55%, #1f2125);
      border-radius: 22px;
      padding: 16px;
      box-shadow: 0 18px 50px rgba(0, 0, 0, 0.45);
      max-height: 100%;
      overflow: auto;
      box-sizing: border-box;
    }
    header {
      display: flex;
      gap: 14px;
      align-items: center;
      margin-bottom: 14px;
    }
    .plan {
      width: 96px;
      height: 96px;
      flex: none;
      filter: drop-shadow(0 4px 10px rgba(0, 0, 0, 0.35));
    }
    .who {
      flex: 1;
      min-width: 0;
    }
    h2 {
      margin: 0;
      font-size: 19px;
      font-weight: 600;
    }
    .temp {
      margin: 2px 0 0;
      font-size: 13px;
      color: #cfd4da;
    }
    .last {
      margin: 4px 0 0;
      font-size: 12.5px;
      color: #aab1ba;
    }
    .tools {
      display: flex;
      flex-direction: column;
      gap: 6px;
      align-self: flex-start;
    }
    button {
      font: inherit;
      color: inherit;
      cursor: pointer;
    }
    button:disabled {
      opacity: 0.45;
      cursor: default;
    }
    .round {
      width: 34px;
      height: 34px;
      border-radius: 50%;
      border: 0;
      background: rgba(255, 255, 255, 0.1);
      display: grid;
      place-items: center;
    }
    .note {
      color: #aab1ba;
      margin: 4px 2px 10px;
    }
    .tiles {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 10px;
    }
    .tile {
      background: rgba(18, 19, 21, 0.72);
      border: 0;
      border-radius: 16px;
      padding: 12px;
      display: flex;
      flex-direction: column;
      gap: 10px;
      text-align: left;
      min-height: 96px;
      box-sizing: border-box;
      min-width: 0;
    }
    .tile.small {
      min-height: 64px;
      gap: 4px;
      justify-content: center;
      touch-action: none;
    }
    .tile.small.on {
      background: rgba(245, 165, 36, 0.22);
    }
    .t-head {
      display: flex;
      flex-direction: column;
      gap: 2px;
      min-width: 0;
    }
    .t-head.row {
      flex-direction: row;
      justify-content: space-between;
      align-items: flex-start;
    }
    .t-head.row > span {
      display: flex;
      flex-direction: column;
      gap: 2px;
      min-width: 0;
    }
    .t-name {
      font-weight: 600;
      font-size: 13.5px;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .t-sub {
      font-size: 12px;
      color: #aab1ba;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .t-sub.amber {
      color: #f5a524;
    }
    .climate.heat .state {
      color: #ff5a4e;
    }
    .climate.cool .state {
      color: #4ea8ff;
    }
    .t-big {
      font-size: 22px;
      font-weight: 600;
    }
    .transport {
      display: flex;
      justify-content: center;
      align-items: center;
      gap: 14px;
    }
    .transport button {
      border: 0;
      background: none;
      display: grid;
      place-items: center;
      padding: 4px;
    }
    .transport .big {
      width: 44px;
      height: 44px;
      border-radius: 50%;
      background: rgba(255, 255, 255, 0.14);
    }
    .bar {
      position: relative;
      height: 40px;
      border-radius: 20px;
      overflow: hidden;
      background: rgba(255, 255, 255, 0.1);
      touch-action: none;
      flex: 1;
    }
    .bar .fill {
      position: absolute;
      inset: 0 auto 0 0;
      background: #3b82f6;
      transition: width 0.15s;
    }
    .bar.red {
      background: rgba(239, 68, 68, 0.28);
    }
    .bar.red .fill {
      background: #ef4444;
    }
    .bar-ico {
      position: absolute;
      left: 14px;
      top: 50%;
      transform: translateY(-50%);
      display: flex;
      gap: 6px;
      align-items: center;
      font-weight: 600;
    }
    .setpoint {
      display: flex;
      gap: 6px;
      align-items: center;
    }
    .setpoint > button,
    .trio button {
      width: 36px;
      height: 36px;
      border-radius: 50%;
      border: 0;
      background: rgba(255, 255, 255, 0.12);
      display: grid;
      place-items: center;
      flex: none;
    }
    .trio {
      display: flex;
      justify-content: space-around;
    }
    .power-row {
      display: flex;
      justify-content: flex-end;
      margin-top: auto;
    }
    .power {
      width: 52px;
      height: 52px;
      border-radius: 50%;
      border: 0;
      background: rgba(255, 255, 255, 0.12);
      display: grid;
      place-items: center;
    }
    .power.on {
      background: #f5a524;
      color: #1f2125;
      box-shadow: 0 0 18px rgba(245, 165, 36, 0.55);
    }
    .camera {
      padding: 10px;
      cursor: pointer;
    }
    .camera img,
    .cam-off {
      width: 100%;
      aspect-ratio: 16 / 10;
      object-fit: cover;
      border-radius: 10px;
      background: #000;
      display: grid;
      place-items: center;
      color: #aab1ba;
      font-size: 12px;
    }
    .chips {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
      margin-top: 12px;
    }
    .chip {
      border: 0;
      border-radius: 999px;
      background: rgba(255, 255, 255, 0.08);
      padding: 6px 10px;
      display: flex;
      gap: 6px;
      font-size: 12px;
    }
    .chip span {
      color: #aab1ba;
    }
    .chip.scene {
      background: rgba(59, 130, 246, 0.22);
    }
    .pills {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(118px, 1fr));
      gap: 10px 12px;
      margin-top: 14px;
    }
    .pill-wrap {
      display: flex;
      flex-direction: column;
      gap: 5px;
      min-width: 0;
    }
    .pill-name {
      font-size: 12.5px;
      color: #dfe3e8;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .pill {
      position: relative;
      height: 46px;
      border-radius: 23px;
      background: rgba(18, 19, 21, 0.8);
      overflow: hidden;
      touch-action: none;
      cursor: pointer;
    }
    .pill .fill {
      position: absolute;
      inset: 0 auto 0 0;
      background: color-mix(in srgb, var(--c) 55%, #8a5a12);
      transition: width 0.15s;
    }
    .pill .knob {
      position: absolute;
      left: 4px;
      top: 4px;
      width: 38px;
      height: 38px;
      border-radius: 50%;
      display: grid;
      place-items: center;
      background: rgba(255, 255, 255, 0.08);
      color: #cfd4da;
    }
    .pill.on .knob {
      background: var(--c);
      color: #1f2125;
    }
    .pill.na {
      opacity: 0.45;
      cursor: default;
    }
    .ro .pill,
    .ro .bar {
      cursor: default;
    }
  `;
}

if (!customElements.get("m3d-room-remote"))
  customElements.define("m3d-room-remote", M3dRoomRemote);
