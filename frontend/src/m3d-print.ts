// Maison 3D – the dimensioned plan: one page per floor (A4 landscape), its rooms with their names and areas, every
// room edge with its length, doors and windows marked with their widths, a scale bar. Opened in a window of its own
// and printed by the browser ("Save as PDF" makes the PDF).

import { polygonArea, type Building, type Floor, type Vec2 } from "./model.ts";

const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);
const m = (v: number) => v.toFixed(2).replace(".", ",");

/** One floor as an SVG drawing in metres (y down = plan z). */
export function floorSvg(floor: Floor, labels: { door: string; window: string; area: string }): string {
  const pts = floor.rooms.flatMap((r) => r.points);
  if (!pts.length) return "";
  const xs = pts.map((p) => p[0]);
  const zs = pts.map((p) => p[1]);
  const pad = 1.2;
  const x0 = Math.min(...xs) - pad;
  const z0 = Math.min(...zs) - pad;
  const w = Math.max(...xs) - Math.min(...xs) + 2 * pad;
  const h = Math.max(...zs) - Math.min(...zs) + 2 * pad;
  const parts: string[] = [];
  const seen = new Set<string>();
  for (const room of floor.rooms) {
    if (room.points.length < 3) continue;
    const d = room.points.map((p, i) => `${i ? "L" : "M"}${p[0]},${p[1]}`).join(" ") + " Z";
    parts.push(`<path d="${d}" fill="#f7f5f1" stroke="#222" stroke-width="0.06" stroke-linejoin="miter"/>`);
    // the room's name and area at its centre
    const c = room.points.reduce((a, p) => [a[0] + p[0] / room.points.length, a[1] + p[1] / room.points.length], [0, 0]);
    const area = Math.abs(polygonArea(room.points));
    // small rooms get smaller letters (a WC, a hall)
    const rw = Math.max(...room.points.map((p) => p[0])) - Math.min(...room.points.map((p) => p[0]));
    const fs = Math.max(0.12, Math.min(0.28, rw / Math.max(4, room.name.length * 0.62)));
    parts.push(`<text x="${c[0]}" y="${c[1] - fs * 0.3}" font-size="${fs.toFixed(3)}" text-anchor="middle" font-weight="700">${esc(room.name)}</text>`);
    parts.push(`<text x="${c[0]}" y="${c[1] + fs * 0.9}" font-size="${(fs * 0.8).toFixed(3)}" text-anchor="middle" fill="#555">${m(area)} ${labels.area}</text>`);
    // every edge with its length, outside the room (an edge shared by two rooms once)
    const ccw = polygonArea(room.points) > 0;
    room.points.forEach((a, i) => {
      const b = room.points[(i + 1) % room.points.length];
      const key = [a, b].map((p) => `${p[0].toFixed(2)},${p[1].toFixed(2)}`).sort().join("|");
      const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
      if (len < 0.2 || seen.has(key)) return;
      seen.add(key);
      const ux = (b[0] - a[0]) / len;
      const uz = (b[1] - a[1]) / len;
      // the normal pointing out of the room
      const nx = ccw ? uz : -uz;
      const nz = ccw ? -ux : ux;
      const off = 0.32;
      const pa: Vec2 = [a[0] + nx * off, a[1] + nz * off];
      const pb: Vec2 = [b[0] + nx * off, b[1] + nz * off];
      parts.push(`<line x1="${pa[0]}" y1="${pa[1]}" x2="${pb[0]}" y2="${pb[1]}" stroke="#1d6fa5" stroke-width="0.02"/>`);
      for (const [p, q] of [
        [a, pa],
        [b, pb],
      ])
        parts.push(`<line x1="${p[0]}" y1="${p[1]}" x2="${q[0] + nx * 0.06}" y2="${q[1] + nz * 0.06}" stroke="#1d6fa5" stroke-width="0.012"/>`);
      const mx = (pa[0] + pb[0]) / 2 + nx * 0.1;
      const mz = (pa[1] + pb[1]) / 2 + nz * 0.1;
      let ang = (Math.atan2(uz, ux) * 180) / Math.PI;
      if (ang > 90) ang -= 180;
      if (ang < -90) ang += 180;
      parts.push(`<text x="${mx}" y="${mz}" font-size="0.2" fill="#1d6fa5" text-anchor="middle" dominant-baseline="middle" transform="rotate(${ang.toFixed(1)} ${mx} ${mz})">${m(len)}</text>`);
    });
  }
  // doors and windows: a thick mark on their edge with the width
  for (const o of floor.openings) {
    const room = floor.rooms.find((r) => r.id === o.room_id);
    if (!room || o.wall || room.points.length < 3) continue;
    const a = room.points[o.edge % room.points.length];
    const b = room.points[(o.edge + 1) % room.points.length];
    const len = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    const ux = (b[0] - a[0]) / len;
    const uz = (b[1] - a[1]) / len;
    const c: Vec2 = [a[0] + ux * o.offset, a[1] + uz * o.offset];
    const p: Vec2 = [c[0] - (ux * o.width) / 2, c[1] - (uz * o.width) / 2];
    const q: Vec2 = [c[0] + (ux * o.width) / 2, c[1] + (uz * o.width) / 2];
    const colour = o.type === "window" ? "#2a9bd1" : "#c0632f";
    parts.push(`<line x1="${p[0]}" y1="${p[1]}" x2="${q[0]}" y2="${q[1]}" stroke="${colour}" stroke-width="0.14" stroke-linecap="butt"/>`);
    let ang = (Math.atan2(uz, ux) * 180) / Math.PI;
    if (ang > 90) ang -= 180;
    if (ang < -90) ang += 180;
    const lab = `${o.type === "window" ? labels.window : labels.door} ${m(o.width)}`;
    parts.push(`<text x="${c[0]}" y="${c[1] - 0.14}" font-size="0.15" fill="${colour}" text-anchor="middle" transform="rotate(${ang.toFixed(1)} ${c[0]} ${c[1]})">${lab}</text>`);
  }
  // a scale bar of one metre
  const sx = x0 + 0.3;
  const sz = z0 + h - 0.35;
  parts.push(`<rect x="${sx}" y="${sz}" width="1" height="0.06" fill="#222"/><text x="${sx + 0.5}" y="${sz - 0.08}" font-size="0.18" text-anchor="middle">1 m</text>`);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${x0} ${z0} ${w} ${h}" font-family="Helvetica, Arial, sans-serif">${parts.join("")}</svg>`;
}

