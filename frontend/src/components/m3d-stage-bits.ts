// Maison 3D – small things on the 3D stage: the camera medallion (a round live picture that pops up when a camera
// sees someone or the doorbell rings) and who is at home (round faces in a corner).

import { css, html, LitElement, nothing } from "lit";
import { translate, type I18nKey } from "../i18n.ts";
import { detectorsOf, eventImageOf, pictureOf, placedCameras, type DetectKind } from "../m3d-cameras.ts";
import type { Building } from "../model.ts";
import type { HomeAssistant } from "../types.ts";

/** What a detection is called and shown with. */
export const DETECT_ICON: Record<DetectKind, string> = {
  person: "🧍",
  vehicle: "🚗",
  animal: "🐾",
  motion: "〰",
  sound: "🔊",
  ring: "🔔",
};

/** Kinds that pop the medallion up (motion and sound only when asked). */
const POPS = new Set<DetectKind>(["person", "vehicle", "animal", "ring"]);

export interface CamEvent {
  camera: string;
  kind: DetectKind;
  at: number;
}

/**
 * The newest detection of the placed cameras that started within `keepMs` (or is still on), or null.
 * `withMotion` also counts plain motion.
 */
export function latestCamEvent(
  hass: HomeAssistant,
  b: Building | null,
  keepMs: number,
  now = Date.now(),
  withMotion = false,
): CamEvent | null {
  let best: CamEvent | null = null;
  for (const { p } of placedCameras(b)) {
    for (const d of detectorsOf(hass, p)) {
      if (!POPS.has(d.kind) && !(withMotion && d.kind === "motion")) continue;
      const st = hass.states[d.id];
      if (!st) continue;
      const at = Date.parse(st.last_changed ?? "");
      if (!Number.isFinite(at)) continue;
      const on = st.state === "on";
      // a doorbell is often an event entity or a sensor that is "on" only for a moment: its last change counts
      const fresh = on || (d.kind === "ring" && now - at < keepMs);
      if (
        !fresh ||
        (!on && now - at > keepMs) ||
        (on && now - at > keepMs * 20)
      )
        continue;
      if (!best || at > best.at)
        best = { camera: p.entity_id, kind: d.kind, at };
    }
  }
  return best;
}

export class M3dCamBubble extends LitElement {
  static properties = {
    hass: { attribute: false },
    building: { attribute: false },
    _event: { state: true },
    _tick: { state: true },
  };
  declare hass: HomeAssistant;
  declare building: Building | null;
  declare private _event: CamEvent | null;
  declare private _tick: number;
  /** The event the person closed: it stays closed. */
  private closed = "";
  private timer?: ReturnType<typeof setInterval>;

  constructor() {
    super();
    this.building = null;
    this._event = null;
    this._tick = 0;
  }

  connectedCallback(): void {
    super.connectedCallback();
    this.timer = setInterval(() => {
      if (document.hidden) return;
      this.check();
      if (this._event) this._tick++;
    }, 1000);
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    clearInterval(this.timer);
  }

  private get keepMs(): number {
    return Math.max(10, this.building?.settings.m3d_bubble_secs ?? 30) * 1000;
  }

  private check(): void {
    if (!this.hass) return;
    const e = latestCamEvent(
      this.hass,
      this.building,
      this.keepMs,
      Date.now(),
      !!this.building?.settings.m3d_bubble_motion,
    );
    const key = e ? `${e.camera}|${e.at}` : "";
    const next = e && key !== this.closed ? e : null;
    if (next?.camera !== this._event?.camera || next?.at !== this._event?.at)
      this._event = next;
  }

  protected willUpdate(changed: Map<string, unknown>): void {
    if (changed.has("hass")) this.check();
  }

  protected render() {
    const e = this._event;
    if (!e || !this.hass) return nothing;
    const st = this.hass.states[e.camera];
    // a battery camera sleeps: the picture of its event (an image entity of its device) comes first, else its snapshot
    const p = placedCameras(this.building).find((c) => c.p.entity_id === e.camera)?.p;
    const img = p ? eventImageOf(this.hass, p) : null;
    const src = pictureOf(this.hass, img, this._tick) ?? pictureOf(this.hass, e.camera, this._tick) ?? "";
    const name = String(
      st?.attributes.friendly_name ?? e.camera.replace("camera.", ""),
    );
    const time = new Date(e.at).toLocaleTimeString(this.hass.language, {
      hour: "2-digit",
      minute: "2-digit",
    });
    return html`<div class="bubble" role="status">
      <button
        class="disc"
        title=${translate(this.hass, "m3d_look_through")}
        @click=${() => this.dispatchEvent(new CustomEvent("m3d-cam-look", { detail: { entity: e.camera }, bubbles: true, composed: true }))}
      >
        ${src ? html`<img src=${src} alt=${name} />` : html`<span class="none">📷</span>`}
      </button>
      <span class="tag"
        >${DETECT_ICON[e.kind]}
        ${translate(this.hass, `m3d_det_${e.kind}` as I18nKey)} · ${time}</span
      >
      <button
        class="x"
        aria-label=${translate(this.hass, "close")}
        @click=${() => {
          this.closed = `${e.camera}|${e.at}`;
          this._event = null;
        }}
      >
        ×
      </button>
    </div>`;
  }

