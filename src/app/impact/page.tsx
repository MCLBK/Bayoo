import { SourceNote } from "@/components/ui/Links";
import { Counter } from "@/components/ui/Counter";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { computedStats, externalStats } from "@/lib/content";
import { formatDate } from "@/lib/format";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Impact",
  description: "Didi B en chiffres : projets, distinctions, certifications, collaborations, audiences. Chaque donnée est datée et sourcée.",
  path: "/impact/",
});

export default function ImpactPage() {
  return (
    <>
      <PageHero
        number="09"
        kicker="Numbers & Impact"
        title="En / chiffres"
        accent="chiffres"
        photo="femua-foule"
        intro={
          <p>
            Aucun chiffre sans source, aucun chiffre sans date. Les compteurs du haut sont calculés à partir des données vérifiées du site ;
            ceux du bas proviennent de sources externes, relevées à la date indiquée.
          </p>
        }
      />

      <section className="container-x py-16 md:py-24" aria-labelledby="donnees-site">
        <h2 id="donnees-site" className="kicker mb-8">
          Calculé à partir du site · toujours à jour
        </h2>
        <dl className="grid border-t border-l border-bone/10 sm:grid-cols-2 lg:grid-cols-5">
          {computedStats.map((s, i) => (
            <Reveal key={s.id} delay={i * 0.05} className="border-r border-b border-bone/10 p-6 md:p-8">
              <dd className="display text-[clamp(4rem,7vw,6.5rem)] leading-none">
                <Counter value={s.value} />
              </dd>
              <dt className="mt-4 font-medium">{s.label}</dt>
              <p className="mt-2 text-sm leading-relaxed text-bone/55">{s.detail}</p>
            </Reveal>
          ))}
        </dl>
      </section>

      <section className="border-t border-bone/10 py-16 md:py-24" aria-labelledby="donnees-externes">
        <div className="container-x">
          <h2 id="donnees-externes" className="kicker mb-8">
            Sources externes · datées
          </h2>
          <ul className="space-y-px">
            {externalStats.map((s, i) => (
              <Reveal as="li" key={s.id} delay={i * 0.05}>
                <article className="grid gap-6 border-b border-bone/10 py-10 md:grid-cols-[minmax(0,1.1fr)_1fr] md:items-end md:gap-12">
                  <p className="display text-[clamp(4.5rem,12vw,11rem)] leading-[0.8] text-[var(--era)]">
                    <Counter value={s.value} prefix={s.prefix} suffix={s.suffix} />
                  </p>
                  <div>
                    <h3 className="text-xl font-semibold">{s.label}</h3>
                    <p className="mt-2 text-bone/65">{s.detail}</p>
                    <p className="mono mt-4 text-[0.65rem] tracking-[0.14em] text-bone/45 uppercase">Relevé : {formatDate(s.asOf)}</p>
                    <SourceNote keys={s.sources} className="mt-4" />
                  </div>
                </article>
              </Reveal>
            ))}
          </ul>
          <p className="mt-10 max-w-2xl text-sm text-bone/50">
            Les audiences de streaming globales (Spotify, Apple Music, YouTube cumulé) ne sont pas affichées faute de source officielle
            publique. Elles seront ajoutées dès qu'une donnée vérifiable sera disponible.
          </p>
        </div>
      </section>
    </>
  );
}
