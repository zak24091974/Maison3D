// Maison 3D – the parchment card: the house drawn in ink on an old sheet of paper, on a dashboard of its own.
//   type: custom:maison3d-parchment-card
//   plan: main            # which floor plan (optional)
//   floor: Rez-de-chaussée # the floor shown first (optional)
//   actions: [script.bonne_nuit, scene.cinema]
//   seal: true            # break the wax seal first
//   people: [person.zak]  # who is listed (optional)
//   qibla: true           # an arrow towards the Kaaba on the compass rose (optional)
// The drawing itself lives in its own bundle (parchment/), loaded with the first card.

import { html, LitElement, nothing } from "lit";
import { fetchBuilding, subscribeBuilding } from "./api.ts";
import { loadParchment } from "./load-parchment.ts";
import { translate } from "./i18n.ts";
import type { Building } from "./model.ts";
import type { HomeAssistant } from "./types.ts";

interface ParchmentCardConfig {
  type: string;
  plan?: string;
  floor?: string;
  actions?: string[];
  seal?: boolean;
  people?: string[];
  title?: string;
  qibla?: boolean;
}

export class Maison3dParchmentCard extends LitElement {
  static properties = {
    hass: { attribute: false },
    _config: { state: true },
    _building: { state: true },
    _ready: { state: true },
    _error: { state: true },
  };
  declare hass: HomeAssistant;
  declare private _config: ParchmentCardConfig;
  declare private _building: Building | null;
  declare private _ready: boolean;
  declare private _error: string | null;
  private unsubscribe: (() => Promise<void>) | null = null;
  private loadedFor: HomeAssistant | null = null;

  constructor() {
    super();
    this._config = { type: "custom:maison3d-parchment-card" };
    this._building = null;
    this._ready = false;
    this._error = null;
  }

  setConfig(config: ParchmentCardConfig): void {
    this._config = { ...config };
  }

  static getStubConfig(): Partial<ParchmentCardConfig> {
    return { seal: true };
  }

  getCardSize(): number {
    return 9;
  }

  connectedCallback(): void {
    super.connectedCallback();
    void loadParchment()
      .then(() => (this._ready = true))
      .catch((e: unknown) => (this._error = String(e)));
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    void this.unsubscribe?.();
    this.unsubscribe = null;
    this.loadedFor = null;
  }

  protected willUpdate(): void {
    if (this.hass && !this.loadedFor) {
      this.loadedFor = this.hass;
      void this.load();
    }
  }

  private async load(): Promise<void> {
    const plan = this._config.plan;
    try {
      this._building = (await fetchBuilding(this.hass, plan)).building;
      this.unsubscribe ??= await subscribeBuilding(
        this.hass,
        () =>
          void fetchBuilding(this.hass, plan).then(
            (r) => (this._building = r.building),
          ),
        plan,
      );
    } catch (e) {
      this._error = String((e as { message?: string }).message ?? e);
    }
  }

  protected render() {
    if (this._error)
      return html`<ha-card
        ><p style="padding:16px">${this._error}</p></ha-card
      >`;
    if (!this._ready)
      return html`<ha-card
        ><p style="padding:16px">
          ${translate(this.hass, "m3d_parch_loading")}
        </p></ha-card
      >`;
    return html`<m3d-parchment
        .hass=${this.hass}
        .building=${this._building}
        .config=${this._config}
      ></m3d-parchment
      >${nothing}`;
  }
}

if (!customElements.get("maison3d-parchment-card")) {
  customElements.define("maison3d-parchment-card", Maison3dParchmentCard);
  const w = window as Window & { customCards?: unknown[] };
  w.customCards = w.customCards ?? [];
  w.customCards.push({
    type: "maison3d-parchment-card",
    name: translate(undefined, "m3d_parch_card_name"),
    description: translate(undefined, "m3d_parch_card_desc"),
    preview: false,
  });
}
