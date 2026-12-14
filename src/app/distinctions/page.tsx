import { SourceNote } from "@/components/ui/Links";
import { Counter } from "@/components/ui/Counter";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import type { AwardResult } from "@/content/types";
import { awards, certifications } from "@/lib/content";
import { formatDate, year } from "@/lib/format";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Distinctions",
  description: "Les récompenses de Didi B — AFRIMA, TRACE Awards, Kundé d'Or, PRIMUD, AFRIMMA — et ses certifications. Victoires et nominations clairement distinguées.",
  path: "/distinctions/",
});

const RESULT: Record<AwardResult, { label: string; cls: string }> = {
  win: { label: "Lauréat", cls: "bg-[var(--era)] text-ink" },
  nomination: { label: "Nommé", cls: "border border-bone/30 text-bone/80" },
  declined: { label: "Décliné", cls: "border border-dashed border-bone/30 text-bone/60" },
};

export default function AwardsPage() {
  const wins = awards.filter((a) => a.result === "win");
  const noms = awards.filter((a) => a.result === "nomination");
  const years = [...new Set(awards.map((a) => year(a.date)))].sort((a, b) => b.localeCompare(a));
  const ceremonies = new Set(wins.map((a) => a.ceremony)).size;

  return (
    <>
      <PageHero
        number="08"
        kicker="Awards & Achievements"
        title="Distinc- / tions"
        accent="tions"
        photo="femua-salut"
        intro={
          <p>
            Une récompense, une nomination et une simple participation ne se valent pas : chaque ligne indique clairement le résultat.
            Seules les informations confirmées par une source sont publiées.
          </p>
        }
      />

      <section className="container-x py-16 md:py-20" aria-label="En chiffres">
        <dl className="grid grid-cols-2 border-t border-l border-bone/10 md:grid-cols-4">
          {[
            { v: wins.length, l: "distinctions remportées" },
            { v: ceremonies, l: "cérémonies différentes" },
            { v: noms.length, l: "nominations non converties" },
            { v: certifications.length, l: "certifications d'albums" },
          ].map((s) => (
            <div key={s.l} className="border-r border-b border-bone/10 p-6 md:p-8">
              <dd className="display text-[clamp(3.5rem,7vw,6rem)] leading-none text-[var(--era)]">
                <Counter value={s.v} />
              </dd>
              <dt className="mt-3 text-sm text-bone/65">{s.l}</dt>
            </div>
          ))}
        </dl>
      </section>

      <section className="container-x pb-16 md:pb-24" aria-labelledby="palmares">
        <h2 id="palmares" className="display mb-10 text-[clamp(2.6rem,6vw,5rem)]">
          Le <span className="accent">palmarès</span>
        </h2>
        {years.map((y) => (
          <div key={y} className="grid gap-4 border-t border-bone/15 py-8 md:grid-cols-[10rem_1fr] md:gap-10">
            <p className="display text-6xl leading-none text-transparent [-webkit-text-stroke:1px_rgba(237,232,223,0.45)] md:sticky md:top-28 md:self-start">{y}</p>
            <ul className="space-y-4">
              {awards
                .filter((a) => year(a.date) === y)
                .map((a) => (
                  <Reveal as="li" key={a.edition + a.category}>
                    <article className={`grid gap-4 border border-bone/10 p-5 md:grid-cols-[1fr_auto] md:items-start md:p-6 ${a.result === "win" ? "bg-ink-2" : ""}`}>
                      <div>
                        <p className="kicker text-[0.6rem]">
                          {a.edition}
                          {a.place ? ` · ${a.place}` : ""}
                        </p>
                        <h3 className="display mt-2 text-3xl leading-[0.95]">{a.ceremony}</h3>
                        <p className="mt-2 text-bone/85">
                          {a.category}
                          {a.work && <span className="text-[var(--era)]"> — « {a.work} »</span>}
                        </p>
                        {a.result === "nomination" && a.note && <p className="mt-2 text-sm text-bone/50">{a.note}</p>}
                        <SourceNote keys={a.sources} className="mt-4" />
                      </div>
                      <div className="flex items-center gap-3 md:flex-col md:items-end">
                        <span className={`mono rounded-full px-3 py-1 text-[0.65rem] tracking-[0.14em] uppercase ${RESULT[a.result].cls}`}>
                          {RESULT[a.result].label}
                        </span>
                        <span className="mono text-xs text-bone/40">{formatDate(a.date)}</span>
                      </div>
                    </article>
                  </Reveal>
                ))}
            </ul>
          </div>
        ))}
      </section>

      <section className="border-t border-bone/10 py-16 md:py-24" aria-labelledby="certifications">
        <div className="container-x">
          <h2 id="certifications" className="display mb-10 text-[clamp(2.6rem,6vw,5rem)]">
            Certifi<span className="accent">cations</span>
          </h2>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {certifications.map((c) => (
              <li key={c.release.slug + c.level} className="border border-bone/10 p-6" style={{ "--era": c.release.tint } as React.CSSProperties}>
                <p className="display text-5xl text-[var(--era)]">{c.level}</p>
                <p className="mt-3 font-medium">{c.release.title}</p>
                <p className="mono mt-2 text-[0.65rem] tracking-[0.14em] text-bone/50 uppercase">
                  {c.body} · {formatDate(c.date)}
                </p>
                <SourceNote keys={c.sources} className="mt-4" />
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
