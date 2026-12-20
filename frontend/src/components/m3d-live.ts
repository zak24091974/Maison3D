// Maison 3D – a camera's live picture, opened by a tap on the camera in the house. Battery cameras (Eufy and the
// like) sleep: their live stream is started first (eufy_security.start_p2p_livestream, or camera.turn_on for other
// cameras that need waking), shown with Home Assistant's own player (a picture-entity card in live view, so HLS /
// WebRTC are handled by Home Assistant), and stopped again when the window closes or after a while (battery).

import { css, html, LitElement, nothing } from "lit";
import { translate, type I18nKey } from "../i18n.ts";
import type { HomeAssistant } from "../types.ts";

interface CardHelpers {
  createCardElement(
    config: Record<string, unknown>,
  ): HTMLElement & { hass?: HomeAssistant };
}

/** How a camera's live stream is woken: an Eufy service, or nothing (the camera streams by itself). */
export function liveStarter(
  hass: HomeAssistant,
  id: string,
): { domain: string; start: string; stop: string } | null {
  const platform = (
    hass.entities as Record<string, { platform?: string }> | undefined
  )?.[id]?.platform;
  const eufy = (
    hass as unknown as { services?: Record<string, Record<string, unknown>> }
  ).services?.eufy_security;
  if (eufy && (platform === "eufy_security" || !platform)) {
    if (eufy.start_p2p_livestream && eufy.stop_p2p_livestream)
      return {
        domain: "eufy_security",
        start: "start_p2p_livestream",
        stop: "stop_p2p_livestream",
      };
    if (eufy.start_livestream && eufy.stop_livestream)
      return {
        domain: "eufy_security",
        start: "start_livestream",
        stop: "stop_livestream",
      };
  }
  return null;
}

/** "Streaming" from the camera's own status sensor (Eufy: sensor.<cam>_stream_status / binary_sensor.<cam>_streaming…). */
export function streamingNow(hass: HomeAssistant, id: string): boolean | null {
  const obj = id.slice(id.indexOf(".") + 1);
  const status = hass.states[`sensor.${obj}_stream_status`];
  if (status) return /streaming/i.test(status.state);
  const bin =
    hass.states[`binary_sensor.${obj}_streaming_sensor`] ??
    hass.states[`binary_sensor.${obj}_streaming`];
  if (bin) return bin.state === "on" || bin.state === "True";
  return null;
}

export class M3dLive extends LitElement {
  static properties = {
    hass: { attribute: false },
    entity: { type: String },
    secs: { type: Number },
    _left: { state: true },
    _card: { state: true },
    _tick: { state: true },
  };
  declare hass: HomeAssistant;
  declare entity: string;
  /** How long the stream runs before it stops by itself (battery); 0 = until closed. */
  declare secs: number;
  declare private _left: number;
  declare private _card: (HTMLElement & { hass?: HomeAssistant }) | null;
  declare private _tick: number;
  private started: { domain: string; stop: string; entity: string } | null =
    null;
  private timer?: ReturnType<typeof setInterval>;

  constructor() {
    super();
    this.entity = "";
    this.secs = 120;
    this._left = 0;
    this._card = null;
    this._tick = 0;
  }

  private t(key: I18nKey, vars?: Record<string, string | number>): string {
    return translate(this.hass, key, vars);
  }

  connectedCallback(): void {
    super.connectedCallback();
    this.timer = setInterval(() => {
      this._tick++;
      if (this.secs > 0 && this._left > 0 && --this._left === 0) this.close();
    }, 1000);
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    clearInterval(this.timer);
    this.stop();
  }

  protected willUpdate(changed: Map<string, unknown>): void {
    if (changed.has("entity") && this.entity) {
      this.stop();
      this._card = null;
      this.start();
    }
    if (this._card && changed.has("hass")) this._card.hass = this.hass;
  }

  private start(): void {
    const id = this.entity;
    this._left = this.secs;
    const s = liveStarter(this.hass, id);
    if (s) {
      void this.hass.callService(s.domain, s.start, { entity_id: id });
      this.started = { domain: s.domain, stop: s.stop, entity: id };
    }
    void this.makeCard(id);
  }

  private stop(): void {
    const s = this.started;
    this.started = null;
    if (s && this.hass)
      void this.hass.callService(s.domain, s.stop, { entity_id: s.entity });
  }

