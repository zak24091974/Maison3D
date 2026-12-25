// Maison 3D: an air conditioner's swing and fan speed, from its climate or its own entities (no three.js here).

const off = (v: string) => ["", "off", "false", "0", "none", "stop", "stopped", "fixed", "horizontal", "unavailable", "unknown"].includes(v);

/**
 * Whether the louvre swings vertically: from its own entity (a switch, select …: on, vertical, both, swing …)
 * or else from the climate's swing_mode ("vertical", "both", "on", "3d" …; "horizontal" only is not).
 */
export function acSwinging(swingState: string | null | undefined, climateSwing: unknown): boolean {
  if (swingState != null) {
    const v = swingState.toLowerCase();
    return !off(v);
  }
  const v = String(climateSwing ?? "").toLowerCase();
  if (off(v)) return false;
  return /vert|both|3d|\bon\b|swing|auto|all|full|sweep/.test(v);
}

/** The fan speed as a reach factor, from an own entity's state or the climate's fan_mode. */
export function acSpeed(state: unknown): number {
  const v = String(state ?? "").toLowerCase();
  if (!v || v === "auto") return 1;
  const pct = parseFloat(v);
  if (/^\d+(\.\d+)?%?$/.test(v) && isFinite(pct)) return 0.55 + 0.7 * Math.min(1, pct / 100);
  if (/quiet|silent|sleep|low|min|faible|lent|nuit|1/.test(v)) return 0.65;
  if (/turbo|strong|boost|max|powerful|fort|5/.test(v)) return 1.3;
  if (/high|haut|4/.test(v)) return 1.15;
  return 1;
}
