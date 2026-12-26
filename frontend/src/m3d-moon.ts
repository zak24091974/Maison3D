// Maison 3D: the moon seen from the home – where it stands, how much of it is lit and its way across the sky
// (low-precision ephemeris after the classic textbook formulas, good to about a degree: plenty for a drawing).

const RAD = Math.PI / 180;
const J2000 = 2451545;
const OBLIQ = 23.4397 * RAD;

export interface MoonPoint {
  /** Degrees clockwise from north. */
  azimuth: number;
  /** Degrees above the horizon. */
  elevation: number;
  t: number;
}

export interface MoonState extends MoonPoint {
  /** Lit part of the disc, 0…1. */
  fraction: number;
  /** 0 new moon, 0.25 first quarter, 0.5 full moon, 0.75 last quarter. */
  phase: number;
}

export interface MoonPassage {
  /** Above the horizon, every 10 minutes; rise and set (when they fall within the search) at the ends. */
  points: MoonPoint[];
  rise: MoonPoint | null;
  set: MoonPoint | null;
}

const days = (t: number) => t / 86400000 + 2440587.5 - J2000;

function equatorial(lon: number, lat: number): { ra: number; dec: number } {
  return {
    ra: Math.atan2(Math.sin(lon) * Math.cos(OBLIQ) - Math.tan(lat) * Math.sin(OBLIQ), Math.cos(lon)),
    dec: Math.asin(Math.sin(lat) * Math.cos(OBLIQ) + Math.cos(lat) * Math.sin(OBLIQ) * Math.sin(lon)),
  };
}

function moonCoords(d: number): { ra: number; dec: number; dist: number } {
  const L = RAD * (218.316 + 13.176396 * d);
  const M = RAD * (134.963 + 13.064993 * d);
  const F = RAD * (93.272 + 13.22935 * d);
  const lon = L + RAD * 6.289 * Math.sin(M);
  const lat = RAD * 5.128 * Math.sin(F);
  return { ...equatorial(lon, lat), dist: 385001 - 20905 * Math.cos(M) };
}

function sunCoords(d: number): { ra: number; dec: number } {
  const M = RAD * (357.5291 + 0.98560028 * d);
  const C = RAD * (1.9148 * Math.sin(M) + 0.02 * Math.sin(2 * M) + 0.0003 * Math.sin(3 * M));
  const L = M + C + RAD * 102.9372 + Math.PI;
  return equatorial(L, 0);
}

function horizontal(t: number, lat: number, lon: number, ra: number, dec: number): { azimuth: number; elevation: number } {
  const d = days(t);
  const phi = lat * RAD;
  const H = RAD * (280.16 + 360.9856235 * d) + lon * RAD - ra;
  const az = Math.atan2(Math.sin(H), Math.cos(H) * Math.sin(phi) - Math.tan(dec) * Math.cos(phi));
  let el = Math.asin(Math.sin(phi) * Math.sin(dec) + Math.cos(phi) * Math.cos(dec) * Math.cos(H));
  // a little lift by the air near the horizon
  const h = el / RAD;
  if (h > -1) el += (RAD * 0.0167) / Math.tan(RAD * (h + 10.26 / (h + 5.1)));
  return { azimuth: (((az / RAD + 180) % 360) + 360) % 360, elevation: el / RAD };
}

/** Where the moon stands at `t` and how it looks. */
export function moonState(t: number, lat: number, lon: number): MoonState {
  const d = days(t);
  const m = moonCoords(d);
  const s = sunCoords(d);
  const sdist = 149598000;
  const phi = Math.acos(Math.sin(s.dec) * Math.sin(m.dec) + Math.cos(s.dec) * Math.cos(m.dec) * Math.cos(s.ra - m.ra));
  const inc = Math.atan2(sdist * Math.sin(phi), m.dist - sdist * Math.cos(phi));
  const angle = Math.atan2(Math.cos(s.dec) * Math.sin(s.ra - m.ra), Math.sin(s.dec) * Math.cos(m.dec) - Math.cos(s.dec) * Math.sin(m.dec) * Math.cos(s.ra - m.ra));
  return {
    ...horizontal(t, lat, lon, m.ra, m.dec),
    t,
    fraction: (1 + Math.cos(inc)) / 2,
    phase: 0.5 + (0.5 * inc * (angle < 0 ? -1 : 1)) / Math.PI,
  };
}

const STEP = 10 * 60000;
/** The moon's centre this far below the horizon is its rise or set. */
const HORIZON = 0.125;

/** The moon's way across the sky while it is up at `t` (null while it is below the horizon). */
export function moonPassage(t: number, lat: number, lon: number): MoonPassage | null {
  const el = (x: number) => moonState(x, lat, lon).elevation;
  if (el(t) < HORIZON) return null;
  const point = (x: number): MoonPoint => {
    const s = moonState(x, lat, lon);
    return { azimuth: s.azimuth, elevation: s.elevation, t: x };
  };
  // the crossing between two steps, by halving
  const cross = (a: number, b: number): number => {
    for (let i = 0; i < 12; i++) {
      const m = (a + b) / 2;
      if (el(m) >= HORIZON === el(a) >= HORIZON) a = m;
      else b = m;
    }
    return (a + b) / 2;
  };
  const LIMIT = 30 * 3600000;
  let a = t;
  while (t - a < LIMIT && el(a - STEP) >= HORIZON) a -= STEP;
  const rise = t - a < LIMIT ? cross(a - STEP, a) : null;
  let b = t;
  while (b - t < LIMIT && el(b + STEP) >= HORIZON) b += STEP;
  const set = b - t < LIMIT ? cross(b, b + STEP) : null;
  const points: MoonPoint[] = [];
  if (rise !== null) points.push(point(rise));
  for (let x = a; x <= b; x += STEP) points.push(point(x));
  if (set !== null) points.push(point(set));
  return { points, rise: rise === null ? null : points[0], set: set === null ? null : points[points.length - 1] };
}

/** The name of the phase, as an i18n key. */
export function moonPhaseKey(phase: number): string {
  const p = ((phase % 1) + 1) % 1;
  const names = ["new", "waxing_crescent", "first_quarter", "waxing_gibbous", "full", "waning_gibbous", "last_quarter", "waning_crescent"];
  return `m3d_moon_${names[Math.round(p * 8) % 8]}`;
}
