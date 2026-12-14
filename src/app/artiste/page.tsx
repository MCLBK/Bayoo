import { ArrowLink, SourceNote } from "@/components/ui/Links";
import { Photo } from "@/components/ui/Media";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { AccentTitle } from "@/components/ui/Typography";
import { artist } from "@/content/artist";
import { bio } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "L'artiste",
  description:
    "La biographie de Didi B, de Ki-Yi à Lagos : ses origines artistiques, Kiff No Beat, la construction de sa carrière solo et son rayonnement africain.",
  path: "/artiste/",
});

export default function ArtistPage() {
  return (
    <>
      <PageHero
        number="01"
        kicker="The Artist"
        title="Bassa Zéréhoué / Diyilem"
        accent="Diyilem"
        photo="femua-portrait-nb"
        intro={<p>Sept chapitres pour raconter un parcours public : une enfance sur scène, un groupe fondateur, une couronne, un continent.</p>}
        aside={
          <dl className="grid min-w-[16rem] gap-0 text-sm">
            {artist.identity.map((i) => (
              <div key={i.label} className="flex justify-between gap-6 border-b border-bone/15 py-2.5">
                <dt className="text-bone/50">{i.label}</dt>
                <dd className="text-right">{i.value}</dd>
              </div>
            ))}
          </dl>
        }
      />

      <div className="container-x relative grid gap-16 py-20 lg:grid-cols-[14rem_1fr] lg:gap-20 md:py-28">
        {/* Sommaire des chapitres (ordinateur) */}
        <nav aria-label="Chapitres" className="hidden lg:block">
          <ol className="sticky top-[calc(var(--header-h)+2rem)] space-y-3 border-l border-bone/10 pl-5">
            {bio.map((c) => (
              <li key={c.id}>
                <a href={`#${c.id}`} className="group block">
                  <span className="mono mr-2 text-[0.65rem] text-[var(--era)]">{c.number}</span>
                  <span className="text-sm text-bone/60 transition-colors group-hover:text-bone">{c.kicker}</span>
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="space-y-28 md:space-y-40">
          {bio.map((c, idx) => (
            <article key={c.id} id={c.id} className="scroll-mt-28" aria-labelledby={`${c.id}-title`}>
              <div className={`grid gap-10 md:gap-14 ${c.photo ? "xl:grid-cols-[minmax(0,1fr)_minmax(0,0.8fr)]" : ""}`}>
                <div>
                  <Reveal>
                    <p className="kicker mb-5 flex flex-wrap items-center gap-3">
                      <span className="text-[var(--era)]">{c.number}</span>
                      <span aria-hidden className="h-px w-8 bg-current opacity-40" />
                      {c.kicker}
                      <span className="mono text-bone/40">· {c.years}</span>
                    </p>
                    <h2 id={`${c.id}-title`} className="display text-[clamp(2.8rem,6.5vw,6rem)]">
                      <AccentTitle text={c.title} accent={c.accent} />
                    </h2>
                  </Reveal>
                  <Reveal delay={0.1} className="prose-edito mt-8 max-w-2xl text-[1.08rem] leading-[1.75] text-bone/80">
                    {c.paragraphs.map((p, i) => (
                      <p key={i} className={i === 0 && idx === 0 ? "first-letter:float-left first-letter:mr-3 first-letter:font-[family-name:var(--font-display)] first-letter:text-7xl first-letter:leading-[0.8] first-letter:font-extrabold first-letter:text-[var(--era)]" : ""}>
                        {p}
                      </p>
                    ))}
                  </Reveal>
                  {c.quote && (
                    <Reveal delay={0.15}>
                      <blockquote className="mt-12 max-w-2xl border-l-2 border-[var(--era)] pl-6">
                        <p className="font-serif text-[clamp(1.8rem,3.4vw,2.8rem)] leading-tight italic">« {c.quote.text} »</p>
                        <footer className="kicker mt-4 normal-case tracking-[0.08em]">
                          {c.quote.author} — {c.quote.context}
                        </footer>
                      </blockquote>
                    </Reveal>
                  )}
                  <SourceNote keys={c.sources} className="mt-8" />
                </div>
                {c.photo && (
                  <Reveal delay={0.15} className="xl:pt-24">
                    <Photo id={c.photo} sizes="(min-width: 1280px) 30vw, 90vw" className="aspect-[4/5]" />
                  </Reveal>
                )}
              </div>
            </article>
          ))}

          <div className="flex flex-wrap gap-8 border-t border-bone/10 pt-10">
            <ArrowLink href="/parcours/">Suivre la chronologie</ArrowLink>
            <ArrowLink href="/musique/">Écouter la discographie</ArrowLink>
            <ArrowLink href="/heritage/">Lire « The Legacy »</ArrowLink>
          </div>
        </div>
      </div>
    </>
  );
}