  /** Home Assistant's own live player: a picture-entity card in live view (falls back to refreshed snapshots). */
  private async makeCard(id: string): Promise<void> {
    const load = (
      window as unknown as { loadCardHelpers?: () => Promise<CardHelpers> }
    ).loadCardHelpers;
    if (!load) return;
    try {
      const helpers = await load();
      if (id !== this.entity) return;
      const card = helpers.createCardElement({
        type: "picture-entity",
        entity: id,
        camera_view: "live",
        show_name: false,
        show_state: false,
        tap_action: { action: "none" },
      });
      card.hass = this.hass;
      this._card = card;
    } catch {
      this._card = null;
    }
  }

  private close(): void {
    this.stop();
    this.dispatchEvent(
      new CustomEvent("close", { bubbles: true, composed: true }),
    );
  }

  protected render() {
    const st = this.hass?.states[this.entity];
    if (!st) return nothing;
    const name = String(st.attributes.friendly_name ?? this.entity);
    const streaming = streamingNow(this.hass, this.entity);
    const pic = st.attributes.entity_picture as string | undefined;
    const snap = pic
      ? pic.startsWith("data:")
        ? pic
        : `${pic}${pic.includes("?") ? "&" : "?"}m3d=${Math.floor(this._tick / 2)}`
      : null;
    const m = Math.floor(this._left / 60);
    const s = String(this._left % 60).padStart(2, "0");
    return html`<div class="live" role="dialog" aria-label=${name}>
      <header>
        <span class="dot ${streaming ? "on" : ""}"></span>
        <b>${name}</b>
        <span class="state"
          >${streaming === false ? this.t("m3d_live_waking") : this.t("m3d_live_on")}</span
        >
        <button
          class="x"
          aria-label=${this.t("close")}
          @click=${() => this.close()}
        >
          ×
        </button>
      </header>
      <div class="screen">
        ${this._card ?? (snap ? html`<img src=${snap} alt=${name} />` : html`<p>${this.t("m3d_live_waking")}</p>`)}
      </div>
      <footer>
        ${this.secs > 0 ? html`<span class="left">⏱ ${m}:${s}</span><button @click=${() => (this._left += this.secs)}>${this.t("m3d_live_more")}</button>` : nothing}
        <button
          @click=${() => this.dispatchEvent(new CustomEvent("m3d-cam-look", { detail: { entity: this.entity }, bubbles: true, composed: true }))}
        >
          🎥 ${this.t("m3d_look_through")}
        </button>
        <button
          @click=${() => this.dispatchEvent(new CustomEvent("hass-more-info", { detail: { entityId: this.entity }, bubbles: true, composed: true }))}
        >
          ${this.t("details")}
        </button>
      </footer>
    </div>`;
  }

  static styles = css`
    :host {
      display: block;
    }
    .live {
      width: min(640px, 92vw);
      background: #15171a;
      color: #f2f4f7;
      border-radius: 18px;
      overflow: hidden;
      box-shadow: 0 20px 60px rgba(0, 0, 0, 0.55);
      font: 14px/1.3 var(--m3d-font, system-ui, sans-serif);
    }
    header,
    footer {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 10px 12px;
    }
    header b {
      flex: 1;
      min-width: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .dot {
      width: 10px;
      height: 10px;
      border-radius: 50%;
      background: #6b7280;
    }
    .dot.on {
      background: #ef4444;
      box-shadow: 0 0 8px #ef4444;
    }
    .state {
      font-size: 12px;
      color: #aab1ba;
    }
    .screen {
      background: #000;
      aspect-ratio: 16 / 9;
      display: grid;
      place-items: center;
      overflow: hidden;
    }
    .screen > * {
      width: 100%;
    }
    .screen img {
      height: 100%;
      object-fit: contain;
    }
    .screen p {
      color: #aab1ba;
    }
    footer {
      flex-wrap: wrap;
    }
    .left {
      font-size: 12px;
      color: #aab1ba;
      margin-right: auto;
    }
    button {
      font: inherit;
      color: inherit;
      border: 0;
      border-radius: 999px;
      background: rgba(255, 255, 255, 0.12);
      padding: 7px 12px;
      cursor: pointer;
    }
    .x {
      width: 30px;
      height: 30px;
      padding: 0;
      font-size: 18px;
    }
  `;
}

if (!customElements.get("m3d-live")) customElements.define("m3d-live", M3dLive);
