// Maison 3D – a camera's live picture, opened by a tap on the camera in the house. Battery cameras (Eufy and the
// like) sleep: their live stream is started first (the device's "Start P2P Stream" button, else
// eufy_security.start_p2p_livestream), shown with Home Assistant's own player (a picture-entity card in live view, so HLS /
// WebRTC are handled by Home Assistant), and stopped again when the window closes or after a while (battery).

import { css, html, LitElement, nothing } from "lit";
import { keyed } from "lit/directives/keyed.js";
import { translate, type I18nKey } from "../i18n.ts";
import type { HomeAssistant } from "../types.ts";
import { siblings } from "../m3d-cameras.ts";

interface CardHelpers {
  createCardElement(
    config: Record<string, unknown>,
  ): HTMLElement & { hass?: HomeAssistant };
}

/** One call that starts or stops a live stream: a service of a domain, or a press of a button entity. */
export interface LiveCall {
  domain: string;
  service: string;
  data: Record<string, unknown>;
}

/**
 * How a camera's live stream is started and stopped: the "Start P2P Stream" / "Stop P2P Stream" buttons of its
 * device (what works by hand in Home Assistant), else the Eufy services, else nothing (it streams by itself).
 */
export function liveStarter(
  hass: HomeAssistant,
  id: string,
): { start: LiveCall; stop: LiveCall | null } | null {
  const own = siblings(hass, id).filter((e) => e.startsWith("button."));
  const label = (e: string) =>
    `${e} ${String(hass.states[e]?.attributes.friendly_name ?? "")}`;
  const startB = own.find((e) => /start.*(stream|live)/i.test(label(e)));
  const stopB = own.find((e) => /stop.*(stream|live)/i.test(label(e)));
  const press = (b: string): LiveCall => ({
    domain: "button",
    service: "press",
    data: { entity_id: b },
  });
  if (startB)
    return { start: press(startB), stop: stopB ? press(stopB) : null };
  const platform = (
    hass.entities as Record<string, { platform?: string }> | undefined
  )?.[id]?.platform;
  const eufy = (
    hass as unknown as { services?: Record<string, Record<string, unknown>> }
  ).services?.eufy_security;
  if (eufy && (platform === "eufy_security" || !platform)) {
    const call = (service: string): LiveCall => ({
      domain: "eufy_security",
      service,
      data: { entity_id: id },
    });
    if (eufy.start_p2p_livestream)
      return {
        start: call("start_p2p_livestream"),
        stop: eufy.stop_p2p_livestream ? call("stop_p2p_livestream") : null,
      };
    if (eufy.start_livestream)
      return {
        start: call("start_livestream"),
        stop: eufy.stop_livestream ? call("stop_livestream") : null,
      };
  }
  return null;
}

/**
 * Whether the camera really streams: it offers Home Assistant a stream (supported feature STREAM, bit 2 – an Eufy
 * camera offers it only while a live session runs) and its status sensor, when it has one, does not say otherwise.
 */
