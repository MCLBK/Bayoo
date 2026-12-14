import { ArrowLink, SourceNote } from "@/components/ui/Links";
import { Photo } from "@/components/ui/Media";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { legacy } from "@/content/artist";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Héritage",
  description: "The Legacy : une lecture nuancée de la contribution de Didi B au rap ivoirien — Kiff No Beat, le premier diamant, le stade Félix-Houphouët-Boigny, le continent.",
  path: "/heritage/",
});

export default function LegacyPage() {
  return (
    <>
      <PageHero number="12" kicker="The Legacy" title="Ce qui / reste" accent="reste" photo="femua-micro-nb" intro={<p>{legacy.intro}</p>} />

      <section className="container-x py-20 md:py-28">
        <p className="kicker mb-12 text-bone/45">Lecture éditoriale — aucune déclaration n'est prêtée à l'artiste</p>
        <ol className="space-y-px">
          {legacy.pillars.map((p, i) => (
            <Reveal as="li" key={p.number}>
              <article className="grid gap-6 border-t border-bone/15 py-14 md:grid-cols-[8rem_minmax(0,1fr)_minmax(0,1.4fr)] md:gap-12 md:py-20">
                <p className="font-serif text-6xl leading-none italic text-[var(--era)] md:text-7xl">{p.number}</p>
                <h2 className="display text-[clamp(2.4rem,5vw,4.5rem)]">{p.title}</h2>
                <div>
                  <p className="text-[1.1rem] leading-[1.8] text-bone/80">{p.text}</p>
                  <SourceNote keys={p.sources} className="mt-6" />
                </div>
              </article>
              {i === 1 && (
                <div className="grid grid-cols-2 gap-4 pb-14 md:grid-cols-3">
                  <Photo id="femua-gros-plan" sizes="33vw" className="aspect-square" />
                  <Photo id="femua-orchestre" sizes="33vw" className="aspect-square" />
                  <Photo id="cotonou-2025" sizes="33vw" className="hidden aspect-square md:block" />
                </div>
              )}
            </Reveal>
          ))}
        </ol>
      </section>

      <section className="container-x">
        <div className="border-y border-bone/10 py-20 text-center md:py-28">
          <p className="mx-auto max-w-3xl font-serif text-[clamp(2rem,4.5vw,3.8rem)] leading-tight italic">{legacy.outro}</p>
          <div className="mt-10 flex flex-wrap justify-center gap-8">
            <ArrowLink href="/actus/">Suivre l'actualité</ArrowLink>
            <ArrowLink href="/shogun-in-lagos/">Le dernier chapitre</ArrowLink>
          </div>
        </div>
      </section>
    </>
  );
}
