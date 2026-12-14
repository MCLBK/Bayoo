import Link from "next/link";
import { NewsCard, newsHref } from "@/components/news/NewsCard";
import { Cover, Photo } from "@/components/ui/Media";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { Tag } from "@/components/ui/Typography";
import { news } from "@/lib/content";
import { formatDate } from "@/lib/format";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Actualités",
  description: "Les dernières actualités de Didi B : sorties, clips, concerts, distinctions et collaborations.",
  path: "/actus/",
});

export default function NewsPage() {
  const [top, ...rest] = news;
  return (
    <>
      <PageHero number="11" kicker="News & Updates" title="Actua- / lités" accent="lités" intro={<p>La publication la plus récente apparaît automatiquement à la une.</p>} />

      {top && (
        <section className="container-x py-16 md:py-20" aria-label="À la une">
          <Link href={newsHref(top)} className="group grid gap-8 md:grid-cols-[minmax(0,1.1fr)_1fr] md:items-center md:gap-14">
            <div className="relative aspect-[4/3] overflow-hidden bg-graphite">
              {top.image?.type === "cover" && <Cover src={top.image.src} alt={top.image.alt} size={1000} shadow={false} className="!aspect-auto h-full transition-transform duration-[1200ms] group-hover:scale-105" />}
              {top.image?.type === "photo" && <Photo id={top.image.src} alt={top.image.alt} className="h-full w-full" />}
            </div>
            <div>
              <div className="flex flex-wrap gap-2">
                <Tag tone="solid">À la une</Tag>
                <Tag tone="era">{top.category}</Tag>
              </div>
              <p className="mono mt-6 text-xs tracking-[0.14em] text-bone/50 uppercase">
                <time dateTime={top.date}>{formatDate(top.date)}</time>
              </p>
              <h2 className="display mt-3 text-[clamp(2.6rem,5.5vw,5rem)] transition-colors group-hover:text-[var(--era)]">{top.title}</h2>
              <p className="mt-5 max-w-xl text-lg text-bone/70">{top.excerpt}</p>
              <span className="mt-8 inline-flex items-center gap-2 text-sm text-[var(--era)]">
                <span className="link-underline">Lire</span> →
              </span>
            </div>
          </Link>
        </section>
      )}

      <section className="container-x border-t border-bone/10 py-16 md:py-24" aria-label="Toutes les actualités">
        <ul className="grid gap-x-8 gap-y-16 md:grid-cols-2 lg:grid-cols-3">
          {rest.map((n, i) => (
            <Reveal as="li" key={n.slug} delay={(i % 3) * 0.06}>
              <NewsCard item={n} />
            </Reveal>
          ))}
        </ul>
      </section>
    </>
  );
}
