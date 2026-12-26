// Maison 3D: the direction of the Kaaba (qibla) from the home – the great-circle bearing, degrees clockwise from true north.

const KAABA: [number, number] = [21.422487, 39.826206];

export function qiblaBearing(lat: number, lon: number): number {
  const r = Math.PI / 180;
  const p1 = lat * r;
  const p2 = KAABA[0] * r;
  const dl = (KAABA[1] - lon) * r;
  const y = Math.sin(dl) * Math.cos(p2);
  const x = Math.cos(p1) * Math.sin(p2) - Math.sin(p1) * Math.cos(p2) * Math.cos(dl);
  return ((Math.atan2(y, x) / r) % 360 + 360) % 360;
}

/** The qibla for Home Assistant's home location, or null without one. */
export function homeQibla(hass: { config?: { latitude?: number; longitude?: number } } | null | undefined): number | null {
  const lat = hass?.config?.latitude;
  const lon = hass?.config?.longitude;
  if (typeof lat !== "number" || typeof lon !== "number" || !isFinite(lat) || !isFinite(lon)) return null;
  return qiblaBearing(lat, lon);
}
