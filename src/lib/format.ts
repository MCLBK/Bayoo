const MONTHS = [
  "janvier", "février", "mars", "avril", "mai", "juin",
  "juillet", "août", "septembre", "octobre", "novembre", "décembre",
];

/** "2026-11-06" → "6 novembre 2026" · "2026-11" → "novembre 2026" · "2026" → "2026" */
export function formatDate(iso: string, opts: { capitalize?: boolean } = {}) {
  const [y, m, d] = iso.split("-");
  let out = y;
  if (m) out = `${MONTHS[Number(m) - 1]} ${y}`;
  if (d) out = `${Number(d) === 1 ? "1er" : Number(d)} ${out}`;
  return opts.capitalize ? out.charAt(0).toUpperCase() + out.slice(1) : out;
}

/** "2026-11-06" → "06.11.26" (format éditorial compact) */
export function formatDateShort(iso: string) {
  const [y, m, d] = iso.split("-");
  if (!m) return y;
  if (!d) return `${m}.${y}`;
  return `${d}.${m}.${y.slice(2)}`;
}

export const year = (iso: string) => iso.slice(0, 4);

/** 165 → "2:45" */
export function formatDuration(s?: number) {
  if (!s) return "";
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

/** 3833 → "1 h 03 min" · 1098 → "18 min" */
export function formatLongDuration(s: number) {
  const h = Math.floor(s / 3600);
  const m = Math.round((s % 3600) / 60);
  return h ? `${h} h ${String(m).padStart(2, "0")} min` : `${m} min`;
}

const nf = new Intl.NumberFormat("fr-FR");
export const formatNumber = (n: number) => nf.format(n);

export function joinNames(names: string[]) {
  if (names.length <= 1) return names.join("");
  return `${names.slice(0, -1).join(", ")} & ${names[names.length - 1]}`;
}

export const pad2 = (n: number) => String(n).padStart(2, "0");
