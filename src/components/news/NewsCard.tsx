import Link from "next/link";
import type { NewsItem } from "@/content/types";
import { formatDate } from "@/lib/format";
import { Cover, Photo } from "../ui/Media";
import { Tag } from "../ui/Typography";

export const newsHref = (n: NewsItem) => `/actus/${n.slug}/`;

export function NewsCard({ item, featured = false }: { item: NewsItem; featured?: boolean }) {
  return (
    <article className="group relative">
      <div className="relative mb-5 aspect-[4/3] overflow-hidden bg-graphite">
        {item.image?.type === "cover" && (
          <Cover src={item.image.src} alt={item.image.alt} size={500} shadow={false} className="!aspect-auto h-full transition-transform duration-[1200ms] group-hover:scale-105" />
        )}
        {item.image?.type === "photo" && (
          <Photo id={item.image.src} alt={item.image.alt} sizes="(min-width: 768px) 33vw, 100vw" className="h-full w-full" credit={false} />
        )}
        {!item.image && (
          <div className="flex h-full items-end bg-[radial-gradient(100%_80%_at_0%_0%,color-mix(in_oklab,var(--era)_30%,transparent),transparent_65%),#141417] p-5">
            <span className="display text-6xl leading-none text-bone/10">{item.category}</span>
          </div>
        )}
        {featured && (
          <span className="absolute top-3 left-3">
            <Tag tone="solid">À la une</Tag>
          </span>
        )}
      </div>
      <p className="mono mb-3 flex items-center gap-3 text-[0.65rem] tracking-[0.16em] text-bone/50 uppercase">
        <span className="text-[var(--era)]">{item.category}</span>
        <time dateTime={item.date}>{formatDate(item.date)}</time>
      </p>
      <h3 className="text-xl leading-snug font-semibold">
        <Link href={newsHref(item)} className="after:absolute after:inset-0">
          <span className="link-underline">{item.title}</span>
        </Link>
      </h3>
      <p className="mt-3 text-sm leading-relaxed text-bone/60">{item.excerpt}</p>
    </article>
  );
}
