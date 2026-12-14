import Link from "next/link";
import { Intro } from "@/components/home/Intro";
import { releaseHref } from "@/components/music/Release";
import { NewsCard } from "@/components/news/NewsCard";
import { ArrowLink, EraScope, PlatformLinks } from "@/components/ui/Links";
import { Cover, Photo } from "@/components/ui/Media";
import { Reveal, RevealLines } from "@/components/ui/Reveal";
import { AccentTitle, SectionHeader, Tag } from "@/components/ui/Typography";
import { VideoFacade } from "@/components/ui/VideoFacade";
import { artist } from "@/content/artist";
import { navigation } from "@/content/navigation";
import { quotes } from "@/content/bio";
import { latestAlbum, latestRelease, news, releaseDuration, videos, wins } from "@/lib/content";
import { formatDate, formatLongDuration, joinNames } from "@/lib/format";
import { photoSrc, photoSrcSet } from "@/lib/photos";

const RUBRIC_VISUAL: Record<string, { photo?: string; cover?: string }> = {
  "/artiste/": { photo: "femua-ouverture-02" },
  "/parcours/": { photo: "femua-crew" },
  "/musique/": { cover: "https://cdn-images.dzcdn.net/images/cover/58ed24b25daaa953e3124147650d634f/250x250-000000-80-0-0.jpg" },
  "/shogun-in-lagos/": { cover: "https://cdn-images.dzcdn.net/images/cover/ecd43553e330f8709dd0d98790dd0219/250x250-000000-80-0-0.jpg" },
  "/titres/": { cover: "https://cdn-images.dzcdn.net/images/cover/fbf0eae26d11a7dd95cb7cfc36199226/250x250-000000-80-0-0.jpg" },
  "/connexions/": { photo: "femua-orchestre" },
  "/scene/": { photo: "femua-scene-large" },
  "/distinctions/": { photo: "femua-salut" },
  "/impact/": { photo: "femua-foule" },
  "/galerie/": { photo: "femua-magenta" },
  "/actus/": { cover: "https://cdn-images.dzcdn.net/images/cover/58954cde784865dfcff284adc54838e6/250x250-000000-80-0-0.jpg" },
  "/heritage/": { photo: "femua-micro-nb" },
};

const MILESTONES = [
  { year: "2009", title: "Kiff No Beat", text: "Un groupe, cinq voix, l'école du rap ivoirien moderne." },
  { year: "2013", title: "Mojo Trône", text: "Premier projet solo. Une couronne sur la pochette." },
  { year: "2022", title: "History", text: "L'album de « Tala », futur disque de diamant." },
  { year: "2023", title: "AFRIMA", text: "« Tala », Chanson de l'année à Dakar." },
  { year: "2025", title: "Le Félicia", text: "Plus de 30 000 personnes au stade Félix-Houphouët-Boigny." },
  { year: "2026", title: "Lagos", text: "SHOGUN IN LAGOS, 23 titres, quatorze invités." },
];

