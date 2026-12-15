// Maison 3D – the bar of our own time travel: range, play / pause, speed, a slider with marks where something
// happened, the moment shown and the way back to now. It loads the history itself and hands the read-only hass of
// each moment to its host ("m3d-tt-hass"); "m3d-tt-close" ends it.

import { css, html, LitElement } from "lit";
import { translate, type I18nKey } from "../i18n.ts";
import type { Building } from "../model.ts";
import { cameraOfDetector, eventImageOf, pictureOf } from "../m3d-cameras.ts";
import type { HomeAssistant } from "../types.ts";
import {
  EVENT_MARKS,
  entitiesOfBuilding,
  hassAt,
  loadHistory,
  marksOf,
  nextMark,
  TT_RANGES,
  type TTHistory,
  type TTMark,
  type TTRange,
} from "../m3d-timetravel.ts";

const SPEEDS = [60, 360, 1800, 7200];
const TICK_MS = 200;
const MARK_COLOURS: Record<TTMark["kind"], string> = {
  open: "#cc5446",
  motion: "#e0a030",
  light: "#ffd75e",
  alarm: "#ff3b3b",
  person: "#3b82f6",
  vehicle: "#3b82f6",
  animal: "#3b82f6",
  ring: "#3b82f6",
};
const MARK_ICONS: Partial<Record<TTMark["kind"], string>> = { person: "🧍", vehicle: "🚗", animal: "🐾", ring: "🔔" };

export class M3dTimebar extends LitElement {
  static properties = {
    live: { attribute: false },
    building: { attribute: false },
    _range: { state: true },
    _t: { state: true },
    _playing: { state: true },
    _speed: { state: true },
    _loading: { state: true },
    _error: { state: true },
    _shot: { state: true },
  };
  /** The picture of a camera event clicked on the bar (or a note when none was kept for that moment). */
  declare private _shot: { src: string | null; label: string } | null;

  declare live: HomeAssistant | null;
  declare building: Building | null;
  declare private _range: TTRange;
  declare private _t: number;
  declare private _playing: boolean;
  declare private _speed: number;
  declare private _loading: boolean;
  declare private _error: string | null;
  private hist: TTHistory = new Map();
  private marks: TTMark[] = [];
  private start = 0;
  private end = 0;
  private timer: ReturnType<typeof setInterval> | undefined;
  private loadId = 0;

  constructor() {
    super();
    this.live = null;
    this.building = null;
    this._range = "24h";
    this._shot = null;
    this._t = Date.now();
    this._playing = false;
    this._speed = 360;
    this._loading = false;
    this._error = null;
  }

  connectedCallback(): void {
    super.connectedCallback();
    void this.load();
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    clearInterval(this.timer);
    this.timer = undefined;
  }

  private t(key: string, vars?: Record<string, string | number>): string {
    return translate(this.live ?? undefined, key as I18nKey, vars);
  }

  private async load(): Promise<void> {
    const hass = this.live;
    const b = this.building;
    if (!hass || !b) return;
    const id = ++this.loadId;
    this._loading = true;
    this._error = null;
    this.pause();
    this.end = Date.now();
    this.start = this.end - TT_RANGES[this._range];
    try {
      const hist = await loadHistory(
        hass,
        entitiesOfBuilding(b, hass),
        this.start,
        this.end,
      );
      if (id !== this.loadId) return;
      this.hist = hist;
      this.marks = marksOf(hist, this.start, this.end);
      this._loading = false;
      // starts at the beginning, playing: the day rolls by
      this.seek(this.start);
      this.play();
    } catch (err) {
      if (id !== this.loadId) return;
      this._loading = false;
      this._error = String((err as { message?: string })?.message ?? err);
    }
  }

  private seek(t: number): void {
    this._t = Math.min(this.end, Math.max(this.start, t));
    if (this.live)
      this.dispatchEvent(
        new CustomEvent("m3d-tt-hass", {
          detail: hassAt(this.live, this.hist, this._t),
          bubbles: true,
          composed: true,
        }),
      );
  }

  private play(): void {
    if (this._t >= this.end - 1000) this.seek(this.start);
    this._playing = true;
    clearInterval(this.timer);
    this.timer = setInterval(() => {
      const next = this._t + this._speed * TICK_MS;
      this.seek(next);
      if (next >= this.end) this.pause();
    }, TICK_MS);
  }

