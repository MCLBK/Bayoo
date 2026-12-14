import { Gallery } from "@/components/gallery/Lightbox";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeader } from "@/components/ui/Typography";
import { VideoFacade } from "@/components/ui/VideoFacade";
import { projects, singles, videos } from "@/lib/content";
import { coverItems, photoItems } from "@/lib/gallery";
import { formatDate } from "@/lib/format";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Galerie",
  description: "Photographies de scène, portraits, pochettes officielles et clips de Didi B, dans une visionneuse plein écran.",
  path: "/galerie/",
});

export default function GalleryPage() {
  const photos = photoItems();
  const covers = coverItems([...projects, ...singles]);
  const kinds = { clip: "Clip", visualizer: "Visualizer", audio: "Audio", freestyle: "Freestyle", live: "Live" } as const;

  return (
    <>
      <PageHero
        number="10"
        kicker="Gallery & Visuals"
        title="Galerie"
        accent="Galerie"
        intro={<p>Photographies de scène et portraits, pochettes officielles, clips. Cliquez sur une image pour l'ouvrir en plein écran ; les flèches du clavier font défiler.</p>}
      />

      <section className="container-x py-16 md:py-24" aria-labelledby="photos">
        <SectionHeader kicker="Photographies" title="Images" accent="Images" size="md" />
        <p className="mt-4 mb-10 max-w-2xl text-sm text-bone/50">
          Photographies sous licence CC BY-SA (Wikimedia Commons), créditées sur chaque image. Les photographies fournies par l'équipe de
          l'artiste pourront être ajoutées ici.
        </p>
        <Gallery
          items={photos}
          filters={[
            { id: "live", label: "Live" },
            { id: "portrait", label: "Portraits" },
            { id: "editorial", label: "Éditorial" },
          ]}
        />
      </section>

      <section id="clips" className="scroll-mt-24 border-t border-bone/10 py-16 md:py-24" aria-labelledby="clips-title">
        <div className="container-x">
          <SectionHeader kicker="Vidéos officielles" title="Clips" accent="Clips" size="md" />
          <ul className="mt-12 grid gap-x-6 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
            {videos.map((v) => (
              <li key={v.id}>
                <VideoFacade id={v.id} title={v.title} />
                <p className="mono mt-3 flex justify-between text-[0.65rem] tracking-[0.14em] text-bone/50 uppercase">
                  <span>{kinds[v.kind]}{v.channel ? ` · chaîne ${v.channel}` : ""}</span>
                  <span>{formatDate(v.date)}</span>
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-t border-bone/10 py-16 md:py-24" aria-labelledby="pochettes">
        <div className="container-x">
          <SectionHeader kicker="Pochettes officielles" title="Couvertures" accent="Couvertures" size="md" />
          <div className="mt-12">
            <Gallery items={covers} layout="grid" />
          </div>
        </div>
      </section>
    </>
  );
}