/** The whole printable document: one page per floor with rooms. */
export function planDocument(b: Building, title: string, labels: { door: string; window: string; area: string }): string {
  const pages = b.floors
    .filter((f) => f.rooms.some((r) => r.points.length >= 3))
    .map((f) => {
      const total = f.rooms.reduce((a, r) => a + (r.points.length >= 3 ? Math.abs(polygonArea(r.points)) : 0), 0);
      return `<section><h1>${esc(title)} — ${esc(f.name)}</h1><p>${m(total)} ${labels.area} · ${new Date().toLocaleDateString()}</p>${floorSvg(f, labels)}</section>`;
    })
    .join("");
  return `<!DOCTYPE html><html><head><meta charset="utf-8"><title>${esc(title)}</title><style>
@page { size: A4 landscape; margin: 10mm; }
body { margin: 0; font-family: Helvetica, Arial, sans-serif; color: #222; }
section { page-break-after: always; height: 180mm; display: flex; flex-direction: column; }
section:last-child { page-break-after: auto; }
h1 { font-size: 16pt; margin: 0 0 2mm; }
p { margin: 0 0 3mm; color: #666; font-size: 10pt; }
svg { flex: 1; width: 100%; min-height: 0; }
@media screen { section { height: 92vh; border-bottom: 1px solid #ddd; padding: 12px; } }
</style></head><body>${pages}<script>setTimeout(() => print(), 400);</script></body></html>`;
}

/** Opens the dimensioned plan in a new window and asks the browser to print it. */
export function printPlan(b: Building, title: string, labels: { door: string; window: string; area: string }): void {
  const html = planDocument(b, title, labels);
  const url = URL.createObjectURL(new Blob([html], { type: "text/html" }));
  const win = window.open(url, "_blank");
  if (!win) {
    // a blocked pop-up: the file is saved instead (open it and print)
    const a = document.createElement("a");
    a.href = url;
    a.download = "plan-maison3d.html";
    document.body.appendChild(a);
    a.click();
    a.remove();
  }
  setTimeout(() => URL.revokeObjectURL(url), 60_000);
}