export function liveNow(hass: HomeAssistant, id: string): boolean {
  const st = hass.states[id];
  if (!st) return false;
  const stream =
    ((st.attributes.supported_features as number | undefined) ?? 0) & 2;
  return !!stream && streamingNow(hass, id) !== false;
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

/** Seconds after waking a camera before its player starts, when no status sensor tells that it streams. */
const READY_AFTER_S = 8;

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
  private started: { start: LiveCall; stop: LiveCall | null } | null = null;
  /** Whether the stream was there at the last update (the player is made again when it comes). */
  private wasLive = false;
  /** How many times the player was started again by hand (a new player each time). */
  private attempt = 0;

  /**
   * Whether the player may start: the camera streams, and – when Maison 3D woke it – its status sensor says so or a
   * few seconds have passed (a player started before the session is up falls back to still pictures for good).
   */
  private ready(): boolean {
    if (!this.hass || !this.entity || !liveNow(this.hass, this.entity))
      return false;
    if (!this.started) return true;
    return (
      streamingNow(this.hass, this.entity) === true ||
      this.waited >= READY_AFTER_S
    );
  }
  /** Seconds since the window opened (a stream that does not come is asked for once more, then explained). */
  private waited = 0;
  private retried = false;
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
      this.waited++;
      // a sleeping camera may miss the first call: ask once more
      if (
        this.started &&
        !this.retried &&
        this.waited === 15 &&
        !liveNow(this.hass, this.entity)
      ) {
        this.retried = true;
        this.run(this.started.start);
      }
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
    // the stream came: Home Assistant's player is made again, so it plays it rather than the last picture
    const live = this.ready();
    if (live && !this.wasLive) void this.makeCard(this.entity, true);
    this.wasLive = live;
  }

  private start(): void {
    const id = this.entity;
    this._left = this.secs;
    this.waited = 0;
    this.retried = false;
    const s = liveStarter(this.hass, id);
    this.started = s;
    if (s) this.run(s.start);
    // still pictures until the stream is up: a live player started too early stays on still pictures
    void this.makeCard(id, false);
  }

  private stop(): void {
    const s = this.started;
    this.started = null;
    if (s?.stop && this.hass) this.run(s.stop);
  }

  private run(c: LiveCall): void {
    void this.hass.callService(c.domain, c.service, c.data);
  }

  /** Home Assistant's own live player: a picture-entity card in live view (falls back to refreshed snapshots). */
  private async makeCard(id: string, live: boolean): Promise<void> {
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
        camera_view: live ? "live" : "auto",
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

  /** Start again: wake the camera once more and make a new player once it streams. */
  private retry(): void {
    this.attempt++;
    this.waited = 0;
    this.retried = false;
    this.wasLive = false;
    this._card = null;
    if (this.started) this.run(this.started.start);
    void this.makeCard(this.entity, false);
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
    const live = this.ready();
    const pic = st.attributes.entity_picture as string | undefined;
    const snap = pic
      ? pic.startsWith("data:")
        ? pic
        : `${pic}${pic.includes("?") ? "&" : "?"}m3d=${Math.floor(this._tick / 5)}`
      : null;
    const m = Math.floor(this._left / 60);
    const sec = String(this._left % 60).padStart(2, "0");
    // the live player of Home Assistant (defined once a picture card was made); the last picture until it streams
    const player = live && customElements.get("ha-camera-stream");
    const screen = player
      ? keyed(
          `${this.entity}:${st.attributes.supported_features}:${this.attempt}`,
          html`<ha-camera-stream
            .hass=${this.hass}
            .stateObj=${st}
            muted
            controls
            allow-exoplayer
          ></ha-camera-stream>`,
        )
      : (this._card ??
        (snap ? html`<img src=${snap} alt=${name} />` : nothing));
    return html`<div class="live" role="dialog" aria-label=${name}>
      <header>
        <span class="dot ${live ? "on" : ""}"></span>
        <b>${name}</b>
        <span class="state"
          >${live ? this.t("m3d_live_on") : `${this.t("m3d_live_waking")} ${this.waited}s`}</span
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
        ${screen}
        ${!live ? html`<span class="badge">${this.t("m3d_live_last")}</span>` : nothing}
      </div>
      ${!live && this.waited >= 30 ? html`<p class="help">${this.t(this.started ? "m3d_live_help_eufy" : "m3d_live_help")}</p>` : nothing}
      <footer>
        <button
          title=${this.t("m3d_live_retry_hint")}
          @click=${() => this.retry()}
        >
          ↻ ${this.t("m3d_live_retry")}
        </button>
        ${this.secs > 0 ? html`<span class="left">⏱ ${m}:${sec}</span><button @click=${() => (this._left += this.secs)}>${this.t("m3d_live_more")}</button>` : nothing}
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
    .screen {
      position: relative;
    }
    .badge {
      position: absolute;
      left: 10px;
      top: 10px;
      width: auto !important;
      background: rgba(0, 0, 0, 0.65);
      color: #fff;
      font-size: 12px;
      padding: 4px 8px;
      border-radius: 999px;
    }
    .help {
      margin: 0;
      padding: 8px 12px 0;
      font-size: 12.5px;
      color: #fbbf24;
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
