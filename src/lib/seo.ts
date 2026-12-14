import type { Metadata } from "next";
import { site } from "@/content/artist";

/** Métadonnées par page : titre, description, URL canonique, Open Graph, Twitter. */
export function pageMeta({
  title,
  description,
  path,
  image = "/og/default.jpg",
}: {
  title: string;
  description: string;
  path: string;
  image?: string;
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "fr_FR",
      siteName: site.name,
      title: `${title} — ${site.shortName}`,
      description,
      url: path,
      images: [{ url: image, width: 1200, height: 630, alt: title }],
    },
    twitter: { card: "summary_large_image", title: `${title} — ${site.shortName}`, description, images: [image] },
  };
}
