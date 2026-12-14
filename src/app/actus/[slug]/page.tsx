import Link from "next/link";
import { notFound } from "next/navigation";
import { NewsCard } from "@/components/news/NewsCard";
import { ArrowLink, SourceNote } from "@/components/ui/Links";
import { Cover, Photo } from "@/components/ui/Media";
import { Tag } from "@/components/ui/Typography";
import { getNews, news } from "@/lib/content";
import { formatDate } from "@/lib/format";
import { pageMeta } from "@/lib/seo";

export function generateStaticParams() {
  return news.map((n) => ({ slug: n.slug }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const n = getNews(slug);
  if (!n) return {};
  return pageMeta({ title: n.title, description: n.excerpt, path: `/actus/${n.slug}/`, image: n.image?.type === "cover" ? n.image.src : undefined });
}

export default async function NewsArticle({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const n = getNews(slug);
  if (!n) notFound();
  const others = news.filter((x) => x.slug !== n.slug).slice(0, 3);

  return (
    <article className="pt-[calc(var(--header-h)+4rem)]">
      <header className="container-x max-w-5xl">
        <nav aria-label="Fil d'Ariane" className="kicker mb-8">
          <Link href="/actus/" className="link-underline hover:text-bone">
            Actualités
          </Link>{" "}
          / <span className="text-[var(--era)]">{n.category}</span>
        </nav>
        <div className="flex flex-wrap items-center gap-3">
          <Tag tone="era">{n.category}</Tag>
          <time dateTime={n.date} className="mono text-xs tracking-[0.14em] text-bone/50 uppercase">
            {formatDate(n.date)}
          </time>
        </div>
        <h1 className="display mt-6 text-[clamp(2.8rem,7vw,6.5rem)]">{n.title}</h1>
        <p className="mt-6 text-xl leading-relaxed text-bone/75">{n.excerpt}</p>
      </header>

      {n.image && (
        <div className="container-x mt-14 max-w-5xl">
          {n.image.type === "cover" ? (
            <Cover src={n.image.src} alt={n.image.alt} size={1000} className="mx-auto max-w-xl" />
          ) : (
            <Photo id={n.image.src} alt={n.image.alt} sizes="(min-width: 1024px) 64rem, 100vw" className="aspect-[16/9]" />
          )}
        </div>
      )}

      <div className="container-x mt-14 max-w-3xl">
        {n.body && (
          <div className="prose-edito text-[1.1rem] leading-[1.8] text-bone/85">
            {n.body.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        )}
        {n.link && <ArrowLink href={n.link.href} className="mt-10 text-[var(--era)]">{n.link.label}</ArrowLink>}
        <SourceNote keys={n.sources} className="mt-10 border-t border-bone/10 pt-6" />
      </div>

      <section className="container-x mt-24 border-t border-bone/10 pt-16" aria-labelledby="autres">
        <h2 id="autres" className="display mb-10 text-4xl">
          À lire aussi
        </h2>
        <ul className="grid gap-10 md:grid-cols-3">
          {others.map((o) => (
            <li key={o.slug}>
              <NewsCard item={o} />
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}
