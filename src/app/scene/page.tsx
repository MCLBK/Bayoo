import { Gallery } from "@/components/gallery/Lightbox";
import { SourceNote } from "@/components/ui/Links";
import { MediaPlaceholder, Photo } from "@/components/ui/Media";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/Typography";
import { pastConcerts, upcomingConcerts } from "@/lib/content";
import { photoItems } from "@/lib/gallery";
import { formatDate, formatDateShort, year } from "@/lib/format";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Sur scène",
  description: "Les grandes scènes de Didi B : Palais de la Culture, Élysée Montmartre, l'Olympia, le stade Félix-Houphouët-Boigny, le Zénith de Paris, le New Afrika Shrine de Lagos.",
  path: "/scene/",
});

export default function StagePage() {
  const highlights = pastConcerts.filter((c) => c.highlight);
  const live = photoItems().filter((p) => p.tags?.includes("live")).slice(0, 8);
  const highlightPhotos = ["femua-bras-leve", "femua-scene-large", "femua-foule", "femua-faisceaux"];

  return (
    <>
      <PageHero
        number="07"
        kicker="On Stage"
        title="Sur / scène"
        accent="scène"
        photo="femua-scene-large"
        intro={<p>Des salles d'Abidjan aux stades, de Paris à Lagos. Seules les dates documentées par une source sont listées.</p>}
      />

      {/* ── À venir ── */}
      <section aria-labelledby="a-venir" className="container-x py-16 md:py-20">
        <div className="grid gap-8 border border-bone/15 p-6 md:grid-cols-[16rem_1fr] md:p-10">
          <h2 id="a-venir" className="display text-4xl">
            À <span className="accent">venir</span>
          </h2>
          {upcomingConcerts.length ? (
            <ul className="divide-y divide-bone/10">
              {upcomingConcerts.map((c) => (
                <li key={c.date + c.venue} className="flex flex-wrap items-center justify-between gap-4 py-4">
                  <span className="mono text-sm text-[var(--era)]">{formatDate(c.date)}</span>
                  <span className="display text-2xl">{c.venue}</span>
                  <span className="text-bone/60">
                    {c.city}, {c.country}
                  </span>
                  {c.tickets && (
                    <a href={c.tickets} target="_blank" rel="noopener noreferrer" className="rounded-full bg-bone px-4 py-2 text-sm font-semibold text-ink">
                      Billets ↗
                    </a>
                  )}
                </li>
              ))}
            </ul>
          ) : (
            <p className="max-w-xl self-center text-bone/65">
              Aucune date confirmée pour le moment. Les prochains concerts apparaîtront ici dès leur annonce officielle par l'artiste, la salle
              ou la billetterie.
            </p>
          )}
        </div>
      </section>

      {/* ── Grandes scènes ── */}
      <section aria-labelledby="grandes-scenes" className="py-16 md:py-24">
        <div className="container-x">
          <SectionHeader kicker="Moments" title="Les grandes scènes" accent="scènes" size="md" />
        </div>
        <ol className="container-x mt-14 space-y-6">
          {highlights.map((c, i) => (
            <Reveal as="li" key={c.date + c.venue}>
              <article className="group relative grid overflow-hidden border border-bone/10 md:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
                <div className="relative aspect-[16/10] md:aspect-auto md:min-h-[22rem]">
                  {highlightPhotos[i] ? (
                    <Photo id={c.photo ?? highlightPhotos[i]} sizes="(min-width: 768px) 45vw, 100vw" className="absolute inset-0 h-full w-full" alt="" />
                  ) : (
                    <MediaPlaceholder className="absolute inset-0" label="Photographie à venir" />
                  )}
                  <span className="display absolute bottom-4 left-5 text-[clamp(4rem,9vw,8rem)] leading-none text-bone/90 mix-blend-difference">
                    {year(c.date)}
                  </span>
                  {!c.photo && (
                    <span className="mono absolute top-3 left-3 rounded-sm bg-ink/75 px-2 py-1 text-[0.58rem] tracking-[0.14em] text-bone/70 uppercase">
                      Illustration · FEMUA 2023
                    </span>
                  )}
                </div>
                <div className="flex flex-col justify-center p-7 md:p-12">
                  <p className="kicker mb-3 text-[var(--era)]">
                    {formatDate(c.date)} · {c.city}, {c.country}
                  </p>
                  <h3 className="display text-[clamp(2.4rem,5vw,4.5rem)]">{c.title ?? c.venue}</h3>
                  {c.title && <p className="mt-1 text-bone/60">{c.venue}</p>}
                  {c.description && <p className="mt-5 max-w-xl leading-relaxed text-bone/75">{c.description}</p>}
                  <SourceNote keys={c.sources} className="mt-6" />
                </div>
              </article>
              {i < highlights.length - 1 && <span className="sr-only">—</span>}
            </Reveal>
          ))}
        </ol>
        <p className="container-x mt-4 text-xs text-bone/40">
          Les photographies de ces concerts ne sont pas encore disponibles sous licence libre : les visuels marqués « Illustration » proviennent du
          FEMUA 2023 (Wikimedia Commons, CC BY-SA).
        </p>
      </section>

      {/* ── Archive ── */}
      <section aria-labelledby="archive" className="border-t border-bone/10 py-16 md:py-24">
        <div className="container-x">
          <SectionHeader kicker="Archive" title="Toutes les dates" accent="dates" size="md" />
          <ol className="mt-12 border-t border-bone/10">
            {pastConcerts.map((c) => (
              <li key={c.date + c.venue} className="grid grid-cols-[5.5rem_1fr] gap-4 border-b border-bone/10 py-4 md:grid-cols-[7rem_1.2fr_1fr_auto] md:items-baseline md:gap-8">
                <span className="mono text-sm text-[var(--era)]">{formatDateShort(c.date)}</span>
                <span className="display text-2xl">{c.venue}</span>
                <span className="col-start-2 text-sm text-bone/60 md:col-start-auto">
                  {c.city}, {c.country}
                </span>
                <SourceNote keys={c.sources} className="col-start-2 md:col-start-auto" />
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ── Photos live ── */}
      <section aria-labelledby="photos-live" className="border-t border-bone/10 py-16 md:py-24">
        <div className="container-x">
          <SectionHeader kicker="En images" title="Live" size="md" />
          <div className="mt-12">
            <Gallery items={live} />
          </div>
        </div>
      </section>
    </>
  );
}
