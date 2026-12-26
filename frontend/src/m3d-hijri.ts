// Maison 3D: the Hijri date (Umm al-Qura, as the browser knows it; the tabular calendar where it does not) and
// how many days until Ramadan and the feasts. The real start can differ by a day where the crescent is sighted.

export interface HijriDate {
  y: number;
  m: number;
  d: number;
}

export type FeastKey = "ramadan" | "laylat_qadr" | "eid_fitr" | "arafat" | "eid_adha" | "new_year" | "achoura" | "mawlid" | "isra" | "mid_shaban";

/** Each feast's Hijri month and day. */
export const FEASTS: Record<FeastKey, [number, number]> = {
  ramadan: [9, 1],
  laylat_qadr: [9, 27],
  eid_fitr: [10, 1],
  arafat: [12, 9],
  eid_adha: [12, 10],
  new_year: [1, 1],
  achoura: [1, 10],
  mawlid: [3, 12],
  isra: [7, 27],
  mid_shaban: [8, 15],
};
export const FEAST_KEYS = Object.keys(FEASTS) as FeastKey[];

let intlOk: boolean | null = null;
const fmtCache = new Map<string, Intl.DateTimeFormat>();

function islamicFormat(lang: string, o: Intl.DateTimeFormatOptions, tz?: string): Intl.DateTimeFormat | null {
  const key = `${lang}|${JSON.stringify(o)}|${tz ?? ""}`;
  let f = fmtCache.get(key);
  if (!f) {
    try {
      f = new Intl.DateTimeFormat(`${lang}-u-ca-islamic-umalqura-nu-latn`, { ...o, ...(tz ? { timeZone: tz } : {}) });
    } catch {
      try {
        f = new Intl.DateTimeFormat(`${lang}-u-ca-islamic-umalqura-nu-latn`, o);
      } catch {
        return null;
      }
    }
    if (!/^islamic/.test(f.resolvedOptions().calendar)) return null;
    fmtCache.set(key, f);
  }
  return f;
}

/** The tabular (arithmetical) Islamic calendar: within a day or two of the observed one. */
export function tabularHijri(date: Date): HijriDate {
  const jd = Math.floor(date.getTime() / 86400000 + 2440587.5 + 0.5);
  const l0 = jd - 1948440 + 10632;
  const n = Math.floor((l0 - 1) / 10631);
  const l1 = l0 - 10631 * n + 354;
  const j = Math.floor((10985 - l1) / 5316) * Math.floor((50 * l1) / 17719) + Math.floor(l1 / 5670) * Math.floor((43 * l1) / 15238);
  const l2 = l1 - Math.floor((30 - j) / 15) * Math.floor((17719 * j) / 50) - Math.floor(j / 16) * Math.floor((15238 * j) / 43) + 29;
  const m = Math.floor((24 * l2) / 709);
  const d = l2 - Math.floor((709 * m) / 24);
  const y = 30 * n + j - 30;
  return { y, m, d };
}

/** The Hijri date of a moment (in the home's time zone when given). */
export function hijriOf(date: Date, tz?: string): HijriDate {
  if (intlOk !== false) {
    const f = islamicFormat("en", { year: "numeric", month: "numeric", day: "numeric" }, tz);
    if (f) {
      intlOk = true;
      const p = f.formatToParts(date);
      const v = (t: string) => parseInt(p.find((x) => x.type === t)?.value ?? "", 10);
      const out = { y: v("year"), m: v("month"), d: v("day") };
      if (out.y && out.m && out.d) return out;
    }
    intlOk = false;
  }
  return tabularHijri(date);
}

const MONTHS: Record<string, string[]> = {
  fr: ["Mouharram", "Safar", "Rabia al-awal", "Rabia ath-thani", "Joumada al-oula", "Joumada ath-thania", "Rajab", "Chaabane", "Ramadan", "Chawwal", "Dhou al-qi'da", "Dhou al-hijja"],
  en: ["Muharram", "Safar", "Rabi al-Awwal", "Rabi al-Thani", "Jumada al-Ula", "Jumada al-Akhira", "Rajab", "Shaban", "Ramadan", "Shawwal", "Dhu al-Qadah", "Dhu al-Hijjah"],
  de: ["Muharram", "Safar", "Rabi al-awwal", "Rabi ath-thani", "Dschumada l-ula", "Dschumada th-thaniya", "Radschab", "Schaban", "Ramadan", "Schawwal", "Dhu l-qa'da", "Dhu l-hiddscha"],
};
const SHORT: Record<string, string[]> = {
  fr: ["Mouh.", "Saf.", "Rab. I", "Rab. II", "Jou. I", "Jou. II", "Raj.", "Chaa.", "Ram.", "Chaw.", "Qi'da", "Hijja"],
  en: ["Muh.", "Saf.", "Rab. I", "Rab. II", "Jum. I", "Jum. II", "Raj.", "Sha.", "Ram.", "Shaw.", "Qa'da", "Hijja"],
  de: ["Muh.", "Saf.", "Rab. I", "Rab. II", "Dsch. I", "Dsch. II", "Radsch.", "Scha.", "Ram.", "Schaw.", "Qa'da", "Hiddscha"],
};

/** The Hijri date as text: "7 Rajab 1448 AH" (short) or "samedi 7 Rajab 1448 de l'hégire" (long). */
export function formatHijri(date: Date, lang: string, style: "short" | "long", tz?: string): string {
  const l = lang.slice(0, 2).toLowerCase();
  const h = hijriOf(date, tz);
  const names = (style === "long" ? MONTHS : SHORT)[l] ?? (style === "long" ? MONTHS : SHORT).en;
  const era = l === "fr" ? (style === "long" ? "de l'hégire" : "H") : l === "de" ? "n. H." : "AH";
  const month = names[h.m - 1] ?? String(h.m);
  if (style === "short") return `${h.d} ${month} ${h.y} ${era}`;
  let weekday = "";
  try {
    weekday = date.toLocaleDateString(lang, { weekday: "long", ...(tz ? { timeZone: tz } : {}) });
  } catch {
    weekday = date.toLocaleDateString(lang, { weekday: "long" });
  }
  return `${weekday} ${h.d} ${month} ${h.y} ${era}`;
}

export interface FeastCountdown {
  key: FeastKey;
  /** Whole days until it (0 = today). */
  days: number;
  /** During Ramadan: its day (1…30). */
  ramadanDay?: number;
}

/** Days until each feast (the next time it comes), soonest first. */
export function feastCountdowns(keys: readonly FeastKey[], now: Date, tz?: string): FeastCountdown[] {
  const out: FeastCountdown[] = [];
  const noon = new Date(now);
  noon.setHours(12, 0, 0, 0);
  const days: HijriDate[] = [];
  for (let i = 0; i <= 390; i++) days.push(hijriOf(new Date(noon.getTime() + i * 86400000), tz));
  for (const key of keys) {
    const [m, d] = FEASTS[key];
    const at = days.findIndex((h) => h.m === m && h.d === d);
    if (at < 0) continue;
    const c: FeastCountdown = { key, days: at };
    if (key === "ramadan" && days[0].m === 9) c.ramadanDay = days[0].d;
    out.push(c);
  }
  return out.sort((a, b) => (a.ramadanDay ? -1 : b.ramadanDay ? 1 : a.days - b.days));
}
