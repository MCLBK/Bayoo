import Link from "next/link";
import { Gallery } from "@/components/gallery/Lightbox";
import { Tracklist } from "@/components/music/Release";
import { ArrowLink, EraScope, PlatformLinks, SourceNote } from "@/components/ui/Links";
import { Cover } from "@/components/ui/Media";
import { Reveal, RevealLines } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/Typography";
import { VideoFacade } from "@/components/ui/VideoFacade";
import { shogunMoments, shogunRoad } from "@/content/shogun";
import { connections, getRelease, releaseDuration, videos } from "@/lib/content";
import { coverItems } from "@/lib/gallery";
import { formatDate, formatLongDuration, joinNames } from "@/lib/format";
import { pageMeta } from "@/lib/seo";

const album = getRelease("shogun-in-lagos")!;

export const metadata = pageMeta({
  title: "SHOGUN IN LAGOS",
  description:
    "SHOGUN IN LAGOS, album de Didi B paru le 6 novembre 2026 : 23 titres avec Davido, Tayc, Phyno, Zlatan, King Promise, Focalistic… Tracklist, invités, clips et plateformes d'écoute.",
  path: "/shogun-in-lagos/",
  image: album.cover,
});

export default function ShogunPage() {
  const tracks = album.tracks ?? [];
  const guestNames = [...new Set(tracks.flatMap((t) => t.feat ?? []))];
  const guests = guestNames.map((name) => {
    const c = connections.find((x) => x.name.toLowerCase() === name.toLowerCase());
    const track = tracks.find((t) => t.feat?.includes(name));
    return { name, country: c?.country, track: track?.title ?? "" };
  });
  const clips = videos.filter((v) => v.releaseSlug === album.slug);
  const visuals = coverItems([album, ...shogunRoad].map((r) => ({ ...r })));
  const allSources = [...new Set([...(album.sources ?? []), ...shogunMoments.flatMap((m) => m.sources)])];

  return (
    <EraScope tint={album.tint}>
      {/* ── HERO ─────────────────────────────────────────── */}
      <section className="relative overflow-hidden pt-[calc(var(--header-h)+2rem)]">
        <div aria-hidden className="absolute inset-0">
          <img src={album.cover} alt="" className="h-full w-full scale-110 object-cover opacity-30 blur-2xl saturate-150" />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,10,11,0.3)_0%,#0a0a0b_92%)]" />
        </div>
        <div className="container-x relative grid gap-12 pt-10 pb-20 lg:grid-cols-[1fr_minmax(0,34rem)] lg:items-end lg:gap-16 md:pb-28">
          <div className="order-2 lg:order-1">
            <p className="kicker mb-6 flex flex-wrap items-center gap-3">
              <span className="text-[var(--era)]">04 · Latest Album</span>
              <span aria-hidden className="h-px w-8 bg-current opacity-40" />
              Album · {formatDate(album.date)}
            </p>
            <h1 className="display text-[clamp(4.2rem,13vw,13rem)] leading-[0.8]">
              <RevealLines lines={["Shogun", <span key="in" className="accent">in</span>, "Lagos"]} />
            </h1>
            <Reveal delay={0.25}>
              <dl className="mt-10 grid max-w-xl grid-cols-3 gap-6 border-t border-bone/20 pt-6">
                <div>
                  <dt className="kicker text-[0.6rem]">Titres</dt>
                  <dd className="display mt-1 text-5xl">{tracks.length}</dd>
                </div>
                <div>
                  <dt className="kicker text-[0.6rem]">Durée</dt>
                  <dd className="display mt-1 text-5xl">{formatLongDuration(releaseDuration(album)).replace(" min", "")}</dd>
                </div>
                <div>
                  <dt className="kicker text-[0.6rem]">Invités</dt>
                  <dd className="display mt-1 text-5xl">{guestNames.length}</dd>
                </div>
              </dl>
            </Reveal>
          </div>
          <Reveal className="order-1 lg:order-2">
            <Cover src={album.cover} alt="Pochette officielle de SHOGUN IN LAGOS : une rue de Lagos illustrée, un minibus jaune, les drapeaux ivoirien et nigérian" size={1000} priority />
            <p className="mono mt-4 text-[0.62rem] tracking-[0.16em] text-bone/50 uppercase">{album.label}</p>
          </Reveal>
        </div>
      </section>

      {/* ── PRÉSENTATION ─────────────────────────────────── */}
      <section className="py-20 md:py-28">
        <div className="container-x grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeader kicker="L'album" title="Abidjan → Lagos" accent="Lagos" size="md" />
          </div>
          <Reveal className="prose-edito text-[1.1rem] leading-[1.75] text-bone/80 lg:col-span-7">
            <p className="text-xl leading-relaxed text-bone md:text-2xl">{album.summary}</p>
            {album.body?.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
            <p className="border-l-2 border-[var(--era)] pl-5 text-base text-bone/65">
              La presse décrit le projet comme un pont musical entre Abidjan et Lagos, mêlant rap, afrobeats, coupé-décalé et amapiano.
              Didi B n'a pas, à notre connaissance, détaillé publiquement la signification du titre : cette section sera complétée dès
              qu'une déclaration officielle sera disponible.
            </p>
            <SourceNote keys={["mbote-shogun", "voxtrendy-shogun", "zapping-shrine"]} />
          </Reveal>
        </div>
      </section>

      {/* ── ÉCOUTER ─────────────────────────────────────── */}
      <section id="ecouter" className="scroll-mt-24 border-y border-bone/10 bg-[var(--era)] text-ink">
        <div className="container-x flex flex-col gap-8 py-12 md:flex-row md:items-center md:justify-between md:py-14">
          <p className="display text-[clamp(2.6rem,6vw,5rem)]">Écouter l'album</p>
          <ul className="flex flex-wrap gap-3">
            {Object.entries({
              Spotify: album.links?.spotify,
              "Apple Music": album.links?.appleMusic,
              Deezer: album.links?.deezer,
              Audiomack: album.links?.audiomack,
            })
              .filter(([, v]) => v)
              .map(([label, href]) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border-2 border-ink px-5 py-2.5 text-sm font-semibold transition-colors hover:bg-ink hover:text-[var(--era)]"
                  >
                    {label} ↗<span className="sr-only">(nouvel onglet)</span>
                  </a>
                </li>
              ))}
          </ul>
        </div>
      </section>

      {/* ── TRACKLIST + INVITÉS ─────────────────────────── */}
      <section className="py-20 md:py-28" aria-labelledby="tracklist">
        <div className="container-x grid gap-16 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:gap-24">
          <div>
            <h2 id="tracklist" className="display mb-10 text-[clamp(2.6rem,6vw,5rem)]">
              Tracklist
            </h2>
            <Tracklist release={album} />
          </div>
          <div>
            <h2 className="display mb-10 text-[clamp(2.6rem,6vw,5rem)]">
              Les <span className="accent">invités</span>
            </h2>
            <ul className="border-t border-bone/10">
              {guests.map((g) => (
                <li key={g.name} className="flex items-baseline justify-between gap-4 border-b border-bone/10 py-3.5">
                  <span>
                    <span className="display text-2xl">{g.name}</span>
                    {g.country && <span className="mono ml-3 text-[0.62rem] tracking-[0.14em] text-bone/45 uppercase">{g.country}</span>}
                  </span>
                  <span className="text-right text-sm text-[var(--era)]">{g.track}</span>
                </li>
              ))}
            </ul>
            <ArrowLink href="/connexions/" className="mt-8">
              Toutes les connexions de Didi B
            </ArrowLink>
          </div>
        </div>
      </section>

      {/* ── LA ROUTE VERS L'ALBUM ───────────────────────── */}
      <section className="border-t border-bone/10 py-20 md:py-28" aria-labelledby="route">
        <div className="container-x">
          <SectionHeader
            kicker="Avril → novembre 2026"
            title="La route vers Lagos"
            accent="Lagos"
            size="md"
            intro={<p>Sept singles ont précédé l'album, du premier extrait en avril jusqu'à la veille de la sortie.</p>}
          />
          <ol className="no-scrollbar relative mt-14 -mx-[clamp(1.25rem,4vw,3.5rem)] flex snap-x scroll-px-[clamp(1.25rem,4vw,3.5rem)] gap-6 overflow-x-auto px-[clamp(1.25rem,4vw,3.5rem)] pb-4">
            {shogunRoad.map((s, i) => (
              <li key={s.slug} className="w-52 shrink-0 snap-start md:w-60">
                <p className="mono mb-3 text-[0.65rem] tracking-[0.14em] text-bone/50 uppercase">
                  <span className="text-[var(--era)]">{String(i + 1).padStart(2, "0")}</span> · {formatDate(s.date)}
                </p>
                <a href={s.links?.deezer} target="_blank" rel="noopener noreferrer" className="group block">
                  <Cover src={s.cover} alt={`Pochette du single ${s.title}`} size={500} className="transition-transform duration-700 group-hover:-translate-y-1" />
                  <p className="display mt-4 text-2xl">{s.title}</p>
                  {s.tracks?.[0].feat && <p className="text-sm text-bone/55">feat. {joinNames(s.tracks[0].feat)}</p>}
                  <span className="sr-only">Écouter sur Deezer (nouvel onglet)</span>
                </a>
              </li>
            ))}
          </ol>
          <ol className="mt-16 grid gap-px border-t border-bone/10 md:grid-cols-5">
            {shogunMoments.map((m) => (
              <li key={m.date + m.label} className="border-b border-bone/10 py-6 md:border-r md:border-b-0 md:px-5 md:first:pl-0">
                <p className="kicker text-[0.6rem] text-[var(--era)]">{m.label}</p>
                <p className="mt-3 text-sm leading-relaxed text-bone/75">{m.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ── CLIPS ───────────────────────────────────────── */}
      <section className="border-t border-bone/10 py-20 md:py-28" aria-labelledby="clips">
        <div className="container-x">
          <h2 id="clips" className="display mb-12 text-[clamp(2.6rem,6vw,5rem)]">
            Les <span className="accent">clips</span>
          </h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {clips.map((v, i) => (
              <Reveal key={v.id} delay={(i % 3) * 0.06} className={i === 0 ? "md:col-span-2 lg:col-span-2 lg:row-span-2" : ""}>
                <VideoFacade id={v.id} title={v.title} className={i === 0 ? "lg:h-full lg:aspect-auto" : ""} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── VISUELS ─────────────────────────────────────── */}
      <section className="border-t border-bone/10 py-20 md:py-28" aria-labelledby="visuels">
        <div className="container-x">
          <SectionHeader kicker="Galerie" title="Les visuels de l'ère" accent="visuels" size="md" intro={<p>Pochette de l'album et visuels des singles de la campagne.</p>} />
          <div className="mt-12">
            <Gallery items={visuals} layout="grid" />
          </div>
        </div>
      </section>

      {/* ── LAGOS LIVE ──────────────────────────────────── */}
      <section className="container-x">
        <div className="grid gap-8 border-y border-bone/10 py-14 md:grid-cols-[1fr_auto] md:items-center">
          <div>
            <p className="kicker mb-3 text-[var(--era)]">8 novembre 2026 · New Afrika Shrine, Lagos</p>
            <p className="display text-[clamp(2rem,4.5vw,3.8rem)]">Lancement sur scène</p>
            <p className="mt-3 max-w-2xl text-bone/70">
              Deux jours après la sortie, Didi B présente SHOGUN IN LAGOS seul en scène, dans le lieu emblématique de la ville.
            </p>
          </div>
          <Link href="/scene/" className="text-sm text-[var(--era)]">
            <span className="link-underline">Toutes les scènes →</span>
          </Link>
        </div>
        <div className="py-10">
          <PlatformLinks links={album.links} />
          <SourceNote keys={allSources} className="mt-8" />
        </div>
      </section>
    </EraScope>
  );
}