  private pause(): void {
    this._playing = false;
    clearInterval(this.timer);
    this.timer = undefined;
  }

  private close(): void {
    this.pause();
    this.dispatchEvent(
      new CustomEvent("m3d-tt-close", { bubbles: true, composed: true }),
    );
  }

  private jump(dir: 1 | -1): void {
    const m = nextMark(this.marks, this._t, dir);
    if (!m) return;
    this.pause();
    this.seek(m.t - 2000);
  }

  private label(t: number): string {
    const lang = this.live?.language ?? "fr";
    const tz = this.live?.config?.time_zone;
    const opts: Intl.DateTimeFormatOptions = {
      weekday: "short",
      day: "2-digit",
      month: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      ...(tz ? { timeZone: tz } : {}),
    };
    try {
      return new Date(t).toLocaleString(lang, opts);
    } catch {
      return new Date(t).toLocaleString();
    }
  }

  /** The camera's event picture for a mark: Home Assistant keeps only the last one, so it shows when it is that one. */
  private showShot(m: TTMark): void {
    const hass = this.live;
    if (!hass) return;
    const cam = cameraOfDetector(hass, this.building, m.entity);
    const img = cam ? eventImageOf(hass, cam) : null;
    const st = img ? hass.states[img] : undefined;
    const at = st ? (Date.parse(st.state) || Date.parse(st.last_changed ?? "")) : NaN;
    const near = Number.isFinite(at) && Math.abs(at - m.t) < 5 * 60_000;
    const name = cam ? String(hass.states[cam.entity_id]?.attributes.friendly_name ?? cam.entity_id) : m.entity;
    this._shot = { src: near ? pictureOf(hass, img) : null, label: `${name} · ${this.label(m.t)}` };
  }

  protected render() {
    const span = Math.max(1, this.end - this.start);
    const pos = (t: number) =>
      `${(((t - this.start) / span) * 100).toFixed(3)}%`;
    return html`${this._shot
        ? html`<div class="shot">
            ${this._shot.src ? html`<img src=${this._shot.src} alt="" />` : html`<p>${this.t("m3d_tt_no_shot")}</p>`}
            <span>${this._shot.label}</span>
            <button aria-label="×" @click=${() => (this._shot = null)}>×</button>
          </div>`
        : ""}<div class="bar">
      <b class="title">⏪ ${this.t("m3d_tt_title")}</b>
      <select
        .value=${this._range}
        @change=${(e: Event) => {
          this._range = (e.target as HTMLSelectElement).value as TTRange;
          void this.load();
        }}
      >
        ${(["6h", "24h", "7d"] as const).map((r) => html`<option value=${r} ?selected=${r === this._range}>${this.t(`m3d_tt_range_${r}`)}</option>`)}
      </select>
      ${
        this._loading
          ? html`<span class="note">${this.t("m3d_tt_loading")}</span>`
          : this._error
            ? html`<span class="note err"
                >${this.t("m3d_tt_error")} ${this._error}</span
              >`
            : html`<button
                  title=${this.t("m3d_tt_prev")}
                  @click=${() => this.jump(-1)}
                >
                  ⏮
                </button>
                <button
                  class="play"
                  @click=${() => (this._playing ? this.pause() : this.play())}
                >
                  ${this._playing ? "⏸" : "▶"}
                </button>
                <button
                  title=${this.t("m3d_tt_next")}
                  @click=${() => this.jump(1)}
                >
                  ⏭
                </button>
                <select
                  title=${this.t("m3d_tt_speed")}
                  @change=${(e: Event) => (this._speed = Number((e.target as HTMLSelectElement).value))}
                >
                  ${SPEEDS.map((s) => html`<option value=${s} ?selected=${s === this._speed}>×${s}</option>`)}
                </select>
                <div class="track">
                  <div class="marks">
                    ${this.marks.map((m) => html`<i style="left:${pos(m.t)};background:${MARK_COLOURS[m.kind]}" title=${`${this.label(m.t)} · ${m.entity}`}></i>`)}
                  </div>
                  <div class="events">
                    ${this.marks
                      .filter((m) => EVENT_MARKS.has(m.kind))
                      .map(
                        (m) =>
                          html`<button
                            style="left:${pos(m.t)}"
                            title=${`${this.label(m.t)} · ${m.entity}`}
                            @click=${() => {
                              this.pause();
                              this.seek(m.t - 2000);
                              this.showShot(m);
                            }}
                          >
                            ${MARK_ICONS[m.kind]}
                          </button>`,
                      )}
                  </div>
                  <input
                    type="range"
                    min=${this.start}
                    max=${this.end}
                    step="1000"
                    .value=${String(this._t)}
                    @input=${(e: Event) => {
                      this.pause();
                      this.seek(Number((e.target as HTMLInputElement).value));
                    }}
                  />
                </div>
                <span class="when">${this.label(this._t)}</span>`
      }
      <span class="ro">${this.t("m3d_tt_readonly")}</span>
      <button class="now" @click=${() => this.close()}>
        ${this.t("m3d_tt_now")}
      </button>
    </div>`;
  }

