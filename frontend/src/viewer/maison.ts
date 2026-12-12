// Maison 3D: state colours of doors, windows and blinds – closed green, open red (like the Origami cards of the
// dashboard), instead of NeonPlan's warm highlight of open ones only. Set per view from the plan's settings, like
// the palette module; several views on one page share it, so every build puts its own in place first.

import { Color } from "three";
import { hexColor } from "./palette.ts";
import { m3dClosedUniform, m3dOnUniform, m3dOpenUniform } from "./theme.ts";

/** Origami colours of the dashboard cards: green (closed), red (open). */
export const MAISON_CLOSED = 0x5f9670;
export const MAISON_OPEN = 0xcc5446;

export interface MaisonColours {
  /** State colours on (null in the plan = on: it is what this fork is for). */
  on: boolean;
  open: number;
  closed: number;
}

let current: MaisonColours = { on: true, open: MAISON_OPEN, closed: MAISON_CLOSED };

export function setMaisonColours(s: { state_colors?: boolean | null; state_color_open?: string | null; state_color_closed?: string | null } | null | undefined): void {
  current = {
    on: s?.state_colors !== false,
    open: hexColor(s?.state_color_open) ?? MAISON_OPEN,
    closed: hexColor(s?.state_color_closed) ?? MAISON_CLOSED,
  };
  // the shader keeps these colours in every look (a palette would grey them like any surface)
  const lin = (hex: number) => new Color(hex);
  const c = lin(current.closed);
  const o = lin(current.open);
  m3dClosedUniform.value.set(c.r, c.g, c.b);
  m3dOpenUniform.value.set(o.r, o.g, o.b);
  m3dOnUniform.value = current.on ? 1 : 0;
}

export function maisonColours(): MaisonColours {
  return current;
}

/**
 * The colour a sash, leaf or garage door takes: open → red, closed with a sensor → green, unknown → none (its own
 * colour). Without the Maison colours NeonPlan's rule: warm while open (or while closed when the opening asks to).
 */
export function stateTint(ajar: boolean, sensed: boolean, markClosed: boolean, warm: number): number | null {
  if (current.on) {
    if (ajar) return current.open;
    return sensed ? current.closed : null;
  }
  return (markClosed ? sensed && !ajar : ajar) ? warm : null;
}
