import { releaseHref } from "@/components/music/Release";
import { Timeline, type TimelineItem } from "@/components/timeline/Timeline";
import { SourceNote } from "@/components/ui/Links";
import { PageHero } from "@/components/ui/PageHero";
import { eraById, eras, getPhoto, getRelease, timeline } from "@/lib/content";
import { formatDate, year } from "@/lib/format";
import { photoSrc } from "@/lib/photos";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Le parcours",
  description: "La chronologie de Didi B, de sa naissance à Abidjan en 1992 à SHOGUN IN LAGOS en 2026 : Kiff No Beat, History, l'Olympia, le Félicia, Lagos.",
  path: "/parcours/",
});

export default function JourneyPage() {
  const items: TimelineItem[] = timeline.map((t, i) => {
    const era = eraById(t.era);
    const release = getRelease(t.releaseSlug ?? "");
    const photo = getPhoto(t.photo);
    return {
      key: `${t.date}-${i}`,
      dateLabel: t.dateLabel ?? formatDate(t.date, { capitalize: true }),
      year: year(t.date),
      title: t.title,
      text: t.text,
      era: t.era,
      eraName: era?.name ?? "",
      tint: era?.tint ?? "#d4562a",
      image: t.cover
        ? { src: t.cover, alt: `Pochette de ${release?.title ?? t.title}`, kind: "cover" }
        : photo
          ? { src: photoSrc(photo.id, 640), alt: photo.alt, kind: "photo" }
          : undefined,
      href: t.href ?? (release ? releaseHref(release) : undefined),
    };
  });
  const usedEras = eras.filter((e) => items.some((i) => i.era === e.id));
  const allSources = [...new Set(timeline.flatMap((t) => t.sources ?? []))];

  return (
    <>
      <PageHero
        number="02"
        kicker="The Journey"
        title="Le / parcours"
        accent="parcours"
        intro={
          <p>
            Trente-quatre ans, huit ères. De la naissance au village Ki-Yi jusqu'au New Afrika Shrine de Lagos, chaque étape est datée et
            sourcée. Filtrez par période, faites défiler, ouvrez un projet.
          </p>
        }
      />
      <section className="py-16 md:py-24" aria-label="Chronologie interactive">
        <Timeline items={items} eras={usedEras} />
        <div className="container-x mt-10">
          <SourceNote keys={allSources} />
        </div>
      </section>
    </>
  );
}
