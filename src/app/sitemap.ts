import type { MetadataRoute } from "next";
import { site } from "@/content/artist";
import { navigation } from "@/content/navigation";
import { news, releases } from "@/lib/content";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const u = (p: string) => new URL(p, site.url).toString();
  return [
    { url: u("/"), changeFrequency: "weekly", priority: 1 },
    ...navigation.map((n) => ({ url: u(n.href), changeFrequency: "weekly" as const, priority: 0.8 })),
    ...releases.filter((r) => !r.flagship).map((r) => ({ url: u(`/musique/${r.slug}/`), changeFrequency: "monthly" as const, priority: 0.6 })),
    ...news.map((n) => ({ url: u(`/actus/${n.slug}/`), lastModified: n.date, changeFrequency: "yearly" as const, priority: 0.5 })),
    { url: u("/sources/"), changeFrequency: "monthly", priority: 0.3 },
  ];
}
