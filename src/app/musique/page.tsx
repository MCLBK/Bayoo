import Link from "next/link";
import { ReleaseCard, releaseHref } from "@/components/music/Release";
import { EraScope, PlatformLinks } from "@/components/ui/Links";
import { Cover } from "@/components/ui/Media";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader, Tag } from "@/components/ui/Typography";
import { artist } from "@/content/artist";
import { appearances, formatLabel, latestAlbum, projects, releaseDuration, singles } from "@/lib/content";
import { formatDate, formatLongDuration, year } from "@/lib/format";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "La musique",
  description:
    "La discographie de Didi B : Mojo Trône, History (Mojotrône II), Before Olympia, DIYILEM & BAZARHOFF : GENIUS, Juventus Nueva Era, SHOGUN IN LAGOS — albums, EP, singles et collaborations.",
  path: "/musique/",
});

export default function MusicPage() {
  const flagship = latestAlbum;
  const others = projects.filter((p) => p.slug !== flagship.slug);

  return (
    <>
      <PageHero
        number="03"
        kicker="The Music"
        title="La / musique"
        accent="musique"
        intro={
          <p>
            {projects.length} projets solo, des singles-repères et des collaborations de Lagos à Paris. Dates, formats et tracklists
            issus des catalogues officiels.
          </p>
        }
        aside={
          <nav aria-label="Sections de la discographie" className="flex flex-wrap gap-2">
            {[
              ["#albums", "Albums & EP"],
              ["#singles", "Singles"],
              ["#collaborations", "Collaborations"],
            ].map(([href, label]) => (
              <a key={href} href={href} className="rounded-full border border-bone/20 px-4 py-2 text-sm transition-colors hover:border-bone">
                {label}
              </a>
            ))}
          </nav>
        }
      />

      {/* ── Projet phare ── */}
      <EraScope tint={flagship.tint}>
        <section id="albums" className="scroll-mt-24 py-20 md:py-28" aria-labelledby="albums-title">
          <div className="container-x">
            <h2 id="albums-title" className="sr-only">
              Albums et EP
            </h2>
            <Link
              href={releaseHref(flagship)}
              className="group relative grid items-center gap-10 overflow-hidden border border-[var(--era)]/40 bg-[radial-gradient(80%_100%_at_100%_0%,color-mix(in_oklab,var(--era)_22%,transparent),transparent_60%)] p-6 md:grid-cols-[minmax(0,22rem)_1fr] md:gap-16 md:p-12"
            >
              <Cover src={flagship.cover} alt={`Pochette de ${flagship.title}`} size={1000} className="transition-transform duration-1000 group-hover:scale-[1.02]" />
              <div>
                <div className="flex flex-wrap gap-2">
                  <Tag tone="era">Dernier album</Tag>
                  <Tag>{formatLabel[flagship.format]}</Tag>
                  <Tag>{formatDate(flagship.date)}</Tag>
                </div>
                <p className="display mt-6 text-[clamp(3.2rem,8vw,7.5rem)]">{flagship.title}</p>
                <p className="mt-5 max-w-xl text-lg leading-relaxed text-bone/75">{flagship.summary}</p>
                <p className="mono mt-8 text-xs tracking-[0.14em] text-bone/50 uppercase">
                  {flagship.tracks?.length} titres · {formatLongDuration(releaseDuration(flagship))} · {flagship.label}
                </p>
                <span className="mt-8 inline-flex items-center gap-3 rounded-full bg-[var(--era)] px-6 py-3 text-sm font-semibold text-ink">
                  Ouvrir la page de l'album <span aria-hidden>→</span>
                </span>
              </div>
            </Link>
          </div>
        </section>
      </EraScope>

      {/* ── Albums & EP ── */}
      <section className="pb-24 md:pb-32" aria-labelledby="discographie">
        <div className="container-x">
          <SectionHeader kicker="Albums & EP" title="Discographie" number="03.1" size="md" as="h2" />
          <ol className="mt-14 grid grid-cols-2 gap-x-6 gap-y-14 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-10">
            {others.map((r, i) => (
              <Reveal as="li" key={r.slug} delay={(i % 4) * 0.06}>
                <ReleaseCard release={r} index={others.length - i} />
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* ── Singles ── */}
      <section id="singles" className="scroll-mt-24 border-t border-bone/10 py-24 md:py-32" aria-labelledby="singles-title">
        <div className="container-x">
          <SectionHeader
            kicker="Singles"
            title="Hors albums"
            accent="albums"
            number="03.2"
            size="md"
            intro={<p>Une sélection de singles publiés hors projet. Les singles extraits des albums sont présentés sur la page de chaque album.</p>}
          />
          <ol className="mt-14 grid grid-cols-2 gap-x-6 gap-y-12 md:grid-cols-3 lg:grid-cols-5">
            {singles.map((r, i) => (
              <Reveal as="li" key={r.slug} delay={(i % 5) * 0.05}>
                <ReleaseCard release={r} />
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* ── Collaborations ── */}
      <section id="collaborations" className="scroll-mt-24 border-t border-bone/10 py-24 md:py-32" aria-labelledby="collab-title">
        <div className="container-x">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeader kicker="Collaborations" title="Invité" accent="Invité" number="03.3" size="md" intro={<p>Les titres d'autres artistes sur lesquels Didi B apparaît.</p>} />
            <Link href="/connexions/" className="text-sm text-[var(--era)]">
              <span className="link-underline">Toutes les connexions →</span>
            </Link>
          </div>
          <ul className="mt-12 border-t border-bone/10">
            {appearances.map((r) => (
              <li key={r.slug} className="border-b border-bone/10">
                <Link href={releaseHref(r)} className="group grid grid-cols-[4rem_1fr_auto] items-center gap-5 py-4 md:grid-cols-[5rem_1fr_14rem_auto] md:gap-8">
                  <Cover src={r.cover} alt="" size={250} shadow={false} className="transition-transform duration-700 group-hover:scale-105" />
                  <span>
                    <span className="display block text-3xl transition-colors group-hover:text-[var(--era)]">{r.title}</span>
                    <span className="text-sm text-bone/55">{r.credit}</span>
                  </span>
                  <span className="mono hidden text-xs tracking-[0.14em] text-bone/45 uppercase md:block">{r.label}</span>
                  <span className="mono text-xs text-bone/50">{year(r.date)}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="container-x pb-10">
        <div className="border-t border-bone/10 pt-10">
          <PlatformLinks label="Toute la discographie sur" links={{ ...artist.links }} />
        </div>
      </section>
    </>
  );
}
