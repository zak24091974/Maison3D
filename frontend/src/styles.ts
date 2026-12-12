import { css } from "lit";

/** Neon design tokens shared by panel, card and editor. */
export const tokens = css`
  :host {
    --m3d-bg: #070b14;
    --m3d-bg2: #0d1424;
    --m3d-chrome: rgba(14, 21, 38, 0.86);
    --m3d-chrome-solid: #0f1729;
    --m3d-line: rgba(120, 170, 255, 0.16);
    --m3d-text: #e6eefc;
    --m3d-muted: #8a9bb8;
    --m3d-accent: #37e0ff;
    --m3d-accent-text: #041018;
    --m3d-soft: #5b7cff;
    --m3d-warm: #ffb547;
    --m3d-danger: #ff6b8b;
    --m3d-shadow: 0 8px 30px rgba(0, 0, 0, 0.5);
    --m3d-font: "Figtree", system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
    --m3d-title-font: "Bricolage Grotesque", "Figtree", system-ui, sans-serif;
    color-scheme: dark;
    font-family: var(--m3d-font);
    color: var(--m3d-text);
  }
`;

/** Segmented buttons, chips and form controls. */
export const controls = css`
  .m3d-seg {
    display: inline-flex;
    padding: 3px;
    gap: 2px;
    border-radius: 999px;
    background: var(--m3d-chrome);
    box-shadow: var(--m3d-shadow);
  }
  .m3d-seg button,
  .m3d-chip {
    font: inherit;
    font-weight: 500;
    border: none;
    background: none;
    color: var(--m3d-muted);
    padding: 7px 13px;
    border-radius: 999px;
    cursor: pointer;
    white-space: nowrap;
    min-height: 34px;
  }
  .m3d-seg button[aria-pressed="true"],
  .m3d-chip[aria-pressed="true"] {
    background: var(--m3d-accent);
    color: var(--m3d-accent-text);
  }
  .m3d-seg button:disabled {
    opacity: 0.4;
    cursor: default;
  }
  .m3d-chip {
    background: var(--m3d-chrome);
    color: var(--m3d-text);
    box-shadow: var(--m3d-shadow);
  }
  button:focus-visible,
  input:focus-visible,
  select:focus-visible {
    outline: 2px solid var(--m3d-accent);
    outline-offset: 2px;
  }
  .m3d-btn {
    font: inherit;
    font-weight: 600;
    border: 1px solid var(--m3d-line);
    background: rgba(55, 224, 255, 0.06);
    color: var(--m3d-text);
    border-radius: 10px;
    padding: 7px 12px;
    cursor: pointer;
    min-height: 34px;
  }
  .m3d-btn:hover {
    border-color: var(--m3d-accent);
  }
  .m3d-btn.m3d-danger {
    color: var(--m3d-danger);
  }
  .m3d-btn.m3d-primary {
    background: var(--m3d-accent);
    color: var(--m3d-accent-text);
    border-color: transparent;
  }
  .m3d-field {
    display: grid;
    gap: 4px;
    font-size: 12px;
    color: var(--m3d-muted);
  }
  .m3d-field input,
  .m3d-field select {
    font: inherit;
    font-size: 14px;
    color: var(--m3d-text);
    background: rgba(255, 255, 255, 0.04);
    border: 1px solid var(--m3d-line);
    border-radius: 8px;
    padding: 7px 9px;
    min-width: 0;
  }
  .m3d-field input[type="range"] {
    padding: 0;
    accent-color: var(--m3d-accent);
  }
  /* a colour picker shows its colour as a full swatch, not a line inside the text field's padding */
  .m3d-field input[type="color"] {
    padding: 3px;
    height: 36px;
    width: 100%;
    cursor: pointer;
  }
  .m3d-field select option,
  select option {
    /* the opened list keeps the dark look (else light text on the browser's white list) */
    background: var(--m3d-chrome-solid);
    color: var(--m3d-text);
  }
  /* the group titles of an opened list (the styles): dark too, else a white bar with light text */
  .m3d-field select optgroup,
  select optgroup {
    background: var(--m3d-chrome-solid);
    color: var(--m3d-accent);
    font-style: normal;
    font-weight: 700;
  }
  /* a list to edit line by line (a module's sentences): ✕ per line, a field to add one */
  .m3d-lines {
    display: grid;
    gap: 4px;
    font-size: 12px;
    color: var(--m3d-muted);
  }
  .m3d-lines-row {
    display: flex;
    align-items: center;
    gap: 6px;
    padding: 4px 4px 4px 9px;
    border: 1px solid var(--m3d-line);
    border-radius: 8px;
    font-size: 14px;
    color: var(--m3d-text);
  }
  .m3d-lines-row span {
    flex: 1;
    min-width: 0;
    overflow-wrap: anywhere;
  }
  .m3d-lines-row button {
    border: 0;
    background: none;
    color: var(--m3d-muted);
    font: inherit;
    cursor: pointer;
    padding: 2px 8px;
    border-radius: 6px;
  }
  .m3d-lines-row button:hover:not(:disabled) {
    color: var(--m3d-danger);
  }
  .m3d-lines-add {
    display: flex;
    gap: 6px;
  }
  .m3d-lines-add input {
    flex: 1;
    min-width: 0;
    font: inherit;
    font-size: 14px;
    color: var(--m3d-text);
    background: rgba(255, 255, 255, 0.04);
    border: 1px solid var(--m3d-line);
    border-radius: 8px;
    padding: 7px 9px;
  }
  /* fingers need 40 px */
  @media (pointer: coarse) {
    .m3d-seg button,
    .m3d-chip,
    .m3d-btn {
      min-height: 40px;
    }
  }
`;
