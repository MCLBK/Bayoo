import Link from "next/link";
import { releaseHref } from "@/components/music/Release";
import { EraScope, PlatformLinks, SourceNote } from "@/components/ui/Links";
import { Cover } from "@/components/ui/Media";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { VideoFacade } from "@/components/ui/VideoFacade";
import { getRelease, stories } from "@/lib/content";
import { joinNames, pad2 } from "@/lib/format";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Titres & histoires",
  description: "Neuf morceaux-repères de Didi B racontés en contexte : Tala, En Haut, Arafat, Shogun, Padré Veli, THE TOP, Juventus, JE M'APPELLE, PARTY.",
  path: "/titres/",
});

export default function StoriesPage() {
  return (
    <>
      <PageHero
        number="05"
        kicker="Tracks & Stories"
        title="Titres & / histoires"
        accent="histoires"
        intro={<p>Neuf morceaux, neuf contextes. Pas de paroles reproduites : seulement ce qui s'est passé autour de chaque titre, et où l'écouter.</p>}
      />
      <ol className="container-x">
        {stories.map((s, i) => {
          const release = getRelease(s.releaseSlug);
          const flip = i % 2 === 1;
          return (
            <EraScope key={s.slug} tint={release?.tint}>
              <li className="grid gap-10 border-b border-bone/10 py-20 md:py-28 lg:grid-cols-12 lg:items-center lg:gap-16">
                <Reveal className={`relative lg:col-span-5 ${flip ? "lg:order-2 lg:col-start-8" : ""}`}>
                  <span
                    aria-hidden
                    className="display pointer-events-none absolute -top-16 -left-4 text-[10rem] leading-none text-transparent [-webkit-text-stroke:1px_rgba(237,232,223,0.12)] md:-top-24 md:text-[14rem]"
                  >
                    {pad2(i + 1)}
                  </span>
                  <div className="relative">
                    {s.video ? <VideoFacade id={s.video} title={`${s.title} — clip officiel`} /> : <Cover src={s.cover} alt={`Pochette de ${s.title}`} size={500} className="mx-auto max-w-sm" />}
                  </div>
                </Reveal>
                <Reveal delay={0.1} className={`lg:col-span-6 ${flip ? "lg:order-1 lg:col-start-1" : "lg:col-start-7"}`}>
                  <p className="kicker mb-4 flex flex-wrap items-center gap-3">
                    <span className="text-[var(--era)]">{s.year}</span>
                    <span aria-hidden className="h-px w-6 bg-current opacity-40" />
                    {release && (
                      <Link href={releaseHref(release)} className="link-underline hover:text-bone">
                        {release.title}
                      </Link>
                    )}
                  </p>
                  <h2 className="display text-[clamp(3rem,7vw,6.5rem)]">{s.title}</h2>
                  {s.feat && <p className="mt-2 text-lg text-[var(--era)]">feat. {joinNames(s.feat)}</p>}
                  {s.marker && (
                    <p className="mono mt-6 inline-block border border-bone/20 px-3 py-1.5 text-[0.68rem] tracking-[0.14em] uppercase">{s.marker}</p>
                  )}
                  <p className="mt-6 max-w-xl text-[1.05rem] leading-[1.75] text-bone/80">{s.text}</p>
                  <div className="mt-8">
                    <PlatformLinks links={s.links} compact />
                  </div>
                  <SourceNote keys={s.sources} className="mt-6" />
                </Reveal>
              </li>
            </EraScope>
          );
        })}
      </ol>
    </>
  );
}