  static styles = css`
    :host {
      display: block;
      position: relative;
      pointer-events: auto;
    }
    .bar {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 8px;
      padding: 8px 12px;
      border-radius: 16px;
      background: rgba(8, 14, 24, 0.92);
      border: 1px solid rgba(255, 196, 80, 0.55);
      box-shadow: 0 8px 28px rgba(0, 0, 0, 0.45);
      color: #fff;
      font:
        14px/1.2 system-ui,
        sans-serif;
    }
    .title {
      white-space: nowrap;
      color: #ffc450;
    }
    button,
    select {
      border: 0;
      border-radius: 10px;
      padding: 6px 10px;
      background: rgba(255, 255, 255, 0.12);
      color: #fff;
      font: inherit;
      cursor: pointer;
    }
    select option {
      color: #000;
    }
    .play {
      min-width: 40px;
      background: #ffc450;
      color: #1a1200;
    }
    .now {
      background: #36d6ff;
      color: #00222c;
      font-weight: 600;
    }
    .track {
      position: relative;
      flex: 1 1 220px;
      min-width: 160px;
      height: 28px;
    }
    .marks {
      position: absolute;
      left: 8px;
      right: 8px;
      top: 0;
      bottom: 0;
      pointer-events: none;
    }
    .shot {
      position: absolute;
      bottom: calc(100% + 34px);
      left: 50%;
      transform: translateX(-50%);
      width: min(320px, 80vw);
      background: #1f2125;
      color: #f2f4f7;
      border: 3px solid #fff;
      border-radius: 16px;
      overflow: hidden;
      box-shadow: 0 12px 30px rgba(0, 0, 0, 0.4);
      font-size: 12px;
    }
    .shot img {
      display: block;
      width: 100%;
      aspect-ratio: 16 / 10;
      object-fit: cover;
    }
    .shot p {
      margin: 0;
      padding: 18px 12px;
      text-align: center;
      color: #aab1ba;
    }
    .shot span {
      display: block;
      padding: 6px 10px;
    }
    .shot button {
      position: absolute;
      top: 6px;
      right: 6px;
      width: 24px;
      height: 24px;
      border-radius: 50%;
      border: 0;
      background: rgba(255, 255, 255, 0.9);
      cursor: pointer;
    }
    .events {
      position: absolute;
      left: 8px;
      right: 8px;
      bottom: calc(100% + 2px);
      height: 0;
    }
    .events button {
      position: absolute;
      bottom: 0;
      transform: translateX(-50%);
      border: 2px solid #fff;
      background: #3b82f6;
      border-radius: 8px;
      padding: 1px 5px;
      font-size: 13px;
      line-height: 1.2;
      cursor: pointer;
      box-shadow: 0 2px 6px rgba(0, 0, 0, 0.3);
    }
    .marks i {
      position: absolute;
      top: 3px;
      width: 2px;
      height: 7px;
      border-radius: 1px;
      opacity: 0.9;
    }
    input[type="range"] {
      position: absolute;
      inset: 8px 0 0 0;
      width: 100%;
      accent-color: #ffc450;
    }
    .when {
      min-width: 130px;
      font-variant-numeric: tabular-nums;
      font-weight: 600;
    }
    .note {
      opacity: 0.8;
    }
    .err {
      color: #ff8a80;
    }
    .ro {
      font-size: 11px;
      opacity: 0.6;
    }
  `;
}

if (!customElements.get("m3d-timebar"))
  customElements.define("m3d-timebar", M3dTimebar);