  static styles = css`
    :host {
      display: block;
      pointer-events: none;
    }
    .bubble {
      position: relative;
      width: var(--m3d-bubble-size, 136px);
      pointer-events: auto;
      animation: pop 0.35s ease-out;
    }
    @keyframes pop {
      from {
        transform: scale(0.6);
        opacity: 0;
      }
    }
    .disc {
      display: block;
      width: var(--m3d-bubble-size, 136px);
      height: var(--m3d-bubble-size, 136px);
      border-radius: 50%;
      border: 4px solid #fff;
      padding: 0;
      overflow: hidden;
      background: #1f2125;
      box-shadow: 0 10px 28px rgba(0, 0, 0, 0.35);
      cursor: pointer;
    }
    .disc img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
    .none {
      font-size: 34px;
    }
    .tag {
      position: absolute;
      left: 50%;
      bottom: -10px;
      transform: translateX(-50%);
      white-space: nowrap;
      background: #fff;
      color: #1f2937;
      font:
        600 12px/1 system-ui,
        sans-serif;
      padding: 6px 10px;
      border-radius: 999px;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
    }
    .x {
      position: absolute;
      top: 2px;
      right: 2px;
      width: 26px;
      height: 26px;
      border-radius: 50%;
      border: 0;
      background: rgba(255, 255, 255, 0.92);
      color: #1f2937;
      font-size: 16px;
      line-height: 1;
      cursor: pointer;
      box-shadow: 0 2px 6px rgba(0, 0, 0, 0.2);
    }
  `;
}

/** The people of Home Assistant (person.*) who are at home, with their picture. */
export function peopleHome(
  hass: HomeAssistant,
): { id: string; name: string; picture: string | null }[] {
  return Object.values(hass.states)
    .filter((st) => st.entity_id.startsWith("person.") && st.state === "home")
    .map((st) => ({
      id: st.entity_id,
      name: String(st.attributes.friendly_name ?? st.entity_id.slice(7)),
      picture: (st.attributes.entity_picture as string | undefined) ?? null,
    }))
    .sort((a, b) => a.name.localeCompare(b.name));
}

export class M3dPeople extends LitElement {
  static properties = { hass: { attribute: false } };
  declare hass: HomeAssistant;

  protected render() {
    if (!this.hass) return nothing;
    const home = peopleHome(this.hass);
    if (!home.length) return nothing;
    const initials = (n: string) =>
      n
        .split(/\s+/)
        .map((w) => w[0])
        .join("")
        .slice(0, 2)
        .toUpperCase();
    return html`<div
      class="people"
      aria-label=${translate(this.hass, "m3d_people_home")}
    >
      ${home.map(
        (p) =>
          html`<button
            class="face"
            title=${`${p.name} · ${translate(this.hass, "m3d_people_home")}`}
            @click=${() => this.dispatchEvent(new CustomEvent("hass-more-info", { detail: { entityId: p.id }, bubbles: true, composed: true }))}
          >
            ${p.picture ? html`<img src=${p.picture} alt=${p.name} />` : html`<span>${initials(p.name)}</span>`}
          </button>`,
      )}
    </div>`;
  }

  static styles = css`
    :host {
      display: block;
    }
    .people {
      display: flex;
      flex-direction: column-reverse;
      gap: 0;
    }
    .face {
      width: 40px;
      height: 40px;
      border-radius: 50%;
      border: 3px solid #fff;
      padding: 0;
      margin-top: -8px;
      overflow: hidden;
      background: #3b82f6;
      color: #fff;
      font:
        700 13px system-ui,
        sans-serif;
      box-shadow: 0 3px 10px rgba(0, 0, 0, 0.25);
      cursor: pointer;
      display: grid;
      place-items: center;
    }
    .face img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
  `;
}

if (!customElements.get("m3d-cam-bubble"))
  customElements.define("m3d-cam-bubble", M3dCamBubble);
if (!customElements.get("m3d-people"))
  customElements.define("m3d-people", M3dPeople);