export default function HomePage() {
  const album = latestAlbum;
  const release = latestRelease;
  const albumGuests = [...new Set((album.tracks ?? []).flatMap((t) => t.feat ?? []))];
  const latestNews = news.slice(0, 3);
  const latestVideos = videos.filter((v) => v.kind === "clip").slice(0, 3);
  const quote = quotes[0];

  return (
    <>
      <Intro
        photoSrc={photoSrc("femua-portrait-nb", 1280)}
        photoSrcSet={photoSrcSet("femua-portrait-nb")}
        fullName={artist.fullName}
        tagline={artist.tagline}
      />

      {/* ── HERO ───────────────────────────────────────────── */}
      <section className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden pt-[var(--header-h)]">
        <div className="absolute inset-0 md:left-[30%]">
          <Photo id="femua-bras-leve" priority sizes="(min-width: 768px) 70vw, 100vw" className="h-full w-full" credit={false} />
        </div>
        <div className="absolute inset-0 bg-[linear-gradient(0deg,#0a0a0b_4%,rgba(10,10,11,0.55)_40%,rgba(10,10,11,0.1)_75%)] md:bg-[linear-gradient(90deg,#0a0a0b_28%,rgba(10,10,11,0.6)_52%,rgba(10,10,11,0)_80%),linear-gradient(0deg,#0a0a0b_0%,transparent_35%)]" />

        <div className="container-x relative pb-12 md:pb-16">
          <p className="kicker mb-6">
            <span className="text-[var(--era)]">The World of Didi B</span> · {artist.roles.join(" · ")}
          </p>
          <h1 className="display text-[clamp(6rem,22vw,21rem)] leading-[0.78]">
            <RevealLines lines={["Didi B"]} />
          </h1>
          <div className="mt-10 grid gap-10 md:grid-cols-[minmax(0,34rem)_1fr] md:items-end">
            <Reveal delay={0.2}>
              <p className="text-lg leading-relaxed text-bone/80 md:text-xl">{artist.intro}</p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  href="/artiste/"
                  className="rounded-full bg-bone px-6 py-3.5 text-sm font-semibold text-ink transition-colors hover:bg-[var(--era)]"
                >
                  Découvrir l'artiste
                </Link>
                <ArrowLink href="/parcours/">Le parcours, 1992 — 2026</ArrowLink>
              </div>
            </Reveal>
            <Reveal delay={0.35} className="md:justify-self-end">
              <Link href={`/musique/${release.slug}/`} className="group flex items-center gap-4 border-t border-bone/20 pt-4 md:max-w-xs">
                <Cover src={release.cover} alt="" size={250} className="!w-16 shrink-0" shadow={false} />
                <span>
                  <span className="kicker block text-[0.6rem] text-[var(--era)]">Dernière sortie</span>
                  <span className="display block text-2xl transition-colors group-hover:text-[var(--era)]">{release.title}</span>
                  <span className="block text-xs text-bone/55">{formatDate(release.date)}</span>
                </span>
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── LATEST ALBUM — SHOGUN IN LAGOS ─────────────────── */}
      <EraScope tint={album.tint}>
        <section aria-labelledby="latest-album" className="relative overflow-hidden py-28 md:py-40">
          <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_50%_at_75%_40%,color-mix(in_oklab,var(--era)_16%,transparent),transparent_70%)]" />
          <div className="container-x relative grid items-center gap-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-24">
            <Reveal className="relative">
              <Link href={releaseHref(album)} className="group block" aria-label={`${album.title} — page de l'album`}>
                <div className="overflow-hidden">
                  <Cover src={album.cover} alt={`Pochette de ${album.title}`} size={1000} className="transition-transform duration-[1400ms] group-hover:scale-[1.03]" />
                </div>
              </Link>
              <p className="mono absolute -bottom-7 left-0 text-[0.62rem] tracking-[0.18em] text-bone/45 uppercase">
                {album.label}
              </p>
            </Reveal>
            <div>
              <Reveal>
                <p className="kicker mb-6 flex items-center gap-3">
                  <span className="text-[var(--era)]">Latest Album</span>
                  <span aria-hidden className="h-px w-8 bg-current opacity-40" />
                  {formatDate(album.date)}
                </p>
                <h2 id="latest-album" className="display text-[clamp(3.6rem,9vw,8.5rem)]">
                  Shogun <span className="accent">in</span> Lagos
                </h2>
                <p className="mt-8 max-w-xl text-lg leading-relaxed text-bone/80">{album.summary}</p>
              </Reveal>
              <Reveal delay={0.1}>
                <dl className="mt-10 grid max-w-lg grid-cols-3 gap-6 border-y border-bone/15 py-6">
                  <div>
                    <dt className="kicker text-[0.6rem]">Titres</dt>
                    <dd className="display mt-1 text-4xl">{album.tracks?.length}</dd>
                  </div>
                  <div>
                    <dt className="kicker text-[0.6rem]">Durée</dt>
                    <dd className="display mt-1 text-4xl">{formatLongDuration(releaseDuration(album)).replace(" min", "")}</dd>
                  </div>
                  <div>
                    <dt className="kicker text-[0.6rem]">Invités</dt>
                    <dd className="display mt-1 text-4xl">{albumGuests.length}</dd>
                  </div>
                </dl>
                <p className="mt-6 max-w-xl text-sm leading-relaxed text-bone/60">
                  Avec <span className="text-bone">{joinNames(albumGuests)}</span>.
                </p>
                <div className="mt-10 flex flex-wrap items-center gap-5">
                  <Link
                    href={releaseHref(album)}
                    className="rounded-full bg-[var(--era)] px-6 py-3.5 text-sm font-semibold text-ink transition-opacity hover:opacity-85"
                  >
                    Entrer dans l'album
                  </Link>
                  <ArrowLink href={album.links?.deezer ?? "#"}>Écouter sur Deezer</ArrowLink>
                </div>
              </Reveal>
            </div>
          </div>
        </section>
      </EraScope>

      {/* ── LATEST RELEASE + CLIPS ─────────────────────────── */}
      <EraScope tint={release.tint}>
        <section aria-labelledby="latest-release" className="border-y border-bone/10 bg-ink-2 py-20 md:py-28">
          <div className="container-x grid gap-14 lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] lg:gap-20">
            <Reveal>
              <p className="kicker mb-5">
                <span className="text-[var(--era)]">Latest Release</span> · Dernière sortie
              </p>
              <div className="flex gap-6">
                <Cover src={release.cover} alt={`Pochette de ${release.title}`} size={500} className="!w-36 shrink-0 md:!w-44" />
                <div>
                  <h2 id="latest-release" className="display text-5xl md:text-6xl">
                    {release.title}
                  </h2>
                  <p className="mt-2 text-sm text-bone/70">{release.credit ?? "Didi B"}</p>
                  <p className="mono mt-3 text-xs tracking-[0.14em] text-bone/45 uppercase">{formatDate(release.date)}</p>
                </div>
              </div>
              {release.summary && <p className="mt-7 text-[0.95rem] leading-relaxed text-bone/70">{release.summary}</p>}
              <div className="mt-7">
                <PlatformLinks links={release.links} compact />
              </div>
            </Reveal>
            <div>
              <div className="mb-6 flex items-end justify-between gap-6">
                <p className="kicker">Derniers clips</p>
                <ArrowLink href="/galerie/#clips">Tous les clips</ArrowLink>
              </div>
              <div className="grid gap-5 sm:grid-cols-2">
                {latestVideos.map((v, i) => (
                  <Reveal key={v.id} delay={i * 0.08} className={i === 0 ? "sm:col-span-2" : ""}>
                    <VideoFacade id={v.id} title={v.title} />
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </section>
      </EraScope>

      {/* ── LE MONDE DE DIDI B ─────────────────────────────── */}
      <section className="py-28 md:py-40">
        <div className="container-x grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionHeader
              number="01"
              kicker="The Artist"
              title="Un nom, une trajectoire"
              accent="trajectoire"
              intro={
                <p>
                  Fils d'un pianiste-acteur et d'une danseuse-chorégraphe, à l'image dès l'âge de trois ans, cofondateur de Kiff No Beat
                  puis artiste solo couronné de Dakar à Dallas : Didi B a fait de chaque étape un chapitre.
                </p>
              }
            />
            <Reveal delay={0.1}>
              <dl className="mt-12 grid max-w-2xl gap-x-10 sm:grid-cols-2">
                {artist.identity.map((i) => (
                  <div key={i.label} className="flex justify-between gap-6 border-b border-bone/10 py-3.5 text-sm">
                    <dt className="text-bone/50">{i.label}</dt>
                    <dd className="text-right">{i.value}</dd>
                  </div>
                ))}
              </dl>
              <ArrowLink href="/artiste/" className="mt-10">
                Lire la biographie
              </ArrowLink>
            </Reveal>
          </div>
          <div className="relative grid grid-cols-5 gap-4 lg:col-span-5">
            <Reveal className="col-span-3 mt-16">
              <Photo id="femua-ouverture-02" sizes="(min-width: 1024px) 25vw, 60vw" className="aspect-[3/4]" />
            </Reveal>
            <Reveal delay={0.15} className="col-span-2">
              <Photo id="femua-micro-nb" sizes="(min-width: 1024px) 16vw, 40vw" className="aspect-[3/4]" />
              <p className="kicker mt-4 text-[0.6rem] leading-relaxed">FEMUA 15 — Abidjan, avril 2023</p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── REPÈRES ─────────────────────────────────────────── */}
      <section aria-labelledby="reperes" className="border-t border-bone/10 py-24 md:py-32">
        <div className="container-x">
          <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
            <SectionHeader number="02" kicker="The Journey" title="Six repères" accent="repères" size="md" />
            <ArrowLink href="/parcours/">Toute la chronologie</ArrowLink>
          </div>
          <ol className="grid border-t border-l border-bone/10 sm:grid-cols-2 lg:grid-cols-3">
            {MILESTONES.map((m, i) => (
              <Reveal as="li" key={m.year} delay={(i % 3) * 0.08} className="group border-r border-b border-bone/10 p-7 transition-colors duration-500 hover:bg-ink-2 md:p-9">
                <p className="display text-[clamp(4rem,7vw,6.5rem)] leading-none text-transparent transition-colors duration-700 [-webkit-text-stroke:1px_rgba(237,232,223,0.35)] group-hover:text-[var(--era)] group-hover:[-webkit-text-stroke:1px_transparent]">
                  {m.year}
                </p>
                <p className="display mt-5 text-2xl">{m.title}</p>
                <p className="mt-2 text-sm leading-relaxed text-bone/60">{m.text}</p>
              </Reveal>
            ))}
          </ol>
          <p className="mono mt-6 text-[0.65rem] tracking-[0.14em] text-bone/40 uppercase">
            {wins.length} distinctions remportées · sources détaillées dans chaque rubrique
          </p>
        </div>
      </section>

      {/* ── LES UNIVERS (index des rubriques) ───────────────── */}
      <section aria-labelledby="univers" className="py-24 md:py-32">
        <div className="container-x">
          <SectionHeader number="03" kicker="Explorer" title="Douze univers" accent="univers" size="md" />
          <ul className="mt-14 border-t border-bone/10">
            {navigation.map((n) => {
              const v = RUBRIC_VISUAL[n.href];
              return (
                <li key={n.href} className="border-b border-bone/10">
                  <Link href={n.href} className="group relative grid grid-cols-[2.5rem_1fr_auto] items-center gap-4 py-5 md:grid-cols-[4rem_1fr_12rem_auto] md:py-6">
                    <span className="mono text-xs text-[var(--era)]">{n.n}</span>
                    <span className="display text-[clamp(2rem,5vw,4.2rem)] leading-none transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:translate-x-3">
                      {n.label}
                    </span>
                    <span className="kicker hidden text-[0.62rem] md:block">{n.en}</span>
                    <span className="relative h-12 w-12 overflow-hidden md:h-16 md:w-24">
                      {v?.photo && (
                        <img
                          src={photoSrc(v.photo, 640)}
                          alt=""
                          loading="lazy"
                          className="photo-treat h-full w-full object-cover opacity-40 transition-opacity duration-700 group-hover:opacity-100"
                        />
                      )}
                      {v?.cover && (
                        <img src={v.cover} alt="" loading="lazy" className="h-full w-full object-cover opacity-40 grayscale transition-all duration-700 group-hover:opacity-100 group-hover:grayscale-0" />
                      )}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* ── CITATION ────────────────────────────────────────── */}
      {quote && (
        <section className="relative overflow-hidden py-28 md:py-40">
          <div className="absolute inset-0 opacity-30">
            <Photo id="femua-faisceaux" sizes="100vw" className="h-full w-full" credit={false} />
          </div>
          <div className="absolute inset-0 bg-ink/70" />
          <Reveal className="container-x relative">
            <blockquote className="mx-auto max-w-5xl text-center">
              <p className="font-serif text-[clamp(2.2rem,5.5vw,5rem)] leading-[1.05] italic">« {quote.text} »</p>
              <footer className="kicker mt-8">
                {quote.author} — {quote.context}
              </footer>
            </blockquote>
          </Reveal>
        </section>
      )}

      {/* ── ACTUALITÉS ──────────────────────────────────────── */}
      <section aria-labelledby="actus" className="py-24 md:py-32">
        <div className="container-x">
          <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
            <SectionHeader number="04" kicker="News & Updates" title="Actualités" size="md" />
            <ArrowLink href="/actus/">Toutes les actualités</ArrowLink>
          </div>
          <div className="grid gap-10 md:grid-cols-3">
            {latestNews.map((n, i) => (
              <Reveal key={n.slug} delay={i * 0.08}>
                <NewsCard item={n} featured={i === 0} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── ENTRÉE HÉRITAGE ─────────────────────────────────── */}
      <section className="container-x">
        <Link href="/heritage/" className="group block border-y border-bone/10 py-16 md:py-24">
          <p className="kicker mb-6">12 — The Legacy</p>
          <p className="display text-[clamp(3rem,9vw,9rem)] transition-colors duration-700 group-hover:text-[var(--era)]">
            <AccentTitle text="Ce qui reste" accent="reste" />
            <span className="ml-4 inline-block transition-transform duration-700 group-hover:translate-x-4">→</span>
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            <Tag>Kiff No Beat</Tag>
            <Tag>Diamant</Tag>
            <Tag>Le Félicia</Tag>
            <Tag>Le continent</Tag>
          </div>
        </Link>
      </section>
    </>
  );
}
