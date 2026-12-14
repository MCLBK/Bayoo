import Link from "next/link";
import type { ReactNode } from "react";
import type { Platform, PlatformLinks as Links, SourceKey } from "@/content/types";
import { sourceList } from "@/lib/content";

const PLATFORM_LABEL: Record<Platform, string> = {
  spotify: "Spotify",
  appleMusic: "Apple Music",
  deezer: "Deezer",
  youtube: "YouTube",
  audiomack: "Audiomack",
  boomplay: "Boomplay",
};
const ORDER: Platform[] = ["spotify", "appleMusic", "deezer", "youtube", "audiomack", "boomplay"];

export function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 16 16" className={`h-3.5 w-3.5 ${className}`} fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M3 13 13 3M5.5 3H13v7.5" />
    </svg>
  );
}

/** Lien interne ou externe avec flèche, style éditorial. */
export function ArrowLink({
  href,
  children,
  className = "",
  external,
}: {
  href: string;
  children: ReactNode;
  className?: string;
  external?: boolean;
}) {
  const isExternal = external ?? href.startsWith("http");
  const cls = `group/link inline-flex items-center gap-2 text-sm font-medium tracking-wide ${className}`;
  const inner = (
    <>
      <span className="link-underline">{children}</span>
      <Arrow className="transition-transform duration-500 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
    </>
  );
  return isExternal ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
      {inner}
      <span className="sr-only">(nouvel onglet)</span>
    </a>
  ) : (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  );
}

/** Boutons d'écoute vers les plateformes (aucun audio hébergé, aucune lecture automatique). */
export function PlatformLinks({ links, label = "Écouter sur", compact = false }: { links?: Links; label?: string; compact?: boolean }) {
  if (!links) return null;
  const items = ORDER.filter((p) => links[p]);
  if (!items.length) return null;
  return (
    <div>
      {!compact && <p className="kicker mb-3">{label}</p>}
      <ul className="flex flex-wrap gap-2">
        {items.map((p) => (
          <li key={p}>
            <a
              href={links[p]}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-bone/20 px-4 py-2 text-sm transition-colors duration-300 hover:border-[var(--era)] hover:bg-[var(--era)] hover:text-ink"
            >
              {PLATFORM_LABEL[p]}
              <Arrow />
              <span className="sr-only">(nouvel onglet)</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Note de sources repliable, sous chaque bloc d'information. */
export function SourceNote({ keys, className = "" }: { keys?: SourceKey[]; className?: string }) {
  const list = sourceList(keys);
  if (!list.length) return null;
  return (
    <details className={`group/src text-xs text-bone/55 ${className}`}>
      <summary className="mono inline-flex cursor-pointer list-none items-center gap-2 uppercase tracking-[0.16em] hover:text-bone [&::-webkit-details-marker]:hidden">
        <span aria-hidden className="inline-block transition-transform group-open/src:rotate-45">+</span>
        Sources ({list.length})
      </summary>
      <ul className="mt-3 space-y-1.5 border-l border-bone/15 pl-4">
        {list.map((s) => (
          <li key={s.url}>
            <a href={s.url} target="_blank" rel="noopener noreferrer" className="link-underline hover:text-bone">
              {s.label}
            </a>
          </li>
        ))}
      </ul>
    </details>
  );
}

/** Applique la teinte d'une ère à un sous-arbre. */
export function EraScope({ tint, children, className = "" }: { tint?: string; children: ReactNode; className?: string }) {
  return (
    <div className={className} style={tint ? ({ "--era": tint } as React.CSSProperties) : undefined}>
      {children}
    </div>
  );
}
