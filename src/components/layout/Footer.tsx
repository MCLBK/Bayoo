import Link from "next/link";
import { artist, site } from "@/content/artist";
import { navigation } from "@/content/navigation";
import { formatDate } from "@/lib/format";
import { Arrow } from "../ui/Links";

export function Footer() {
  const platforms = [
    ["YouTube", artist.links.youtube],
    ["Deezer", artist.links.deezer],
    ["Apple Music", artist.links.appleMusic],
    ["Audiomack", artist.links.audiomack],
    ["Spotify", artist.links.spotify],
  ] as const;
  return (
    <footer className="relative mt-32 overflow-hidden border-t border-bone/10 pt-20 pb-10">
      <div className="container-x">
        <div className="grid gap-14 lg:grid-cols-[1.2fr_1fr_1fr]">
          <div>
            <p className="kicker mb-4">Fin de chapitre</p>
            <p className="max-w-sm font-serif text-3xl leading-tight italic text-bone/85">{artist.tagline}</p>
            <Link href="/actus/" className="mt-8 inline-flex items-center gap-2 text-sm text-[var(--era)]">
              <span className="link-underline">Suivre l'actualité</span>
              <Arrow />
            </Link>
          </div>
          <nav aria-label="Plan du site">
            <p className="kicker mb-4">Rubriques</p>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-2 text-sm">
              {navigation.map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className="link-underline text-bone/70 hover:text-bone">
                    <span className="mono mr-2 text-[0.65rem] text-bone/35">{n.n}</span>
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <p className="kicker mb-4">Écouter & regarder</p>
            <ul className="space-y-2 text-sm">
              {platforms.map(([label, href]) => (
                <li key={label}>
                  <a href={href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-bone/70 hover:text-bone">
                    <span className="link-underline">{label}</span>
                    <Arrow />
                    <span className="sr-only">(nouvel onglet)</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <p aria-hidden className="display pointer-events-none mt-20 text-[clamp(5rem,24vw,22rem)] leading-[0.75] text-transparent select-none [-webkit-text-stroke:1px_rgba(237,232,223,0.14)]">
          Didi B
        </p>

        <div className="mt-8 flex flex-col gap-4 border-t border-bone/10 pt-6 text-xs text-bone/50 md:flex-row md:items-center md:justify-between">
          <p className="max-w-2xl">{site.disclaimer}</p>
          <p className="mono flex flex-wrap gap-x-6 gap-y-2 uppercase tracking-[0.14em]">
            <Link href="/sources/" className="link-underline hover:text-bone">Sources & crédits</Link>
            <span>Mise à jour : {formatDate(site.lastUpdate)}</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
