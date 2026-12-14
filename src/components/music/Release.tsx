import Link from "next/link";
import type { Release, Track } from "@/content/types";
import { formatLabel, releaseDuration } from "@/lib/content";
import { formatDate, formatDuration, formatLongDuration, joinNames, pad2, year } from "@/lib/format";
import { Cover } from "../ui/Media";
import { Arrow } from "../ui/Links";

export const releaseHref = (r: Release) => (r.flagship ? "/shogun-in-lagos/" : `/musique/${r.slug}/`);

/** Carte éditoriale d'un projet : pochette, format, titre, année. */
export function ReleaseCard({ release, index, size = "md" }: { release: Release; index?: number; size?: "md" | "lg" }) {
  return (
    <Link
      href={releaseHref(release)}
      className="group block"
      style={{ "--era": release.tint } as React.CSSProperties}
      aria-label={`${release.title} — ${formatLabel[release.format]}, ${year(release.date)}`}
    >
      <div className="relative">
        <div className="overflow-hidden">
          <Cover
            src={release.cover}
            alt=""
            size={size === "lg" ? 1000 : 500}
            className="transition-transform duration-[1200ms] ease-[var(--ease-out-expo)] group-hover:scale-[1.04]"
          />
        </div>
        <span className="absolute inset-x-0 bottom-0 h-[3px] origin-left scale-x-0 bg-[var(--era)] transition-transform duration-700 group-hover:scale-x-100" />
      </div>
      <div className="mt-4 flex items-start justify-between gap-4">
        <div>
          <p className="kicker text-[0.62rem]">
            {index !== undefined && <span className="mr-2 text-[var(--era)]">{pad2(index)}</span>}
            {formatLabel[release.format]} · {year(release.date)}
          </p>
          <h3 className={`display mt-1.5 ${size === "lg" ? "text-4xl" : "text-[1.7rem]"} leading-[0.9] transition-colors group-hover:text-[var(--era)]`}>
            {release.title}
          </h3>
          {release.credit && <p className="mt-1.5 text-sm text-bone/55">{release.credit}</p>}
        </div>
        <Arrow className="mt-1 shrink-0 opacity-0 transition-all duration-500 group-hover:opacity-100" />
      </div>
    </Link>
  );
}

/** Tracklist : numéro, titre, invités, clip, durée. */
export function Tracklist({ release, highlightFeat = true }: { release: Release; highlightFeat?: boolean }) {
  const tracks = release.tracks ?? [];
  if (!tracks.length) return null;
  const hasBonus = tracks.some((t) => t.bonus);
  return (
    <div>
      <div className="mono mb-3 flex items-center justify-between text-[0.68rem] tracking-[0.16em] text-bone/50 uppercase">
        <span>{tracks.length} titres</span>
        {releaseDuration(release) > 0 && <span>{formatLongDuration(releaseDuration(release))}</span>}
      </div>
      <ol className="border-t border-bone/10">
        {tracks.map((t, i) => (
          <TrackRow key={t.title + i} track={t} n={i + 1} highlightFeat={highlightFeat} showBonusLabel={hasBonus && t.bonus && !tracks[i - 1]?.bonus} />
        ))}
      </ol>
    </div>
  );
}

function TrackRow({ track, n, highlightFeat, showBonusLabel }: { track: Track; n: number; highlightFeat: boolean; showBonusLabel?: boolean }) {
  return (
    <>
      {showBonusLabel && (
        <li className="kicker border-b border-bone/10 py-3 text-[var(--era)]" aria-hidden>
          Édition deluxe
        </li>
      )}
      <li className="group grid grid-cols-[2.2rem_1fr_auto] items-baseline gap-x-3 border-b border-bone/10 py-3.5 transition-colors hover:bg-bone/[0.03] md:grid-cols-[3rem_1fr_auto]">
        <span className="mono text-xs text-bone/40 group-hover:text-[var(--era)]">{pad2(n)}</span>
        <span className="min-w-0">
          <span className="font-medium">{track.title}</span>
          {track.feat && track.feat.length > 0 && (
            <span className={`ml-2 text-sm ${highlightFeat ? "text-[var(--era)]" : "text-bone/55"}`}>feat. {joinNames(track.feat)}</span>
          )}
          {track.bonus && <span className="sr-only"> (édition deluxe)</span>}
        </span>
        <span className="flex items-center gap-4">
          {track.video && (
            <a
              href={`https://www.youtube.com/watch?v=${track.video}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mono rounded-full border border-bone/20 px-2 py-0.5 text-[0.6rem] tracking-[0.14em] text-bone/70 uppercase transition-colors hover:border-[var(--era)] hover:text-[var(--era)]"
            >
              Clip<span className="sr-only"> de {track.title} sur YouTube (nouvel onglet)</span>
            </a>
          )}
          <span className="mono w-10 text-right text-xs text-bone/45">{formatDuration(track.duration)}</span>
        </span>
      </li>
    </>
  );
}

/** Ligne de méta-données d'un projet. */
export function ReleaseMeta({ release }: { release: Release }) {
  const items = [
    ["Format", formatLabel[release.format]],
    ["Sortie", formatDate(release.date)],
    release.label ? ["Label", release.label] : null,
    release.tracks?.length ? ["Titres", String(release.tracks.length)] : null,
    releaseDuration(release) ? ["Durée", formatLongDuration(releaseDuration(release))] : null,
  ].filter(Boolean) as [string, string][];
  return (
    <dl className="grid grid-cols-2 gap-x-8 gap-y-5 sm:grid-cols-3">
      {items.map(([k, v]) => (
        <div key={k} className="border-t border-bone/15 pt-3">
          <dt className="kicker text-[0.6rem]">{k}</dt>
          <dd className="mt-1 text-[0.95rem]">{v}</dd>
        </div>
      ))}
    </dl>
  );
}
