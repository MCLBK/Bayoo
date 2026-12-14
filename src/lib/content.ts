import { awards as allAwards } from "@/content/awards";
import { bio as allBio } from "@/content/bio";
import { collaborators as allCollaborators } from "@/content/collaborators";
import { concerts as allConcerts } from "@/content/concerts";
import { photoFiles, photos as allPhotos, videos as allVideos } from "@/content/media";
import { news as allNews } from "@/content/news";
import { releases as allReleases } from "@/content/releases";
import { sources } from "@/content/sources";
import { stats as allStats } from "@/content/stats";
import { stories as allStories } from "@/content/stories";
import { eras, timeline as allTimeline } from "@/content/timeline";
import type { Entry, Region, Release } from "@/content/types";

/**
 * Couche d'accès aux données : filtre de publication, tris, valeurs dérivées.
 * Les pages n'importent jamais src/content directement : elles passent par ici.
 */

/** En production, seules les entrées vérifiées sont publiées. */
export const SHOW_DRAFTS = process.env.NEXT_PUBLIC_SHOW_DRAFTS === "1";

export function published<T extends Entry>(items: T[]): T[] {
  return items.filter((i) => i.status === "verified" || SHOW_DRAFTS);
}

/** Date de référence pour « à venir » / « passé » : date de génération du site. */
export const BUILD_DATE = new Date().toISOString().slice(0, 10);

const byDateDesc = <T extends { date: string }>(a: T, b: T) => b.date.localeCompare(a.date);
const byDateAsc = <T extends { date: string }>(a: T, b: T) => a.date.localeCompare(b.date);

/* ── Discographie ─────────────────────────────────────────── */

export const releases = published(allReleases).sort(byDateDesc);
export const projects = releases.filter((r) => !r.appearance && r.format !== "single");
export const singles = releases.filter((r) => !r.appearance && r.format === "single");
export const appearances = releases.filter((r) => r.appearance);

export const getRelease = (slug: string) => releases.find((r) => r.slug === slug);

/** Dernier album (projet long, hors apparitions) */
export const latestAlbum = projects.find((r) => r.format === "album")!;

/** Dernière sortie musicale, quel que soit le format (y compris apparitions) */
export const latestRelease = releases[0];

export const formatLabel: Record<Release["format"], string> = {
  album: "Album",
  ep: "EP",
  mixtape: "Mixtape",
  single: "Single",
  deluxe: "Édition deluxe",
};

export function releaseDuration(r: Release) {
  return (r.tracks ?? []).reduce((s, t) => s + (t.duration ?? 0), 0);
}

export const certifications = releases.flatMap((r) =>
  published(r.certifications ?? []).map((c) => ({ ...c, release: r })),
);

/* ── Collaborations (déduites des tracklists) ─────────────── */

export interface Connection {
  name: string;
  country?: string;
  region?: Region;
  titles: { title: string; year: number; releaseSlug?: string; releaseTitle?: string }[];
}

const normalize = (s: string) =>
  s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().trim();

export const connections: Connection[] = (() => {
  const map = new Map<string, Connection>();
  const meta = new Map(published(allCollaborators).map((c) => [normalize(c.name), c]));
  const add = (name: string, t: Connection["titles"][number]) => {
    const key = normalize(name);
    if (!map.has(key)) {
      const m = meta.get(key);
      map.set(key, { name: m?.name ?? name, country: m?.country, region: m?.region, titles: [] });
    }
    const c = map.get(key)!;
    if (!c.titles.some((x) => normalize(x.title) === normalize(t.title))) c.titles.push(t);
  };
  for (const r of releases) {
    const year = Number(r.date.slice(0, 4));
    for (const t of r.tracks ?? []) {
      for (const f of t.feat ?? []) add(f, { title: t.title, year, releaseSlug: r.slug, releaseTitle: r.title });
    }
  }
  for (const c of published(allCollaborators)) {
    for (const t of c.extraTitles ?? []) add(c.name, t);
  }
  return [...map.values()]
    .map((c) => ({ ...c, titles: c.titles.sort((a, b) => b.year - a.year) }))
    .sort((a, b) => b.titles[0].year - a.titles[0].year || a.name.localeCompare(b.name));
})();

export const regionLabels: Record<Region | "autres", string> = {
  "cote-divoire": "Côte d'Ivoire",
  afrique: "Afrique",
  international: "International",
  autres: "Autres connexions",
};

/* ── Distinctions, scène, actualités ─────────────────────── */

export const awards = published(allAwards).sort(byDateDesc);
export const wins = awards.filter((a) => a.result === "win");

export const concerts = published(allConcerts);
export const upcomingConcerts = concerts.filter((c) => c.date >= BUILD_DATE).sort(byDateAsc);
export const pastConcerts = concerts.filter((c) => c.date < BUILD_DATE).sort(byDateDesc);

export const news = published(allNews).sort(byDateDesc);
export const getNews = (slug: string) => news.find((n) => n.slug === slug);

/* ── Récit ────────────────────────────────────────────────── */

export const bio = published(allBio);
export const timeline = published(allTimeline).sort(byDateAsc);
export const stories = published(allStories);
export { eras };
export const eraById = (id?: string) => eras.find((e) => e.id === id);

/* ── Médias ───────────────────────────────────────────────── */

export const photos = allPhotos.filter((p) => photoFiles[p.id]);
export const getPhoto = (id?: string) => photos.find((p) => p.id === id);
export const videos = published(allVideos).sort(byDateDesc);

/* ── Chiffres ─────────────────────────────────────────────── */

export const externalStats = published(allStats);

/** Compteurs calculés à partir des données vérifiées : toujours à jour. */
export const computedStats = [
  {
    id: "projects",
    value: projects.length,
    label: "albums & EP",
    detail: "Projets solo publiés sur les plateformes, de Mojo Trône (2013) à SHOGUN IN LAGOS (2026).",
  },
  {
    id: "wins",
    value: wins.length,
    label: "distinctions remportées",
    detail: "Récompenses vérifiées — les nominations ne sont pas comptées.",
  },
  {
    id: "certifications",
    value: certifications.length,
    label: "certifications d'albums",
    detail: "Or, platine et diamant (History) ; platine (GENIUS).",
  },
  {
    id: "connections",
    value: connections.length,
    label: "artistes invités ou partenaires",
    detail: "Déduits des tracklists et collaborations répertoriées sur ce site.",
  },
  {
    id: "countries",
    value: new Set(connections.map((c) => c.country).filter(Boolean)).size,
    label: "pays représentés par ses collaborateurs",
    detail: "Parmi les collaborateurs dont l'origine est vérifiée.",
  },
];

/* ── Sources ──────────────────────────────────────────────── */

export const sourceList = (keys?: string[]) =>
  (keys ?? []).map((k) => sources[k]).filter(Boolean);

export const allSources = Object.entries(sources).map(([key, s]) => ({ key, ...s }));
