import type { GalleryItem } from "@/components/gallery/Lightbox";
import { coverAt } from "@/content/cdn";
import { photoFiles } from "@/content/media";
import type { Release } from "@/content/types";
import { photos } from "./content";
import { formatDate } from "./format";
import { photoSrc, photoSrcSet } from "./photos";

/** Photographies → éléments de galerie (données sérialisables pour le composant client). */
export function photoItems(ids?: string[]): GalleryItem[] {
  const list = ids ? ids.map((id) => photos.find((p) => p.id === id)!).filter(Boolean) : photos;
  return list.map((p) => {
    const f = photoFiles[p.id];
    return {
      id: p.id,
      thumb: photoSrc(p.id, 640),
      srcSet: photoSrcSet(p.id),
      full: photoSrc(p.id, 1920),
      alt: p.alt,
      caption: p.caption,
      meta: p.event,
      credit: `© ${f.author} · ${f.license} · Wikimedia Commons`,
      ratio: f.width / f.height,
      focus: p.focus,
      tags: p.tags,
    };
  });
}

/** Pochettes → éléments de galerie (affichées en couleur, jamais retouchées). */
export function coverItems(releases: Release[]): GalleryItem[] {
  return releases
    .filter((r) => r.cover)
    .map((r) => ({
      id: `cover-${r.slug}`,
      thumb: coverAt(r.cover!, 500),
      full: coverAt(r.cover!, 1000),
      alt: `Pochette de ${r.title}`,
      caption: r.title,
      meta: `${r.credit ?? "Didi B"} · ${formatDate(r.date)}`,
      credit: "Pochette officielle · © ayants droit",
      ratio: 1,
      color: true,
      tags: ["pochettes"],
    }));
}
